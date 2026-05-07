// src/components/theme.js

(function(){
  const root = document.documentElement;

  // On load: apply saved theme
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') {
    root.classList.add('dark');
  }

  // Expose global function for button
  window.toggleTheme = function() {
    root.classList.toggle('dark');
    if (root.classList.contains('dark')) {
      localStorage.setItem('theme', 'dark');
    } else {
      localStorage.setItem('theme', 'light');
    }
  };
})();
