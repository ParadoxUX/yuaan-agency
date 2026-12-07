export type DealType = 'buy' | 'rent';
export type PropertyCategory = 'Квартира' | 'Комната' | 'Дом' | 'Участок' | 'Дача';

export interface ClassicProperty {
  id: string;
  deal: DealType;
  category: PropertyCategory;
  title: string;
  description: string;
  price: number;
  area: number;
  rooms: number;
  floor: number;
  totalFloors: number;
  address: string;
  images: string[];
  views: number;
  calls: number;
  createdAt: string;
}

export type ArticleTag =
  | 'Наличный расчет'
  | 'Материнский капитал'
  | 'Ипотека'
  | 'Опека'
  | 'Жилищный капитал'
  | 'Консультация';

export interface ClassicArticle {
  id: string;
  tag: ArticleTag;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
}

export interface ClassicNews {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
}

export interface ClassicService {
  id: string;
  title: string;
  tag: ArticleTag;
  description: string;
  priceNote: string;
}

export interface ClassicReview {
  id: string;
  author: string;
  dealInfo: string;
  text: string;
  date: string;
}

export interface AgencyContacts {
  brandShort: string;
  brandSubtitle: string;
  phone1: string;
  phone1Href: string;
  phone2: string;
  phone2Href: string;
  workingHours: string;
  email: string;
  address: string;
  telegramHandle: string;
  telegramUrl: string;
  vkUrl: string;
  okUrl: string;
}

export const INITIAL_CONTACTS: AgencyContacts = {
  brandShort: 'ЮАН',
  brandSubtitle: 'АГЕНТСТВО НЕДВИЖИМОСТИ "ЮЛИЯ"',
  phone1: '+7 908 552-00-15',
  phone1Href: 'tel:+79085520015',
  phone2: '+7 900 310-83-63',
  phone2Href: 'tel:+79003108363',
  workingHours: 'Пн-Сб 9:00-19:00',
  email: 'info@anyuliya.ru',
  address: 'г. Маркс, проспект Ленина, 101Б (вывеска «Юлия»)',
  telegramHandle: '@anyuliya',
  telegramUrl: 'https://t.me/anyuliya',
  vkUrl: 'https://vk.com',
  okUrl: 'https://ok.ru',
};

export const INITIAL_PROPERTIES: ClassicProperty[] = [
  {
    id: 'prop-1',
    deal: 'buy',
    category: 'Квартира',
    title: 'Продаю светлую, теплую однокомнатную квартиру в хорошем районе',
    description:
      'Рядом школа 3, детские сады, магазины, детская поликлиника. В квартире сделан косметический ремонт, заменены трубы, батареи. Натяжные потолки (частично), пластиковые окна, межкомнатные двери. Остается кух. гарнитур, сплит система.',
    price: 1500000,
    area: 32,
    rooms: 1,
    floor: 3,
    totalFloors: 5,
    address: 'г. Маркс, пр-т Ленина',
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80',
    ],
    views: 18,
    calls: 4,
    createdAt: '2026-12-01',
  },
  {
    id: 'prop-2',
    deal: 'buy',
    category: 'Квартира',
    title: 'Продам 2-х комнатную квартиру в центре города с ремонтом',
    description:
      'Уютная двухкомнатная квартира с изолированными комнатами, застеклённой лоджией и просторной кухней. Документы полностью готовы к сделке, подходит под ипотеку и материнский капитал.',
    price: 2400000,
    area: 47,
    rooms: 2,
    floor: 2,
    totalFloors: 5,
    address: 'г. Маркс, ул. Кирова',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&q=80',
    ],
    views: 24,
    calls: 6,
    createdAt: '2026-12-02',
  },
  {
    id: 'prop-3',
    deal: 'buy',
    category: 'Дом',
    title: 'Продам отдельно стоящий жилой дом с ухоженным участком',
    description:
      'Тёплый кирпичный дом со всеми коммуникациями (газ, вода, канализация), баней и плодовым садом. Тихая улица, удобный круглогодичный подъезд.',
    price: 3100000,
    area: 68,
    rooms: 3,
    floor: 1,
    totalFloors: 1,
    address: 'г. Маркс, р-н Волга',
    images: [
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=900&q=80',
    ],
    views: 31,
    calls: 8,
    createdAt: '2026-12-03',
  },
  {
    id: 'prop-4',
    deal: 'buy',
    category: 'Квартира',
    title: 'Продам 3-х комнатную квартиру для большой семьи',
    description:
      'Просторная планировка на две стороны, тёплый кирпичный дом, чистый подъезд, доброжелательные соседи. В шаговой доступности детский сад и набережная.',
    price: 3250000,
    area: 62,
    rooms: 3,
    floor: 3,
    totalFloors: 5,
    address: 'г. Маркс, пр-т Строителей',
    images: [
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80',
    ],
    views: 15,
    calls: 3,
    createdAt: '2026-12-04',
  },
  {
    id: 'prop-5',
    deal: 'buy',
    category: 'Комната',
    title: 'Уютная комната в общежитии секционного типа со своим санузлом',
    description:
      'Чистая светлая комната после ремонта, пластиковое окно, новая входная дверь. Отличный вариант для старта или сдачи в аренду.',
    price: 680000,
    area: 18,
    rooms: 1,
    floor: 4,
    totalFloors: 5,
    address: 'г. Маркс, ул. Интернациональная',
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80',
    ],
    views: 12,
    calls: 2,
    createdAt: '2026-12-05',
  },
  {
    id: 'prop-6',
    deal: 'buy',
    category: 'Участок',
    title: 'Земельный участок ИЖС 8 соток с коммуникациями по границе',
    description:
      'Ровный сухой участок правильной формы под строительство жилого дома. Газ, электричество и центральная вода проходят по меже.',
    price: 750000,
    area: 800,
    rooms: 1,
    floor: 1,
    totalFloors: 1,
    address: 'г. Маркс, мкр. Южный',
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80',
    ],
    views: 9,
    calls: 2,
    createdAt: '2026-12-05',
  },
  {
    id: 'prop-7',
    deal: 'rent',
    category: 'Квартира',
    title: 'Сдаю 1-комнатную квартиру с мебелью и техникой на длительный срок',
    description:
      'Аккуратная квартира в центре города: холодильник, стиральная машина, диван, шкаф, интернет. Сдаётся порядочной семье или одному человеку.',
    price: 14000,
    area: 34,
    rooms: 1,
    floor: 2,
    totalFloors: 5,
    address: 'г. Маркс, пр-т Ленина',
    images: [
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80',
    ],
    views: 27,
    calls: 9,
    createdAt: '2026-12-06',
  },
];

