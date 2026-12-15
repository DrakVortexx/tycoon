// YouTube Studio Tycoon - ES5 Compatible

(function() {
  'use strict';

  var state = {
    token: null,
    user: null,
    currentScreen: 'auth',
    currentTab: 'dashboard',
    activeVideo: null,
    progressInterval: null,
    timerInterval: null
  };

  var API_BASE = window.location.hostname === 'localhost' ?
    'http://localhost:3000/api' :
    '/api';

  var elements = {};

  function init() {
    try {
      cacheElements();
      bindEvents();
      checkAuth();
    } catch (e) {
      console.error('Error initializing app:', e);
      // Fallback: show auth landing even if initialization fails
      var authLanding = document.getElementById('auth-landing');
      if (authLanding) {
        authLanding.classList.remove('hidden');
      }
    }
  }

  function cacheElements() {
    elements.authLanding = document.getElementById('auth-landing');
    elements.loginScreen = document.getElementById('login-screen');
    elements.registerScreen = document.getElementById('register-screen');
    elements.studioScreen = document.getElementById('studio-screen');
    elements.channelScreen = document.getElementById('channel-screen');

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

    elements.viewChannelBtn = document.getElementById('view-channel-btn');
    elements.logoutBtn = document.getElementById('logout-btn');
    elements.backToStudio = document.getElementById('back-to-studio');

    elements.navItems = document.querySelectorAll('.yt-nav-item');
    elements.tabs = document.querySelectorAll('.yt-studio-tab');

    elements.dashSubs = document.getElementById('dash-subs');
    elements.dashViews = document.getElementById('dash-views');
    elements.dashCurrency = document.getElementById('dash-currency');
    elements.latestVideo = document.getElementById('latest-video');
    elements.topVideos = document.getElementById('top-videos');
    elements.publishedVideos = document.getElementById('published-videos');
    elements.allVideos = document.getElementById('all-videos');

    elements.createVideoBtn = document.getElementById('create-video-btn');
    elements.createModal = document.getElementById('create-modal');
    elements.closeModal = document.getElementById('close-modal');
    elements.videoTitle = document.getElementById('video-title');
    elements.videoTopic = document.getElementById('video-topic');
    elements.videoDescription = document.getElementById('video-description');
    elements.planVideoBtn = document.getElementById('plan-video-btn');

    elements.settingsChannelName = document.getElementById('settings-channel-name');
    elements.settingsHandle = document.getElementById('settings-handle');
    elements.settingsDescription = document.getElementById('settings-description');
    elements.settingsPfp = document.getElementById('settings-pfp');
    elements.settingsBanner = document.getElementById('settings-banner');
    elements.saveSettingsBtn = document.getElementById('save-settings-btn');

    elements.studioProfilePic = document.getElementById('studio-profile-pic');
    elements.sidebarAvatar = document.getElementById('sidebar-avatar');
    elements.sidebarChannelName = document.getElementById('sidebar-channel-name');

    elements.channelBanner = document.getElementById('channel-banner');
    elements.bannerText = document.getElementById('banner-text');
    elements.channelPfpLarge = document.getElementById('channel-pfp-large');
    elements.channelDisplayName = document.getElementById('channel-display-name');
    elements.channelHandle = document.getElementById('channel-handle');
    elements.channelStats = document.getElementById('channel-stats');
    elements.channelDescription = document.getElementById('channel-description');
    elements.channelLinks = document.getElementById('channel-links');
    elements.featuredVideo = document.getElementById('featured-video');
    elements.channelVideos = document.getElementById('channel-videos');
  }

  function bindEvents() {
    if (elements.gotoLogin) elements.gotoLogin.addEventListener('click', showLoginScreen);
    if (elements.gotoRegister) elements.gotoRegister.addEventListener('click', showRegisterScreen);
    if (elements.backToLanding) elements.backToLanding.addEventListener('click', showAuthLanding);
    if (elements.backToLandingReg) elements.backToLandingReg.addEventListener('click', showAuthLanding);

    if (elements.loginBtn) elements.loginBtn.addEventListener('click', handleLogin);
    if (elements.registerBtn) elements.registerBtn.addEventListener('click', handleRegister);

    if (elements.viewChannelBtn) elements.viewChannelBtn.addEventListener('click', showChannelScreen);
    if (elements.logoutBtn) elements.logoutBtn.addEventListener('click', handleLogout);
    if (elements.backToStudio) elements.backToStudio.addEventListener('click', showStudioScreen);

    if (elements.createVideoBtn) {
      elements.createVideoBtn.addEventListener('click', function() {
        if (elements.createModal) elements.createModal.classList.remove('hidden');
      });
    }

    if (elements.closeModal) {
      elements.closeModal.addEventListener('click', function() {
        if (elements.createModal) elements.createModal.classList.add('hidden');
      });
    }

    if (elements.planVideoBtn) elements.planVideoBtn.addEventListener('click', handlePlanVideo);
    if (elements.saveSettingsBtn) elements.saveSettingsBtn.addEventListener('click', handleSaveSettings);

    if (elements.navItems) {
      var navItemsArray = Array.prototype.slice.call(elements.navItems);
      navItemsArray.forEach(function(item) {
        item.addEventListener('click', function(e) {
          e.preventDefault();
          var screen = this.getAttribute('data-screen');
          if (screen) switchTab(screen);
        });
      });
    }
  }

  function checkAuth() {
    var token = localStorage.getItem('yt_tycoon_token');
    var userStr = localStorage.getItem('yt_tycoon_user');

    if (token && userStr) {
      try {
        state.token = token;
        state.user = JSON.parse(userStr);
        console.log('Auto-login: Found stored credentials, logging in...');
        showStudioScreen();
        loadUserData();
      } catch (e) {
        console.error('Error parsing stored user data', e);
        localStorage.removeItem('yt_tycoon_token');
        localStorage.removeItem('yt_tycoon_user');
        showAuthLanding();
      }
    } else {
      console.log('No stored credentials found, showing auth landing');
      showAuthLanding();
    }
  }

  function showAuthLanding() {
    if (elements.authLanding) elements.authLanding.classList.remove('hidden');
    if (elements.loginScreen) elements.loginScreen.classList.add('hidden');
    if (elements.registerScreen) elements.registerScreen.classList.add('hidden');
    if (elements.studioScreen) elements.studioScreen.classList.add('hidden');
    if (elements.channelScreen) elements.channelScreen.classList.add('hidden');
  }

  function showLoginScreen() {
    if (elements.authLanding) elements.authLanding.classList.add('hidden');
    if (elements.loginScreen) elements.loginScreen.classList.remove('hidden');
    if (elements.registerScreen) elements.registerScreen.classList.add('hidden');
    if (elements.studioScreen) elements.studioScreen.classList.add('hidden');
    if (elements.channelScreen) elements.channelScreen.classList.add('hidden');
    hideLoginError();
  }

  function showRegisterScreen() {
    if (elements.authLanding) elements.authLanding.classList.add('hidden');
    if (elements.loginScreen) elements.loginScreen.classList.add('hidden');
    if (elements.registerScreen) elements.registerScreen.classList.remove('hidden');
    if (elements.studioScreen) elements.studioScreen.classList.add('hidden');
    if (elements.channelScreen) elements.channelScreen.classList.add('hidden');
    hideRegisterError();
  }

  function showStudioScreen() {
    if (elements.authLanding) elements.authLanding.classList.add('hidden');
    if (elements.loginScreen) elements.loginScreen.classList.add('hidden');
    if (elements.registerScreen) elements.registerScreen.classList.add('hidden');
    if (elements.studioScreen) elements.studioScreen.classList.remove('hidden');
    if (elements.channelScreen) elements.channelScreen.classList.add('hidden');
  }

  function showChannelScreen() {
    if (elements.studioScreen) elements.studioScreen.classList.add('hidden');
    if (elements.channelScreen) elements.channelScreen.classList.remove('hidden');
    loadChannelData();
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
        } else if (xhr.status === 0) {
          // Network error - server might not be running
          callback({ error: 'Server not available. Please make sure the backend server is running.' }, null);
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

  function handleLogin() {
    var email = elements.loginEmail.value.trim();
    var password = elements.loginPassword.value;

    if (!email || !password) {
      showLoginError('Please fill in all fields');
      return;
    }

    elements.loginBtn.disabled = true;
    elements.loginBtn.textContent = 'Signing in...';

    apiRequest('/auth/login', 'POST', {
      email: email,
      password: password
    }, function(err, response) {
      elements.loginBtn.disabled = false;
      elements.loginBtn.textContent = 'Next';

      if (err) {
        showLoginError(err.error || 'Login failed');
        return;
      }

      state.token = response.token;
      state.user = response.user;

      localStorage.setItem('yt_tycoon_token', state.token);
      localStorage.setItem('yt_tycoon_user', JSON.stringify(state.user));

      showStudioScreen();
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
    elements.registerBtn.textContent = 'Creating...';

    apiRequest('/auth/register', 'POST', {
      username: username,
      email: email,
      password: password,
      channelName: channelName
    }, function(err, response) {
      elements.registerBtn.disabled = false;
      elements.registerBtn.textContent = 'Create';

      if (err) {
        showRegisterError(err.error || 'Registration failed');
        return;
      }

      state.token = response.token;
      state.user = response.user;

      localStorage.setItem('yt_tycoon_token', state.token);
      localStorage.setItem('yt_tycoon_user', JSON.stringify(state.user));

      showStudioScreen();
      loadUserData();
    });
  }

  function handleLogout() {
    if (state.progressInterval) {
      clearInterval(state.progressInterval);
      state.progressInterval = null;
    }
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }

    apiRequest('/auth/logout', 'POST', { userId: state.user.id }, function() {});

    localStorage.removeItem('yt_tycoon_token');
    localStorage.removeItem('yt_tycoon_user');

    state.token = null;
    state.user = null;
    state.activeVideo = null;

    showAuthLanding();
  }

  function switchTab(tabName) {
    state.currentTab = tabName;

    var navItemsArray = Array.prototype.slice.call(elements.navItems);
    navItemsArray.forEach(function(item) {
      if (item.getAttribute('data-screen') === tabName) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    var tabsArray = Array.prototype.slice.call(elements.tabs);
    tabsArray.forEach(function(tab) {
      if (tab.id === tabName + '-tab') {
        tab.classList.add('active');
      } else {
        tab.classList.remove('active');
      }
    });

    if (tabName === 'settings') {
      loadSettings();
    }
    if (tabName === 'monetization') {
      loadMonetizationStatus();
    }
  }

  function loadUserData() {
    apiRequest('/users/stats', 'GET', null, function(err, response) {
      if (err) {
        console.error('Error loading stats', err);
        // Show user-friendly error message
        var dashboard = document.getElementById('dashboard-tab');
        if (dashboard) {
          dashboard.innerHTML = '<div class="yt-card"><h2 class="yt-card-title">Connection Error</h2><p class="yt-empty-state">Unable to connect to server. Please make sure the server is running and configured.</p></div>';
        }
        return;
      }

      state.user = response.user;
      updateStudioHeader();
      updateAnalytics(response.user);
      renderVideos(response.videos);
      checkAutoProgress(response.videos);
    });
  }

  function updateStudioHeader() {
    var pfpUrl = state.user.profile_picture_url || '';
    var displayName = state.user.display_name || state.user.channel_name || state.user.username;

    if (pfpUrl) {
      elements.studioProfilePic.style.backgroundImage = 'url(' + pfpUrl + ')';
      elements.studioProfilePic.style.backgroundSize = 'cover';
      elements.sidebarAvatar.style.backgroundImage = 'url(' + pfpUrl + ')';
      elements.sidebarAvatar.style.backgroundSize = 'cover';
    }

    elements.sidebarChannelName.textContent = displayName;
  }

  function updateAnalytics(user) {
    elements.dashSubs.textContent = formatNumber(user.subscribers);
    elements.dashViews.textContent = formatNumber(user.totalViews);
    elements.dashCurrency.textContent = '$' + user.currency.toFixed(2);

    // Update achievement based on subscribers
    updateAchievement(user.subscribers);

    // Update summary (simulated data based on total views)
    updateSummary(user.totalViews, user.currency, user.watchHours || 0);
  }

  function updateAchievement(subscribers) {
    var title = document.getElementById('achievement-title');
    var desc = document.getElementById('achievement-desc');

    if (subscribers >= 10000) {
      title.textContent = '10K Subscribers!';
      desc.textContent = 'Amazing milestone! Keep growing your channel.';
    } else if (subscribers >= 5000) {
      title.textContent = '5K Subscribers!';
      desc.textContent = 'You\'re building a great community!';
    } else if (subscribers >= 2000) {
      title.textContent = '2K Subscribers!';
      desc.textContent = 'Your channel is growing fast!';
    } else if (subscribers >= 1000) {
      title.textContent = '1K Subscribers!';
      desc.textContent = 'Congratulations on your first 1000 subscribers!';
    } else if (subscribers >= 100) {
      title.textContent = '100 Subscribers!';
      desc.textContent = 'Great start! Keep creating content.';
    } else if (subscribers >= 10) {
      title.textContent = 'First 10 Subscribers!';
      desc.textContent = 'You\'re on your way to success!';
    } else {
      title.textContent = 'Welcome!';
      desc.textContent = 'Start your YouTube journey by creating your first video.';
    }
  }

  function updateSummary(totalViews, currency, watchHours) {
    var summaryViews = document.getElementById('summary-views');
    var summaryWatchTime = document.getElementById('summary-watchtime');
    var summaryRevenue = document.getElementById('summary-revenue');

    // Simulate last 28 days data (roughly 1/3 of total for new channels)
    var last28DaysViews = Math.floor(totalViews * 0.33);
    var last28DaysWatchTime = (watchHours || 0) * 0.33;
    var last28DaysRevenue = currency * 0.33;

    summaryViews.textContent = formatNumber(last28DaysViews);
    summaryWatchTime.textContent = formatNumber(last28DaysWatchTime);
    summaryRevenue.textContent = '$' + last28DaysRevenue.toFixed(2);
  }

  function renderVideos(videos) {
    if (!videos || videos.length === 0) {
      elements.latestVideo.innerHTML = '<p class="yt-empty-state">No videos yet. Create your first video!</p>';
      elements.topVideos.innerHTML = '<p class="yt-empty-state">No videos yet</p>';
      elements.publishedVideos.innerHTML = '<p class="yt-empty-state">No videos yet</p>';
      elements.allVideos.innerHTML = '<p class="yt-empty-state">No videos yet. Create your first video!</p>';
      return;
    }

    var publishedVideos = videos.filter(function(v) { return v.status === 'published'; });
    var inProgressVideos = videos.filter(function(v) { return v.status !== 'published'; });

    elements.latestVideo.innerHTML = renderVideoItem(publishedVideos[0] || inProgressVideos[0]);
    elements.topVideos.innerHTML = publishedVideos.slice(0, 5).map(renderVideoItem).join('');
    elements.publishedVideos.innerHTML = publishedVideos.map(renderVideoItem).join('');
    elements.allVideos.innerHTML = videos.map(renderVideoItem).join('');
  }

  function renderVideoItem(video) {
    if (!video) return '<p class="yt-empty-state">No videos</p>';

    var html = '<div class="yt-video-item" data-video-id="' + video.id + '">' +
      '<div class="yt-video-thumbnail"></div>' +
      '<div class="yt-video-info">' +
      '<div class="yt-video-title">' + escapeHtml(video.title) + '</div>' +
      '<div class="yt-video-meta">' + formatNumber(video.views) + ' views • ' + formatDate(video.createdAt) + '</div>' +
      '<span class="yt-video-status status-' + video.status + '">' + video.status + '</span>';

    if (video.status !== 'published' && video.status !== 'planning') {
      html += '<div class="yt-video-timer" data-video-id="' + video.id + '">Checking...</div>';
      html += '<div class="yt-progress-bar"><div class="yt-progress-fill" data-video-id="' + video.id + '" style="width: 0%"></div></div>';
    }

    html += '</div></div>';
    return html;
  }

  function checkAutoProgress(videos) {
    for (var i = 0; i < videos.length; i++) {
      if (videos[i].status !== 'published' && videos[i].status !== 'planning') {
        checkAndAutoProgress(videos[i].id);
        updateVideoProgress(videos[i].id);
      }
    }

    if (state.timerInterval) {
      clearInterval(state.timerInterval);
    }

    state.timerInterval = setInterval(function() {
      loadUserData();
      simulateViewGrowth(); // Simulate gradual view growth
    }, 10000); // Check every 10 seconds
  }

  function simulateViewGrowth() {
    apiRequest('/videos/simulate-growth', 'POST', {}, function(err, response) {
      if (err) return;
      // Silently update - don't need to alert user
    });
  }

  function updateVideoProgress(videoId) {
    apiRequest('/videos/' + videoId + '/progress', 'GET', null, function(err, response) {
      if (err) return;

      var timerEl = document.querySelector('.yt-video-timer[data-video-id="' + videoId + '"]');
      var progressEl = document.querySelector('.yt-progress-fill[data-video-id="' + videoId + '"]');

      if (timerEl && progressEl) {
        if (response.remainingMinutes !== undefined) {
          timerEl.textContent = response.remainingMinutes + ' min remaining';
        } else if (response.isComplete) {
          timerEl.textContent = 'Completing...';
        }
        progressEl.style.width = response.progress + '%';
      }
    });
  }

  function checkAndAutoProgress(videoId) {
    apiRequest('/videos/' + videoId + '/progress', 'GET', null, function(err, response) {
      if (err) return;

      if (response.isComplete && response.nextPhase) {
        autoAdvancePhase(videoId, response.nextPhase);
      }
    });
  }

  function autoAdvancePhase(videoId, nextPhase) {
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

    apiRequest(endpoint, 'POST', {}, function(err, response) {
      if (err) {
        console.error('Error auto-advancing phase:', err);
        return;
      }
      // Reload data after auto-advancing
      loadUserData();
    });
  }

  function handlePlanVideo() {
    var title = elements.videoTitle.value.trim();
    var topic = elements.videoTopic.value;
    var description = elements.videoDescription.value.trim();

    if (!title) {
      alert('Please enter a video title');
      return;
    }

    elements.planVideoBtn.disabled = true;
    elements.planVideoBtn.textContent = 'Creating...';

    apiRequest('/videos', 'POST', {
      title: title,
      topic: topic,
      description: description
    }, function(err, response) {
      elements.planVideoBtn.disabled = false;
      elements.planVideoBtn.textContent = 'Create video';

      if (err) {
        alert('Error creating video: ' + (err.error || 'Unknown error'));
        return;
      }

      elements.createModal.classList.add('hidden');
      elements.videoTitle.value = '';
      elements.videoTopic.value = '';
      elements.videoDescription.value = '';

      // Auto-start recording phase
      var videoId = response.video.id;
      apiRequest('/videos/' + videoId + '/start-recording', 'POST', {}, function(err) {
        if (err) {
          console.error('Error auto-starting recording:', err);
        }
        loadUserData();
      });
    });
  }

  function loadSettings() {
    elements.settingsChannelName.value = state.user.channel_name || '';
    elements.settingsHandle.value = state.user.handle || '';
    elements.settingsDescription.value = state.user.description || '';
    elements.settingsPfp.value = state.user.profile_picture_url || '';
    elements.settingsBanner.value = state.user.banner_url || '';
  }

  function handleSaveSettings() {
    var settings = {
      channel_name: elements.settingsChannelName.value.trim(),
      handle: elements.settingsHandle.value.trim(),
      description: elements.settingsDescription.value.trim(),
      profile_picture_url: elements.settingsPfp.value.trim(),
      banner_url: elements.settingsBanner.value.trim()
    };

    elements.saveSettingsBtn.disabled = true;
    elements.saveSettingsBtn.textContent = 'Saving...';

    apiRequest('/users/settings', 'POST', settings, function(err, response) {
      elements.saveSettingsBtn.disabled = false;
      elements.saveSettingsBtn.textContent = 'Save';

      if (err) {
        alert('Error saving settings: ' + (err.error || 'Unknown error'));
        return;
      }

      state.user = response.user;
      localStorage.setItem('yt_tycoon_user', JSON.stringify(state.user));
      updateStudioHeader();
      alert('Settings saved!');
    });
  }

  function loadChannelData() {
    var user = state.user;
    var displayName = user.display_name || user.channel_name || user.username;
    var handle = user.handle || '@' + user.username;
    var bannerText = user.description || 'Welcome to my channel!';

    if (user.banner_url) {
      elements.channelBanner.style.backgroundImage = 'url(' + user.banner_url + ')';
      elements.channelBanner.style.backgroundSize = 'cover';
      elements.bannerText.style.display = 'none';
    } else {
      elements.channelBanner.style.background = '#0f0f0f';
      elements.bannerText.textContent = bannerText;
      elements.bannerText.style.display = 'block';
    }

    if (user.profile_picture_url) {
      elements.channelPfpLarge.style.backgroundImage = 'url(' + user.profile_picture_url + ')';
      elements.channelPfpLarge.style.backgroundSize = 'cover';
    }

    elements.channelDisplayName.textContent = displayName;
    elements.channelHandle.textContent = handle;
    elements.channelStats.textContent = formatNumber(user.subscribers) + ' subscribers • ' + formatNumber(user.totalViews) + ' views';
    elements.channelDescription.textContent = user.description || '';

    apiRequest('/videos', 'GET', null, function(err, response) {
      if (err) return;

      var publishedVideos = response.videos.filter(function(v) { return v.status === 'published'; });

      if (publishedVideos.length > 0) {
        elements.featuredVideo.innerHTML = renderChannelVideo(publishedVideos[0], true);
      }

      elements.channelVideos.innerHTML = publishedVideos.map(function(v) {
        return renderChannelVideo(v, false);
      }).join('');
    });
  }

  function renderChannelVideo(video, isFeatured) {
    if (isFeatured) {
      return '<div class="yt-video-item" style="background: none; padding: 0;">' +
        '<div class="yt-video-thumbnail" style="width: 100%; height: 360px; border-radius: 0;"></div>' +
        '<div class="yt-video-info" style="padding: 16px;">' +
        '<div class="yt-video-title" style="font-size: 18px;">' + escapeHtml(video.title) + '</div>' +
        '<div class="yt-video-meta">' + formatNumber(video.views) + ' views • ' + formatDate(video.publishedAt) + '</div>' +
        '</div></div>';
    }

    return '<div class="yt-video-item">' +
      '<div class="yt-video-thumbnail"></div>' +
      '<div class="yt-video-info">' +
      '<div class="yt-video-title">' + escapeHtml(video.title) + '</div>' +
      '<div class="yt-video-meta">' + formatNumber(video.views) + ' views • ' + formatDate(video.publishedAt) + '</div>' +
      '</div></div>';
  }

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

  function loadMonetizationStatus() {
    apiRequest('/users/monetization-status', 'GET', null, function(err, response) {
      if (err) {
        console.error('Error loading monetization status', err);
        return;
      }

      updateMonetizationUI(response);
    });
  }

  function updateMonetizationUI(data) {
    var statusContent = document.getElementById('monetization-status-content');
    var subsIcon = document.getElementById('req-subs-icon');
    var hoursIcon = document.getElementById('req-hours-icon');
    var subsStatus = document.getElementById('req-subs-status');
    var hoursStatus = document.getElementById('req-hours-status');

    // Update requirement icons
    subsIcon.textContent = data.subscribers >= 1000 ? '✅' : '⬜';
    hoursIcon.textContent = data.watchHours >= 4000 ? '✅' : '⬜';

    // Update requirement status text
    subsStatus.textContent = formatNumber(data.subscribers) + ' / 1,000';
    hoursStatus.textContent = data.watchHours.toFixed(1) + ' / 4,000 hours';

    // Update status content
    var statusHtml = '';
    var statusClass = '';

    switch (data.monetizationStatus) {
      case 'none':
        statusClass = 'status-none';
        if (data.isEligible) {
          statusHtml = '<div class="yt-monetization-status">' +
            '<span class="yt-status-badge status-eligible">Eligible</span>' +
            '<p class="yt-status-text">You meet all requirements! Apply now to start earning.</p>' +
            '<button id="apply-monetization-btn" class="yt-apply-btn">Apply for Monetization</button>' +
            '</div>';
        } else {
          statusHtml = '<div class="yt-monetization-status">' +
            '<span class="yt-status-badge status-none">Not Eligible</span>' +
            '<p class="yt-status-text">You need ' + formatNumber(data.subscribersNeeded) + ' more subscribers and ' + data.watchHoursNeeded.toFixed(1) + ' more watch hours to apply.</p>' +
            '</div>';
        }
        break;
      case 'pending':
        statusClass = 'status-pending';
        statusHtml = '<div class="yt-monetization-status">' +
          '<span class="yt-status-badge status-pending">Pending Review</span>' +
          '<p class="yt-status-text">Your application is under review. This typically takes 24 hours.</p>' +
          '</div>';
        break;
      case 'approved':
        statusClass = 'status-approved';
        statusHtml = '<div class="yt-monetization-status">' +
          '<span class="yt-status-badge status-approved">Monetized</span>' +
          '<p class="yt-status-text">Congratulations! Your channel is monetized. You\'ll earn revenue from your videos.</p>' +
          '</div>';
        break;
      case 'rejected':
        statusClass = 'status-rejected';
        statusHtml = '<div class="yt-monetization-status">' +
          '<span class="yt-status-badge status-rejected">Rejected</span>' +
          '<p class="yt-status-text">Your application was rejected. Please improve your channel and try again later.</p>' +
          '</div>';
        break;
    }

    statusContent.innerHTML = statusHtml;

    // Bind apply button event
    var applyBtn = document.getElementById('apply-monetization-btn');
    if (applyBtn) {
      applyBtn.addEventListener('click', handleApplyMonetization);
    }
  }

  function handleApplyMonetization() {
    apiRequest('/users/monetization-apply', 'POST', {}, function(err, response) {
      if (err) {
        alert('Error applying: ' + (err.error || 'Unknown error'));
        return;
      }
      alert(response.message);
      loadMonetizationStatus();
    });
  }

  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    // DOM is already ready
    init();
  }
})();
