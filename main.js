const openCoffeeDr = document.getElementById('OpenCoffeeDr');
const modal_Container = document.getElementById('modal-container');
const close = document.getElementById('close');
const chooseInHat = document.getElementById('Chooseinhat')

openCoffeeDr.addEventListener('click', () => {
    modal_Container.classList.add('show');
});
close.addEventListener('click', (e) => {
    modal_Container.classList.remove('show');
});
chooseInHat.addEventListener('click', (e) => {
    modal_Container.classList.remove('show');
});

const cannotItems = document.querySelectorAll('.cannot');
const soonOverlay = document.getElementById('soon-overlay');
const soonTitle = document.getElementById('soon-title');
const soonClose = document.getElementById('soon-close');

cannotItems.forEach((item) => {
    item.addEventListener('click', () => {
        modal_Container.classList.remove('show');
        soonTitle.textContent = item.textContent + ' — скоро';
        soonOverlay.classList.add('show');
    });
});

soonClose.addEventListener('click', () => {
    soonOverlay.classList.remove('show');
});

soonOverlay.addEventListener('click', (e) => {
    if (e.target === soonOverlay) {
        soonOverlay.classList.remove('show');
    }
});

const City = document.getElementById('City');
const cities_overlay = document.getElementById('cities-overlay');
const cityButtons = document.querySelectorAll('.cities-box button');

City.addEventListener('click', () => {
    modal_Container.classList.remove('show');
    soonOverlay.classList.remove('show');
    cities_overlay.classList.add('show');
});

cities_overlay.addEventListener('click', (e) => {
    if (e.target === cities_overlay) {
        cities_overlay.classList.remove('show');
    }
});
cityButtons.forEach((city) => {
    city.addEventListener('click', () => {
        City.textContent = city.textContent;
        cities_overlay.classList.remove('show');
    })
})
const locationBtn = document.getElementById('location');
const mapOverlay = document.getElementById('map-overlay');
const mapClose = document.getElementById('map-close');
const addrCityBadge = document.getElementById('addr-city-badge');
const addrInput = document.getElementById('addr-input');
const addrClear = document.getElementById('addr-clear');
const addrSubmit = document.getElementById('addr-submit');

const cityCoords = {
    'Актобе': [50.2839, 57.1670],
    'Астана': [51.1282, 71.4304],
    'Алматы': [43.2389, 76.8897],
    'Шымкент': [42.3417, 69.5901],
    'Атырау': [47.0945, 51.9238],
    'Актау': [43.6509, 51.1975],
    'Караганда': [49.8047, 73.1094],
    'Павлодар': [52.2873, 76.9674]
};

let yMap = null;
let pin = null;

function initYMap() {
    if (typeof ymaps === 'undefined' || yMap) return;

    ymaps.ready(() => {
        const startCoords = cityCoords[City.textContent] || [50.2839, 57.1670];

        yMap = new ymaps.Map('map', {
            center: startCoords,
            zoom: 14,
            controls: ['zoomControl']
        });

        pin = new ymaps.Placemark(startCoords, {}, {
            draggable: true,
            iconColor: '#E57A00'
        });

        yMap.geoObjects.add(pin);

        // Перетащил метку — обновили строку адреса
        pin.events.add('dragend', async () => {
            const coords = pin.geometry.getCoordinates();
            const res = await ymaps.geocode(coords);
            const first = res.geoObjects.get(0);
            if (first) {
                addrInput.value = first.getAddressLine();
            }
        });

        // Кликнул по карте — передвинули метку туда
        yMap.events.add('click', async (e) => {
            const coords = e.get('coords');
            pin.geometry.setCoordinates(coords);
            const res = await ymaps.geocode(coords);
            const first = res.geoObjects.get(0);
            if (first) {
                addrInput.value = first.getAddressLine();
            }
        });
    });
}

locationBtn.addEventListener('click', () => {
    modal_Container.classList.remove('show');
    soonOverlay.classList.remove('show');
    cities_overlay.classList.remove('show');

    addrCityBadge.textContent = City.textContent;
    mapOverlay.classList.add('show');
    initYMap();

    if (yMap && cityCoords[City.textContent]) {
        const coords = cityCoords[City.textContent];
        yMap.setCenter(coords, 14);
        pin.geometry.setCoordinates(coords);
    }
});

