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

      // Get all videos
      pool.query(
        'SELECT * FROM videos WHERE user_id = $1 ORDER BY created_at DESC',
        [userId],
        function(err, videoResult) {
          if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Database error' });
          }

          var videos = videoResult.rows.map(function(video) {
            return {
              id: video.id,
              title: video.title,
              status: video.status,
              views: video.views,
              likes: video.likes,
              createdAt: video.created_at,
              publishedAt: video.published_at
            };
          });

          res.json({
            user: {
              id: user.id,
              username: user.username,
              channelName: user.channel_name,
              handle: user.handle,
              displayName: user.display_name,
              profilePictureUrl: user.profile_picture_url,
              bannerUrl: user.banner_url,
              description: user.description,
              subscribers: user.subscribers,
              totalViews: user.total_views,
              watchHours: user.watch_hours || 0,
              currency: user.currency,
              monetizationStatus: user.monetization_status || 'none'
            },
            videos: videos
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

// Update user settings
router.post('/settings', authenticateToken, function(req, res) {
  var userId = req.user.id;
  var settings = req.body;

  pool.query(
    'UPDATE users SET channel_name = $1, handle = $2, description = $3, profile_picture_url = $4, banner_url = $5 WHERE id = $6 RETURNING *',
    [settings.channel_name, settings.handle, settings.description, settings.profile_picture_url, settings.banner_url, userId],
    function(err, result) {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Database error' });
      }

      var user = result.rows[0];

      res.json({
        user: {
          id: user.id,
          username: user.username,
          channelName: user.channel_name,
          handle: user.handle,
          displayName: user.display_name,
          profilePictureUrl: user.profile_picture_url,
          bannerUrl: user.banner_url,
          description: user.description,
          subscribers: user.subscribers,
          totalViews: user.total_views,
          watchHours: user.watch_hours || 0,
          currency: user.currency,
          monetizationStatus: user.monetization_status || 'none'
        }
      });
    }
  );
});

// Get monetization eligibility
router.get('/monetization-status', authenticateToken, function(req, res) {
  var userId = req.user.id;

  pool.query(
    'SELECT * FROM users WHERE id = $1',
    [userId],
    function(err, result) {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Database error' });
      }

      var user = result.rows[0];

      // YouTube Partner Program requirements
      var has1000Subs = user.subscribers >= 1000;
      var has4000WatchHours = (user.watch_hours || 0) >= 4000;
      var isEligible = has1000Subs && has4000WatchHours;

      res.json({
        subscribers: user.subscribers,
        watchHours: user.watch_hours || 0,
        subscribersNeeded: Math.max(0, 1000 - user.subscribers),
        watchHoursNeeded: Math.max(0, 4000 - (user.watch_hours || 0)),
        isEligible: isEligible,
        monetizationStatus: user.monetization_status || 'none',
        monetizationAppliedAt: user.monetization_applied_at
      });
    }
  );
});

// Apply for monetization
router.post('/monetization-apply', authenticateToken, function(req, res) {
  var userId = req.user.id;

  pool.query(
    'SELECT * FROM users WHERE id = $1',
    [userId],
    function(err, result) {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Database error' });
      }

      var user = result.rows[0];

      // Check if already applied
      if (user.monetization_status === 'pending' || user.monetization_status === 'approved') {
        return res.status(400).json({ error: 'Already applied or approved' });
      }

      // Check eligibility
      var has1000Subs = user.subscribers >= 1000;
      var has4000WatchHours = (user.watch_hours || 0) >= 4000;

      if (!has1000Subs || !has4000WatchHours) {
        return res.status(400).json({
          error: 'Not eligible for monetization',
          subscribersNeeded: Math.max(0, 1000 - user.subscribers),
          watchHoursNeeded: Math.max(0, 4000 - (user.watch_hours || 0))
        });
      }

      // Update status to pending
      pool.query(
        'UPDATE users SET monetization_status = $1, monetization_applied_at = CURRENT_TIMESTAMP WHERE id = $2',
        ['pending', userId],
        function(err) {
          if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Database error' });
          }

          // Auto-approve after 1 day (simplified for game)
          setTimeout(function() {
            pool.query(
              'UPDATE users SET monetization_status = $1 WHERE id = $2',
              ['approved', userId],
              function(err) {
                if (err) console.error(err);
              }
            );
          }, 86400000); // 24 hours

          res.json({
            message: 'Application submitted. Review typically takes 24 hours.',
            monetizationStatus: 'pending'
          });
        }
      );
    }
  );
});

module.exports = router;
