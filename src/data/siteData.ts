import {
  ArrowRightLeft,
  BadgeCheck,
  Banknote,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  ClipboardList,
  DatabaseZap,
  GraduationCap,
  Handshake,
  Headphones,
  Landmark,
  LayoutTemplate,
  LifeBuoy,
  Network,
  Settings2,
  ShieldCheck,
  Store,
} from 'lucide-react';

export const navItems = [
  { label: 'Главная', href: '#home' },
  { label: 'Услуги', href: '#services' },
  { label: 'Кейсы', href: '#cases' },
  { label: 'О компании', href: '#about' },
  { label: 'Контакты', href: '#contacts' },
];

export const metrics = [
  { label: 'Опыт', value: '8+ лет' },
  { label: 'Проекты', value: '20+ завершённых проектов' },
  { label: 'Регионы', value: 'РФ, СНГ, Азия' },
];

export const audiences = [
  {
    icon: GraduationCap,
    title: 'Образовательные учреждения',
    text: 'Сайты, личные кабинеты, формы заявок и понятные цифровые сервисы для школ, колледжей и учебных центров.',
  },
  {
    icon: Landmark,
    title: 'Бюджетные организации',
    text: 'Аккуратные публичные сайты, учёт обращений и внутренние инструменты с прозрачной структурой данных.',
  },
  {
    icon: Headphones,
    title: 'Сервисные компании',
    text: 'CRM, маршрутизация заявок, интеграции с телефонией, почтой и мессенджерами для стабильной операционной работы.',
  },
  {
    icon: Store,
    title: 'Малый и средний бизнес',
    text: 'Корпоративные сайты, воронки, аналитика и автоматизация повторяющихся процессов без лишней сложности.',
  },
];

export const services = [
  {
    icon: LayoutTemplate,
    title: 'Сайты под ключ',
    text: 'Проектируем и запускаем корпоративные сайты, лендинги, каталоги и промо-страницы с понятной структурой.',
    items: ['Адаптивный интерфейс', 'SEO-база и аналитика', 'Редактируемый контент'],
  },
  {
    icon: ClipboardList,
    title: 'CRM и учётные системы',
    text: 'Собираем рабочие панели для заявок, клиентов, сделок и внутренних регламентов.',
    items: ['Роли и статусы', 'История взаимодействий', 'Отчёты для руководителя'],
  },
  {
    icon: Settings2,
    title: 'Автоматизация процессов',
    text: 'Переводим повторяющиеся операции в понятные сценарии, чтобы команда меньше теряла время на ручную работу.',
    items: ['Маршруты заявок', 'Уведомления', 'Регламентные задачи'],
  },
  {
    icon: ArrowRightLeft,
    title: 'Интеграции',
    text: 'Связываем сайт, CRM, почту, телефонию, формы, таблицы и внешние сервисы в единую систему.',
    items: ['API и вебхуки', 'Импорт и экспорт', 'Синхронизация данных'],
  },
  {
    icon: LifeBuoy,
    title: 'Сопровождение и развитие',
    text: 'Поддерживаем запущенные решения, добавляем функции и помогаем системе расти вместе с задачами бизнеса.',
    items: ['Техническая поддержка', 'Мониторинг', 'План развития'],
  },
];

export const cases = [
  {
    icon: BriefcaseBusiness,
    title: 'Tolik Tours, Нячанг',
    subtitle: 'Полная цифровая автоматизация тур-агентства',
    text: 'Сайт, CRM и Telegram-бот под ключ. Самое популярное тур-агентство в Нячанге теперь принимает заявки 24/7: сайт генерирует лиды, бот записывает клиентов, CRM ведёт учёт расписания и заявок. Полный цикл — от привлечения до записи — без ручного ввода.',
    url: 'https://toliktours.ru',
  },
  {
    icon: GraduationCap,
    title: 'RikiTiki, Вьетнам',
    subtitle: 'Маркетплейс детских услуг',
    text: 'Веб-платформа, связывающая родителей и провайдеров детских услуг (аниматоры, площадки, мероприятия). Лучший детский маркетплейс Вьетнама. Многоязычный интерфейс (RU/EN/VN), система бронирования, Telegram-бот для уведомлений. Mobile-first, адаптивный дизайн.',
    url: 'https://riki-tiki.org',
  },
  {
    icon: DatabaseZap,
    title: 'Lendoso — AI-аудит лендингов',
    subtitle: 'SaaS-платформа для автоматического QA',
    text: 'Сервис автоматического аудита лендингов: ввод URL — Playwright собирает данные DOM, скриншоты, ошибки консоли. AI анализирует UX, контент и конверсию. Время проверки одного лендинга сократилось с 2 часов до 2 минут. Двуязычный интерфейс, архив проверок.',
  },
  {
    icon: Building2,
    title: 'CRM для частных заказчиков',
    subtitle: 'Автоматизация бизнес-процессов',
    text: 'Множество CRM-систем и решений для автоматизации малого бизнеса: учёт клиентов, заявок, записей, расписаний. Интеграции с мессенджерами (Telegram, WhatsApp), платёжными системами, 1С. Каждая система заменяла ручное ведение таблиц и бумажных журналов.',
  },
];

export const partners = [
  {
    name: 'TOLIK TOURS',
    fullName: 'Tolik Tours, Нячанг',
    descriptor: 'Туризм и автоматизация',
    code: 'ТТ',
    mark: 'tourism',
    logoStyle: 'stack',
    accent: '#087A78',
    surface: '#F0FAF9',
  },
  {
    name: 'RIKITIKI',
    fullName: 'RikiTiki — маркетплейс детских услуг',
    descriptor: 'Маркетплейс и бронирование',
    code: 'RT',
    mark: 'marketplace',
    logoStyle: 'serif',
    accent: '#5B4B8A',
    surface: '#F4F1FA',
  },
  {
    name: 'LENDOSO',
    fullName: 'Lendoso — AI-аудит лендингов',
    descriptor: 'SaaS и автоматизация QA',
    code: 'LD',
    mark: 'saas',
    logoStyle: 'tech',
    accent: '#245D8F',
    surface: '#EEF5F8',
  },
  {
    name: 'CRM-ПРОЕКТЫ',
    fullName: 'CRM и автоматизация для частных заказчиков',
    descriptor: 'Автоматизация бизнес-процессов',
    code: 'CRM',
    mark: 'automation',
    logoStyle: 'mono',
    accent: '#263849',
    surface: '#F0F3F8',
  },
];

export const principles = [
  { icon: BadgeCheck, text: 'Сначала задача, затем технология' },
  { icon: Network, text: 'Архитектура, которую можно сопровождать' },
  { icon: ShieldCheck, text: 'Прозрачные сроки и понятные этапы' },
  { icon: Handshake, text: 'Спокойная коммуникация без технической воды' },
];

export const workflow = ['Анализ', 'Проектирование', 'Разработка', 'Тестирование', 'Запуск', 'Сопровождение'];

export const githubUrl = 'https://github.com/solosenkov';
export const projectUrls = {
  tolikTours: 'https://toliktours.ru',
  rikitiki: 'https://riki-tiki.org',
};