addrCityBadge.addEventListener('click', () => {
    mapOverlay.classList.remove('show');
    cities_overlay.classList.add('show');
});

addrClear.addEventListener('click', () => {
    addrInput.value = '';
});

mapClose.addEventListener('click', () => {
    mapOverlay.classList.remove('show');
});

addrSubmit.addEventListener('click', () => {
    if (addrInput.value.trim() !== '') {
        locationBtn.textContent = addrInput.value.trim();
    }
    mapOverlay.classList.remove('show');
});


const coffeeSection = document.getElementById('coffee');
const drinksSection = document.getElementById('drinks');
const bakerySection = document.getElementById('bakery');

const coffeeLink = document.querySelector('a[href="#coffee"]');
const drinksLink = document.querySelector('a[href="#drinks"]');
const bakeryLink = document.querySelector('a[href="#bakery"]');


function checkSection() {
    coffeeLink.classList.remove('current');
    drinksLink.classList.remove('current');
    bakeryLink.classList.remove('current');

    if (bakerySection.getBoundingClientRect().top <= 150) {
        bakeryLink.classList.add('current');
    } else if (drinksSection.getBoundingClientRect().top <= 150) {
        drinksLink.classList.add('current');
    } else if (coffeeSection.getBoundingClientRect().top <= 150) {
        coffeeLink.classList.add('current');
    }
}

window.addEventListener('scroll', checkSection);
checkSection(); // проверить сразу при загрузке

const prices = document.querySelectorAll('.Price');
const addToCart = document.getElementById('AddToCart');
const cartOverlay = document.getElementById('cartOverlay');

const small = document.getElementById('small');
const medium = document.getElementById('medium');
const large = document.getElementById('large');

const NameOfDrinks = document.getElementById('NameOfDrinks');
const TotalPrice = document.getElementById('TotalPrice');

let basePrice = 0;
let priceToCart = 0;

const ToCart = document.getElementById('ToCart');

prices.forEach((price) => {
    price.addEventListener('click', () => {
        const card = price.closest('.card');
        const name = card.querySelector('h3');

        NameOfDrinks.textContent = name.textContent;
        basePrice = Number(price.textContent.replace(/\D/g, ''));
        TotalPrice.textContent = basePrice + ' тг';

        small.classList.add('active');
        medium.classList.remove('active');
        large.classList.remove('active');

        addToCart.classList.add('show');
        cartOverlay.classList.add('show');
    });
});

ToCart.addEventListener('click', () => {
    priceToCart = TotalPrice.textContent.replace(/\D/g, '');
    console.log(priceToCart);
    addToCart.classList.remove('show');
    cartOverlay.classList.remove('show');
})

small.addEventListener('click', () => {
    small.classList.add('active');
    medium.classList.remove('active');
    large.classList.remove('active');
    TotalPrice.textContent = basePrice + ' тг';
});

medium.addEventListener('click', () => {
    small.classList.remove('active');
    medium.classList.add('active');
    large.classList.remove('active');
    TotalPrice.textContent = Math.round(basePrice * 1.3) + ' тг';
});

large.addEventListener('click', () => {
    small.classList.remove('active');
    medium.classList.remove('active');
    large.classList.add('active');
    TotalPrice.textContent = basePrice * 2 + ' тг';
});

cartOverlay.addEventListener('click', (e) => {
    if (e.target === cartOverlay) {
        addToCart.classList.remove('show');
        cartOverlay.classList.remove('show');
    }
});
const sizeList = document.querySelector('.size');
const chooseMl = document.querySelector('.ChooseMl');
const popupImg = document.querySelector('.AddToCart img');
const countBox = document.getElementById('countBox');
const countText = document.getElementById('count');
const syrup = document.getElementById('syrup');
const plus = document.getElementById('plus');
const minus = document.getElementById('minus');

