// YouTuber Tycoon - ES5 Compatible JavaScript for Android 4.4

(function() {
  'use strict';

  // App State
  var state = {
    token: null,
    user: null,
    currentScreen: 'auth',
    currentTab: 'dashboard',
    activeVideo: null,
    progressInterval: null
  };

  // API Base URL
  var API_BASE = window.location.hostname === 'localhost' ?
    'http://localhost:3000/api' :
    '/api';

  // DOM Elements
  var elements = {};

  // Initialize App
  function init() {
    cacheElements();
    bindEvents();
    checkAuth();
  }

  // Cache DOM Elements
  function cacheElements() {
    elements.authLanding = document.getElementById('auth-landing');
    elements.loginScreen = document.getElementById('login-screen');
    elements.registerScreen = document.getElementById('register-screen');
    elements.gameScreen = document.getElementById('game-screen');

    elements.gotoLogin = document.getElementById('goto-login');
    elements.gotoRegister = document.getElementById('goto-register');
    elements.backToLanding = document.getElementById('back-to-landing');
    elements.backToLandingReg = document.getElementById('back-to-landing-reg');

    elements.loginEmail = document.getElementById('login-email');
    elements.loginPassword = document.getElementById('login-password');
    elements.loginBtn = document.getElementById('login-btn');
    elements.loginError = document.getElementById('login-error');

    elements.registerBtn = document.getElementById('register-btn');
    elements.regUsername = document.getElementById('reg-username');
    elements.regEmail = document.getElementById('reg-email');
    elements.regPassword = document.getElementById('reg-password');
    elements.regChannel = document.getElementById('reg-channel');
    elements.registerError = document.getElementById('register-error');

    elements.headerChannelName = document.getElementById('header-channel-name');
    elements.logoutBtn = document.getElementById('logout-btn');

    elements.navBtns = document.querySelectorAll('.yt-nav-item:not(.yt-nav-logout)');
    elements.tabContents = document.querySelectorAll('.yt-tab');

    elements.dashSubs = document.getElementById('dash-subs');
    elements.dashViews = document.getElementById('dash-views');
    elements.dashCurrency = document.getElementById('dash-currency');
    elements.activeVideosList = document.getElementById('active-videos-list');
    elements.videosList = document.getElementById('videos-list');
    elements.leaderboardList = document.getElementById('leaderboard-list');

    elements.videoTitle = document.getElementById('video-title');
    elements.videoTopic = document.getElementById('video-topic');
    elements.videoDescription = document.getElementById('video-description');
    elements.planVideoBtn = document.getElementById('plan-video-btn');
    elements.videoPlanning = document.getElementById('video-planning');
    elements.videoProgress = document.getElementById('video-progress');
    elements.progressFill = document.getElementById('progress-fill');
    elements.progressText = document.getElementById('progress-text');
    elements.phaseInfo = document.getElementById('phase-info');
    elements.timeRemaining = document.getElementById('time-remaining');
    elements.nextPhaseBtn = document.getElementById('next-phase-btn');
  }

  // Bind Events
  function bindEvents() {
    elements.gotoLogin.addEventListener('click', showLoginScreen);
    elements.gotoRegister.addEventListener('click', showRegisterScreen);
    elements.backToLanding.addEventListener('click', showAuthLanding);
    elements.backToLandingReg.addEventListener('click', showAuthLanding);

    elements.loginBtn.addEventListener('click', handleLogin);
    elements.registerBtn.addEventListener('click', handleRegister);
    elements.logoutBtn.addEventListener('click', handleLogout);
    elements.planVideoBtn.addEventListener('click', handlePlanVideo);
    elements.nextPhaseBtn.addEventListener('click', handleNextPhase);

    var navBtnsArray = Array.prototype.slice.call(elements.navBtns);
    navBtnsArray.forEach(function(btn) {
      btn.addEventListener('click', function() {
        switchTab(this.getAttribute('data-screen'));
      });
    });
  }

  // Check for existing auth
  function checkAuth() {
    var token = localStorage.getItem('yt_tycoon_token');
    var userStr = localStorage.getItem('yt_tycoon_user');

    if (token && userStr) {
      try {
        state.token = token;
        state.user = JSON.parse(userStr);
        showGameScreen();
        loadUserData();
      } catch (e) {
        console.error('Error parsing stored user data', e);
        localStorage.removeItem('yt_tycoon_token');
        localStorage.removeItem('yt_tycoon_user');
        showAuthLanding();
      }
    } else {
      showAuthLanding();
    }
  }

  // Screen Management
  function showAuthLanding() {
    elements.authLanding.classList.remove('hidden');
    elements.loginScreen.classList.add('hidden');
    elements.registerScreen.classList.add('hidden');
    elements.gameScreen.classList.add('hidden');
  }

  function showLoginScreen() {
    elements.authLanding.classList.add('hidden');
    elements.loginScreen.classList.remove('hidden');
    elements.registerScreen.classList.add('hidden');
    elements.gameScreen.classList.add('hidden');
    hideLoginError();
  }

  function showRegisterScreen() {
    elements.authLanding.classList.add('hidden');
    elements.loginScreen.classList.add('hidden');
    elements.registerScreen.classList.remove('hidden');
    elements.gameScreen.classList.add('hidden');
    hideRegisterError();
  }

  function showGameScreen() {
    elements.authLanding.classList.add('hidden');
    elements.loginScreen.classList.add('hidden');
    elements.registerScreen.classList.add('hidden');
    elements.gameScreen.classList.remove('hidden');
  }

  function showLoginError(message) {
    elements.loginError.textContent = message;
    elements.loginError.classList.remove('hidden');
  }

  function hideLoginError() {
    elements.loginError.classList.add('hidden');
  }

  function showRegisterError(message) {
    elements.registerError.textContent = message;
    elements.registerError.classList.remove('hidden');
  }

  function hideRegisterError() {
    elements.registerError.classList.add('hidden');
  }

  // API Helper
  function apiRequest(endpoint, method, data, callback) {
    var xhr = new XMLHttpRequest();
    var url = API_BASE + endpoint;

    xhr.open(method, url, true);
    xhr.setRequestHeader('Content-Type', 'application/json');

    if (state.token) {
      xhr.setRequestHeader('Authorization', 'Bearer ' + state.token);
    }

    xhr.onreadystatechange = function() {
      if (xhr.readyState === 4) {
        if (xhr.status >= 200 && xhr.status < 300) {
          try {
            var response = JSON.parse(xhr.responseText);
            callback(null, response);
          } catch (e) {
            callback(new Error('Invalid JSON response'), null);
          }
        } else {
          var error = xhr.responseText ? JSON.parse(xhr.responseText) : { error: 'Request failed' };
          callback(error, null);
        }
      }
    };

    if (data) {
      xhr.send(JSON.stringify(data));
    } else {
      xhr.send();
    }
  }

  // Auth Handlers
  function handleLogin() {
    var email = elements.loginEmail.value.trim();
    var password = elements.loginPassword.value;

    if (!email || !password) {
      showLoginError('Please fill in all fields');
      return;
    }

    elements.loginBtn.disabled = true;
    elements.loginBtn.textContent = 'Logging in...';

    apiRequest('/auth/login', 'POST', {
      email: email,
      password: password
    }, function(err, response) {
      elements.loginBtn.disabled = false;
      elements.loginBtn.textContent = 'Login';

      if (err) {
        showLoginError(err.error || 'Login failed');
        return;
      }

      state.token = response.token;
      state.user = response.user;

      localStorage.setItem('yt_tycoon_token', state.token);
      localStorage.setItem('yt_tycoon_user', JSON.stringify(state.user));

      showGameScreen();
      loadUserData();
    });
  }

  function handleRegister() {
    var username = elements.regUsername.value.trim();
    var email = elements.regEmail.value.trim();
    var password = elements.regPassword.value;
    var channelName = elements.regChannel.value.trim();

    if (!username || !email || !password) {
      showRegisterError('Please fill in all required fields');
      return;
    }

    elements.registerBtn.disabled = true;
    elements.registerBtn.textContent = 'Registering...';

    apiRequest('/auth/register', 'POST', {
      username: username,
      email: email,
      password: password,
      channelName: channelName
    }, function(err, response) {
      elements.registerBtn.disabled = false;
      elements.registerBtn.textContent = 'Register';

      if (err) {
        showRegisterError(err.error || 'Registration failed');
        return;
      }

      state.token = response.token;
      state.user = response.user;

      localStorage.setItem('yt_tycoon_token', state.token);
      localStorage.setItem('yt_tycoon_user', JSON.stringify(state.user));

      showGameScreen();
      loadUserData();
    });
  }

  function handleLogout() {
    if (state.progressInterval) {
      clearInterval(state.progressInterval);
      state.progressInterval = null;
    }

    apiRequest('/auth/logout', 'POST', { userId: state.user.id }, function() {});

    localStorage.removeItem('yt_tycoon_token');
    localStorage.removeItem('yt_tycoon_user');

    state.token = null;
    state.user = null;
    state.activeVideo = null;

    showAuthLanding();
  }

  // Tab Switching
  function switchTab(tabName) {
    state.currentTab = tabName;

    var navBtnsArray = Array.prototype.slice.call(elements.navBtns);
    navBtnsArray.forEach(function(btn) {
      if (btn.getAttribute('data-screen') === tabName) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    var tabContentsArray = Array.prototype.slice.call(elements.tabContents);
    tabContentsArray.forEach(function(content) {
      if (content.id === tabName + '-tab') {
        content.classList.add('active');
        content.classList.remove('hidden');
      } else {
        content.classList.remove('active');
        content.classList.add('hidden');
      }
    });

    if (tabName === 'leaderboard') {
      loadLeaderboard();
    }
  }

  // Load User Data
  function loadUserData() {
    updateHeader();
    loadUserStats();
    loadVideos();
    startSession();
  }

  function updateHeader() {
    elements.headerChannelName.textContent = state.user.channelName;
  }

  function loadUserStats() {
    apiRequest('/users/stats', 'GET', null, function(err, response) {
      if (err) {
        console.error('Error loading stats', err);
        return;
      }

      state.user = response.user;
      updateHeader();

      elements.dashSubs.textContent = formatNumber(state.user.subscribers);
      elements.dashViews.textContent = formatNumber(state.user.totalViews);
      elements.dashCurrency.textContent = '$' + state.user.currency.toFixed(2);

      renderActiveVideos(response.activeVideos);
    });
  }

  function renderActiveVideos(videos) {
    if (!videos || videos.length === 0) {
      elements.activeVideosList.innerHTML = '<p class="yt-empty-state">No active videos. Start creating one!</p>';
      return;
    }

    var html = '';
    for (var i = 0; i < videos.length; i++) {
      var video = videos[i];
      html += '<div class="yt-video-item">';
      html += '<div class="yt-video-thumbnail"></div>';
      html += '<div class="yt-video-info">';
      html += '<div class="yt-video-title">' + escapeHtml(video.title) + '</div>';
      html += '<div class="yt-video-meta">Started: ' + formatDate(video.createdAt) + '</div>';
      html += '<span class="yt-video-status status-' + video.status + '">' + video.status + '</span>';
      if (video.status !== 'published' && video.status !== 'planning') {
        html += '<div class="yt-video-timer" data-video-id="' + video.id + '" data-status="' + video.status + '">Checking...</div>';
      }
      html += '</div>';
      html += '</div>';
    }

    elements.activeVideosList.innerHTML = html;

    // Start timers for active videos
    updateVideoTimers();
  }

  function loadVideos() {
    apiRequest('/videos', 'GET', null, function(err, response) {
      if (err) {
        console.error('Error loading videos', err);
        return;
      }

      renderVideos(response.videos);
      checkActiveVideo(response.videos);
    });
  }

  function renderVideos(videos) {
    if (!videos || videos.length === 0) {
      elements.videosList.innerHTML = '<p class="yt-empty-state">No videos yet. Create your first video!</p>';
      return;
    }

    var html = '';
    for (var i = 0; i < videos.length; i++) {
      var video = videos[i];
      html += '<div class="yt-video-item">';
      html += '<div class="yt-video-thumbnail"></div>';
      html += '<div class="yt-video-info">';
      html += '<div class="yt-video-title">' + escapeHtml(video.title) + '</div>';
      html += '<div class="yt-video-meta">' + formatNumber(video.views) + ' views • ' + video.likes + ' likes</div>';
      html += '<span class="yt-video-status status-' + video.status + '">' + video.status + '</span>';
      if (video.status !== 'published' && video.status !== 'planning') {
        html += '<div class="yt-video-timer" data-video-id="' + video.id + '" data-status="' + video.status + '">Checking...</div>';
      }
      html += '</div>';
      html += '</div>';
    }

    elements.videosList.innerHTML = html;

    // Start timers for active videos
    updateVideoTimers();
  }

  function updateVideoTimers() {
    var timers = document.querySelectorAll('.yt-video-timer');
    if (timers.length === 0) return;

    for (var i = 0; i < timers.length; i++) {
      (function(timer) {
        var videoId = timer.getAttribute('data-video-id');

        apiRequest('/videos/' + videoId + '/progress', 'GET', null, function(err, response) {
          if (err) return;

          if (response.isComplete) {
            if (response.status === 'published') {
              timer.textContent = '✓ Published';
              timer.style.color = '#2ba640';
            } else {
              timer.textContent = 'Ready for next step';
              timer.style.color = '#1a73e8';
            }
          } else if (response.remainingMinutes) {
            var minutes = Math.floor(response.remainingMinutes);
            var seconds = Math.floor((response.remainingMinutes % 1) * 60);
            timer.textContent = '⏱ ' + minutes + 'm ' + seconds + 's remaining';
            timer.style.color = '#aaa';
          }
        });
      })(timers[i]);
    }
  }

  // Update timers every 10 seconds
  setInterval(updateVideoTimers, 10000);

  function checkActiveVideo(videos) {
    for (var i = 0; i < videos.length; i++) {
      if (videos[i].status !== 'published' && videos[i].status !== 'planning') {
        state.activeVideo = videos[i];
        showVideoProgress(videos[i].id);
        return;
      }
    }

    state.activeVideo = null;
    elements.videoPlanning.classList.remove('hidden');
    elements.videoProgress.classList.add('hidden');
  }

  // Video Creation
  function handlePlanVideo() {
    var title = elements.videoTitle.value.trim();
    var topic = elements.videoTopic.value;
    var description = elements.videoDescription.value.trim();

    if (!title) {
      alert('Please enter a video title');
      return;
    }

    elements.planVideoBtn.disabled = true;
    elements.planVideoBtn.textContent = 'Planning...';

    apiRequest('/videos', 'POST', {
      title: title,
      topic: topic,
      description: description
    }, function(err, response) {
      elements.planVideoBtn.disabled = false;
      elements.planVideoBtn.textContent = 'Plan Video';

      if (err) {
        alert('Error creating video: ' + (err.error || 'Unknown error'));
        return;
      }

      state.activeVideo = response.video;
      elements.videoTitle.value = '';
      elements.videoTopic.value = '';
      elements.videoDescription.value = '';

      showVideoProgress(response.video.id);
      loadVideos();
    });
  }

  function showVideoProgress(videoId) {
    elements.videoPlanning.classList.add('hidden');
    elements.videoProgress.classList.remove('hidden');

    if (state.progressInterval) {
      clearInterval(state.progressInterval);
    }

    updateVideoProgress(videoId);
    state.progressInterval = setInterval(function() {
      updateVideoProgress(videoId);
    }, 5000);
  }

  function updateVideoProgress(videoId) {
    apiRequest('/videos/' + videoId + '/progress', 'GET', null, function(err, response) {
      if (err) {
        console.error('Error checking progress', err);
        return;
      }

      var status = response.status;
      var progress = response.progress;
      var isComplete = response.isComplete;

      elements.progressFill.style.width = progress + '%';
      elements.progressText.textContent = progress + '%';
      elements.phaseInfo.textContent = 'Current Phase: ' + status.toUpperCase();

      if (response.remainingMinutes) {
        elements.timeRemaining.textContent = 'Time remaining: ' + response.remainingMinutes + ' minutes';
      } else {
        elements.timeRemaining.textContent = '';
      }

      if (isComplete && status === 'published') {
        if (state.progressInterval) {
          clearInterval(state.progressInterval);
          state.progressInterval = null;
        }
        elements.timeRemaining.textContent = 'Video published!';
        elements.nextPhaseBtn.classList.add('hidden');
        loadUserStats();
        loadVideos();
      } else if (isComplete && response.nextPhase) {
        elements.timeRemaining.textContent = 'Phase complete! Ready for next step.';
        elements.nextPhaseBtn.classList.remove('hidden');
        elements.nextPhaseBtn.setAttribute('data-next-phase', response.nextPhase);
      } else {
        elements.nextPhaseBtn.classList.add('hidden');
      }
    });
  }

  function handleNextPhase() {
    var nextPhase = elements.nextPhaseBtn.getAttribute('data-next-phase');
    var videoId = state.activeVideo.id;

    var endpoint = '';
    switch (nextPhase) {
      case 'recording':
        endpoint = '/videos/' + videoId + '/start-recording';
        break;
      case 'voiceover':
        endpoint = '/videos/' + videoId + '/start-voiceover';
        break;
      case 'editing':
        endpoint = '/videos/' + videoId + '/start-editing';
        break;
      case 'uploading':
        endpoint = '/videos/' + videoId + '/start-uploading';
        break;
      default:
        return;
    }

    elements.nextPhaseBtn.disabled = true;
    elements.nextPhaseBtn.textContent = 'Starting...';

    apiRequest(endpoint, 'POST', {}, function(err, response) {
      elements.nextPhaseBtn.disabled = false;
      elements.nextPhaseBtn.textContent = 'Start Next Phase';

      if (err) {
        alert('Error starting phase: ' + (err.error || 'Unknown error'));
        return;
      }

      state.activeVideo.status = response.status;
      updateVideoProgress(videoId);
    });
  }

  // Leaderboard
  function loadLeaderboard() {
    elements.leaderboardList.innerHTML = '<p class="empty-state">Loading leaderboard...</p>';

    apiRequest('/leaderboard', 'GET', null, function(err, response) {
      if (err) {
        console.error('Error loading leaderboard', err);
        elements.leaderboardList.innerHTML = '<p class="empty-state">Error loading leaderboard</p>';
        return;
      }

      renderLeaderboard(response.leaderboard);
    });
  }

  function renderLeaderboard(leaderboard) {
    if (!leaderboard || leaderboard.length === 0) {
      elements.leaderboardList.innerHTML = '<p class="yt-empty-state">No leaderboard data yet</p>';
      return;
    }

    var html = '';
    for (var i = 0; i < leaderboard.length; i++) {
      var entry = leaderboard[i];
      html += '<div class="yt-leaderboard-item">';
      html += '<div class="yt-leaderboard-rank">' + entry.rank + '</div>';
      html += '<div class="yt-leaderboard-info">';
      html += '<div class="yt-leaderboard-name">' + escapeHtml(entry.username) + '</div>';
      html += '<div class="yt-leaderboard-channel">' + escapeHtml(entry.channelName) + '</div>';
      html += '</div>';
      html += '<div class="yt-leaderboard-stats">';
      html += '<div class="yt-leaderboard-subs">' + formatNumber(entry.subscribers) + ' subs</div>';
      html += '<div class="yt-leaderboard-views">' + formatNumber(entry.totalViews) + ' views</div>';
      html += '</div>';
      html += '</div>';
    }

    elements.leaderboardList.innerHTML = html;
  }

  // Session Management
  function startSession() {
    apiRequest('/users/session-start', 'POST', {}, function(err) {
      if (err) console.error('Error starting session', err);
    });

    setInterval(function() {
      apiRequest('/users/session-activity', 'POST', {}, function(err) {
        if (err) console.error('Error updating activity', err);
      });
    }, 30000); // Every 30 seconds
  }

  // Utility Functions
  function formatNumber(num) {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  }

  function formatDate(dateStr) {
    var date = new Date(dateStr);
    return date.toLocaleDateString();
  }

  function escapeHtml(text) {
    var div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // Handle page visibility for offline progress
  document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
      if (state.progressInterval) {
        clearInterval(state.progressInterval);
        state.progressInterval = null;
      }
      apiRequest('/users/session-end', 'POST', {}, function(err) {
        if (err) console.error('Error ending session', err);
      });
    } else {
      if (state.user) {
        loadUserData();
        if (state.activeVideo) {
          showVideoProgress(state.activeVideo.id);
        }
      }
    }
  });

  // Initialize
  document.addEventListener('DOMContentLoaded', init);

})();
