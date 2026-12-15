const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../db');

// Register
router.post('/register', function(req, res) {
  var username = req.body.username;
  var email = req.body.email;
  var password = req.body.password;
  var channelName = req.body.channelName || username + "'s Channel";

  if (!username || !email || !password) {
    return res.status(400).json({ error: 'Username, email, and password are required' });
  }

  // Check if user exists
  pool.query(
    'SELECT id FROM users WHERE username = $1 OR email = $2',
    [username, email],
    function(err, result) {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Database error' });
      }

      if (result.rows.length > 0) {
        return res.status(400).json({ error: 'Username or email already exists' });
      }

      // Hash password
      bcrypt.hash(password, 10, function(err, hash) {
        if (err) {
          console.error(err);
          return res.status(500).json({ error: 'Error hashing password' });
        }

        // Create user
        pool.query(
          'INSERT INTO users (username, email, password_hash, channel_name) VALUES ($1, $2, $3, $4) RETURNING id, username, email, channel_name, subscribers, total_views, currency',
          [username, email, hash, channelName],
          function(err, result) {
            if (err) {
              console.error(err);
              return res.status(500).json({ error: 'Error creating user' });
            }

            var user = result.rows[0];
            var token = jwt.sign(
              { id: user.id, username: user.username },
              process.env.JWT_SECRET,
              { expiresIn: '7d' }
            );

            res.json({
              token: token,
              user: {
                id: user.id,
                username: user.username,
                email: user.email,
                channelName: user.channel_name,
                subscribers: user.subscribers,
                totalViews: user.total_views,
                currency: user.currency
              }
            });
          }
        );
      });
    }
  );
});

// Login
router.post('/login', function(req, res) {
  var email = req.body.email;
  var password = req.body.password;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  pool.query(
    'SELECT * FROM users WHERE email = $1',
    [email],
    function(err, result) {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Database error' });
      }

      if (result.rows.length === 0) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      var user = result.rows[0];

      bcrypt.compare(password, user.password_hash, function(err, isValid) {
        if (err) {
          console.error(err);
          return res.status(500).json({ error: 'Error comparing password' });
        }

        if (!isValid) {
          return res.status(401).json({ error: 'Invalid credentials' });
        }

        // Update last login
        pool.query(
          'UPDATE users SET last_login = CURRENT_TIMESTAMP, is_online = true WHERE id = $1',
          [user.id],
          function(err) {
            if (err) console.error(err);
          }
        );

        var token = jwt.sign(
          { id: user.id, username: user.username },
          process.env.JWT_SECRET,
          { expiresIn: '7d' }
        );

        res.json({
          token: token,
          user: {
            id: user.id,
            username: user.username,
            email: user.email,
            channelName: user.channel_name,
            subscribers: user.subscribers,
            totalViews: user.total_views,
            currency: user.currency
          }
        });
      });
    }
  );
});

// Logout
router.post('/logout', function(req, res) {
  var userId = req.body.userId;

  if (userId) {
    pool.query(
      'UPDATE users SET is_online = false WHERE id = $1',
      [userId],
      function(err) {
        if (err) console.error(err);
      }
    );
  }

  res.json({ message: 'Logged out successfully' });
});

module.exports = router;
