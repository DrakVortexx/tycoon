(function (global) {
  var modules = {};
  var cache = {};
  function defineModule(name, factory) { modules[name] = factory; }
  function has(name) { return Object.prototype.hasOwnProperty.call(modules, name); }
  function localRequire(name) {
    if (cache[name]) return cache[name].exports;
    if (!has(name)) {
      // Fallback: no-op module for core-js polyfill imports (polyfills.js covers needed APIs)
      cache[name] = { exports: {} };
      return cache[name].exports;
    }
    var module = { exports: {} };
    cache[name] = module;
    modules[name](module, module.exports, localRequire);
    return module.exports;
  }
  global.__legacyDefine = defineModule;
  global.__legacyRequire = localRequire;
})(window);
