// ===== НАСТРОЙКИ ИГРЫ =====
// ПОД СВОЮ ТЕМУ
let score = 0;
let perClick = 1;
let perSecond = 0;

// ===== ООП: класс улучшения =====
class Upgrade {
    constructor(name, emoji, price, power, auto) {
        this.name = name;
        this.emoji = emoji;
        this.price = price;
        this.power = power;
        this.auto = auto;   // true = доход в секунду, false = сила клика
    }

    // Шаблонные строки
    toHtml(index) {
        return `
            <div class="card">
                <div class="card-emoji">${this.emoji}</div>
                <h3>${this.name}</h3>
                <p>+${this.power} ${this.auto ? 'в секунду' : 'за клик'}</p>
                <p class="price">${this.price} очков</p>
                <button class="buy" data-index="${index}">Купить</button>
            </div>
        `;
    }
}

// ===== МАССИВ ОБЪЕКТОВ =====
// ПОД СВОЮ ТЕМУ
let upgrades = [
    new Upgrade('Нож для пиццы', '🔪', 15, 1, false),
    new Upgrade('Сырный борт', '🧀', 60, 3, false),
    new Upgrade('Курьер', '🛵', 120, 1, true),
    new Upgrade('Печь', '🔥', 300, 5, false),
    new Upgrade('Пиццерия', '🏪', 800, 5, true),
    new Upgrade('Франшиза', '🌍', 2000, 20, true)
];

// ===== ПОЛУЧАЕМ ЭЛЕМЕНТЫ =====
let hero = document.querySelector('#hero');
let clicker = document.querySelector('#clicker');
let shop = document.querySelector('#shop');
let scoreText = document.querySelector('#score');
let perClickText = document.querySelector('#per-click');
let perSecondText = document.querySelector('#per-second');

// ===== ФУНКЦИИ =====
function updateCounters() {
    scoreText.innerHTML = Math.floor(score);
    perClickText.innerHTML = perClick;
    perSecondText.innerHTML = perSecond;
}

// Отрисовка магазина: цикл + innerHTML
function renderShop() {
    shop.innerHTML = '';
    for (let i = 0; i < upgrades.length; i++) {
        shop.innerHTML += upgrades[i].toHtml(i);
    }

    // Навешиваем обработчики на все кнопки
    let buttons = document.querySelectorAll('.buy');
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].addEventListener('click', function() {
            buyUpgrade(i);
        });
    }
}

// Покупка: условия
function buyUpgrade(index) {
    let item = upgrades[index];

    if (score >= item.price) {
        score -= item.price;

        if (item.auto) {
            perSecond += item.power;
        } else {
            perClick += item.power;
        }

        item.price = Math.floor(item.price * 1.6); // цена растёт
        updateCounters();
        renderShop();
    } else {
        alert('Не хватает очков! Кликай ещё 🙂');
    }
}

// Достижения: цикл + условия + querySelectorAll
function checkAchievements() {
    let goals = [10, 50, 200, 1000];
    let cells = document.querySelectorAll('.status');

    for (let i = 0; i < cells.length; i++) {
        if (score >= goals[i]) {
            cells[i].innerHTML = '✅';
        }
    }
}

// ===== КЛИК: событие + anime.js =====
hero.addEventListener('click', function(e) {
    score += perClick;
    updateCounters();
    checkAchievements();

    // Ключевые кадры anime.js
    anime({
        targets: '#hero',
        scale: [
            { value: 1.3, duration: 100 },
            { value: 1, duration: 200 }
        ],
        easing: 'easeOutQuad'
    });

    // Вылетающее "+N"
    let float = document.createElement('div');
    float.className = 'float';
    float.innerHTML = '+' + perClick;
    float.style.left = e.offsetX + hero.offsetLeft + 'px';
    float.style.top = e.offsetY + hero.offsetTop + 'px';
    clicker.appendChild(float);

    anime({
        targets: float,
        translateY: -100,
        opacity: 0,
        duration: 1000,
        easing: 'easeOutExpo'
    });

    setTimeout(function() {
        float.remove();
    }, 800);
});

// ===== ПАССИВНЫЙ ДОХОД: таймер =====
function tick() {
    score += perSecond;
    updateCounters();
    checkAchievements();
    setTimeout(tick, 1000);
}

// ===== СЕКРЕТНЫЙ КОД: if / else + || =====
let checkBtn = document.querySelector('#check');
let codeInput = document.querySelector('#code');
let message = document.querySelector('#message');

checkBtn.addEventListener('click', function() {
    let code = codeInput.value;

    if (code === 'PIZZA' || code === 'BONUS') {
        score += 100;
        message.innerHTML = '🎉 +100 очков!';
        message.style.color = '#4ade80';
        updateCounters();
        checkAchievements();
    } else {
        message.innerHTML = '❌ Неверный код';
        message.style.color = '#ff6b6b';
    }
});

// ===== СТАРТ =====
renderShop();
updateCounters();
tick();