const cartBtn = document.querySelector('.cart');
const cartCount = document.getElementById('cartCount');
const orderOverlay = document.getElementById('orderOverlay');
const stepCart = document.getElementById('stepCart');
const stepType = document.getElementById('stepType');
const stepTable = document.getElementById('stepTable');
const stepPay = document.getElementById('stepPay');
const stepDone = document.getElementById('stepDone');
const cartList = document.getElementById('cartList');
const cartTotal = document.getElementById('cartTotal');
const buy = document.getElementById('buy');
const pickup = document.getElementById('pickup');
const delivery = document.getElementById('delivery');
const table = document.getElementById('table');
const doneText = document.getElementById('doneText');

const pies = ['Чизкейки', 'Медовик', 'Наполеон', 'К-бархат', 'Вупи Пай'];

let cartItems = [];
let amount = 1;
let maxCount = 99;
let isBakery = false;
let totalSum = 0;
let orderType = '';

prices.forEach((price) => {
    price.addEventListener('click', () => {
        const card = price.closest('.card');
        const name = card.querySelector('h3').textContent;

        isBakery = price.closest('section').id === 'bakery';
        amount = 1;
        countText.textContent = amount;

        if (pies.includes(name)) {
            maxCount = 5;
        } else {
            maxCount = 99;
        }

        if (isBakery) {
            sizeList.style.display = 'none';
            chooseMl.style.display = 'none';
            countBox.style.display = 'flex';
            popupImg.src = card.querySelector('img').src;
        } else {
            sizeList.style.display = 'flex';
            chooseMl.style.display = 'block';
            countBox.style.display = 'none';
            popupImg.src = 'Images/Coffee.png';
        }

        if (name === 'Панкейки') {
            syrup.style.display = 'block';
        } else {
            syrup.style.display = 'none';
        }
    });
});

plus.addEventListener('click', () => {
    if (amount < maxCount) {
        amount++;
        countText.textContent = amount;
        TotalPrice.textContent = basePrice * amount + ' тг';
    }
});

minus.addEventListener('click', () => {
    if (amount > 1) {
        amount--;
        countText.textContent = amount;
        TotalPrice.textContent = basePrice * amount + ' тг';
    }
});

ToCart.addEventListener('click', () => {
    const name = NameOfDrinks.textContent;
    let option = '';
    let price = basePrice;
    let number = 1;

    if (isBakery) {
        number = amount;
        if (name === 'Панкейки') {
            option = syrup.value;
        }
    } else {
        option = document.querySelector('.size li.active').textContent + ' л';
        price = Number(TotalPrice.textContent.replace(/\D/g, ''));
    }

    let item = cartItems.find((i) => i.name === name && i.option === option);

    if (item) {
        item.count = item.count + number;
    } else {
        item = { name: name, option: option, price: price, count: number, max: maxCount };
        cartItems.push(item);
    }

    if (item.count > item.max) {
        item.count = item.max;
        alert('Можно не больше ' + item.max + ' штук');
    }

    updateCart();
});

function updateCart() {
    let number = 0;
    totalSum = 0;
    cartList.innerHTML = '';

    cartItems.forEach((item, index) => {
        const row = document.createElement('div');
        row.className = 'row';
        row.innerHTML = `
            <span>${item.name}<small>${item.option}</small></span>
            <button type="button">−</button>
            <b>${item.count}</b>
            <button type="button">+</button>
            <span>${item.price * item.count} тг</span>
        `;

        const buttons = row.querySelectorAll('button');

        buttons[0].addEventListener('click', () => {
            item.count--;
            if (item.count === 0) {
                cartItems.splice(index, 1);
            }
            updateCart();
        });

        buttons[1].addEventListener('click', () => {
            if (item.count < item.max) {
                item.count++;
                updateCart();
            }
        });

        cartList.appendChild(row);
        number = number + item.count;
        totalSum = totalSum + item.price * item.count;
    });

    if (cartItems.length === 0) {
        cartList.textContent = 'Корзина пуста';
    }

    cartTotal.textContent = totalSum + ' тг';
    cartCount.textContent = number;
    cartCount.style.display = number > 0 ? 'block' : 'none';
    buy.disabled = number === 0;
}

function showStep(step) {
    stepCart.hidden = true;
    stepType.hidden = true;
    stepTable.hidden = true;
    stepPay.hidden = true;
    stepDone.hidden = true;
    step.hidden = false;
}

cartBtn.addEventListener('click', () => {
    updateCart();
    showStep(stepCart);
    orderOverlay.classList.add('show');
});

