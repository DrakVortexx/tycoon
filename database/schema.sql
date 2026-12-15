-- YouTuber Tycoon Database Schema for Neon PostgreSQL

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    channel_name VARCHAR(100),
    handle VARCHAR(50) UNIQUE,
    display_name VARCHAR(100),
    profile_picture_url VARCHAR(500),
    banner_url VARCHAR(500),
    description TEXT,
    subscribers INTEGER DEFAULT 0,
    total_views BIGINT DEFAULT 0,
    watch_hours DECIMAL(10, 2) DEFAULT 0.00,
    currency DECIMAL(15, 2) DEFAULT 0.00,
    monetization_status VARCHAR(50) DEFAULT 'none', -- none, eligible, pending, approved, rejected
    monetization_applied_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP,
    is_online BOOLEAN DEFAULT false
);

-- Videos table
CREATE TABLE IF NOT EXISTS videos (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL,
    topic VARCHAR(100),
    description TEXT,
    thumbnail_url VARCHAR(500),
    status VARCHAR(50) DEFAULT 'planning', -- planning, recording, voiceover, editing, uploading, published
    views INTEGER DEFAULT 0,
    likes INTEGER DEFAULT 0,
    dislikes INTEGER DEFAULT 0,
    comments INTEGER DEFAULT 0,
    watch_hours DECIMAL(10, 2) DEFAULT 0.00,
    duration_minutes INTEGER DEFAULT 10, -- video length in minutes
    revenue DECIMAL(15, 2) DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    published_at TIMESTAMP,
    planned_duration INTEGER DEFAULT 1, -- minutes for each phase (reduced from 15 for faster gameplay)
    quality_score INTEGER DEFAULT 50 -- 0-100, affects views/revenue
);

-- Video progress tracking for real-time phases
CREATE TABLE IF NOT EXISTS video_progress (
    id SERIAL PRIMARY KEY,
    video_id INTEGER REFERENCES videos(id) ON DELETE CASCADE,
    phase VARCHAR(50) NOT NULL, -- planning, recording, voiceover, editing, uploading
    start_time TIMESTAMP NOT NULL,
    end_time TIMESTAMP,
    expected_duration INTEGER DEFAULT 1, -- minutes (reduced from 15 for faster gameplay)
    is_completed BOOLEAN DEFAULT false,
    paused_at TIMESTAMP,
    total_paused_time INTEGER DEFAULT 0 -- seconds
);

-- User sessions for offline progress tracking
CREATE TABLE IF NOT EXISTS user_sessions (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    session_start TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    session_end TIMESTAMP,
    last_activity TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Leaderboard cache (updated periodically)
CREATE TABLE IF NOT EXISTS leaderboard (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    username VARCHAR(50) NOT NULL,
    channel_name VARCHAR(100),
    subscribers INTEGER DEFAULT 0,
    total_views BIGINT DEFAULT 0,
    rank INTEGER,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Video view history for analytics
CREATE TABLE IF NOT EXISTS video_views (
    id SERIAL PRIMARY KEY,
    video_id INTEGER REFERENCES videos(id) ON DELETE CASCADE,
    view_count INTEGER DEFAULT 0,
    revenue DECIMAL(15, 2) DEFAULT 0.00,
    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_videos_user_id ON videos(user_id);
CREATE INDEX IF NOT EXISTS idx_videos_status ON videos(status);
CREATE INDEX IF NOT EXISTS idx_video_progress_video_id ON video_progress(video_id);
CREATE INDEX IF NOT EXISTS idx_video_progress_phase ON video_progress(phase);
CREATE INDEX IF NOT EXISTS idx_user_sessions_user_id ON user_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_leaderboard_rank ON leaderboard(rank);

-- Function to update leaderboard
CREATE OR REPLACE FUNCTION update_leaderboard()
RETURNS void AS $$
BEGIN
    -- Clear existing leaderboard
    TRUNCATE TABLE leaderboard;

    -- Insert top users by subscribers
    INSERT INTO leaderboard (user_id, username, channel_name, subscribers, total_views, rank)
    SELECT
        id,
        username,
        channel_name,
        subscribers,
        total_views,
        ROW_NUMBER() OVER (ORDER BY subscribers DESC, total_views DESC)
    FROM users
    WHERE subscribers > 0
    ORDER BY subscribers DESC, total_views DESC
    LIMIT 100;

    -- Update timestamp
    UPDATE leaderboard SET updated_at = CURRENT_TIMESTAMP;
END;
$$ LANGUAGE plpgsql;

-- Trigger to automatically update leaderboard when subscribers change
CREATE OR REPLACE FUNCTION trigger_update_leaderboard()
RETURNS trigger AS $$
BEGIN
    -- Update leaderboard in background (simplified version)
    PERFORM update_leaderboard();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger on users table
DROP TRIGGER IF EXISTS update_leaderboard_trigger ON users;
CREATE TRIGGER update_leaderboard_trigger
    AFTER UPDATE OF subscribers ON users
    FOR EACH ROW
    EXECUTE FUNCTION trigger_update_leaderboard();
