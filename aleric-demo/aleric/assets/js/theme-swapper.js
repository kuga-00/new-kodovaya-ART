(function () {
  'use strict';

  var STORAGE_KEY = 'theme-preference';

  (function redirectBySavedTheme() {
    var path = window.location.pathname;
    var fileName = path.split('/').pop() || path;
    var hasDark = fileName.indexOf('-dark.html') !== -1;
    var hasLight = fileName.indexOf('-light.html') !== -1;
    var saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch (e) {}

    if (hasDark || hasLight) {
      var currentTheme = hasDark ? 'dark' : 'light';
      if (saved && saved !== currentTheme) {
        var newFileName = saved === 'dark'
          ? fileName.replace('-light.html', '-dark.html')
          : fileName.replace('-dark.html', '-light.html');
        if (newFileName !== fileName) {
          var pathParts = path.split('/');
          pathParts.pop();
          pathParts.push(newFileName);
          window.location.replace(pathParts.join('/') + (window.location.hash || ''));
          return;
        }
      } else if (!saved) {
        try {
          localStorage.setItem(STORAGE_KEY, currentTheme);
        } catch (e2) {}
      }
    }
  })();

  function switchToOtherTheme() {
    var path = window.location.pathname;
    var pathParts = path.split('/');
    var fileName = pathParts.pop() || path;
    var hash = window.location.hash || '';
    var newFileName;
    var newTheme;

    if (fileName.indexOf('-dark.html') !== -1) {
      newFileName = fileName.replace('-dark.html', '-light.html');
      newTheme = 'light';
    } else if (fileName.indexOf('-light.html') !== -1) {
      newFileName = fileName.replace('-light.html', '-dark.html');
      newTheme = 'dark';
    } else {
      return;
    }

    try {
      localStorage.setItem(STORAGE_KEY, newTheme);
    } catch (e) {}

    pathParts.push(newFileName);
    window.location.href = pathParts.join('/') + hash;
  }

  function init() {
    var container = document.getElementById('theme-swapper-container');
    if (!container) return;

    container.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      switchToOtherTheme();
    }, true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
