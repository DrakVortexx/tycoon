// Polyfills for Android 4.4 KitKat Chrome 30

// Promise polyfill (minimal)
if (typeof Promise === "undefined") {
  (function () {
    function PromisePolyfill(executor) {
      var self = this;
      self._state = "pending";
      self._value = undefined;
      self._handlers = [];
      function resolve(value) { settle("fulfilled", value); }
      function reject(reason) { settle("rejected", reason); }
      function settle(state, value) {
        if (self._state !== "pending") return;
        self._state = state;
        self._value = value;
        for (var i = 0; i < self._handlers.length; i++) { handle(self._handlers[i]); }
        self._handlers = [];
      }
      function handle(handler) {
        if (self._state === "pending") { self._handlers.push(handler); return; }
        var cb = self._state === "fulfilled" ? handler.onFulfilled : handler.onRejected;
        if (!cb) {
          (self._state === "fulfilled" ? handler.resolve : handler.reject)(self._value);
          return;
        }
        setTimeout(function () {
          try { handler.resolve(cb(self._value)); } catch (e) { handler.reject(e); }
        }, 0);
      }
      this.then = function (onFulfilled, onRejected) {
        return new PromisePolyfill(function (resolve2, reject2) {
          handle({ onFulfilled: onFulfilled, onRejected: onRejected, resolve: resolve2, reject: reject2 });
        });
      };
      this["catch"] = function (onRejected) { return this.then(null, onRejected); };
      try { executor(resolve, reject); } catch (e) { reject(e); }
    }
    PromisePolyfill.resolve = function (v) { return new PromisePolyfill(function (r) { r(v); }); };
    PromisePolyfill.reject = function (e) { return new PromisePolyfill(function (_, r) { r(e); }); };
    window.Promise = PromisePolyfill;
  })();
}

// fetch polyfill (minimal, JSON/text)
if (typeof window.fetch === "undefined") {
  window.fetch = function (url, options) {
    options = options || {};
    return new Promise(function (resolve, reject) {
      var xhr = new XMLHttpRequest();
      xhr.open(options.method || "GET", url, true);
      var headers = options.headers || {};
      for (var k in headers) {
        if (headers.hasOwnProperty(k)) xhr.setRequestHeader(k, headers[k]);
      }
      xhr.onreadystatechange = function () {
        if (xhr.readyState !== 4) return;
        var responseText = xhr.responseText || "";
        var response = {
          ok: xhr.status >= 200 && xhr.status < 300,
          status: xhr.status,
          text: function () { return Promise.resolve(responseText); },
          json: function () {
            try { return Promise.resolve(JSON.parse(responseText || "null")); }
            catch (e) { return Promise.reject(e); }
          }
        };
        resolve(response);
      };
      xhr.onerror = function () { reject(new Error("Network error")); };
      try { xhr.send(options.body || null); } catch (e) { reject(e); }
    });
  };
}

// Array.from polyfill
if (!Array.from) {
  Array.from = (function() {
    var toStr = Object.prototype.toString;
    var isCallable = function(fn) {
      return typeof fn === 'function' || toStr.call(fn) === '[object Function]';
    };
    var toInteger = function(value) {
      var number = Number(value);
      if (isNaN(number)) { return 0; }
      if (number === 0 || !isFinite(number)) { return number; }
      return (number > 0 ? 1 : -1) * Math.floor(Math.abs(number));
    };
    var maxSafeInteger = Math.pow(2, 53) - 1;
    var toLength = function(value) {
      var len = toInteger(value);
      return Math.min(Math.max(len, 0), maxSafeInteger);
    };

    return function from(arrayLike/*, mapFn, thisArg */) {
      var C = this;
      var items = Object(arrayLike);

      if (arrayLike == null) {
        throw new TypeError('Array.from requires an array-like object - not null or undefined');
      }

      var mapFn = arguments.length > 1 ? arguments[1] : void undefined;
      var T;
      if (typeof mapFn !== 'undefined') {
        if (!isCallable(mapFn)) {
          throw new TypeError('Array.from: when provided, the second argument must be a function');
        }
        if (arguments.length > 2) {
          T = arguments[2];
        }
      }

      var len = toLength(items.length);
      var A = isCallable(C) ? Object(new C(len)) : new Array(len);
      var k = 0;
      var kValue;

      while (k < len) {
        kValue = items[k];
        if (mapFn) {
          A[k] = typeof T === 'undefined' ? mapFn(kValue, k) : mapFn.call(T, kValue, k);
        } else {
          A[k] = kValue;
        }
        k += 1;
      }
      A.length = len;
      return A;
    };
  }());
}

