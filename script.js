// Ждём, когда весь HTML загрузится
document.addEventListener('DOMContentLoaded', function() {
    
    // === 1. Кнопка смены цвета фона ===
    const colorButton = document.getElementById('colorButton');
    let isOriginalColor = true;
    
    colorButton.addEventListener('click', function() {
        const body = document.body;
        
        if (isOriginalColor) {
            body.style.background = 'linear-gradient(135deg, #ffafbd 0%, #ffc3a0 100%)';
            colorButton.textContent = 'Вернуть обычный фон';
        } else {
            body.style.background = 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)';
            colorButton.textContent = 'Изменить цвет фона';
        }
        
        isOriginalColor = !isOriginalColor;
    });
    
    // === 2. Кнопка добавления котика ===
    const textButton = document.getElementById('textButton');
    const output = document.getElementById('output');
    
    textButton.addEventListener('click', function() {
        const catMessages = [
            '🐱 Мяу! Привет, я котик!',
            '😸 Котики правят интернетом!',
            '🐾 Котик добавил лапку сюда',
            '🎣 Я поймал мышь... кода!',
            '🥛 Молоко для кода, пожалуйста'
        ];
        
        const randomMessage = catMessages[Math.floor(Math.random() * catMessages.length)];
        
        const catElement = document.createElement('div');
        catElement.innerHTML = `
            <div style="
                background: #f8f9fa;
                border-left: 4px solid #f1c40f;
                padding: 15px;
                margin: 15px 0;
                border-radius: 8px;
                animation: fadeIn 0.5s;
            ">
                <strong>${randomMessage}</strong>
                <div style="font-size: 0.9em; color: #666; margin-top: 5px;">
                    Добавлено: ${new Date().toLocaleTimeString()}
                </div>
            </div>
        `;
        
        output.appendChild(catElement);
        
        // Прокрутка к новому элементу
        catElement.scrollIntoView({ behavior: 'smooth' });
    });
    
    // === 3. Счётчик посещений (используем localStorage) ===
    const visitCountElement = document.getElementById('visitCount');
    
    let visitCount = localStorage.getItem('siteVisits');
    
    if (visitCount) {
        visitCount = parseInt(visitCount) + 1;
    } else {
        visitCount = 1;
    }
    
    localStorage.setItem('siteVisits', visitCount);
    
    // Склоняем слово "раз"
    let timesWord = 'раз';
    if (visitCount % 10 === 1 && visitCount % 100 !== 11) {
        timesWord = 'раз';
    } else if ([2,3,4].includes(visitCount % 10) && ![12,13,14].includes(visitCount % 100)) {
        timesWord = 'раза';
    } else {
        timesWord = 'раз';
    }
    
    visitCountElement.textContent = `Вы посетили этот сайт ${visitCount} ${timesWord}`;
    
    // === 4. Добавляем анимацию появления ===
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        
        section {
            animation: fadeIn 0.8s ease-out;
        }
    `;
    document.head.appendChild(style);
    
    console.log('🎉 Сайт загружен и готов к работе!');
});