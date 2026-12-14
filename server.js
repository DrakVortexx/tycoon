require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
const PORT = process.env.PORT || 3000;

// Neon PostgreSQL connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

async function initDb() {
  try {
    await pool.query('create extension if not exists "uuid-ossp"');
    await pool.query(`
      create table if not exists users (
        id uuid primary key default uuid_generate_v4(),
        username text unique not null,
        password_hash text not null,
        email text unique,
        created_at timestamp with time zone default timezone('utc'::text, now()),
        last_login timestamp with time zone
      )
    `);
    await pool.query(`
      create table if not exists game_saves (
        user_id uuid primary key references users(id) on delete cascade,
        game_data text not null,
        updated_at timestamp with time zone default timezone('utc'::text, now())
      )
    `);
    await pool.query('alter table game_saves add column if not exists channel_name text not null default \'My Channel\'');
    await pool.query('alter table game_saves add column if not exists channel_handle text not null default \'@mychannel\'');
    await pool.query('alter table game_saves add column if not exists channel_description text not null default \'\'');
    await pool.query('alter table game_saves add column if not exists channel_keywords text not null default \'\'');
    await pool.query('alter table game_saves add column if not exists avatar_data text not null default \'\'');
    await pool.query('alter table game_saves add column if not exists banner_data text not null default \'\'');
    await pool.query('alter table game_saves add column if not exists subscribers bigint not null default 0');
    await pool.query('alter table game_saves add column if not exists total_views bigint not null default 0');
    await pool.query('create index if not exists users_username_idx on users(username)');
    await pool.query('create index if not exists users_email_idx on users(email)');
    await pool.query('create index if not exists game_saves_updated_at_idx on game_saves(updated_at)');
    console.log('Database ready');
  } catch (error) {
    console.error('Database init error:', error.message);
  }
}

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.static(__dirname));

// Serve the main HTML file
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API: Register new user
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, email, password_hash } = req.body;

    if (!username || !password_hash) {
      return res.status(400).json({ error: 'Username and password are required' });
    }

    const result = await pool.query(
      'INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING *',
      [username, email || null, password_hash]
    );

    res.json({ data: result.rows[0] });
  } catch (error) {
    if (error.code === '23505') {
      return res.status(409).json({ error: 'Username or email already exists' });
    }
    console.error('Register error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
});

// API: Login user
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password_hash } = req.body;

    if (!username || !password_hash) {
      return res.status(400).json({ error: 'Username and password are required' });
    }

    const result = await pool.query(
      'SELECT * FROM users WHERE username = $1 AND password_hash = $2',
      [username, password_hash]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    const user = result.rows[0];

    // Update last_login
    await pool.query(
      'UPDATE users SET last_login = $1 WHERE id = $2',
      [new Date().toISOString(), user.id]
    );

    res.json({ data: user });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// API: Get game save
app.get('/api/game/save', async (req, res) => {
  try {
    const { user_id } = req.query;

    if (!user_id) {
      return res.status(400).json({ error: 'user_id is required' });
    }

    const result = await pool.query(
      'SELECT game_data FROM game_saves WHERE user_id = $1',
      [user_id]
    );

    if (result.rows.length === 0) {
      return res.json({ data: null });
    }

    res.json({ data: result.rows[0].game_data });
  } catch (error) {
    console.error('Get save error:', error);
    res.status(500).json({ error: 'Failed to load save' });
  }
});

// API: Save game
app.post('/api/game/save', async (req, res) => {
  try {
    const { user_id, game_data } = req.body;

    if (!user_id || !game_data) {
      return res.status(400).json({ error: 'user_id and game_data are required' });
    }

    let parsed = {};
    try { parsed = JSON.parse(game_data); } catch (e) { parsed = {}; }
    const channelName = (parsed.channel || 'My Channel').toString().slice(0, 100);
    const channelHandle = (parsed.handle || '@mychannel').toString().slice(0, 50);
    const channelDescription = (parsed.description || '').toString().slice(0, 1000);
    const channelKeywords = (parsed.keywords || '').toString().slice(0, 300);
    const avatarData = (parsed.avatar || '').toString();
    const bannerData = (parsed.banner || '').toString();
    const subscribers = Number(parsed.subs || 0);
    const totalViews = Array.isArray(parsed.videos) ? parsed.videos.reduce((a, v) => a + Number(v.views || 0), 0) : 0;

    await pool.query(
      `INSERT INTO game_saves (user_id, game_data, channel_name, channel_handle, channel_description, channel_keywords, avatar_data, banner_data, subscribers, total_views, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       ON CONFLICT (user_id) DO UPDATE
       SET game_data = EXCLUDED.game_data,
           channel_name = EXCLUDED.channel_name,
           channel_handle = EXCLUDED.channel_handle,
           channel_description = EXCLUDED.channel_description,
           channel_keywords = EXCLUDED.channel_keywords,
           avatar_data = EXCLUDED.avatar_data,
           banner_data = EXCLUDED.banner_data,
           subscribers = EXCLUDED.subscribers,
           total_views = EXCLUDED.total_views,
           updated_at = EXCLUDED.updated_at`,
      [user_id, game_data, channelName, channelHandle, channelDescription, channelKeywords, avatarData, bannerData, subscribers, totalViews, new Date().toISOString()]
    );

    res.json({ success: true });
  } catch (error) {
    console.error('Save error:', error);
    res.status(500).json({ error: 'Failed to save game' });
  }
});

// API: Delete game save
app.delete('/api/game/save', async (req, res) => {
  try {
    const { user_id } = req.query;

    if (!user_id) {
      return res.status(400).json({ error: 'user_id is required' });
    }

    await pool.query('DELETE FROM game_saves WHERE user_id = $1', [user_id]);

    res.json({ success: true });
  } catch (error) {
    console.error('Delete save error:', error);
    res.status(500).json({ error: 'Failed to delete save' });
  }
});

// Start server
initDb().then(function() {
  app.listen(PORT, () => {
    console.log(`YouTube Tycoon server running on port ${PORT}`);
    console.log(`Open http://localhost:${PORT} in your browser`);
  });
});
