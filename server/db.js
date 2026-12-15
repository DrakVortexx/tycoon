const { Pool } = require('pg');
require('dotenv').config();

if (!process.env.DATABASE_URL) {
  console.error('ERROR: DATABASE_URL environment variable is not set!');
  console.error('Please set DATABASE_URL in your .env file or environment variables');
  process.exit(1);
}

// Replace sslmode=require with sslmode=no-verify to suppress warning
let dbUrl = process.env.DATABASE_URL;
if (dbUrl.includes('sslmode=require')) {
  dbUrl = dbUrl.replace('sslmode=require', 'sslmode=no-verify');
}

const pool = new Pool({
  connectionString: dbUrl,
  ssl: { rejectUnauthorized: false }
});

pool.on('connect', function() {
  console.log('Connected to Neon PostgreSQL database');
});

pool.on('error', function(err) {
  console.error('Unexpected error on idle client', err);
  process.exit(-1);
});

// Test connection on startup
pool.query('SELECT NOW()', function(err, res) {
  if (err) {
    console.error('Database connection failed:', err.message);
    console.error('Please check your DATABASE_URL and ensure the database is accessible');
    process.exit(1);
  } else {
    console.log('Database connection verified at:', res.rows[0].now);
  }
});

module.exports = pool;
