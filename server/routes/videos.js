const express = require('express');
const router = express.Router();
const pool = require('../db');
const { authenticateToken } = require('../middleware/auth');

// Get all videos for a user
router.get('/', authenticateToken, function(req, res) {
  var userId = req.user.id;

  pool.query(
    'SELECT * FROM videos WHERE user_id = $1 ORDER BY created_at DESC',
    [userId],
    function(err, result) {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Database error' });
      }

      var videos = result.rows.map(function(video) {
        return {
          id: video.id,
          title: video.title,
          topic: video.topic,
          status: video.status,
          views: video.views,
          likes: video.likes,
          dislikes: video.dislikes,
          comments: video.comments,
          revenue: video.revenue,
          createdAt: video.created_at,
          publishedAt: video.published_at,
          qualityScore: video.quality_score
        };
      });

      res.json({ videos: videos });
    }
  );
});

// Create a new video (planning phase)
router.post('/', authenticateToken, function(req, res) {
  var userId = req.user.id;
  var title = req.body.title;
  var topic = req.body.topic;
  var description = req.body.description;
  var thumbnailUrl = req.body.thumbnailUrl;

  if (!title) {
    return res.status(400).json({ error: 'Title is required' });
  }

  pool.query(
    'INSERT INTO videos (user_id, title, topic, description, thumbnail_url, status) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
    [userId, title, topic, description, thumbnailUrl, 'planning'],
    function(err, result) {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Database error' });
      }

      var video = result.rows[0];

      // Create initial progress entry for planning
      pool.query(
        'INSERT INTO video_progress (video_id, phase, start_time, expected_duration) VALUES ($1, $2, CURRENT_TIMESTAMP, $3)',
        [video.id, 'planning', 15],
        function(err) {
          if (err) console.error(err);
        }
      );

      res.json({
        video: {
          id: video.id,
          title: video.title,
          topic: video.topic,
          status: video.status,
          createdAt: video.created_at
        }
      });
    }
  );
});

// Start recording phase
router.post('/:id/start-recording', authenticateToken, function(req, res) {
  var userId = req.user.id;
  var videoId = req.params.id;

  // Verify video belongs to user
  pool.query(
    'SELECT * FROM videos WHERE id = $1 AND user_id = $2',
    [videoId, userId],
    function(err, result) {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Database error' });
      }

      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'Video not found' });
      }

      var video = result.rows[0];

      if (video.status !== 'planning') {
        return res.status(400).json({ error: 'Video must be in planning phase to start recording' });
      }

      // Update video status
      pool.query(
        'UPDATE videos SET status = $1 WHERE id = $2',
        ['recording', videoId],
        function(err) {
          if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Database error' });
          }

          // Complete planning phase
          pool.query(
            'UPDATE video_progress SET end_time = CURRENT_TIMESTAMP, is_completed = true WHERE video_id = $1 AND phase = $2',
            [videoId, 'planning'],
            function(err) {
              if (err) console.error(err);
            }
          );

          // Start recording phase
          pool.query(
            'INSERT INTO video_progress (video_id, phase, start_time, expected_duration) VALUES ($1, $2, CURRENT_TIMESTAMP, $3)',
            [videoId, 'recording', 15],
            function(err) {
              if (err) console.error(err);
            }
          );

          res.json({ message: 'Recording started', status: 'recording' });
        }
      );
    }
  );
});

