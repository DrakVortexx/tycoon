const express = require('express');
const router = express.Router();
const pool = require('../db');

// Get leaderboard
router.get('/', function(req, res) {
  pool.query(
    'SELECT * FROM leaderboard ORDER BY rank ASC LIMIT 100',
    function(err, result) {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Database error' });
      }

      var leaderboard = result.rows.map(function(entry) {
        return {
          rank: entry.rank,
          username: entry.username,
          channelName: entry.channel_name,
          subscribers: entry.subscribers,
          totalViews: entry.total_views
        };
      });

      res.json({ leaderboard: leaderboard });
    }
  );
});

// Update leaderboard manually (admin function)
router.post('/update', function(req, res) {
  pool.query('SELECT update_leaderboard()', function(err, result) {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Database error' });
    }

    res.json({ message: 'Leaderboard updated successfully' });
  });
});

module.exports = router;
