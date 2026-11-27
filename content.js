/*
  ГЛАВНЫЙ ФАЙЛ НАСТРОЕК САЙТА.
  Меняйте название, аватар, ссылки, тексты, каталог и тарифы здесь.
  Для новой позиции скопируйте одну строку внутри products и замените значения.
*/
window.SITE_CONTENT = {
  analytics: {
    // Вставьте сюда номер счётчика Яндекс Метрики, например: "12345678"
    yandexMetrikaId: ""
  },
  brand: {
    name: "GiffyShop",
    short: "GS",
    avatar: "assets/giffyshop-avatar-v2.png"
  },
  categoryImages: {
    currency: "assets/category-currency.png",
    items: "assets/category-items.png",
    help: "assets/category-help.png"
  },
  links: {
    telegram: "https://t.me/robruncreator",
    funpay: "https://funpay.com/users/2604076/",
    lolzteam: "https://lolz.team/threads/10517948/",
    steam: "https://store.steampowered.com/app/4262460/ROB_RUN/"
  },
  socials: [
    { label: "Telegram", link: "telegram", style: "primary" },
    { label: "FunPay", link: "funpay", style: "ghost" },
    { label: "Lolzteam", link: "lolzteam", style: "ghost" }
  ],
  products: [
    {icon:"🎥",ru:"Заполнение экшен-камер",en:"Action camera filling",price:325,cat:"items"},
    {icon:"🚗",ru:"Автомобиль под заказ",en:"Custom vehicle",price:325,cat:"items"},
    {icon:"📦",ru:"Сбор предметов по вашему списку",en:"Collecting items from your list",price:215,cat:"items"},
    {icon:"🧪",ru:"Реагенты для производства",en:"Production reagents",price:35,cat:"items"},
    {icon:"🔑",ru:"Игровые ключи и ключ-карты",en:"Keys and key cards",price:50,cat:"items"},
    {icon:"💻",ru:"Декодеры под заказ",en:"Custom decoders",price:50,cat:"items"},
    {icon:"🏆",ru:"Золотой комплект экипировки",en:"Golden equipment set",price:765,cat:"items"},
    {icon:"🏡",ru:"Документ на участок нужного уровня",en:"Land deed of the required level",price:270,cat:"items"},
    {icon:"⏱️",ru:"Драйвер на час — задания и прокачка",en:"One-hour driver — quests and leveling",price:290,cat:"help"},
    {icon:"🎮",ru:"Помощь новичку — механики и транспорт",en:"New player help — mechanics and vehicles",price:230,cat:"help"},
    {icon:"🚀",ru:"Старт после вайпа — развитие в пати",en:"Post-wipe start — party progression",price:230,cat:"help"},
    {icon:"🌙",ru:"Ночной драйвер для игровых задач",en:"Night driver for game tasks",price:465,cat:"help"},
    {icon:"🏘️",ru:"Рейд соседней базы в пати",en:"Party raid on a neighboring base",price:465,cat:"help"},
    {icon:"🗺️",ru:"Поиск игровой базы по нику персонажа",en:"Find a base by character nickname",price:290,cat:"help"},
    {icon:"🌱",ru:"Фарм кустов на вашем сервере",en:"Bush farming on your server",price:40,cat:"help"},
    {icon:"🧙",ru:"Маг в вашу пати на 1 час",en:"Mage in your party for 1 hour",price:585,cat:"help"},
    {icon:"💰",ru:"Фарм 100 тыс. игровой валюты",en:"Farm 100K in-game currency",price:35,cat:"currency",amount:0.1},
    {icon:"💰",ru:"Фарм 500 тыс. игровой валюты",en:"Farm 500K in-game currency",price:145,cat:"currency",amount:0.5},
    {icon:"💰",ru:"Фарм 2 млн игровой валюты",en:"Farm 2M in-game currency",price:560,cat:"currency",amount:2},
    {icon:"💰",ru:"Фарм 3 млн игровой валюты",en:"Farm 3M in-game currency",price:940,cat:"currency",amount:3},
    {icon:"💰",ru:"Фарм 4 млн игровой валюты",en:"Farm 4M in-game currency",price:1115,cat:"currency",amount:4},
    {icon:"💰",ru:"Фарм 5 млн игровой валюты",en:"Farm 5M in-game currency",price:1405,cat:"currency",amount:5}
  ],
  text: {
    ru: {navCatalog:"Каталог",navCalc:"Калькулятор",contact:"Написать",eyebrow:"Сервис для игроков ROB RUN",heroTitle:"Меньше рутины.<br><em>Больше влияния.</em>",heroLead:"Валюта, предметы, фарм и опытный напарник — чтобы вы быстрее добрались до самого интересного.",choose:"Выбрать услугу",funpay:"Профиль на FunPay",trust1:"Прямая связь",trust1s:"без оплаты на сайте",trust2:"Любой заказ",trust2s:"обсуждается лично",trust3:"Отзывы",trust3s:"в профиле FunPay",chip1:"Валюта",chip2:"Предметы",chip3:"Помощь",catalogLabel:"Каталог ROB RUN",catalogTitle:"Выберите свою цель",catalogIntro:"Цены ориентировочные. Финальные условия подтверждаются лично с продавцом.",all:"Все",currency:"Валюта",items:"Предметы",help:"Помощь",search:"Найти услугу",empty:"Ничего не найдено. Напишите продавцу — возможно, доступен персональный заказ.",notFound:"Не нашли нужное?",customTitle:"Выполним персональный заказ",customText:"Любая сумма игровой валюты, нужный предмет или помощь под вашу задачу.",discuss:"Обсудить заказ",calcLabel:"Быстрый расчёт",calcTitle:"Сколько стоит игровая валюта?",calcIntro:"Выберите количество — покажем ближайший тариф из каталога.",cp1:"Расчёт без регистрации",cp2:"Оплата только на выбранной площадке",cp3:"Итог подтверждает продавец",amount:"Количество игровой валюты",estimate:"Ориентировочная цена",orderTg:"Заказать в Telegram",openFp:"Открыть FunPay",processLabel:"Понятная сделка",processTitle:"Три шага до результата",s1:"Выберите услугу",s1p:"Найдите готовую позицию или сформулируйте персональный заказ.",s2:"Свяжитесь с продавцом",s2p:"Перейдите на удобную площадку и согласуйте цену и срок.",s3:"Получите заказ",s3p:"Выполнение проходит в игре по согласованным условиям.",rep:"Репутация на площадке",reviewTitle:"Проверяйте отзывы перед заказом",reviewText:"Актуальные оценки и история сделок находятся в профиле продавца на FunPay.",viewReviews:"Посмотреть отзывы",faqTitle:"Частые вопросы",ready:"Готовы двигаться быстрее?",finalTitle:"Ваш следующий апгрейд<br><em>начинается здесь.</em>",disclaimer:"Независимый сервис игроков. Не является официальным сайтом ROB RUN, Kefir или Steam.",steam:"ROB RUN в Steam",from:"от",personal:"Точная цена обсуждается лично",nearest:"Ближайший тариф"},
    en: {navCatalog:"Catalog",navCalc:"Calculator",contact:"Contact",eyebrow:"Service for ROB RUN players",heroTitle:"Less grinding.<br><em>More influence.</em>",heroLead:"Currency, items, farming and an experienced teammate — get to the good part faster.",choose:"Choose a service",funpay:"FunPay profile",trust1:"Direct contact",trust1s:"no payment on this site",trust2:"Any request",trust2s:"discussed personally",trust3:"Reviews",trust3s:"on the FunPay profile",chip1:"Currency",chip2:"Items",chip3:"Help",catalogLabel:"ROB RUN catalog",catalogTitle:"Choose your objective",catalogIntro:"Prices are estimates. Final terms are confirmed personally with the seller.",all:"All",currency:"Currency",items:"Items",help:"Help",search:"Find a service",empty:"Nothing found. Message the seller — a custom request may be available.",notFound:"Could not find it?",customTitle:"We can handle a custom request",customText:"Any amount of currency, a specific item or help with your objective.",discuss:"Discuss request",calcLabel:"Quick estimate",calcTitle:"How much does game currency cost?",calcIntro:"Choose an amount to see the nearest catalog package.",cp1:"No registration needed",cp2:"Payment only on the selected marketplace",cp3:"The seller confirms the total",amount:"Amount of in-game currency",estimate:"Estimated price",orderTg:"Order via Telegram",openFp:"Open FunPay",processLabel:"Clear process",processTitle:"Three steps to the result",s1:"Choose a service",s1p:"Pick a listing or describe a custom request.",s2:"Contact the seller",s2p:"Open your preferred marketplace and confirm the price and timing.",s3:"Receive your order",s3p:"Delivery takes place in-game under the agreed terms.",rep:"Marketplace reputation",reviewTitle:"Check reviews before ordering",reviewText:"Current ratings and transaction history are available on the seller's FunPay profile.",viewReviews:"View reviews",faqTitle:"Frequently asked questions",ready:"Ready to move faster?",finalTitle:"Your next upgrade<br><em>starts here.</em>",disclaimer:"Independent player service. Not an official ROB RUN, Kefir or Steam website.",steam:"ROB RUN on Steam",from:"from",personal:"Final price is discussed personally",nearest:"Nearest package"}
  },
  faq: [
    {ru:["Цена в каталоге окончательная?","Нет, это ориентир. Точная стоимость зависит от деталей заказа и подтверждается продавцом лично."],en:["Is the catalog price final?","No. The exact price depends on the order details and is confirmed by the seller."]},
    {ru:["Можно заказать позицию, которой нет в каталоге?","Да. Напишите продавцу и опишите предмет, сумму валюты или нужную помощь."],en:["Can I order something not listed?","Yes. Message the seller with the item, currency amount or help you need."]},
    {ru:["Как проходит оплата?","На сайте нет оплаты. Вы переходите на выбранную площадку и согласуете сделку с продавцом."],en:["How does payment work?","There is no payment on this site. Continue to your preferred marketplace and agree on the transaction."]},
    {ru:["Где посмотреть отзывы?","Актуальные отзывы находятся в профиле продавца на FunPay."],en:["Where can I see reviews?","Current reviews are on the seller's FunPay profile."]}
  ]
};