// Start voiceover phase
router.post('/:id/start-voiceover', authenticateToken, function(req, res) {
  var userId = req.user.id;
  var videoId = req.params.id;

  pool.query(
    'SELECT * FROM videos WHERE id = $1 AND user_id = $2',
    [videoId, userId],
    function(err, result) {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Database error' });
      }

      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'Video not found' });
      }

      var video = result.rows[0];

      if (video.status !== 'recording') {
        return res.status(400).json({ error: 'Video must be in recording phase to start voiceover' });
      }

      pool.query(
        'UPDATE videos SET status = $1 WHERE id = $2',
        ['voiceover', videoId],
        function(err) {
          if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Database error' });
          }

          pool.query(
            'UPDATE video_progress SET end_time = CURRENT_TIMESTAMP, is_completed = true WHERE video_id = $1 AND phase = $2',
            [videoId, 'recording'],
            function(err) {
              if (err) console.error(err);
            }
          );

          pool.query(
            'INSERT INTO video_progress (video_id, phase, start_time, expected_duration) VALUES ($1, $2, CURRENT_TIMESTAMP, $3)',
            [videoId, 'voiceover', 15],
            function(err) {
              if (err) console.error(err);
            }
          );

          res.json({ message: 'Voiceover started', status: 'voiceover' });
        }
      );
    }
  );
});

// Start editing phase
router.post('/:id/start-editing', authenticateToken, function(req, res) {
  var userId = req.user.id;
  var videoId = req.params.id;

  pool.query(
    'SELECT * FROM videos WHERE id = $1 AND user_id = $2',
    [videoId, userId],
    function(err, result) {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Database error' });
      }

      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'Video not found' });
      }

      var video = result.rows[0];

      if (video.status !== 'voiceover') {
        return res.status(400).json({ error: 'Video must be in voiceover phase to start editing' });
      }

      pool.query(
        'UPDATE videos SET status = $1 WHERE id = $2',
        ['editing', videoId],
        function(err) {
          if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Database error' });
          }

          pool.query(
            'UPDATE video_progress SET end_time = CURRENT_TIMESTAMP, is_completed = true WHERE video_id = $1 AND phase = $2',
            [videoId, 'voiceover'],
            function(err) {
              if (err) console.error(err);
            }
          );

          pool.query(
            'INSERT INTO video_progress (video_id, phase, start_time, expected_duration) VALUES ($1, $2, CURRENT_TIMESTAMP, $3)',
            [videoId, 'editing', 15],
            function(err) {
              if (err) console.error(err);
            }
          );

          res.json({ message: 'Editing started', status: 'editing' });
        }
      );
    }
  );
});

// Start uploading phase
router.post('/:id/start-uploading', authenticateToken, function(req, res) {
  var userId = req.user.id;
  var videoId = req.params.id;

  pool.query(
    'SELECT * FROM videos WHERE id = $1 AND user_id = $2',
    [videoId, userId],
    function(err, result) {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Database error' });
      }

      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'Video not found' });
      }

      var video = result.rows[0];

      if (video.status !== 'editing') {
        return res.status(400).json({ error: 'Video must be in editing phase to start uploading' });
      }

      pool.query(
        'UPDATE videos SET status = $1 WHERE id = $2',
        ['uploading', videoId],
        function(err) {
          if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Database error' });
          }

          pool.query(
            'UPDATE video_progress SET end_time = CURRENT_TIMESTAMP, is_completed = true WHERE video_id = $1 AND phase = $2',
            [videoId, 'editing'],
            function(err) {
              if (err) console.error(err);
            }
          );

          pool.query(
            'INSERT INTO video_progress (video_id, phase, start_time, expected_duration) VALUES ($1, $2, CURRENT_TIMESTAMP, $3)',
            [videoId, 'uploading', 15],
            function(err) {
              if (err) console.error(err);
            }
          );

          res.json({ message: 'Uploading started', status: 'uploading' });
        }
      );
    }
  );
});

