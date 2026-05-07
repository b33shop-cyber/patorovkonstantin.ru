// Часы на главной странице
function updateClock() {
    const clockElement = document.getElementById('clock');
    if (clockElement) {
        const now = new Date();
        const timeString = now.toLocaleTimeString('ru-RU');
        clockElement.textContent = timeString;
    }
}

// Приветствие в зависимости от времени суток
function updateGreeting() {
    const greetingElement = document.getElementById('greeting');
    if (greetingElement) {
        const hour = new Date().getHours();
        let greeting;
        
        if (hour < 12) greeting = 'Доброе утро!';
        else if (hour < 18) greeting = 'Добрый день!';
        else greeting = 'Добрый вечер!';
        
        greetingElement.textContent = greeting + ' Рады видеть вас на нашем сайте!';
    }
}

// Смена фона (сохраняется в localStorage)
function changeBackground() {
    const colors = ['#f4f4f4', '#ffeaa7', '#ff7675', '#74b9ff', '#55efc4'];
    const currentColor = document.body.style.backgroundColor;
    let newColor = colors[Math.floor(Math.random() * colors.length)];
    
    while (currentColor === newColor && colors.length > 1) {
        newColor = colors[Math.floor(Math.random() * colors.length)];
    }
    
    document.body.style.backgroundColor = newColor;
    localStorage.setItem('bgColor', newColor);
}

// Загрузка сохраненного цвета фона
function loadSavedBackground() {
    const savedColor = localStorage.getItem('bgColor');
    if (savedColor) {
        document.body.style.backgroundColor = savedColor;
    }
}

// Счетчик посещений страницы
function updateVisitCounter() {
    const counterSpan = document.getElementById('visitCount');
    if (counterSpan) {
        let count = localStorage.getItem('aboutPageVisits') || 0;
        count = parseInt(count) + 1;
        localStorage.setItem('aboutPageVisits', count);
        counterSpan.textContent = count;
    }
}

// Сброс счетчика
function resetCounter() {
    localStorage.setItem('aboutPageVisits', 0);
    const counterSpan = document.getElementById('visitCount');
    if (counterSpan) {
        counterSpan.textContent = 0;
    }
    alert('Счетчик сброшен!');
}

// Загрузка проектов на странице портфолио
function loadProjects() {
    const projectsContainer = document.getElementById('projects');
    if (projectsContainer) {
        const projects = [
            { name: 'Интернет-магазин', description: 'Полноценный e-commerce сайт с корзиной', year: 2033 },
            { name: 'Блог о путешествиях', description: 'Адаптивный блог с комментариями', year: 2033 },
            { name: 'Todo-приложение', description: 'Менеджер задач с localStorage', year: 2033 }
        ];
        
        projects.forEach(project => {
            const projectDiv = document.createElement('div');
            projectDiv.className = 'project';
            projectDiv.innerHTML = `
                <h3>${project.name}</h3>
                <p>${project.description}</p>
                <small>Год: ${project.year}</small>
                <button onclick="alert('Подробнее о проекте ${project.name}')">Подробнее</button>
            `;
            projectsContainer.appendChild(projectDiv);
        });
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    loadSavedBackground();
    updateGreeting();
    updateClock();
    updateVisitCounter();
    loadProjects();
    
    // Обновление часов каждую секунду
    if (document.getElementById('clock')) {
        setInterval(updateClock, 1000);
    }
});