// Тексты текущего бренда. Их можно менять так же, как остальные настройки выше.
Object.assign(window.SITE_CONTENT.text.ru, {
  heroTitle: "Преимущество,<br><em>которое чувствуешь.</em>",
  eyebrow: "GiffyShop — сервис для игроков ROB RUN",
  trust1: "Прямая связь", trust1s: "в Telegram",
  trust2: "Защищённая сделка", trust2s: "через FunPay",
  trust3: "Больше способов", trust3s: "Telegram, FunPay, Lolzteam",
  platformLabel: "Удобно и безопасно",
  platformTitle: "Выберите площадку для заказа",
  platformText: "Напишите напрямую в Telegram или оформите сделку через профиль продавца на FunPay и Lolzteam.",
  catalogLabel: "Каталог GiffyShop",
  calcLabel: "Быстрый расчёт до 30 млн",
  calcIntro: "Выберите количество до 30 млн — покажем расчёт по актуальной тарифной сетке.",
  cp2: "Заказ через Telegram, FunPay или Lolzteam",
  s2: "Выберите площадку", s2p: "Напишите в Telegram или откройте FunPay либо Lolzteam.",
  finalTitle: "Ваш следующий апгрейд<br><em>начинается в GiffyShop.</em>",
  finalPlatforms: "Заказывайте там, где вам удобнее: Telegram, FunPay или Lolzteam.",
  disclaimer: "GiffyShop — независимый сервис игроков. Не является официальным сайтом ROB RUN, Kefir или Steam.",
  nearest: "Расчёт по тарифной сетке"
});
Object.assign(window.SITE_CONTENT.text.en, {
  heroTitle: "An advantage<br><em>you can feel.</em>",
  eyebrow: "GiffyShop — service for ROB RUN players",
  trust1: "Direct contact", trust1s: "via Telegram",
  trust2: "Protected deal", trust2s: "via FunPay",
  trust3: "More options", trust3s: "Telegram, FunPay, Lolzteam",
  platformLabel: "Easy and secure",
  platformTitle: "Choose where to order",
  platformText: "Message us on Telegram or use the seller profile on FunPay and Lolzteam.",
  catalogLabel: "GiffyShop catalog",
  calcLabel: "Quick estimate up to 30M",
  calcIntro: "Choose up to 30M to get an estimate from the current pricing grid.",
  cp2: "Order via Telegram, FunPay or Lolzteam",
  s2: "Choose a marketplace", s2p: "Message us on Telegram or open FunPay or Lolzteam.",
  finalTitle: "Your next upgrade<br><em>starts at GiffyShop.</em>",
  finalPlatforms: "Order where it suits you: Telegram, FunPay or Lolzteam.",
  disclaimer: "GiffyShop is an independent player service. Not an official ROB RUN, Kefir or Steam website.",
  nearest: "Pricing grid estimate"
});
