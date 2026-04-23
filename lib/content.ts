export const SITE = {
  phone: "+7 (3843) 209-707",
  phoneHref: "tel:+73843209707",
  phone2: "+7-962-734-17-07",
  phone2Href: "tel:+79627341707",
  email: "video24-7@inbox.ru",
  emailHref: "mailto:video24-7@inbox.ru",
  address: "г. Новокузнецк, ул. Орджоникидзе, д. 18, офис 440",
  worktime: "Без выходных, с 10:00 до 19:00",
} as const;

export const NAV = [
  { href: "/", label: "Видеонаблюдение" },
  { href: "/installation", label: "Монтаж ОПС" },
  { href: "/services", label: "Обслуживание ОПС" },
] as const;

export const STATS = [
  { value: 1127, label: "установленных камер" },
  { value: 155, label: "реализованных проектов" },
  { value: 126, label: "довольных клиентов" },
  { value: 12, label: "лет опыта работы" },
] as const;

export const ADVANTAGES = [
  {
    title: "Аккуратный монтаж",
    text: "Без повреждения внешнего вида помещения и фасада.",
  },
  {
    title: "Скрытая установка",
    text: "Возможность незаметного размещения камеры в интерьере.",
  },
  {
    title: "Wi-Fi передача",
    text: "Минимум проводов, беспроводная передача данных.",
  },
  {
    title: "Простое в использовании",
    text: "Оборудование, с которым разберётся любой.",
  },
  {
    title: "Удалённый просмотр",
    text: "Онлайн-доступ к камерам с любого смартфона.",
  },
  {
    title: "Бесплатная настройка",
    text: "Пусконаладка и сопутствующие работы в подарок.",
  },
] as const;

export type Product = {
  title: string;
  oldPrice: string;
  newPrice: string;
  image: string;
};

export const PRODUCTS: Product[] = [
  {
    title: "Внутренняя камера 2 Mp",
    oldPrice: "от 2 450 ₽",
    newPrice: "от 1 950 ₽",
    image: "/storage/.thumbs/preview240x240_885ea3b8430f9e9f05e4f05b1aea5295.png",
  },
  {
    title: "Уличная камера",
    oldPrice: "от 3 800 ₽",
    newPrice: "от 2 850 ₽",
    image: "/storage/.thumbs/preview240x240_0e77b9528777cc5a6a82a2bbe3bd41cd.jpeg",
  },
  {
    title: "Беспроводная IP-видеосистема",
    oldPrice: "от 23 600 ₽",
    newPrice: "от 18 000 ₽",
    image: "/storage/.thumbs/preview240x240_d272fa8d522b4d4bcddba31db68d969b.jpeg",
  },
  {
    title: "Миниатюрная камера",
    oldPrice: "от 3 240 ₽",
    newPrice: "от 2 850 ₽",
    image: "/storage/.thumbs/preview240x240_9a50dd8f57c899cf6e57e426ba571e8e.jpeg",
  },
  {
    title: "Видеорегистратор",
    oldPrice: "от 4 800 ₽",
    newPrice: "от 3 950 ₽",
    image: "/storage/.thumbs/preview240x240_413f8878c4dcc4f4f6f26cbca23ab1cb.png",
  },
  {
    title: "Источник бесперебойного питания",
    oldPrice: "от 1 760 ₽",
    newPrice: "от 1 400 ₽",
    image: "/storage/.thumbs/preview240x240_6d3d27c03235b11126e5b497a8685432.jpeg",
  },
  {
    title: "Цветной домофон",
    oldPrice: "от 5 400 ₽",
    newPrice: "от 4 750 ₽",
    image: "/storage/.thumbs/preview240x240_927e383b4c9b9f4bdfc4053705d0f84a.jpeg",
  },
  {
    title: "Камера + датчик движения",
    oldPrice: "от 4 650 ₽",
    newPrice: "от 3 990 ₽",
    image: "/storage/.thumbs/preview240x240_885ea3b8430f9e9f05e4f05b1aea5295.png",
  },
];

export type SolutionSystem = {
  kind: "Аналоговая система" | "Цифровая IP-система";
  features: string[];
  priceOld: string;
  priceNew: string;
};

