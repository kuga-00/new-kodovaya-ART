(function() {
  // Проверка сохранённой темы и редирект при несовпадении (выполняется сразу)
  const path = window.location.pathname;
  const fileName = path.split('/').pop() || path;
  const hasDark = fileName.includes('-dark.html');
  const hasLight = fileName.includes('-light.html');
  const savedTheme = localStorage.getItem('theme-preference');

  if (hasDark || hasLight) {
    const currentTheme = hasDark ? 'dark' : 'light';
    if (savedTheme && savedTheme !== currentTheme) {
      const newFileName = savedTheme === 'dark'
        ? fileName.replace('-light.html', '-dark.html')
        : fileName.replace('-dark.html', '-light.html');
      if (newFileName !== fileName) {
        const pathParts = path.split('/');
        pathParts.pop();
        pathParts.push(newFileName);
        window.location.replace(pathParts.join('/') + window.location.hash);
        return;
      }
    } else if (!savedTheme) {
      localStorage.setItem('theme-preference', currentTheme);
    }
  }
})();

document.addEventListener("DOMContentLoaded", function() {
  const themeSwitcher = document.getElementById("theme-switcher-grid");
  
  if (themeSwitcher) {
    // Проверяем, находится ли кнопка в шапке (внутри wrapper)
    const isInHeader = themeSwitcher.closest('.theme-switcher-wrapper') !== null;
    
    // Функция для определения текущей темы страницы
    function getCurrentTheme() {
      const currentPath = window.location.pathname;
      const fileName = currentPath.split('/').pop() || currentPath;
      
      if (fileName.includes('-dark.html')) {
        return 'dark';
      } else if (fileName.includes('-light.html')) {
        return 'light';
      }
      
      // Fallback: проверяем классы на странице
      if (document.documentElement.classList.contains('aleric-dark') || 
          document.documentElement.classList.contains('dark-theme') ||
          document.body.classList.contains('dark-theme')) {
        return 'dark';
      }
      
      return 'light';
    }
    
    // Функция для переключения темы
    function switchTheme() {
      const currentPath = window.location.pathname;
      const pathParts = currentPath.split('/');
      const fileName = pathParts.pop() || currentPath;
      const hash = window.location.hash;
      
      let newFileName;
      let newTheme;
      
      if (fileName.includes('-dark.html')) {
        // Переключаемся на светлую тему
        newFileName = fileName.replace('-dark.html', '-light.html');
        newTheme = 'light';
      } else if (fileName.includes('-light.html')) {
        // Переключаемся на темную тему
        newFileName = fileName.replace('-light.html', '-dark.html');
        newTheme = 'dark';
      } else {
        // Если файл не содержит -dark или -light, пытаемся определить по текущему состоянию
        const currentTheme = getCurrentTheme();
        if (currentTheme === 'dark') {
          newFileName = fileName.replace('.html', '-light.html');
          newTheme = 'light';
        } else {
          newFileName = fileName.replace('.html', '-dark.html');
          newTheme = 'dark';
        }
      }
      
      // Сохраняем предпочтение темы
      localStorage.setItem('theme-preference', newTheme);
      
      // Формируем новый URL с сохранением пути и хэша
      pathParts.push(newFileName);
      const newPath = pathParts.join('/');
      const newUrl = newPath + hash;
      
      // Выполняем редирект
      window.location.href = newUrl;
    }
    
    // Устанавливаем начальное состояние кнопки
    function setInitialButtonState() {
      if (isInHeader) {
        const currentTheme = getCurrentTheme();
        
        // Устанавливаем состояние кнопки в соответствии с текущей темой страницы
        if (currentTheme === 'dark') {
          themeSwitcher.classList.add("night-theme");
        } else {
          themeSwitcher.classList.remove("night-theme");
        }
      } else {
        // Для отдельной страницы (swapper.html) используем текущее состояние
        const currentTheme = getCurrentTheme();
        if (currentTheme === 'dark') {
          themeSwitcher.classList.add("night-theme");
          document.body.style.backgroundColor = "var(--bg-color-dark)";
        } else {
          themeSwitcher.classList.remove("night-theme");
          document.body.style.backgroundColor = "var(--bg-color-light)";
        }
      }
    }
    
    // Устанавливаем начальное состояние
    setInitialButtonState();
    
    // Обработчик клика
    themeSwitcher.addEventListener("click", function () {
      if (isInHeader) {
        // Если в шапке, переключаем страницу
        switchTheme();
      } else {
        // Если отдельная страница, просто переключаем класс и фон
        this.classList.toggle("night-theme");
        document.body.style.backgroundColor = this.classList.contains("night-theme")
          ? "var(--bg-color-dark)"
          : "var(--bg-color-light)";
      }
    });
  }
});
