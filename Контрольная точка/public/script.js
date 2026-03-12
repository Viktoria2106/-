document.getElementById('apiButton').addEventListener('click', async () => {
  try {
      const response = await fetch('/api');
      const data = await response.json();
      
      if (data.message === 'Запрос прошел успешно') {
          console.log('Запрос прошел успешно');
      }
  } catch (error) {
      console.error('Ошибка при запросе:', error);
  }
});