export type Solution = {
  id: string;
  label: string;
  image: string;
  systems: [SolutionSystem, SolutionSystem];
};

export const SOLUTIONS: Solution[] = [
  {
    id: "home",
    label: "Дом",
    image: "/storage/.thumbs/preview477x423_02c3c1f0c90d268a25b99c95039c4dcb.jpeg",
    systems: [
      {
        kind: "Аналоговая система",
        features: [
          "8 камер 800 ТВЛ",
          "Видеорегистратор на 8 каналов",
          "Архив 30 суток",
          "Online-доступ",
        ],
        priceOld: "78 800 ₽",
        priceNew: "от 70 900 ₽",
      },
      {
        kind: "Цифровая IP-система",
        features: [
          "8 камер 1 Mpx",
          "Изображение HD",
          "Сервер на 8 камер",
          "Архив 20 суток",
          "Online-доступ",
        ],
        priceOld: "92 400 ₽",
        priceNew: "от 84 000 ₽",
      },
    ],
  },
  {
    id: "office",
    label: "Офис",
    image: "/storage/.thumbs/preview477x423_adccdb1296f482b6a3cf2a33039e91c8.jpeg",
    systems: [
      {
        kind: "Аналоговая система",
        features: [
          "1 камера 800 ТВЛ",
          "Видеорегистратор на 4 канала",
          "Архив 30 суток",
          "Online-доступ",
        ],
        priceOld: "15 000 ₽",
        priceNew: "от 13 700 ₽",
      },
      {
        kind: "Цифровая IP-система",
        features: [
          "1 камера 1 Mpx",
          "Изображение HD",
          "Сервер на 8 камер",
          "Архив 20 суток",
          "Online-доступ",
        ],
        priceOld: "19 000 ₽",
        priceNew: "от 17 000 ₽",
      },
    ],
  },
  {
    id: "store",
    label: "Торговое помещение",
    image: "/storage/.thumbs/preview477x423_9a86be7eb0a95846647940a54cc92b1a.jpeg",
    systems: [
      {
        kind: "Аналоговая система",
        features: [
          "8 камер 800 ТВЛ",
          "Объектив на кассу с увеличением",
          "Видеорегистратор на 8 каналов",
          "Архив 60 суток",
          "Online-доступ",
        ],
        priceOld: "53 900 ₽",
        priceNew: "от 49 000 ₽",
      },
      {
        kind: "Цифровая IP-система",
        features: [
          "8 камер 1 Mpx",
          "Объектив на кассу с увеличением",
          "Видеорегистратор на 8 каналов",
          "Архив 60 суток",
          "Online-доступ",
        ],
        priceOld: "67 600 ₽",
        priceNew: "от 61 500 ₽",
      },
    ],
  },
  {
    id: "apartment",
    label: "Квартира",
    image: "/storage/.thumbs/preview477x423_57067883dff75ef7b350dec6201c01e2.jpeg",
    systems: [
      {
        kind: "Аналоговая система",
        features: [
          "4 камеры 800 ТВЛ",
          "Видеорегистратор на 4 канала",
          "1 микрофон",
          "Архив 30 суток",
          "Online-доступ",
        ],
        priceOld: "38 400 ₽",
        priceNew: "от 34 900 ₽",
      },
      {
        kind: "Цифровая IP-система",
        features: [
          "4 камеры 600 ТВЛ + датчики движения (муляж)",
          "Видеорегистратор на 4 канала",
          "Скрытый монтаж (по запросу)",
          "Архив 30 суток",
          "Online-доступ",
        ],
        priceOld: "45 800 ₽",
        priceNew: "от 40 900 ₽",
      },
    ],
  },
  {
    id: "entrance",
    label: "Подъезд",
    image: "/storage/.thumbs/preview477x423_6a8208be5b8755b72fe41493e7690600.jpeg",
    systems: [
      {
        kind: "Аналоговая система",
        features: [
          "1 камера 800 ТВЛ",
          "Видеорегистратор на 4 канала",
          "Домофония с выводом камер на монитор",
          "Архив 30 суток",
          "Online-доступ",
        ],
        priceOld: "32 900 ₽",
        priceNew: "от 28 900 ₽",
      },
      {
        kind: "Цифровая IP-система",
        features: [
          "1 камера 1 Mpx",
          "Изображение HD",
          "Видеосервер на 8 каналов",
          "IP-домофония",
          "Архив 30 суток",
        ],
        priceOld: "47 300 ₽",
        priceNew: "от 43 000 ₽",
      },
    ],
  },
  {
    id: "parking",
    label: "Парковка",
    image: "/storage/.thumbs/preview477x423_2655ce0f0b986746a22e16f7cf5266c7.jpeg",
    systems: [
      {
        kind: "Аналоговая система",
        features: [
          "8 уличных камер 800 ТВЛ",
          "Видеорегистратор на 8 каналов",
          "Шлагбаум",
          "Базовая система контроля доступа",
          "Архив 60 суток",
        ],
        priceOld: "245 000 ₽",
        priceNew: "от 230 000 ₽",
      },
      {
        kind: "Цифровая IP-система",
        features: [
          "8 уличных камер 2 Mpx",
          "Изображение HD",
          "Видеосервер на 8 каналов",
          "Шлагбаум с распознаванием номеров (опция)",
          "Архив 60 суток",
        ],
        priceOld: "425 000 ₽",
        priceNew: "от 410 000 ₽",
      },
    ],
  },
];

