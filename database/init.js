// Database initialization script
// Run with: node database/init.js

const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

const schemaPath = path.join(__dirname, 'schema.sql');

fs.readFile(schemaPath, 'utf8', function(err, data) {
  if (err) {
    console.error('Error reading schema file:', err);
    process.exit(1);
  }

  pool.query(data, function(err, result) {
    if (err) {
      console.error('Error executing schema:', err);
      process.exit(1);
    }

    console.log('Database schema initialized successfully!');
    console.log('Tables created: users, videos, video_progress, user_sessions, leaderboard, video_views');
    pool.end();
    process.exit(0);
  });
});