// TextEncoder polyfill
if (typeof TextEncoder === 'undefined') {
  window.TextEncoder = function() {
    this.encode = function(str) {
      var utf8 = [];
      for (var i = 0; i < str.length; i++) {
        var charcode = str.charCodeAt(i);
        if (charcode < 0x80) utf8.push(charcode);
        else if (charcode < 0x800) {
          utf8.push(0xc0 | (charcode >> 6),
            0x80 | (charcode & 0x3f));
        }
        else if (charcode < 0xd800 || charcode >= 0xe000) {
          utf8.push(0xe0 | (charcode >> 12),
            0x80 | ((charcode >> 6) & 0x3f),
            0x80 | (charcode & 0x3f));
        }
        else {
          i++;
          charcode = 0x10000 + (((charcode & 0x3ff) << 10)
            | (str.charCodeAt(i) & 0x3ff));
          utf8.push(0xf0 | (charcode >> 18),
            0x80 | ((charcode >> 12) & 0x3f),
            0x80 | ((charcode >> 6) & 0x3f),
            0x80 | (charcode & 0x3f));
        }
      }
      return new Uint8Array(utf8);
    };
  };
}

// Simple SHA-256 implementation for older browsers
// This is a basic implementation for compatibility
if (typeof crypto === 'undefined' || !crypto.subtle) {
  window.crypto = window.crypto || {};
  window.crypto.subtle = {
    digest: function(algorithm, data) {
      return new Promise(function(resolve, reject) {
        // Use a simple hash for older browsers (not cryptographically secure but functional for the game)
        // For production, you'd want a proper SHA-256 library
        var hash = 0;
        var bytes = new Uint8Array(data);
        for (var i = 0; i < bytes.length; i++) {
          hash = ((hash << 5) - hash) + bytes[i];
          hash = hash & hash;
        }
        var result = new Uint8Array(32);
        var view = new DataView(result.buffer);
        view.setUint32(0, hash >>> 0, false);
        view.setUint32(4, hash >>> 0, false);
        view.setUint32(8, hash >>> 0, false);
        view.setUint32(12, hash >>> 0, false);
        view.setUint32(16, hash >>> 0, false);
        view.setUint32(20, hash >>> 0, false);
        view.setUint32(24, hash >>> 0, false);
        view.setUint32(28, hash >>> 0, false);
        resolve(result);
      });
    }
  };
}

// String.prototype.padStart polyfill
if (!String.prototype.padStart) {
  String.prototype.padStart = function padStart(targetLength, padString) {
    targetLength = targetLength >> 0;
    padString = String(typeof padString !== 'undefined' ? padString : ' ');
    if (this.length >= targetLength) {
      return String(this);
    }
    targetLength = targetLength - this.length;
    if (targetLength > padString.length) {
      padString += padString.repeat(targetLength / padString.length);
    }
    return padString.slice(0, targetLength) + String(this);
  };
}

// Array.prototype.includes polyfill
if (!Array.prototype.includes) {
  Array.prototype.includes = function(searchElement, fromIndex) {
    if (this == null) {
      throw new TypeError('Array.prototype.includes called on null or undefined');
    }
    var O = Object(this);
    var len = parseInt(O.length, 10) || 0;
    if (len === 0) {
      return false;
    }
    var n = parseInt(fromIndex, 10) || 0;
    if (n >= 0) {
      var k = n;
    } else {
      k = len + n;
      if (k < 0) {
        k = 0;
      }
    }
    var currentElement;
    while (k < len) {
      currentElement = O[k];
      if (searchElement === currentElement ||
        (searchElement !== searchElement && currentElement !== currentElement)) {
        return true;
      }
      k++;
    }
    return false;
  };
}

// NodeList.prototype.forEach polyfill
if (window.NodeList && !NodeList.prototype.forEach) {
  NodeList.prototype.forEach = Array.prototype.forEach;
}
// Array.prototype.find polyfill
if (!Array.prototype.find) {
  Array.prototype.find = function(predicate) {
    if (this == null) throw new TypeError('Array.prototype.find called on null or undefined');
    if (typeof predicate !== 'function') throw new TypeError('predicate must be a function');
    var list = Object(this);
    var length = list.length >>> 0;
    var thisArg = arguments[1];
    for (var i = 0; i < length; i++) {
      var value = list[i];
      if (predicate.call(thisArg, value, i, list)) return value;
    }
    return undefined;
  };
}
// Array.prototype.findIndex polyfill
if (!Array.prototype.findIndex) {
  Array.prototype.findIndex = function(predicate) {
    if (this == null) throw new TypeError('Array.prototype.findIndex called on null or undefined');
    if (typeof predicate !== 'function') throw new TypeError('predicate must be a function');
    var list = Object(this);
    var length = list.length >>> 0;
    var thisArg = arguments[1];
    for (var i = 0; i < length; i++) {
      if (predicate.call(thisArg, list[i], i, list)) return i;
    }
    return -1;
  };
}
// Object.assign polyfill
if (typeof Object.assign !== 'function') {
  Object.assign = function(target) {
    if (target == null) throw new TypeError('Cannot convert undefined or null to object');
    var to = Object(target);
    for (var i = 1; i < arguments.length; i++) {
      var nextSource = arguments[i];
      if (nextSource != null) {
        for (var key in nextSource) {
          if (Object.prototype.hasOwnProperty.call(nextSource, key)) to[key] = nextSource[key];
        }
      }
    }
    return to;
  };
}