export const WHY_US = [
  {
    title: "Лучшие цены",
    text: "Соотношение цена-качество: гарантируем результат и предлагаем приемлемую стоимость.",
  },
  {
    title: "Оптимальное решение",
    text: "Не навязываем дорогое или лишнее. Подбираем то, что подходит именно вашей задаче.",
  },
  {
    title: "Сочетание с интерьером",
    text: "Монтаж, который идеально вписывается в интерьер любого объекта.",
  },
  {
    title: "Гарантия 1 год",
    text: "12 месяцев гарантии плюс постгарантийное обслуживание и доп. услуги.",
  },
  {
    title: "Круглосуточно",
    text: "Работаем в удобное для клиента время — выходные, ночь. Всегда есть свободные бригады.",
  },
  {
    title: "Проверка оборудования",
    text: "Работаем только с качественными брендами, тестируем новинки. Эксклюзивные дилерства.",
  },
  {
    title: "Соблюдение сроков",
    text: "Монтаж объектов до 10 камер выполняем в течение 24 часов.",
  },
  {
    title: "Всегда в наличии",
    text: "Большинство позиций — на складе. Оборудование под заказ — за 1–2 дня.",
  },
] as const;

export const REVIEW_IMAGES = [
  { thumb: "/images/.thumbs/preview288x409_b1.jpeg", full: "/images/b1.jpeg" },
  { thumb: "/images/.thumbs/preview288x409_b2.jpeg", full: "/images/b2.jpeg" },
  { thumb: "/images/.thumbs/preview288x409_b3.jpeg", full: "/images/b3.jpeg" },
];

export const CLIENT_LOGOS = [
  "/storage/594b2264c42f1b6892c4176d14992040.png",
  "/storage/755fb8ba3ecc349b02dfeed9163f646a.png",
  "/storage/bc8992ee3490c600991d758438769c26.png",
  "/storage/c9c5aa07964aa3e88b61d78f674b2eec.png",
  "/storage/d5c7e3a5512523788f5ee6d80dbdd528.png",
  "/storage/3acccf2810a0b2ec6f773cae2030c799.jpeg",
  "/storage/1517066e890fd041bdd487fa288425c4.jpeg",
  "/storage/9f09bd4467714bf6cd44043d26102e46.png",
  "/storage/ff056b779c22a9eeb9ef55ac6ec7a2b4.jpeg",
  "/storage/61f8b9a6d33f1e8b3753b9c7482e2aaa.png",
  "/storage/f6be1f32d3621701617848d921a7b200.jpeg",
  "/storage/945f2674809194350e5afac204c175c1.jpeg",
  "/storage/1f5170b0e70f517a98f3202f10572135.jpeg",
  "/storage/0703c4e4bf251218c562081cd6d5cc78.png",
  "/storage/29e4a7bf3231d7a672949388398d2413.png",
  "/storage/cbfc915e41ad96f1cd08caf6dec6cf5e.png",
];
