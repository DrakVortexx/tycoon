"use strict";

__legacyRequire("core-js/modules/es.symbol.iterator.js");
__legacyRequire("core-js/modules/es.object.define-property.js");
__legacyRequire("core-js/modules/es.object.get-prototype-of.js");
__legacyRequire("core-js/modules/es.object.set-prototype-of.js");
__legacyRequire("core-js/modules/es.symbol.js");
__legacyRequire("core-js/modules/es.symbol.description.js");
__legacyRequire("core-js/modules/es.array.concat.js");
__legacyRequire("core-js/modules/es.array.filter.js");
__legacyRequire("core-js/modules/es.array.find.js");
__legacyRequire("core-js/modules/es.array.from.js");
__legacyRequire("core-js/modules/es.array.iterator.js");
__legacyRequire("core-js/modules/es.array.map.js");
__legacyRequire("core-js/modules/es.array.reduce.js");
__legacyRequire("core-js/modules/es.array.slice.js");
__legacyRequire("core-js/modules/es.array.sort.js");
__legacyRequire("core-js/modules/es.array-buffer.slice.js");
__legacyRequire("core-js/modules/es.object.keys.js");
__legacyRequire("core-js/modules/es.object.to-string.js");
__legacyRequire("core-js/modules/es.promise.js");
__legacyRequire("core-js/modules/es.regexp.exec.js");
__legacyRequire("core-js/modules/es.regexp.to-string.js");
__legacyRequire("core-js/modules/es.string.iterator.js");
__legacyRequire("core-js/modules/es.string.pad-start.js");
__legacyRequire("core-js/modules/es.string.replace.js");
__legacyRequire("core-js/modules/es.string.starts-with.js");
__legacyRequire("core-js/modules/es.string.trim.js");
__legacyRequire("core-js/modules/es.typed-array.uint8-array.js");
__legacyRequire("core-js/modules/es.typed-array.copy-within.js");
__legacyRequire("core-js/modules/es.typed-array.every.js");
__legacyRequire("core-js/modules/es.typed-array.fill.js");
__legacyRequire("core-js/modules/es.typed-array.filter.js");
__legacyRequire("core-js/modules/es.typed-array.find.js");
__legacyRequire("core-js/modules/es.typed-array.find-index.js");
__legacyRequire("core-js/modules/es.typed-array.for-each.js");
__legacyRequire("core-js/modules/es.typed-array.includes.js");
__legacyRequire("core-js/modules/es.typed-array.index-of.js");
__legacyRequire("core-js/modules/es.typed-array.iterator.js");
__legacyRequire("core-js/modules/es.typed-array.join.js");
__legacyRequire("core-js/modules/es.typed-array.last-index-of.js");
__legacyRequire("core-js/modules/es.typed-array.map.js");
__legacyRequire("core-js/modules/es.typed-array.reduce.js");
__legacyRequire("core-js/modules/es.typed-array.reduce-right.js");
__legacyRequire("core-js/modules/es.typed-array.reverse.js");
__legacyRequire("core-js/modules/es.typed-array.set.js");
__legacyRequire("core-js/modules/es.typed-array.slice.js");
__legacyRequire("core-js/modules/es.typed-array.some.js");
__legacyRequire("core-js/modules/es.typed-array.sort.js");
__legacyRequire("core-js/modules/es.typed-array.to-locale-string.js");
__legacyRequire("core-js/modules/es.typed-array.to-string.js");
__legacyRequire("core-js/modules/web.dom-collections.for-each.js");
__legacyRequire("core-js/modules/web.dom-collections.iterator.js");
__legacyRequire("core-js/modules/web.url.js");
__legacyRequire("core-js/modules/web.url.to-json.js");
__legacyRequire("core-js/modules/web.url-search-params.js");
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
var currentUser = null;
function showAuthModal() {
  document.getElementById("authModal").style.display = "flex";
}
function closeAuthModal() {
  document.getElementById("authModal").style.display = "none";
}
function showLoginForm() {
  document.getElementById("loginForm").style.display = "block";
  document.getElementById("registerForm").style.display = "none";
}
function showRegisterForm() {
  document.getElementById("loginForm").style.display = "none";
  document.getElementById("registerForm").style.display = "block";
}
function hashPassword(_x) {
  return _hashPassword.apply(this, arguments);
}
function _hashPassword() {
  _hashPassword = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(password) {
    var encoder, data, hashBuffer, hashArray;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.n) {
        case 0:
          encoder = new TextEncoder();
          data = encoder.encode(password);
          _context6.n = 1;
          return crypto.subtle.digest("SHA-256", data);
        case 1:
          hashBuffer = _context6.v;
          hashArray = Array.from(new Uint8Array(hashBuffer));
          return _context6.a(2, hashArray.map(function (b) {
            return b.toString(16).padStart(2, "0");
          }).join(""));
      }
    }, _callee6);
  }));
  return _hashPassword.apply(this, arguments);
}
function register() {
  return _register.apply(this, arguments);
}
function _register() {
  _register = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7() {
    var username, email, password, confirmPassword, passwordHash, response, result, _t;
    return _regenerator().w(function (_context7) {
      while (1) switch (_context7.p = _context7.n) {
        case 0:
          username = document.getElementById("registerUsername").value.trim();
          email = document.getElementById("registerEmail").value.trim();
          password = document.getElementById("registerPassword").value;
          confirmPassword = document.getElementById("registerConfirmPassword").value;
          if (username) {
            _context7.n = 1;
            break;
          }
          toast("Enter a username.");
          return _context7.a(2);
        case 1:
          if (password) {
            _context7.n = 2;
            break;
          }
          toast("Enter a password.");
          return _context7.a(2);
        case 2:
          if (!(password !== confirmPassword)) {
            _context7.n = 3;
            break;
          }
          toast("Passwords do not match.");
          return _context7.a(2);
        case 3:
          if (!(password.length < 6)) {
            _context7.n = 4;
            break;
          }
          toast("Password must be at least 6 characters.");
          return _context7.a(2);
        case 4:
          _context7.p = 4;
          _context7.n = 5;
          return hashPassword(password);
        case 5:
          passwordHash = _context7.v;
          _context7.n = 6;
          return fetch("/api/auth/register", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              username: username,
              email: email || null,
              password_hash: passwordHash
            })
          });
        case 6:
          response = _context7.v;
          _context7.n = 7;
          return response.json();
        case 7:
          result = _context7.v;
          if (response.ok) {
            _context7.n = 8;
            break;
          }
          if (result.error === "Username or email already exists") {
            toast("Username already exists.");
          } else {
            console.error("Register error", result);
            toast("Registration failed.");
          }
          return _context7.a(2);
        case 8:
          currentUser = result.data;
          localStorage.setItem("youtube_sim_user_id", currentUser.id);
          updateAuthUI();
          closeAuthModal();
          toast("Account created! Welcome, " + username + "!");
          _context7.n = 9;
          return loadGame();
        case 9:
          render();
          _context7.n = 11;
          break;
        case 10:
          _context7.p = 10;
          _t = _context7.v;
          console.error("Register error", _t);
          toast("Registration failed.");
        case 11:
          return _context7.a(2);
      }
    }, _callee7, null, [[4, 10]]);
  }));
  return _register.apply(this, arguments);
}
function login() {
  return _login.apply(this, arguments);
}
function _login() {
  _login = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8() {
    var username, password, passwordHash, response, result, _t2;
    return _regenerator().w(function (_context8) {
      while (1) switch (_context8.p = _context8.n) {
        case 0:
          username = document.getElementById("loginUsername").value.trim();
          password = document.getElementById("loginPassword").value;
          if (!(!username || !password)) {
            _context8.n = 1;
            break;
          }
          toast("Enter username and password.");
          return _context8.a(2);
        case 1:
          _context8.p = 1;
          _context8.n = 2;
          return hashPassword(password);
        case 2:
          passwordHash = _context8.v;
          _context8.n = 3;
          return fetch("/api/auth/login", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              username: username,
              password_hash: passwordHash
            })
          });
        case 3:
          response = _context8.v;
          _context8.n = 4;
          return response.json();
        case 4:
          result = _context8.v;
          if (response.ok) {
            _context8.n = 5;
            break;
          }
          toast("Invalid username or password.");
          return _context8.a(2);
        case 5:
          currentUser = result.data;
          localStorage.setItem("youtube_sim_user_id", currentUser.id);
          updateAuthUI();
          closeAuthModal();
          toast("Welcome back, " + username + "!");
          _context8.n = 6;
          return loadGame();
        case 6:
          render();
          _context8.n = 8;
          break;
        case 7:
          _context8.p = 7;
          _t2 = _context8.v;
          console.error("Login error", _t2);
          toast("Login failed.");
        case 8:
          return _context8.a(2);
      }
    }, _callee8, null, [[1, 7]]);
  }));
  return _login.apply(this, arguments);
}
function logout() {
  currentUser = null;
  localStorage.removeItem("youtube_sim_user_id");
  updateAuthUI();
  toast("Logged out.");
  game = newGame();
  render();
}
function updateAuthUI() {
  var userStatus = document.getElementById("userStatus");
  if (currentUser) {
    userStatus.textContent = "ðŸ‘¤ " + currentUser.username;
    userStatus.style.color = "#2ba640";
    userStatus.onclick = function () {
      if (confirm("Logout from your account?")) {
        logout();
      }
    };
  } else {
    userStatus.textContent = "ðŸ‘¤ Guest";
    userStatus.style.color = "#909090";
    userStatus.onclick = showAuthModal;
  }
}
function newGame() {
  return {
    channel: "My Channel",
    handle: "@mychannel",
    description: "",
    keywords: "",
    avatar: "",
    banner: "",
    day: 1,
    subs: 0,
    videos: [],
    money: 0,
    totalEarned: 0,
    energy: 100,
    xp: 0,
    level: 1,
    upgrades: {
      pc: 0,
      mic: 0,
      edit: 0,
      camera: 0
    },
    monetized: false,
    shortsViews: 0,
    sponsors: [],
    history: [0],
    feed: ["Welcome! Your brand-new channel starts with zero subscribers."],
    lastDayTick: Date.now(),
    nextSponsorAt: 500
  };
}
var game;
var upgrades = [{
  id: "pc",
  name: "Gaming PC",
  icon: "ðŸ–¥ï¸",
  desc: "Improves video production quality.",
  cost: 350,
  levels: ["Starter PC", "Gaming PC", "Creator PC", "Studio PC"]
}, {
  id: "mic",
  name: "Microphone",
  icon: "ðŸŽ™ï¸",
  desc: "Improves audio and subscriber conversion.",
  cost: 180,
  levels: ["Built-in mic", "USB mic", "Studio mic", "Broadcast mic"]
}, {
  id: "edit",
  name: "Editing software",
  icon: "âœ‚ï¸",
  desc: "Improves the performance of every upload.",
  cost: 250,
  levels: ["Basic", "Advanced", "Professional", "Hollywood-level"]
}, {
  id: "camera",
  name: "Camera & lighting",
  icon: "ðŸ“·",
  desc: "Improves long-form production.",
  cost: 300,
  levels: ["No camera", "Webcam", "Creator camera", "Full studio"]
}];
var achievements = [{
  icon: "ðŸŽ¬",
  name: "First Upload",
  desc: "Publish your first video.",
  check: function check() {
    return game.videos.length >= 1;
  }
}, {
  icon: "ðŸ“¹",
  name: "Consistency",
  desc: "Publish 10 videos.",
  check: function check() {
    return game.videos.length >= 10;
  }
}, {
  icon: "ðŸ‘¥",
  name: "First 100",
  desc: "Reach 100 subscribers.",
  check: function check() {
    return game.subs >= 100;
  }
}, {
  icon: "ðŸŒŸ",
  name: "Rising Creator",
  desc: "Reach 1,000 subscribers.",
  check: function check() {
    return game.subs >= 1000;
  }
}, {
  icon: "ðŸš€",
  name: "Five Digits",
  desc: "Reach 10,000 subscribers.",
  check: function check() {
    return game.subs >= 10000;
  }
}, {
  icon: "ðŸ”¥",
  name: "Viral Video",
  desc: "Get 100,000 views on one video.",
  check: function check() {
    return game.videos.some(function (v) {
      return v.views >= 100000;
    });
  }
}, {
  icon: "ðŸ’Ž",
  name: "One Million",
  desc: "Reach one million total views.",
  check: function check() {
    return totalViews() >= 1000000;
  }
}, {
  icon: "ðŸ’µ",
  name: "First Earnings",
  desc: "Earn $100.",
  check: function check() {
    return game.totalEarned >= 100;
  }
}, {
  icon: "ðŸ¤",
  name: "Brand Deal",
  desc: "Accept a sponsorship.",
  check: function check() {
    return game.sponsors.some(function (s) {
      return s.accepted;
    });
  }
}, {
  icon: "ðŸ¦",
  name: "Monetized",
  desc: "Unlock monetization.",
  check: function check() {
    return game.monetized;
  }
}];
function loadGame() {
  return _loadGame.apply(this, arguments);
}
function _loadGame() {
  _loadGame = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9() {
    var encryptedData,
      response,
      result,
      parsed,
      _game$energy,
      saved,
      data,
      _game$energy2,
      _args9 = arguments,
      _t3;
    return _regenerator().w(function (_context9) {
      while (1) switch (_context9.p = _context9.n) {
        case 0:
          encryptedData = _args9.length > 0 && _args9[0] !== undefined ? _args9[0] : null;
          _context9.p = 1;
          if (!currentUser) {
            _context9.n = 4;
            break;
          }
          _context9.n = 2;
          return fetch("/api/game/save?user_id=".concat(currentUser.id));
        case 2:
          response = _context9.v;
          _context9.n = 3;
          return response.json();
        case 3:
          result = _context9.v;
          if (!result.data) {
            _context9.n = 4;
            break;
          }
          parsed = JSON.parse(result.data);
          if (!(parsed && Array.isArray(parsed.videos) && parsed.upgrades)) {
            _context9.n = 4;
            break;
          }
          game = parsed;
          game.channel = game.channel || "My Channel";
          game.handle = game.handle || "@mychannel";
          game.description = game.description || "";
          game.keywords = game.keywords || "";
          game.avatar = game.avatar || "";
          game.banner = game.banner || "";
          game.energy = Math.min(100, Math.max(0, (_game$energy = game.energy) !== null && _game$energy !== void 0 ? _game$energy : 100));
          game.history = game.history || [game.subs || 0];
          game.feed = game.feed || [];
          game.sponsors = game.sponsors || [];
          game.lastDayTick = game.lastDayTick || Date.now();
          game.nextSponsorAt = game.nextSponsorAt || 500;
          return _context9.a(2);
        case 4:
          saved = encryptedData || localStorage.getItem("youtube_simulator_zero_v1");
          if (saved) {
            data = JSON.parse(saved);
            if (data && Array.isArray(data.videos) && data.upgrades) {
              game = data;
              game.channel = game.channel || "My Channel";
              game.handle = game.handle || "@mychannel";
              game.description = game.description || "";
              game.keywords = game.keywords || "";
              game.avatar = game.avatar || "";
              game.banner = game.banner || "";
              game.energy = Math.min(100, Math.max(0, (_game$energy2 = game.energy) !== null && _game$energy2 !== void 0 ? _game$energy2 : 100));
              game.history = game.history || [game.subs || 0];
              game.feed = game.feed || [];
              game.sponsors = game.sponsors || [];
              game.lastDayTick = game.lastDayTick || Date.now();
              game.nextSponsorAt = game.nextSponsorAt || 500;
            }
          }
          _context9.n = 6;
          break;
        case 5:
          _context9.p = 5;
          _t3 = _context9.v;
          console.warn("Could not load save", _t3);
        case 6:
          if (!game) game = newGame();
        case 7:
          return _context9.a(2);
      }
    }, _callee9, null, [[1, 5]]);
  }));
  return _loadGame.apply(this, arguments);
}
function saveGame() {
  return _saveGame.apply(this, arguments);
}
function _saveGame() {
  _saveGame = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0() {
    var message,
      response,
      _args0 = arguments,
      _t4;
    return _regenerator().w(function (_context0) {
      while (1) switch (_context0.p = _context0.n) {
        case 0:
          message = _args0.length > 0 && _args0[0] !== undefined ? _args0[0] : false;
          _context0.p = 1;
          if (!currentUser) {
            _context0.n = 4;
            break;
          }
          _context0.n = 2;
          return fetch("/api/game/save", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              user_id: currentUser.id,
              game_data: JSON.stringify(game)
            })
          });
        case 2:
          response = _context0.v;
          if (response.ok) {
            _context0.n = 3;
            break;
          }
          throw new Error("Save failed");
        case 3:
          _context0.n = 5;
          break;
        case 4:
          localStorage.setItem("youtube_simulator_zero_v1", JSON.stringify(game));
        case 5:
          if (message) toast("Game saved! ðŸ’¾");
          _context0.n = 7;
          break;
        case 6:
          _context0.p = 6;
          _t4 = _context0.v;
          console.error("Save error", _t4);
          toast("Could not save game.");
        case 7:
          return _context0.a(2);
      }
    }, _callee0, null, [[1, 6]]);
  }));
  return _saveGame.apply(this, arguments);
}
function exportSave() {
  return _exportSave.apply(this, arguments);
}
function _exportSave() {
  _exportSave = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1() {
    var data, blob, url, a, _t5;
    return _regenerator().w(function (_context1) {
      while (1) switch (_context1.p = _context1.n) {
        case 0:
          _context1.p = 0;
          _context1.n = 1;
          return saveGame();
        case 1:
          data = JSON.stringify(game);
          blob = new Blob([data], {
            type: "application/json"
          });
          url = URL.createObjectURL(blob);
          a = document.createElement("a");
          a.href = url;
          a.download = "youtube_simulator_save_" + new Date().toISOString().slice(0, 10) + ".json";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
          toast("Save exported! ðŸ’¾");
          _context1.n = 3;
          break;
        case 2:
          _context1.p = 2;
          _t5 = _context1.v;
          console.error("Export error", _t5);
          toast("Could not export save.");
        case 3:
          return _context1.a(2);
      }
    }, _callee1, null, [[0, 2]]);
  }));
  return _exportSave.apply(this, arguments);
}
function importSave(_x2) {
  return _importSave.apply(this, arguments);
}
function _importSave() {
  _importSave = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10(event) {
    var file, text, data, _game$energy3, _t6;
    return _regenerator().w(function (_context10) {
      while (1) switch (_context10.p = _context10.n) {
        case 0:
          file = event.target.files[0];
          if (file) {
            _context10.n = 1;
            break;
          }
          return _context10.a(2);
        case 1:
          event.target.value = "";
          _context10.p = 2;
          _context10.n = 3;
          return file.text();
        case 3:
          text = _context10.v;
          data = JSON.parse(text);
          if (!(data && Array.isArray(data.videos) && data.upgrades)) {
            _context10.n = 5;
            break;
          }
          game = data;
          game.channel = game.channel || "My Channel";
          game.handle = game.handle || "@mychannel";
          game.description = game.description || "";
          game.keywords = game.keywords || "";
          game.avatar = game.avatar || "";
          game.banner = game.banner || "";
          game.energy = Math.min(100, Math.max(0, (_game$energy3 = game.energy) !== null && _game$energy3 !== void 0 ? _game$energy3 : 100));
          game.history = game.history || [game.subs || 0];
          game.feed = game.feed || [];
          game.sponsors = game.sponsors || [];
          game.lastDayTick = game.lastDayTick || Date.now();
          game.nextSponsorAt = game.nextSponsorAt || 500;
          _context10.n = 4;
          return saveGame();
        case 4:
          render();
          toast("Save imported! ðŸ“¥");
          _context10.n = 6;
          break;
        case 5:
          alert("Invalid save file format.");
        case 6:
          _context10.n = 8;
          break;
        case 7:
          _context10.p = 7;
          _t6 = _context10.v;
          console.error("Import error", _t6);
          alert("Could not import save file. Make sure it's a valid JSON save.");
        case 8:
          return _context10.a(2);
      }
    }, _callee10, null, [[2, 7]]);
  }));
  return _importSave.apply(this, arguments);
}
function resetSave() {
  return _resetSave.apply(this, arguments);
}
function _resetSave() {
  _resetSave = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11() {
    var _t7;
    return _regenerator().w(function (_context11) {
      while (1) switch (_context11.p = _context11.n) {
        case 0:
          if (confirm("Are you sure you want to delete your save? This cannot be undone.")) {
            _context11.n = 1;
            break;
          }
          return _context11.a(2);
        case 1:
          _context11.p = 1;
          if (!currentUser) {
            _context11.n = 2;
            break;
          }
          _context11.n = 2;
          return fetch("/api/game/save?user_id=".concat(currentUser.id), {
            method: "DELETE"
          });
        case 2:
          localStorage.removeItem("youtube_simulator_zero_v1");
          localStorage.removeItem("youtube_sim_user_id");
          game = newGame();
          render();
          toast("Save deleted! Starting fresh.");
          _context11.n = 4;
          break;
        case 3:
          _context11.p = 3;
          _t7 = _context11.v;
          console.error("Reset error", _t7);
          toast("Could not reset save.");
        case 4:
          return _context11.a(2);
      }
    }, _callee11, null, [[1, 3]]);
  }));
  return _resetSave.apply(this, arguments);
}
function fmt(n) {
  if (n >= 1e9) return (n / 1e9).toFixed(2) + "B";
  if (n >= 1e6) return (n / 1e6).toFixed(2) + "M";
  if (n >= 1e4) return (n / 1e3).toFixed(1) + "K";
  return Math.floor(n).toLocaleString();
}
function cash(n) {
  return "$" + Math.floor(n).toLocaleString();
}
function totalViews() {
  return game.videos.reduce(function (a, v) {
    return a + v.views;
  }, 0);
}
function totalLikes() {
  return game.videos.reduce(function (a, v) {
    return a + v.likes;
  }, 0);
}
function totalHours() {
  return game.videos.reduce(function (a, v) {
    return a + (v.watchHours || 0);
  }, 0);
}
function shortViews() {
  return game.videos.filter(function (v) {
    return v.type === "short";
  }).reduce(function (a, v) {
    return a + v.views;
  }, 0);
}
function toast(msg) {
  var el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(function () {
    return el.classList.remove("show");
  }, 2400);
}
function escapeHTML(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[c];
  });
}
function addFeed(s) {
  game.feed.unshift(s);
  game.feed = game.feed.slice(0, 6);
}
function showPage(id) {
  document.querySelectorAll(".page").forEach(function (p) {
    return p.classList.toggle("active", p.id === id);
  });
  document.querySelectorAll("nav button").forEach(function (b) {
    return b.classList.toggle("active", b.dataset.page === id);
  });
  render();
}
document.querySelectorAll("nav button").forEach(function (b) {
  return b.addEventListener("click", function () {
    return showPage(b.dataset.page);
  });
});
function gainXP(amount) {
  game.xp += amount;
  while (game.xp >= game.level * 100) {
    game.xp -= game.level * 100;
    game.level++;
    var bonus = game.level * 25;
    game.money += bonus;
    addFeed("â­ Reached level " + game.level + " and earned " + cash(bonus) + ".");
    toast("Level up! Level " + game.level);
  }
}
function checkMonetization() {
  if (game.monetized) return;
  if (game.subs >= 1000 && totalHours() >= 4000 || shortViews() >= 10000000) {
    game.monetized = true;
    addFeed("ðŸŽ‰ Your channel unlocked monetization!");
    toast("Monetization unlocked!");
  }
}
function maybeSponsor() {
  if (game.subs < game.nextSponsorAt || game.sponsors.length >= 5) return;
  var names = ["BlockForge", "PixelFuel", "CraftCore", "Nova Gaming", "MineMarket"];
  var reward = Math.round(game.subs * .13 + 150);
  game.sponsors.push({
    id: "s" + Date.now(),
    name: names[game.sponsors.length % names.length],
    reward: reward,
    accepted: false
  });
  game.nextSponsorAt *= 2;
  addFeed("ðŸ¤ A brand sent you a sponsorship offer!");
  toast("New sponsorship offer!");
}
function energyCost() {
  return {
    quick: 20,
    standard: 35,
    premium: 55
  }[document.getElementById("effort").value];
}
function updateStudioEnergy() {
  var cost = energyCost();
  var enough = game.energy >= cost;
  document.getElementById("studioEnergy").textContent = game.energy + " / 100";
  document.getElementById("studioEnergyBar").style.width = game.energy + "%";
  document.getElementById("studioEnergyText").textContent = "This production method costs " + cost + " energy.";
  var btn = document.getElementById("publishButton");
  btn.disabled = !enough;
  btn.textContent = enough ? "Publish Video" : "Not enough energy";
  var notice = document.getElementById("publishNotice");
  if (enough) {
    notice.className = "notice success";
    notice.textContent = "You have enough energy. Publishing will use " + cost + " energy.";
  } else {
    notice.className = "notice error";
    notice.textContent = "You need " + (cost - game.energy) + " more energy. Wait for regeneration.";
  }
}
document.getElementById("effort").addEventListener("change", updateStudioEnergy);
function publishVideo() {
  return _publishVideo.apply(this, arguments);
}
function _publishVideo() {
  _publishVideo = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12() {
    var title, type, topic, hook, thumb, effort, cost, hookBonus, thumbBonus, effortBonus, topicBonus, quality, initial, v;
    return _regenerator().w(function (_context12) {
      while (1) switch (_context12.n) {
        case 0:
          title = document.getElementById("videoTitle").value.trim();
          if (title) {
            _context12.n = 1;
            break;
          }
          toast("Enter a video title first!");
          return _context12.a(2);
        case 1:
          type = document.getElementById("videoType").value;
          topic = document.getElementById("topic").value;
          hook = document.getElementById("hook").value;
          thumb = document.getElementById("thumbnail").value;
          effort = document.getElementById("effort").value;
          cost = energyCost();
          if (!(game.energy < cost)) {
            _context12.n = 2;
            break;
          }
          toast("Not enough energy! Wait for regeneration.");
          updateStudioEnergy();
          return _context12.a(2);
        case 2:
          game.energy -= cost;
          hookBonus = {
            normal: 1,
            curiosity: 1.16,
            shock: 1.22,
            story: 1.12
          }[hook];
          thumbBonus = {
            basic: 1,
            good: 1.15,
            amazing: 1.3
          }[thumb];
          effortBonus = {
            quick: .9,
            standard: 1.08,
            premium: 1.28
          }[effort];
          topicBonus = {
            gaming: 1.08,
            minecraft: 1.12,
            roblox: 1.1,
            technology: 1.06,
            entertainment: 1.08,
            comedy: 1.1,
            education: 1.04,
            lifestyle: 1.02,
            sports: 1.08,
            music: 1.06,
            food: 1.04,
            travel: 1.04,
            science: 1.07,
            art: 1.03,
            news: 1.05,
            other: 1
          }[topic];
          quality = hookBonus * thumbBonus * effortBonus * topicBonus;
          initial = Math.floor((Math.random() * 45 + 25) * quality);
          v = {
            id: "v" + Date.now(),
            title: title,
            type: type,
            topic: topic,
            views: initial,
            likes: Math.floor(initial * .03),
            comments: 0,
            subs: 0,
            publishedDay: game.day,
            quality: quality,
            watchHours: 0,
            viral: false,
            created: Date.now()
          };
          game.videos.push(v);
          if (type === "short") game.shortsViews += initial;
          addFeed("ðŸŽ¬ Published: " + title + " (" + cost + " energy used)");
          gainXP(type === "short" ? 25 : 50);
          document.getElementById("videoTitle").value = "";
          _context12.n = 3;
          return saveGame();
        case 3:
          toast("Your video is live! ðŸš€");
          render();
          showPage("videos");
        case 4:
          return _context12.a(2);
      }
    }, _callee12);
  }));
  return _publishVideo.apply(this, arguments);
}
function growthTick() {
  game.videos.forEach(function (v) {
    var age = Math.max(0, game.day - v.publishedDay);
    var decay = 1 / (1 + age * .11);
    var equipment = 1 + game.upgrades.pc * .1 + game.upgrades.edit * .13 + game.upgrades.mic * .07;
    var base = v.type === "short" ? Math.random() * 17 + 7 : Math.random() * 7 + 3;
    if (v.type === "long") base *= 1 + game.upgrades.camera * .13;
    var growth = base * v.quality * equipment * decay;
    if (v.viral) growth *= 2.1;
    if (!v.viral && v.views > 1000 && Math.random() < .0025) {
      v.viral = true;
      growth *= 12;
      addFeed("ðŸ”¥ " + v.title + " is going viral!");
      toast("A video is going viral!");
    }
    var added = Math.floor(growth);
    v.views += added;
    v.likes += Math.floor(added * (v.type === "short" ? .026 : .045));
    if (Math.random() < .18) v.comments++;
    var newSubs = Math.floor(added * (v.type === "short" ? .0025 : .0045));
    v.subs += newSubs;
    game.subs += newSubs;
    if (v.type === "short") game.shortsViews += added;else v.watchHours += added * (.035 + game.upgrades.camera * .004);
    if (game.monetized) {
      var earned = added * (v.type === "short" ? .04 : 2.5) / 1000;
      game.money += earned;
      game.totalEarned += earned;
    }
  });
  checkMonetization();
  maybeSponsor();
}
function dayTick() {
  game.day++;
  var before = game.energy;
  game.energy = Math.min(100, game.energy + 20);
  var restored = game.energy - before;
  game.history.push(game.subs);
  game.history = game.history.slice(-7);
  game.lastDayTick = Date.now();
  addFeed("ðŸ“… Day " + game.day + " started. Energy regenerated by " + restored + ".");
  if (restored > 0) toast("New day! +" + restored + " energy âš¡");
}
function buyUpgrade(_x3) {
  return _buyUpgrade.apply(this, arguments);
}
function _buyUpgrade() {
  _buyUpgrade = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13(id) {
    var u, level, cost;
    return _regenerator().w(function (_context13) {
      while (1) switch (_context13.n) {
        case 0:
          u = upgrades.find(function (x) {
            return x.id === id;
          });
          level = game.upgrades[id];
          if (!(level >= 3)) {
            _context13.n = 1;
            break;
          }
          toast("Already maxed!");
          return _context13.a(2);
        case 1:
          cost = u.cost * Math.pow(2, level);
          if (!(game.money < cost)) {
            _context13.n = 2;
            break;
          }
          toast("You need " + cash(cost - game.money) + " more.");
          return _context13.a(2);
        case 2:
          game.money -= cost;
          game.upgrades[id]++;
          gainXP(20);
          addFeed("ðŸ›  Upgraded " + u.name + ".");
          _context13.n = 3;
          return saveGame();
        case 3:
          render();
          toast(u.name + " upgraded!");
        case 4:
          return _context13.a(2);
      }
    }, _callee13);
  }));
  return _buyUpgrade.apply(this, arguments);
}
function acceptSponsor(_x4) {
  return _acceptSponsor.apply(this, arguments);
}
function _acceptSponsor() {
  _acceptSponsor = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14(id) {
    var s;
    return _regenerator().w(function (_context14) {
      while (1) switch (_context14.n) {
        case 0:
          s = game.sponsors.find(function (x) {
            return x.id === id;
          });
          if (!(!s || s.accepted)) {
            _context14.n = 1;
            break;
          }
          return _context14.a(2);
        case 1:
          s.accepted = true;
          game.money += s.reward;
          game.totalEarned += s.reward;
          gainXP(30);
          addFeed("ðŸ¤ Accepted " + s.name + " sponsorship for " + cash(s.reward) + ".");
          _context14.n = 2;
          return saveGame();
        case 2:
          render();
          toast("Sponsorship accepted!");
        case 3:
          return _context14.a(2);
      }
    }, _callee14);
  }));
  return _acceptSponsor.apply(this, arguments);
}
function videoRow(v) {
  return "<div class=\"video-item\">\n <div class=\"thumb\">".concat(v.type === "short" ? "ðŸ“±" : "ðŸŽ¥", "</div>\n <div class=\"info\">\n  <h4>").concat(escapeHTML(v.title), " ").concat(v.viral ? '<span style="color:#ff0000;font-size:11px;margin-left:8px">VIRAL</span>' : "", "</h4>\n  <div class=\"meta\">").concat(escapeHTML(v.topic), " \xB7 ").concat(v.type === "short" ? "Short" : "Long-form", " \xB7 Day ").concat(v.publishedDay, "</div>\n </div>\n <div class=\"stats\">\n  <strong>").concat(fmt(v.views), "</strong>\n  <div class=\"muted\">views</div>\n </div>\n </div>");
}
function renderOverview() {
  var hours = totalHours();
  document.getElementById("dayLabel").textContent = "Day " + game.day;
  document.getElementById("moneyLabel").textContent = cash(game.money);
  document.getElementById("energyLabel").textContent = game.energy;
  document.getElementById("storageStatus").textContent = currentUser ? "â˜ï¸ Cloud" : "ðŸ’¾ Local";
  document.getElementById("storageStatus").style.color = currentUser ? "#2ba640" : "#909090";
  updateAuthUI();
  document.getElementById("subsMetric").textContent = fmt(game.subs);
  document.getElementById("viewsMetric").textContent = fmt(totalViews());
  document.getElementById("hoursMetric").textContent = fmt(hours) + "h";
  document.getElementById("revenueMetric").textContent = cash(game.totalEarned);
  document.getElementById("levelLabel").textContent = "Level " + game.level;
  var needed = game.level * 100;
  document.getElementById("levelBar").style.width = game.xp / needed * 100 + "%";
  document.getElementById("xpLabel").textContent = game.xp + " / " + needed + " XP";
  document.getElementById("energyDetail").textContent = game.energy + " / 100";
  document.getElementById("energyBar").style.width = game.energy + "%";
  document.getElementById("energyMessage").textContent = game.energy === 100 ? "Fully charged" : game.energy === 0 ? "Out of energy" : game.energy + " energy available";
  var vals = [[game.subs, 1000, "pSubs", "pSubsBar"], [hours, 4000, "pHours", "pHoursBar"], [shortViews(), 10000000, "pShorts", "pShortsBar"]];
  vals.forEach(function (_ref) {
    var _ref2 = _slicedToArray(_ref, 4),
      n = _ref2[0],
      max = _ref2[1],
      label = _ref2[2],
      bar = _ref2[3];
    document.getElementById(label).textContent = fmt(n) + " / " + (max === 10000000 ? "10M" : max.toLocaleString());
    document.getElementById(bar).style.width = Math.min(100, n / max * 100) + "%";
  });
  var notice = document.getElementById("monetizationNotice");
  notice.textContent = game.monetized ? "Your channel is monetized! Videos now generate ad revenue." : "Reach 1,000 subscribers and 4,000 watch hours, or 10 million Shorts views to monetize.";
  notice.className = "notice " + (game.monetized ? "success" : "info");
  var recent = _toConsumableArray(game.videos).sort(function (a, b) {
    return b.created - a.created;
  }).slice(0, 5);
  document.getElementById("recentVideos").innerHTML = recent.length ? recent.map(videoRow).join("") : '<div class="empty">No videos yet. Create your first video!</div>';
  document.getElementById("feed").innerHTML = game.feed.map(function (x) {
    return "<p>" + escapeHTML(x) + "</p>";
  }).join("");
  var hist = game.history.length ? game.history : [0];
  var maxHist = Math.max.apply(Math, _toConsumableArray(hist).concat([1]));
  document.getElementById("chart").innerHTML = hist.map(function (n, i) {
    return "\n <div class=\"chart-bar\"><div class=\"bar\" style=\"height:".concat(Math.max(4, n / maxHist * 100), "%;background:#ff0000\"></div><div class=\"label\">D").concat(game.day - hist.length + i + 1, "</div></div>");
  }).join("");
}
function renderChannel() {
  var name = game.channel || "My Channel";
  document.getElementById("channelNameInput").value = name;
  document.getElementById("channelHandleInput").value = game.handle || "@mychannel";
  document.getElementById("channelDescInput").value = game.description || "";
  document.getElementById("channelKeywordsInput").value = game.keywords || "";
  document.getElementById("publicChannelName").textContent = name;
  document.getElementById("publicHandle").textContent = game.handle || "@mychannel";
  document.getElementById("publicSubs").textContent = fmt(game.subs);
  document.getElementById("publicUploads").textContent = game.videos.length;
  document.getElementById("publicViews").textContent = fmt(totalViews());
  document.getElementById("publicDesc").textContent = game.description || "No description yet.";
  document.getElementById("aboutDesc").textContent = game.description || "No description set.";
  document.getElementById("aboutJoined").textContent = "Day " + game.day;
  var avatar = document.getElementById("publicAvatar");
  avatar.style.backgroundImage = game.avatar ? "url(\"".concat(game.avatar, "\")") : "";
  avatar.textContent = game.avatar ? "" : name.trim().charAt(0).toUpperCase() || "M";
  var banner = document.getElementById("publicBanner");
  banner.style.backgroundImage = game.banner ? "url(\"".concat(game.banner, "\")") : "linear-gradient(135deg,#1a1a2e,#16213e,#0f3460)";
  var videos = _toConsumableArray(game.videos).sort(function (a, b) {
    return b.created - a.created;
  });
  var shorts = videos.filter(function (v) {
    return v.type === "short";
  });
  var longs = videos.filter(function (v) {
    return v.type === "long";
  });
  document.getElementById("publicVideos").innerHTML = videos.length ? videos.map(function (v) {
    return videoCard(v);
  }).join("") : '<div class="empty">No videos yet. Your uploads will appear here.</div>';
  document.getElementById("allVideos").innerHTML = longs.length ? longs.map(function (v) {
    return videoCard(v);
  }).join("") : '<div class="empty">No long-form videos yet.</div>';
  document.getElementById("shortsGrid").innerHTML = shorts.length ? shorts.map(function (v) {
    return videoCard(v);
  }).join("") : '<div class="empty">No Shorts yet.</div>';
}
function videoCard(v) {
  return "<div class=\"video-card\">\n  <div class=\"video-thumb\"><div class=\"video-thumb-inner\">".concat(v.type === "short" ? "ðŸ“±" : "ðŸŽ¥", "</div></div>\n  <h4 title=\"").concat(escapeHTML(v.title), "\">").concat(escapeHTML(v.title), "</h4>\n  <div class=\"meta\"><span>").concat(fmt(v.views), " views</span><span>").concat(v.type === "short" ? "Short" : "Video", "</span><span>Day ").concat(v.publishedDay, "</span></div>\n </div>");
}
function readProfileImage(file, key) {
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    toast("Please choose an image file.");
    return;
  }
  var reader = new FileReader();
  reader.onload = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
    return _regenerator().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          game[key] = reader.result;
          renderChannel();
          _context.n = 1;
          return saveGame();
        case 1:
          toast("Image updated!");
        case 2:
          return _context.a(2);
      }
    }, _callee);
  }));
  reader.onerror = function () {
    return toast("Could not read that image.");
  };
  reader.readAsDataURL(file);
}
document.getElementById("avatarUpload").addEventListener("change", function (e) {
  return readProfileImage(e.target.files[0], "avatar");
});
document.getElementById("bannerUpload").addEventListener("change", function (e) {
  return readProfileImage(e.target.files[0], "banner");
});
function saveChannelProfile() {
  return _saveChannelProfile.apply(this, arguments);
}
function _saveChannelProfile() {
  _saveChannelProfile = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15() {
    var name;
    return _regenerator().w(function (_context15) {
      while (1) switch (_context15.n) {
        case 0:
          name = document.getElementById("channelNameInput").value.trim();
          if (name) {
            _context15.n = 1;
            break;
          }
          toast("Enter a channel name first.");
          return _context15.a(2);
        case 1:
          game.channel = name;
          game.handle = document.getElementById("channelHandleInput").value.trim() || "@mychannel";
          game.description = document.getElementById("channelDescInput").value.trim();
          game.keywords = document.getElementById("channelKeywordsInput").value.trim();
          _context15.n = 2;
          return saveGame();
        case 2:
          renderChannel();
          renderOverview();
          toast("Channel saved!");
        case 3:
          return _context15.a(2);
      }
    }, _callee15);
  }));
  return _saveChannelProfile.apply(this, arguments);
}
function renderVideos() {
  var sort = document.getElementById("sortVideos").value;
  var list = _toConsumableArray(game.videos);
  if (sort === "latest") list.sort(function (a, b) {
    return b.created - a.created;
  });
  if (sort === "oldest") list.sort(function (a, b) {
    return a.created - b.created;
  });
  if (sort === "popular") list.sort(function (a, b) {
    return b.views - a.views;
  });
  document.getElementById("videoCount").textContent = game.videos.length + " videos";
  document.getElementById("videoTable").innerHTML = list.length ? list.map(function (v) {
    return "\n <div class=\"video-item\">\n  <div class=\"thumb\">".concat(v.type === "short" ? "ðŸ“±" : "ðŸŽ¥", "</div>\n  <div class=\"info\">\n   <h4>").concat(escapeHTML(v.title), "</h4>\n   <div class=\"meta\">").concat(escapeHTML(v.topic), " \xB7 Day ").concat(v.publishedDay, "</div>\n  </div>\n  <div class=\"stats\">\n   <strong>").concat(fmt(v.views), "</strong>\n   <div class=\"muted\">views</div>\n  </div>\n </div>");
  }).join("") : '<div class="empty">No videos yet. Create your first video!</div>';
}
function renderUpgrades() {
  document.getElementById("upgradeMoney").textContent = cash(game.money);
  document.getElementById("upgradeGrid").innerHTML = upgrades.map(function (u) {
    var level = game.upgrades[u.id];
    var cost = u.cost * Math.pow(2, level);
    return "<div class=\"upgrade-card\">\n   <div class=\"icon\">".concat(u.icon, "</div>\n   <h4>").concat(u.name, "</h4>\n   <p>").concat(u.desc, "</p>\n   <div class=\"level\">Current: ").concat(u.levels[level], "</div>\n   <div class=\"cost\">").concat(level >= 3 ? "MAX LEVEL" : cash(cost), "</div>\n   <button class=\"btn small\" ").concat(level >= 3 ? "disabled" : "", " onclick=\"buyUpgrade('").concat(u.id, "')\">").concat(level >= 3 ? "Maxed" : "Upgrade", "</button>\n  </div>");
  }).join("");
  document.getElementById("equipmentSummary").innerHTML = upgrades.map(function (u) {
    return "<p>" + u.icon + " " + u.name + ": " + u.levels[game.upgrades[u.id]] + "</p>";
  }).join("");
}
function renderBusiness() {
  document.getElementById("balanceMetric").textContent = cash(game.money);
  document.getElementById("earnedMetric").textContent = cash(game.totalEarned);
  var notice = document.getElementById("earningsNotice");
  notice.textContent = game.monetized ? "Your channel is monetized! Videos generate ad revenue." : "Your channel is not monetized yet. Keep growing!";
  notice.className = "notice " + (game.monetized ? "success" : "warning");
  var vals = [[game.subs, 1000, "bSubs", "bSubsBar"], [totalHours(), 4000, "bHours", "bHoursBar"], [shortViews(), 10000000, "bShorts", "bShortsBar"]];
  vals.forEach(function (_ref4) {
    var _ref5 = _slicedToArray(_ref4, 4),
      n = _ref5[0],
      max = _ref5[1],
      label = _ref5[2],
      bar = _ref5[3];
    document.getElementById(label).textContent = fmt(n) + " / " + (max === 10000000 ? "10M" : max.toLocaleString());
    document.getElementById(bar).style.width = Math.min(100, n / max * 100) + "%";
  });
  document.getElementById("sponsors").innerHTML = game.sponsors.length ? game.sponsors.map(function (s) {
    return "\n <div class=\"video-item\">\n  <div class=\"thumb\">\uD83E\uDD1D</div>\n  <div class=\"info\">\n   <h4>".concat(escapeHTML(s.name), "</h4>\n   <div class=\"meta\">").concat(s.accepted ? "Completed" : "Brand offer", "</div>\n  </div>\n  <div class=\"stats\">\n   <strong>").concat(cash(s.reward), "</strong>\n   <button class=\"btn small ").concat(s.accepted ? "secondary" : "green", "\" ").concat(s.accepted ? "disabled" : "", " onclick=\"acceptSponsor('").concat(s.id, "')\">").concat(s.accepted ? "Accepted" : "Accept", "</button>\n  </div>\n </div>");
  }).join("") : '<div class="empty">No sponsorship offers yet. Reach 500 subscribers to attract brands!</div>';
}
function renderAchievements() {
  var unlocked = achievements.filter(function (a) {
    return a.check();
  }).length;
  document.getElementById("achievementCount").textContent = unlocked + " / " + achievements.length + " unlocked";
  document.getElementById("achievementGrid").innerHTML = achievements.map(function (a) {
    var done = a.check();
    return "<div class=\"achievement-card ".concat(done ? "" : "locked", "\">\n   <div class=\"icon\">").concat(done ? a.icon : "ðŸ”’", "</div>\n   <div class=\"info\">\n    <h4>").concat(a.name, "</h4>\n    <p>").concat(a.desc, "</p>\n   </div>\n  </div>");
  }).join("");
}
function render() {
  renderOverview();
  renderChannel();
  renderVideos();
  renderUpgrades();
  renderBusiness();
  renderAchievements();
  updateStudioEnergy();
  renderAnalytics();
}
function renderAnalytics() {
  var hours = totalHours();
  document.getElementById("analyticsViews").textContent = fmt(totalViews());
  document.getElementById("analyticsWatchTime").textContent = fmt(hours) + "h";
  document.getElementById("analyticsSubs").textContent = fmt(game.subs);
  document.getElementById("analyticsRevenue").textContent = cash(game.totalEarned);
  document.getElementById("analyticsLikes").textContent = fmt(totalLikes());
  document.getElementById("analyticsComments").textContent = fmt(game.videos.reduce(function (a, v) {
    return a + v.comments;
  }, 0));
  document.getElementById("analyticsShares").textContent = fmt(Math.floor(totalViews() * 0.05));
  document.getElementById("analyticsImpressions").textContent = fmt(Math.floor(totalViews() * 1.5));
  document.getElementById("analyticsCTR").textContent = "8.5%";
  document.getElementById("analyticsUnique").textContent = fmt(Math.floor(totalViews() * 0.7));
  document.getElementById("analyticsEstRevenue").textContent = cash(game.totalEarned);
  document.getElementById("analyticsCPM").textContent = "$2.50";
  document.getElementById("analyticsRPM").textContent = "$2.50";
  var topVideos = _toConsumableArray(game.videos).sort(function (a, b) {
    return b.views - a.views;
  }).slice(0, 5);
  document.getElementById("topVideos").innerHTML = topVideos.length ? topVideos.map(function (v) {
    return videoRow(v);
  }).join("") : '<div class="empty">No videos yet.</div>';
  var hist = game.history.length ? game.history : [0];
  var maxHist = Math.max.apply(Math, _toConsumableArray(hist).concat([1]));
  document.getElementById("viewsChart").innerHTML = hist.map(function (n, i) {
    return "\n <div class=\"chart-bar\"><div class=\"bar\" style=\"height:".concat(Math.max(4, n / maxHist * 100), "%;background:#ff0000\"></div><div class=\"label\">D").concat(game.day - hist.length + i + 1, "</div></div>");
  }).join("");
}
document.querySelectorAll(".channel-tab").forEach(function (tab) {
  tab.addEventListener("click", function () {
    document.querySelectorAll(".channel-tab").forEach(function (t) {
      return t.classList.remove("active");
    });
    tab.classList.add("active");
    var tabId = tab.dataset.tab;
    document.querySelectorAll(".channel-content").forEach(function (c) {
      return c.style.display = "none";
    });
    document.getElementById("tab-" + tabId).style.display = "block";
  });
});
document.querySelectorAll(".analytics-tab").forEach(function (tab) {
  tab.addEventListener("click", function () {
    document.querySelectorAll(".analytics-tab").forEach(function (t) {
      return t.classList.remove("active");
    });
    tab.classList.add("active");
    var view = tab.dataset.view;
    document.getElementById("analyticsOverview").style.display = view === "overview" ? "block" : "none";
    document.getElementById("analyticsReach").style.display = view === "reach" ? "block" : "none";
    document.getElementById("analyticsEngagement").style.display = view === "engagement" ? "block" : "none";
    document.getElementById("analyticsRevenue").style.display = view === "revenue" ? "block" : "none";
  });
});
(function () {
  var _init = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.n) {
        case 0:
          _context2.n = 1;
          return loadGame();
        case 1:
          render();
        case 2:
          return _context2.a(2);
      }
    }, _callee2);
  }));
  function init() {
    return _init.apply(this, arguments);
  }
  return init;
})()();
setInterval(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
  return _regenerator().w(function (_context3) {
    while (1) switch (_context3.n) {
      case 0:
        growthTick();
        if (Date.now() - game.lastDayTick >= 60000) dayTick();
        render();
        _context3.n = 1;
        return saveGame();
      case 1:
        return _context3.a(2);
    }
  }, _callee3);
})), 4000);
window.addEventListener("beforeunload", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
  return _regenerator().w(function (_context4) {
    while (1) switch (_context4.n) {
      case 0:
        _context4.n = 1;
        return saveGame();
      case 1:
        return _context4.a(2);
    }
  }, _callee4);
})));
document.addEventListener("visibilitychange", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
  return _regenerator().w(function (_context5) {
    while (1) switch (_context5.n) {
      case 0:
        if (!document.hidden) {
          _context5.n = 1;
          break;
        }
        _context5.n = 1;
        return saveGame();
      case 1:
        return _context5.a(2);
    }
  }, _callee5);
})));

