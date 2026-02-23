const buttons = document.querySelectorAll('.toggle-button');
const description = document.querySelector('.text4');
const image = document.querySelector('.toggle-image');

buttons.forEach((button) => {
    button.addEventListener('click', () => {
        // Убираем активный класс у всех кнопок
        buttons.forEach((btn) => btn.classList.remove('active'));
        
        // Добавляем активный класс текущей кнопке
        button.classList.add('active');
        
        // Обновляем текст описания
        description.textContent = button.getAttribute('data-text');
        
        // Обновляем изображение
        image.src = button.getAttribute('data-img');
    });
});
