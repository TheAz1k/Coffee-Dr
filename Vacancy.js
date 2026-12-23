const openModal = document.getElementById("openModal");
const modalOverlay = document.getElementById("modalOverlay");
const vacancyForm = document.getElementById("vacancyForm");

openModal.addEventListener("click", () => {
    modalOverlay.classList.add("show");
});

modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) {
        modalOverlay.classList.remove("show");
    }
});

vacancyForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Анкета отправлена!");
    vacancyForm.reset();
    modalOverlay.classList.remove("show");
});

const translations = {
    ru: {
        h1: "Работа в CD",
        lang: "Язык",
        intro_title: "Стань частью команды Coffee Dr",
        intro_sub: "Стань частью команды Coffee Dr",
        intro_text: "Мы растём по всему Казахстану, а в 2028 году выходим на мировой рынок. Ищем тех, кто любит кофе так же сильно, как мы, и хочет расти вместе с нами.",
        btn_apply: "Оставить заявку",
        why_title: "Почему выбирают нас",
        why_sub: "Больше, чем просто работа",
        why_1: "Обучение с нуля. Не страшно, если у тебя нет опыта — наши шеф-бариста и технологи всему научат. Оплачиваемая стажировка с первого дня.",
        why_2: "Собственное производство и порядок. Ты работаешь со свежим зерном с нашего завода, на современном оборудовании и в идеально чистых, стерильных условиях.",
        why_3: "Стабильность и рост. Своевременная зарплата, бонусы за продажи и реальный шанс вырасти от бариста до управляющего кофейней, бренд-шефа или специалиста в международном филиале.",
        why_4: "Дружная команда. У нас нет токсичных начальников. Мы помогаем друг другу, отмечаем праздники вместе и поддерживаем тёплую атмосферу.",
        why_5: "Приятные бонусы. Бесплатный кофе и выпечка на смене, корпоративная форма и скидка 5% для тебя и твоих близких во всех кофейнях сети.",
        sched_title: "График работы",
        sched_sub: "Комфортный график — без ночных смен",
        sched_days: "Дни недели",
        sched_time: "Время работы кофейни",
        sched_d1: "Пн – Пт",
        sched_d2: "Сб – Вс",
        who_title: "Кого мы ищем",
        who_sub: "Открытые вакансии",
        who_1: "Бариста — варить вкусный кофе, общаться с гостями, поддерживать уют и чистоту на баре.",
        who_2: "Пекарь / Кондитер — готовить свежие круассаны, десерты и выпечку на нашем производстве или прямо в кофейне.",
        who_3: "Специалист производства (Ростерия) — участвовать в обжарке, контроле качества и упаковке зерна на заводе Coffee Dr.",
        who_4: "Администратор / Управляющий — следить за работой точки, помогать команде и делать так, чтобы каждый гость уходил с улыбкой.",
        modal_title: "Призыв к действию",
        modal_sub: "Готов варить лучший кофе в стране?",
        f_name: "Имя",
        f_surname: "Фамилия",
        f_phone: "Телефон",
        f_email: "Почта",
        f_city: "Город",
        f_role: "Желаемая должность",
        btn_send: "Отправить анкету >",
        rights: "© 2026 Coffee Dr. Все права защищены.",
        contacts: "Контакты",
        cookies: "Используя наш сайт, вы соглашаетесь на Сбор cookies и обработку персональных данных"
    },
    kk: {
        h1: "CD-де жұмыс",
        lang: "Тіл",
        intro_title: "Coffee Dr командасының мүшесі бол",
        intro_sub: "Coffee Dr командасының мүшесі бол",
        intro_text: "Біз бүкіл Қазақстан бойынша өсіп жатырмыз, ал 2028 жылы әлемдік нарыққа шығамыз. Кофені біз сияқты жақсы көретін және бірге дамығысы келетін жандарды іздейміз.",
        btn_apply: "Өтінім қалдыру",
        why_title: "Неге бізді таңдайды",
        why_sub: "Жай ғана жұмыстан артық",
        why_1: "Нөлден бастап оқыту. Тәжірибең болмаса да қорқынышты емес — біздің шеф-баристалар мен технологтар бәрін үйретеді. Бірінші күннен бастап ақылы тағылымдама.",
        why_2: "Меншікті өндіріс және тәртіп. Сен зауытымыздың жаңа дәнімен, заманауи жабдықта және мінсіз таза, стерильді жағдайда жұмыс істейсің.",
        why_3: "Тұрақтылық және өсу. Уақтылы жалақы, сатылым бонустары және баристадан кофехана басқарушысына дейін өсу мүмкіндігі.",
        why_4: "Тату команда. Бізде токсик басшылар жоқ. Біз бір-бірімізге көмектесіп, мерекелерді бірге атап өтеміз.",
        why_5: "Жағымды бонустар. Ауысымда тегін кофе мен тәттілер, корпоративтік форма және желінің барлық кофеханаларында 5% жеңілдік.",
        sched_title: "Жұмыс кестесі",
        sched_sub: "Ыңғайлы кесте — түнгі ауысымсыз",
        sched_days: "Апта күндері",
        sched_time: "Кофехананың жұмыс уақыты",
        sched_d1: "Дс – Жм",
        sched_d2: "Сб – Жс",
        who_title: "Біз кімді іздейміз",
        who_sub: "Ашық бос орындар",
        who_1: "Бариста — дәмді кофе дайындау, қонақтармен сөйлесу, бардағы тазалық пен жайлылықты сақтау.",
        who_2: "Наубайшы / Кондитер — өндірісте немесе кофеханада жаңа круассандар мен десерттер дайындау.",
        who_3: "Өндіріс маманы (Ростерия) — Coffee Dr зауытында дәнді қуыруға, сапаны бақылауға және қаптауға қатысу.",
        who_4: "Әкімші / Басқарушы — нүктенің жұмысын қадағалау, командаға көмектесу және қонақтарды күлімсіретіп шығарып салу.",
        modal_title: "Әрекетке шақыру",
        modal_sub: "Елдегі ең үздік кофені дайындауға дайынсың ба?",
        f_name: "Аты",
        f_surname: "Тегі",
        f_phone: "Телефон",
        f_email: "Пошта",
        f_city: "Қала",
        f_role: "Қалаған қызмет",
        btn_send: "Сауалнаманы жіберу >",
        rights: "© 2026 Coffee Dr. Барлық құқықтар қорғалған.",
        contacts: "Байланыс",
        cookies: "Сайтты пайдалана отырып, сіз cookies жинауға және дербес деректерді өңдеуге келісесіз"
    },
    en: {
        h1: "Jobs at CD",
        lang: "Language",
        intro_title: "Become part of the Coffee Dr team",
        intro_sub: "Become part of the Coffee Dr team",
        intro_text: "We are growing across Kazakhstan and entering the global market in 2028. We are looking for people who love coffee as much as we do and want to grow with us.",
        btn_apply: "Apply now",
        why_title: "Why choose us",
        why_sub: "More than just a job",
        why_1: "Training from scratch. No experience needed — our head baristas and technologists will teach you everything. Paid internship from day one.",
        why_2: "Own production and order. Work with fresh beans from our factory, modern equipment, and spotless conditions.",
        why_3: "Stability and growth. On-time pay, sales bonuses, and a real chance to grow from barista to cafe manager or brand chef.",
        why_4: "Friendly team. No toxic bosses. We support each other, celebrate holidays together, and keep a warm atmosphere.",
        why_5: "Nice perks. Free coffee and pastries on shift, uniform, and a 5% discount for you and your family across the network.",
        sched_title: "Work schedule",
        sched_sub: "Comfortable hours — no night shifts",
        sched_days: "Days of week",
        sched_time: "Opening hours",
        sched_d1: "Mon – Fri",
        sched_d2: "Sat – Sun",
        who_title: "Who we are looking for",
        who_sub: "Open positions",
        who_1: "Barista — make great coffee, talk to guests, keep the bar cozy and clean.",
        who_2: "Baker / Pastry Chef — prepare fresh croissants, desserts, and pastries at our factory or in the cafe.",
        who_3: "Production Specialist (Roastery) — help with roasting, quality control, and packing beans at the Coffee Dr factory.",
        who_4: "Administrator / Manager — oversee the cafe, help the team, and make sure every guest leaves smiling.",
        modal_title: "Call to action",
        modal_sub: "Ready to brew the best coffee in the country?",
        f_name: "First name",
        f_surname: "Last name",
        f_phone: "Phone",
        f_email: "Email",
        f_city: "City",
        f_role: "Desired position",
        btn_send: "Send application >",
        rights: "© 2026 Coffee Dr. All rights reserved.",
        contacts: "Contacts",
        cookies: "By using our site, you agree to cookie collection and personal data processing"
    }
};

