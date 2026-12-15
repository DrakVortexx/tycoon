const express = require('express');
const router = express.Router();
const pool = require('../db');
const { authenticateToken } = require('../middleware/auth');

// Get user stats
router.get('/stats', authenticateToken, function(req, res) {
  var userId = req.user.id;

  pool.query(
    'SELECT * FROM users WHERE id = $1',
    [userId],
    function(err, result) {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Database error' });
      }

      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'User not found' });
      }

      var user = result.rows[0];

      // Get active videos
      pool.query(
        'SELECT * FROM videos WHERE user_id = $1 AND status != $2 ORDER BY created_at DESC',
        [userId, 'published'],
        function(err, videoResult) {
          if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Database error' });
          }

          var activeVideos = videoResult.rows.map(function(video) {
            return {
              id: video.id,
              title: video.title,
              status: video.status,
              createdAt: video.created_at
            };
          });

          res.json({
            user: {
              id: user.id,
              username: user.username,
              channelName: user.channel_name,
              subscribers: user.subscribers,
              totalViews: user.total_views,
              currency: user.currency
            },
            activeVideos: activeVideos
          });
        }
      );
    }
  );
});

// Check offline progress
router.get('/offline-progress', authenticateToken, function(req, res) {
  var userId = req.user.id;

  // Get last session
  pool.query(
    'SELECT * FROM user_sessions WHERE user_id = $1 ORDER BY session_start DESC LIMIT 1',
    [userId],
    function(err, result) {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Database error' });
      }

      if (result.rows.length === 0) {
        return res.json({ offlineProgress: [] });
      }

      var lastSession = result.rows[0];
      var lastActivity = new Date(lastSession.last_activity).getTime();
      var currentTime = new Date().getTime();
      var offlineMinutes = (currentTime - lastActivity) / 60000;

      // Get all in-progress videos
      pool.query(
    'SELECT v.*, vp.* FROM videos v JOIN video_progress vp ON v.id = vp.video_id WHERE v.user_id = $1 AND vp.is_completed = false',
        [userId],
        function(err, videoResult) {
          if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Database error' });
          }

          var progressUpdates = [];

          videoResult.rows.forEach(function(row) {
            var startTime = new Date(row.start_time).getTime();
            var elapsedMinutes = (currentTime - startTime) / 60000;
            var expectedDuration = row.expected_duration;

            if (elapsedMinutes >= expectedDuration) {
              progressUpdates.push({
                videoId: row.id,
                title: row.title,
                phase: row.phase,
                isComplete: true
              });
            }
          });

          res.json({
            offlineMinutes: Math.floor(offlineMinutes),
            progressUpdates: progressUpdates
          });
        }
      );
    }
  );
});

// Update session activity
router.post('/session-activity', authenticateToken, function(req, res) {
  var userId = req.user.id;

  pool.query(
    'UPDATE user_sessions SET last_activity = CURRENT_TIMESTAMP WHERE user_id = $1 AND session_end IS NULL',
    [userId],
    function(err) {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Database error' });
      }

      res.json({ message: 'Activity updated' });
    }
  );
});

// Start session
router.post('/session-start', authenticateToken, function(req, res) {
  var userId = req.user.id;

  pool.query(
    'INSERT INTO user_sessions (user_id) VALUES ($1)',
    [userId],
    function(err) {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Database error' });
      }

      pool.query(
        'UPDATE users SET is_online = true WHERE id = $1',
        [userId],
        function(err) {
          if (err) console.error(err);
        }
      );

      res.json({ message: 'Session started' });
    }
  );
});

// End session
router.post('/session-end', authenticateToken, function(req, res) {
  var userId = req.user.id;

  pool.query(
    'UPDATE user_sessions SET session_end = CURRENT_TIMESTAMP WHERE user_id = $1 AND session_end IS NULL',
    [userId],
    function(err) {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Database error' });
      }

      pool.query(
        'UPDATE users SET is_online = false WHERE id = $1',
        [userId],
        function(err) {
          if (err) console.error(err);
        }
      );

      res.json({ message: 'Session ended' });
    }
  );
});

module.exports = router;