orderOverlay.addEventListener('click', (e) => {
    if (e.target === orderOverlay) {
        orderOverlay.classList.remove('show');
    }
});

buy.addEventListener('click', () => {
    if (totalSum >= 1500) {
        delivery.style.display = 'block';
    } else {
        delivery.style.display = 'none';
    }
    showStep(stepType);
});

pickup.addEventListener('click', () => {
    orderType = 'С собой';
    showStep(stepPay);
});

delivery.addEventListener('click', () => {
    orderType = 'Доставка';
    showStep(stepPay);
});

table.addEventListener('click', () => {
    showStep(stepTable);
});

document.querySelectorAll('.tableBtn').forEach((button) => {
    button.addEventListener('click', () => {
        orderType = 'Столик №' + button.textContent;
        showStep(stepPay);
    });
});

document.querySelectorAll('.payBtn').forEach((button) => {
    button.addEventListener('click', () => {
        doneText.textContent = orderType + ', оплата: ' + button.textContent + ', ' + totalSum + ' тг';
        cartItems = [];
        updateCart();
        showStep(stepDone);
    });
});

updateCart();

const siteTexts = [
    ['.Choose li:nth-child(2)', 'Акции', 'Акциялар', 'Deals'],
    ['.Choose li:nth-child(3)', 'Кейтеринг', 'Кейтеринг', 'Catering'],
    ['.Choose li:nth-child(4)', 'Бонусы', 'Бонустар', 'Bonuses'],
    ['.Languages li:nth-child(2)', 'Язык', 'Тіл', 'Language'],
    ['.modal li:nth-child(1) a', 'Наши места', 'Біздің орындар', 'Our places'],
    ['.modal li:nth-child(2) a', 'О нас', 'Біз туралы', 'About us'],
    ['.modal li:nth-child(3) a', 'Работа в Coffee Dr', 'Coffee Dr-да жұмыс', 'Jobs at Coffee Dr'],
    ['#close', 'Закрыть', 'Жабу', 'Close'],
    ['.cities > p:nth-child(2)', 'Доставка доступна от суммы 1500 тенге', 'Жеткізу 1500 теңгеден бастап', 'Delivery from 1500 tenge'],
    ['.Profile p', 'Профиль', 'Профиль', 'Profile'],
    ['.cities-title', 'Выберите город', 'Қаланы таңдаңыз', 'Choose a city'],
    ['.categories li:nth-child(1) a', 'Кофе', 'Кофе', 'Coffee'],
    ['.categories li:nth-child(2) a', 'Напитки', 'Сусындар', 'Drinks'],
    ['.categories li:nth-child(3) a', 'Выпечки', 'Тоқаштар', 'Bakery'],
    ['.categories li:nth-child(4)', 'Комбо', 'Комбо', 'Combo'],
    ['.categories li:nth-child(5)', 'Для бонусов', 'Бонустарға', 'For bonuses'],
    ['#coffee .articles', 'Кофе', 'Кофе', 'Coffee'],
    ['#drinks .articles', 'Напитки', 'Сусындар', 'Drinks'],
    ['#bakery .articles', 'Выпечки', 'Тоқаштар', 'Bakery'],
    ['.badge', 'Новинка', 'Жаңа', 'New'],
    ['.soon-label', 'Скоро', 'Жақында', 'Soon'],
    ['.ChooseMl', 'Выберите себе объём', 'Көлемін таңдаңыз', 'Choose a size'],
    ['#ToCart', 'В корзину', 'Себетке', 'Add to cart'],
    ['#syrup option:nth-child(1)', 'Без сиропа', 'Сиропсыз', 'No syrup'],
    ['#syrup option:nth-child(2)', 'Кленовый сироп', 'Үйеңкі сиропы', 'Maple syrup'],
    ['#syrup option:nth-child(3)', 'Шоколадный сироп', 'Шоколад сиропы', 'Chocolate syrup'],
    ['#syrup option:nth-child(4)', 'Клубничный сироп', 'Құлпынай сиропы', 'Strawberry syrup'],
    ['#stepCart h2', 'Корзина', 'Себет', 'Cart'],
    ['#buy', 'Купить', 'Сатып алу', 'Buy'],
    ['#stepType h2', 'Как получить заказ?', 'Тапсырысты қалай аласыз?', 'How to get your order?'],
    ['#pickup', 'Забрать с собой', 'Өзім алып кетемін', 'Takeaway'],
    ['#delivery', 'Доставка', 'Жеткізу', 'Delivery'],
    ['#table', 'На столик', 'Үстелге', 'To a table'],
    ['#stepTable h2', 'Выберите столик', 'Үстелді таңдаңыз', 'Choose a table'],
    ['#stepPay h2', 'Способ оплаты', 'Төлем тәсілі', 'Payment method'],
    ['.payBtn:nth-of-type(1)', 'Наличными', 'Қолма-қол', 'Cash'],
    ['.payBtn:nth-of-type(2)', 'Картой', 'Картамен', 'Card'],
    ['#stepDone h2', 'Заказ принят!', 'Тапсырыс қабылданды!', 'Order accepted!'],
    ['.contacts h2', 'Контакты', 'Байланыс', 'Contacts'],
    ['.footerTop p', '© 2026 Coffee Dr. Все права защищены.', '© 2026 Coffee Dr. Барлық құқықтар қорғалған.', '© 2026 Coffee Dr. All rights reserved.'],
    ['.cookies', 'Используя наш сайт, вы соглашаетесь на Сбор cookies и обработку персональных данных', 'Сайтты пайдалана отырып, сіз cookies жинауға және дербес деректерді өңдеуге келісесіз', 'By using our site, you agree to cookies and personal data processing']
];

