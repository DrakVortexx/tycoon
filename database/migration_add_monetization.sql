-- Migration to add monetization fields
-- Run this if you have an existing database

-- Add watch_hours and monetization_status to users table
ALTER TABLE users ADD COLUMN IF NOT EXISTS watch_hours DECIMAL(10, 2) DEFAULT 0.00;
ALTER TABLE users ADD COLUMN IF NOT EXISTS monetization_status VARCHAR(50) DEFAULT 'none';
ALTER TABLE users ADD COLUMN IF NOT EXISTS monetization_applied_at TIMESTAMP;

-- Add watch_hours and duration_minutes to videos table
ALTER TABLE videos ADD COLUMN IF NOT EXISTS watch_hours DECIMAL(10, 2) DEFAULT 0.00;
ALTER TABLE videos ADD COLUMN IF NOT EXISTS duration_minutes INTEGER DEFAULT 10;
