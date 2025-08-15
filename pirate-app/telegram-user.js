// telegram-user.js
(function() {
  // Проверяем, что мы в Telegram WebApp и есть данные пользователя
  if (!window.Telegram?.WebApp?.initDataUnsafe?.user) return;

  const tgUser = Telegram.WebApp.initDataUnsafe.user;
  
  // Функция для безопасного обновления элементов
  function updateElements(selector, value, attr = 'textContent') {
    const elements = document.querySelectorAll(selector);
    elements.forEach(el => {
      if (el) el[attr] = value;
    });
  }

  // Обновляем имя пользователя
  if (tgUser.first_name || tgUser.username) {
    const username = tgUser.username ? @${tgUser.username} : tgUser.first_name;
    updateElements('#username, .profile-name', username);
  }

  // Обновляем аватар
  if (tgUser.photo_url) {
    updateElements('#avatar img, #profile-avatar', tgUser.photo_url, 'src');
  }

  // Обновляем дату регистрации (если есть элемент)
  updateElements('#join-date', 
    new Date().toLocaleDateString('ru-RU', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  );
})();