// Check video progress and auto-complete if time has passed
router.get('/:id/progress', authenticateToken, function(req, res) {
  var userId = req.user.id;
  var videoId = req.params.id;

  pool.query(
    'SELECT * FROM videos WHERE id = $1 AND user_id = $2',
    [videoId, userId],
    function(err, result) {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Database error' });
      }

      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'Video not found' });
      }

      var video = result.rows[0];

      pool.query(
        'SELECT * FROM video_progress WHERE video_id = $1 AND phase = $2 AND is_completed = false',
        [videoId, video.status],
        function(err, result) {
          if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Database error' });
          }

          if (result.rows.length === 0) {
            return res.json({ status: video.status, progress: 100, isComplete: video.status === 'published' });
          }

          var progress = result.rows[0];
          var startTime = new Date(progress.start_time).getTime();
          var currentTime = new Date().getTime();
          var elapsedMinutes = (currentTime - startTime) / 60000;
          var progressPercent = Math.min(100, (elapsedMinutes / progress.expected_duration) * 100);

          // Auto-complete if time has passed
          if (elapsedMinutes >= progress.expected_duration) {
            completePhase(videoId, video.status, function() {
              if (video.status === 'uploading') {
                publishVideo(videoId, userId, function() {
                  res.json({ status: 'published', progress: 100, isComplete: true });
                });
              } else {
                // Mark phase as complete, frontend will auto-advance
                var nextPhase = getNextPhase(video.status);
                res.json({ status: video.status, progress: 100, isComplete: true, nextPhase: nextPhase });
              }
            });
          } else {
            res.json({
              status: video.status,
              progress: Math.floor(progressPercent),
              isComplete: false,
              remainingMinutes: Math.ceil(progress.expected_duration - elapsedMinutes)
            });
          }
        }
      );
    }
  );
});

function completePhase(videoId, phase, callback) {
  pool.query(
    'UPDATE video_progress SET end_time = CURRENT_TIMESTAMP, is_completed = true WHERE video_id = $1 AND phase = $2',
    [videoId, phase],
    function(err) {
      if (err) console.error(err);
      callback();
    }
  );
}

function getNextPhase(currentPhase) {
  var phases = {
    'planning': 'recording',
    'recording': 'voiceover',
    'voiceover': 'editing',
    'editing': 'uploading',
    'uploading': 'published'
  };
  return phases[currentPhase];
}

function publishVideo(videoId, userId, callback) {
  pool.query(
    'SELECT * FROM videos WHERE id = $1',
    [videoId],
    function(err, result) {
      if (err) {
        console.error(err);
        return callback();
      }

      var video = result.rows[0];

      pool.query(
        'UPDATE videos SET status = $1, published_at = CURRENT_TIMESTAMP WHERE id = $2',
        ['published', videoId],
        function(err) {
          if (err) {
            console.error(err);
            return callback();
          }

          // Get user's subscriber count for realistic initial views
          pool.query(
            'SELECT subscribers, monetization_status FROM users WHERE id = $1',
            [userId],
            function(err, result) {
              if (err) {
                console.error(err);
                return callback();
              }

              var user = result.rows[0];
              var subs = user.subscribers || 0;

              // Realistic initial views based on subscriber count
              // New channels: 5-50 views
              // Small channels (100-500 subs): 20-100 views
              // Medium channels (500-1000 subs): 50-200 views
              var baseViews = 5;
              var viewMultiplier = Math.min(subs * 0.2, 150); // Each sub gives ~0.2 initial views, max 150
              var initialViews = Math.floor(baseViews + viewMultiplier + Math.random() * 30);

              // Subscriber conversion: 5-15% of viewers subscribe
              var subConversionRate = 0.05 + (Math.random() * 0.1);
              var initialSubscribers = Math.floor(initialViews * subConversionRate);

              // Calculate watch hours (average 3-5 min watch time for 10 min video)
              var avgWatchMinutes = Math.floor(Math.random() * 3) + 3; // 3-5 min
              var totalWatchMinutes = initialViews * avgWatchMinutes;
              var totalWatchHours = totalWatchMinutes / 60;

              var isMonetized = user.monetization_status === 'approved';
              var revenue = 0;

              if (isMonetized) {
                // Calculate RPM based on topic
                var rpm = getRPMForTopic(video.topic);
                revenue = (initialViews / 1000) * rpm;
              }

              pool.query(
                'UPDATE videos SET views = $1, watch_hours = $2, revenue = $3 WHERE id = $4',
                [initialViews, totalWatchHours, revenue, videoId],
                function(err) {
                  if (err) console.error(err);

                  pool.query(
                    'UPDATE users SET subscribers = subscribers + $1, total_views = total_views + $2, watch_hours = watch_hours + $3, currency = currency + $4 WHERE id = $5',
                    [initialSubscribers, initialViews, totalWatchHours, revenue, userId],
                    function(err) {
                      if (err) console.error(err);
                      callback();
                    }
                  );
                }
              );
            }
          );
        }
      );
    }
  );
}