const langOrder = ["ru", "kk", "en"];
let currentLang = localStorage.getItem("coffeeDrLang") || "ru";

function applyLanguage(lang) {
    currentLang = translations[lang] ? lang : "ru";
    const dict = translations[currentLang];
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.dataset.i18n;
        if (dict[key]) {
            el.textContent = dict[key];
        }
    });

    localStorage.setItem("coffeeDrLang", currentLang);
}

document.querySelector(".Languages")?.addEventListener("click", () => {
    const nextIndex = (langOrder.indexOf(currentLang) + 1) % langOrder.length;
    applyLanguage(langOrder[nextIndex]);
});

applyLanguage(currentLang);
const roleInput = document.getElementById("role");
const rolePopup = document.getElementById("rolePopup");
const roleOptions = document.querySelectorAll(".role-option");

roleInput.addEventListener("focus", () => {
    rolePopup.classList.add("show");
});

roleInput.addEventListener("click", () => {
    rolePopup.classList.add("show");
});

roleOptions.forEach((btn) => {
    btn.addEventListener("click", () => {
        roleInput.value = btn.dataset.value;
        rolePopup.classList.remove("show");
    });
});

document.addEventListener("click", (e) => {
    if (!e.target.closest(".role-field")) {
        rolePopup.classList.remove("show");
    }
});