// Shared lightweight helpers for the CCS Sit-in Portal.

function showToast(message) {
  var toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(function () {
    toast.classList.remove('show');
  }, 3000);
}

function showError(inputId, message) {
  var input = document.getElementById(inputId);
  var errorSpan = document.getElementById(inputId + '-error');
  if (input) input.classList.add('invalid');
  if (errorSpan) errorSpan.textContent = message;
}

function clearErrors() {
  document.querySelectorAll('input, select, textarea').forEach(function (el) {
    el.classList.remove('invalid');
  });
  document.querySelectorAll('.error').forEach(function (el) {
    el.textContent = '';
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

document.addEventListener('DOMContentLoaded', function () {
  var root = document.documentElement;
  var themeButtons = document.querySelectorAll('#theme-toggle, .theme-toggle, .theme-toggle-float');

  function readStoredTheme() {
    try {
      return localStorage.getItem('ccs-theme');
    } catch (error) {
      return null;
    }
  }

  function storeTheme(theme) {
    try {
      localStorage.setItem('ccs-theme', theme);
    } catch (error) {
      // Browsers can block localStorage in private or restricted contexts.
    }
  }

  function syncThemeButtons(theme) {
    var isDark = theme === 'dark';
    themeButtons.forEach(function (button) {
      button.textContent = isDark ? '\u2600' : '\u263E';
      button.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      button.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      button.setAttribute('aria-pressed', String(isDark));
    });
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    syncThemeButtons(theme);
    storeTheme(theme);
  }

  var savedTheme = readStoredTheme();
  var initialTheme = savedTheme === 'dark' || savedTheme === 'light'
    ? savedTheme
    : (root.getAttribute('data-theme') || 'light');

  applyTheme(initialTheme);

  themeButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var currentTheme = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });
  });

  document.querySelectorAll('input, select, textarea').forEach(function (field) {
    var eventName = field.tagName === 'SELECT' ? 'change' : 'input';
    field.addEventListener(eventName, function () {
      field.classList.remove('invalid');
      if (field.id) {
        var errorSpan = document.getElementById(field.id + '-error');
        if (errorSpan) errorSpan.textContent = '';
      }
    });
  });
});