function getRPMForTopic(topic) {
  // Realistic RPM (Revenue Per 1,000 views) by topic
  var rpmValues = {
    'gaming': 1.5,      // $1.50 per 1k views
    'vlog': 2.5,        // $2.50 per 1k views
    'tutorial': 4.0,    // $4.00 per 1k views
    'review': 3.0,      // $3.00 per 1k views
    'comedy': 2.0,      // $2.00 per 1k views
    'music': 1.0,       // $1.00 per 1k views
    'tech': 3.5,        // $3.50 per 1k views
    'lifestyle': 2.5    // $2.50 per 1k views
  };
  return rpmValues[topic] || 2.0; // Default $2.00 per 1k views
}

module.exports = router;

// Simulate view growth for published videos (called periodically)
router.post('/simulate-growth', authenticateToken, function(req, res) {
  var userId = req.user.id;

  pool.query(
    'SELECT * FROM videos WHERE user_id = $1 AND status = $2 AND published_at > NOW() - INTERVAL \'30 days\'',
    [userId, 'published'],
    function(err, result) {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Database error' });
      }

      if (result.rows.length === 0) {
        return res.json({ message: 'No recent published videos' });
      }

      var totalNewViews = 0;
      var totalNewRevenue = 0;
      var totalNewWatchHours = 0;

      result.rows.forEach(function(video) {
        // Calculate days since publish
        var publishDate = new Date(video.published_at);
        var now = new Date();
        var daysSincePublish = (now - publishDate) / (1000 * 60 * 60 * 24);

        // Videos get fewer views as they age
        var ageMultiplier = Math.max(0.1, 1 - (daysSincePublish / 30)); // Decay over 30 days

        // Base growth rate
        var baseGrowth = Math.floor(Math.random() * 5) + 1; // 1-5 new views
        var newViews = Math.floor(baseGrowth * ageMultiplier);

        if (newViews > 0) {
          // Watch hours for new views
          var avgWatchMinutes = Math.floor(Math.random() * 3) + 3;
          var newWatchHours = (newViews * avgWatchMinutes) / 60;

          // Get user's monetization status
          pool.query(
            'SELECT monetization_status FROM users WHERE id = $1',
            [userId],
            function(err, result) {
              if (err) return;

              var isMonetized = result.rows[0] && result.rows[0].monetization_status === 'approved';
              var newRevenue = 0;

              if (isMonetized) {
                var rpm = getRPMForTopic(video.topic);
                newRevenue = (newViews / 1000) * rpm;
              }

              pool.query(
                'UPDATE videos SET views = views + $1, watch_hours = watch_hours + $2, revenue = revenue + $3 WHERE id = $4',
                [newViews, newWatchHours, newRevenue, video.id],
                function(err) {
                  if (err) console.error(err);
                }
              );
            }
          );

          totalNewViews += newViews;
          totalNewWatchHours += newWatchHours;
          totalNewRevenue += newRevenue;
        }
      });

      // Update user totals
      pool.query(
        'UPDATE users SET total_views = total_views + $1, watch_hours = watch_hours + $2, currency = currency + $3 WHERE id = $4',
        [totalNewViews, totalNewWatchHours, totalNewRevenue, userId],
        function(err) {
          if (err) console.error(err);
        }
      );

      res.json({
        newViews: totalNewViews,
        newWatchHours: totalNewWatchHours.toFixed(2),
        newRevenue: totalNewRevenue.toFixed(2)
      });
    }
  );
});