let siteLang = Number(localStorage.getItem('siteLang')) || 0;

function setLanguage() {
    siteTexts.forEach((row) => {
        document.querySelectorAll(row[0]).forEach((element) => {
            element.textContent = row[siteLang + 1];
        });
    });
}

document.querySelector('.Languages').addEventListener('click', () => {
    siteLang++;
    if (siteLang === 3) {
        siteLang = 0;
    }
    localStorage.setItem('siteLang', siteLang);
    setLanguage();
});

setLanguage();

const foodNames = {
    'Эспрессо': ['Эспрессо', 'Espresso'],
    'Капучино': ['Капучино', 'Cappuccino'],
    'Американо': ['Американо', 'Americano'],
    'Латте': ['Латте', 'Latte'],
    'Раф': ['Раф', 'Raf'],
    'Флэт Уайт': ['Флэт Уайт', 'Flat White'],
    'Мокачино': ['Мокачино', 'Mochaccino'],
    'Аффогато': ['Аффогато', 'Affogato'],
    'Матча': ['Матча', 'Matcha'],
    'Какао': ['Какао', 'Cocoa'],
    'Пунш': ['Пунш', 'Punch'],
    'Чай': ['Шай', 'Tea'],
    'Смузи': ['Смузи', 'Smoothie'],
    'Круассаны': ['Круассандар', 'Croissants'],
    'К-Сэндвич': ['К-Сэндвич', 'C-Sandwich'],
    'Маффины': ['Маффиндер', 'Muffins'],
    'Чизкейки': ['Чизкейктер', 'Cheesecakes'],
    'Медовик': ['Бал торты', 'Honey cake'],
    'Наполеон': ['Наполеон', 'Napoleon'],
    'К-бархат': ['Қызыл барқыт', 'Red velvet'],
    'Вупи Пай': ['Вупи Пай', 'Whoopie pie'],
    'Панкейки': ['Құймақ', 'Pancakes'],
    'Рулеты': ['Орамалар', 'Rolls'],
    'Хачапури': ['Хачапури', 'Khachapuri'],
    'Самса': ['Самса', 'Samsa'],
    'Скоро': ['Жақында', 'Soon']
};

const titles = document.querySelectorAll('.card h3');

titles.forEach((title) => {
    title.dataset.ru = title.textContent;
});

function translateFood() {
    titles.forEach((title) => {
        const ru = title.dataset.ru;
        if (siteLang === 0) {
            title.textContent = ru;
        } else {
            title.textContent = foodNames[ru][siteLang - 1];
        }
    });
}

document.querySelector('.Languages').addEventListener('click', translateFood);
translateFood();