export const INITIAL_ARTICLES: ClassicArticle[] = [
  {
    id: 'art-1',
    tag: 'Ипотека',
    title: 'Конфискованные квартиры и проверка юридической чистоты',
    excerpt:
      'Разбираем, как безопасно проверять историю собственников, обременения и аресты перед передачей задатка за жильё.',
    content:
      'Перед покупкой любой квартиры важно проверить выписку из ЕГРН, отсутствие долгов по капитальному ремонту, зарегистрированных лиц и судебных споров. В агентстве «ЮАН» мы проводим полную правовую экспертизу объекта до подписания предварительного договора.',
    image:
      'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=900&q=80',
    date: '02.12.2026',
  },
  {
    id: 'art-2',
    tag: 'Консультация',
    title: 'Защита покупателей: на что смотреть при осмотре квартиры',
    excerpt:
      'Чек-лист из 10 пунктов: документы собственника, перепланировки, состояние коммуникаций и расчёты без риска.',
    content:
      'При покупке вторичного жилья всегда сверяйте технический паспорт с фактической планировкой, проверяйте согласие супруга на продажу и используйте безопасные формы расчётов через аккредитив или банковскую ячейку.',
    image:
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80',
    date: '28.11.2026',
  },
  {
    id: 'art-3',
    tag: 'Опека',
    title: 'Сделки с органами опеки и детскими долями без задержек',
    excerpt:
      'Пошагово объясняем, как получить разрешение опеки на продажу квартиры и выделить доли детям в новом жилье.',
    content:
      'Если среди собственников есть несовершеннолетние дети, продажа возможна только с предварительного согласия органов опеки и попечительства. Мы помогаем собрать пакет документов с первого раза и сопровождаем у нотариуса.',
    image:
      'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=900&q=80',
    date: '20.11.2026',
  },
  {
    id: 'art-4',
    tag: 'Материнский капитал',
    title: 'Как использовать материнский капитал на покупку дома или квартиры',
    excerpt:
      'Разбираем покупку с маткапиталом до и после 3 лет ребёнка, а также оформление обязательства по выделению долей.',
    content:
      'Материнский капитал можно направить на первоначальный взнос по ипотеке сразу после рождения ребёнка либо на прямую покупку жилья после достижения ребёнком трёх лет. Поможем оформить заявку без отказа.',
    image:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80',
    date: '14.11.2026',
  },
];

