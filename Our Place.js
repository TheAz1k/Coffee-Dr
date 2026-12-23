const pageElements = document.querySelectorAll('.header h1, .Languages li:nth-child(2), .main h2, .main p, .footerTop p, .contacts h2, .cookies');

const pageTexts = [
    null,
    [
        'Біздің орындар',
        'Тіл',
        '2018 жылы ашылды',
        'Біздің желі 2018 жылдан бері жұмыс істейді. Дәлірек айтсақ, алғашқы кофеханамыз Ақтөбе қаласында ашылды. Содан бері басты мақсатымыз – желімізді тек Қазақстанда ғана емес, бүкіл әлемде тарату және танымал ету.',
        'Жақында Италияда ашыламыз',
        'Жоғарыда айтылғандай, енді біз Coffee Dr-ды бүкіл әлемде ашуға ұмтыламыз. Бұл жолды Италиядан бастаймыз: Рим, Милан, Венеция және Неаполь. Ашылу 2028 жылы болады. Бәрі ойдағыдай болса, 2030 жылдан бастап Франция, АҚШ, Ресей және Қытайда ашыламыз.'
    ],
    [
        'Our places',
        'Language',
        'Opened in 2018',
        'Our chain has been operating since 2018. Our first coffee shop opened in Aktobe. Since then, our main goal has been to grow and popularize our chain not only in Kazakhstan but all over the world.',
        'Coming soon to Italy',
        'We are now working to open Coffee Dr all over the world. We will start in Italy: Rome, Milan, Venice and Naples. The opening will take place in 2028. If all goes well, from 2030 we will open in France, the USA, Russia and China.'
    ],
    [
        '© 2026 Coffee Dr. Барлық құқықтар қорғалған.',
        'Байланыс',
        'Сайтты пайдалана отырып, сіз cookies жинауға және дербес деректерді өңдеуге келісесіз'
    ],
    [
        '© 2026 Coffee Dr. All rights reserved.',
        'Contacts',
        'By using our site, you agree to cookies and personal data processing'
    ]
];

pageTexts[0] = Array.from(pageElements).map((element) => element.textContent);

let siteLang = Number(localStorage.getItem('siteLang')) || 0;

function setLanguage() {
    pageElements.forEach((element, i) => {
        element.textContent = pageTexts[siteLang][i];
    });
}

document.querySelector('.Languages').addEventListener('click', () => {
    siteLang = (siteLang + 1) % 3;
    localStorage.setItem('siteLang', siteLang);
    setLanguage();
});

setLanguage();