export const INITIAL_NEWS: ClassicNews[] = [
  {
    id: 'news-1',
    title: 'Снижение ставки для зарплатных клиентов Сбербанка на 1%',
    excerpt:
      'Через наше агентство вы можете подать заявку на ипотеку как партнёру ПАО Сбербанк со скидкой к базовой ставке.',
    content:
      'Агентство недвижимости «ЮАН» является официальным партнёром ПАО Сбербанк России. Подаём заявку прямо из офиса в г. Маркс и помогаем одобрить ипотеку на вторичное жильё, дом или строительство.',
    date: '05.12.2026',
  },
  {
    id: 'news-2',
    title: 'Новые правила регистрации прав на жилые дома и участки',
    excerpt:
      'Упрощённый порядок оформления в собственность домов и хозяйственных построек для жителей Саратовской области.',
    content:
      'Напоминаем, что оформить право собственности на жилой дом можно в упрощённом порядке при наличии правоустанавливающих документов на земельный участок и технического плана.',
    date: '01.12.2026',
  },
  {
    id: 'news-3',
    title: 'Бесплатная оценка рыночной стоимости вашей недвижимости',
    excerpt:
      'Подскажем реальную цену продажи квартиры или дома в Марксе и подготовим объект к быстрой сделке.',
    content:
      'Оставьте заявку по телефону или в Telegram — выедем на объект, сделаем фотографии и составим план продажи в комфортные для вашей семьи сроки.',
    date: '25.11.2026',
  },
  {
    id: 'news-4',
    title: 'Открыт приём заявок на подбор жилья по жилищным сертификатам',
    excerpt:
      'Работаем со всеми видами государственных сертификатов, военной ипотекой и субсидиями.',
    content:
      'Подберём проверенную квартиру или дом, подходящие под требования банка и государственных программ, и сопроводим расчёты до получения ключей.',
    date: '18.11.2026',
  },
];

export const INITIAL_SERVICES: ClassicService[] = [
  {
    id: 'srv-1',
    title: 'Покупка и продажа недвижимости (Наличный расчет)',
    tag: 'Наличный расчет',
    description:
      'Полное сопровождение сделки купли-продажи квартир, домов, комнат, дач и земельных участков с проверкой всех документов.',
    priceNote: 'По договору',
  },
  {
    id: 'srv-2',
    title: 'Одобрение ипотеки (Партнёр ПАО Сбербанк)',
    tag: 'Ипотека',
    description:
      'Подача заявки в банк-партнёр, подбор оптимальной программы, оценка объекта и страхование.',
    priceNote: 'Бесплатно при подборе',
  },
  {
    id: 'srv-3',
    title: 'Сделки с материнским и жилищным капиталом',
    tag: 'Материнский капитал',
    description:
      'Покупка жилья с использованием средств материнского капитала и государственных сертификатов.',
    priceNote: 'Под ключ',
  },
  {
    id: 'srv-4',
    title: 'Сопровождение сделок с органами опеки',
    tag: 'Опека',
    description:
      'Подготовка документов для разрешения органов опеки, нотариальное оформление и выделение долей детям.',
    priceNote: 'Полное ведение',
  },
  {
    id: 'srv-5',
    title: 'Консультации и проверка документов перед покупкой',
    tag: 'Консультация',
    description:
      'Юридическая проверка собственников, составление договоров купли-продажи, дарения, аренды.',
    priceNote: 'В офисе или онлайн',
  },
];

export const INITIAL_REVIEWS: ClassicReview[] = [
  {
    id: 'rev-1',
    author: 'Семья Морозовых',
    dealInfo: 'Покупка 2-комнатной квартиры в ипотеку',
    text: 'Огромное спасибо Юлии и команде «ЮАН»! Очень переживали за ипотеку и документы, но нас провели буквально за руку от первого просмотра до получения ключей.',
    date: '30.11.2026',
  },
  {
    id: 'rev-2',
    author: 'Елена Викторовна К.',
    dealInfo: 'Продажа дома и покупка квартиры с опекой',
    text: 'Сложная альтернативная сделка с двумя детьми прошла спокойно и без нервов. Всё объясняли простым языком, всегда были на связи.',
    date: '19.11.2026',
  },
  {
    id: 'rev-3',
    author: 'Александр и Дарья',
    dealInfo: 'Покупка первой квартиры с маткапиталом',
    text: 'Подобрали светлую квартиру в нужном районе рядом со школой. Сразу в офисе помогли оформить заявку в Сбербанк.',
    date: '07.11.2026',
  },
];
