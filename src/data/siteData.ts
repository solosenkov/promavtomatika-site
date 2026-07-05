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
  { label: 'Проекты', value: '40+ завершённых проектов' },
  { label: 'Регионы', value: 'РФ и СНГ' },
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
    icon: Building2,
    title: 'ОБПмУ по городу Орёл',
    subtitle: 'Сайт и учёт заявок для городского бюджетного предприятия',
    text: 'Обновили публичный сайт, структурировали услуги и добавили понятную форму обращений. Внутри настроили учёт заявок со статусами, ответственными и базовой отчётностью.',
  },
  {
    icon: BookOpen,
    title: 'Музей Красного дерева, Суздаль',
    subtitle: 'Сайт для музея с календарём событий',
    text: 'Собрали спокойный визуальный стиль, каталог экспозиций и календарь мероприятий. Администраторы получили простой сценарий публикации новостей и событий без участия разработчика.',
  },
  {
    icon: Banknote,
    title: 'Сеть столовых «Тёща на кухне»',
    subtitle: 'Сайт сети столовых и сбор обратной связи',
    text: 'Запустили сайт с адресами точек, меню и формой обратной связи. Руководитель видит обращения по филиалам, а команда быстрее реагирует на повторяющиеся вопросы гостей.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Компания «Аллегро», г. Орёл',
    subtitle: 'Корпоративный сайт и CRM для отдела продаж',
    text: 'Пересобрали структуру корпоративного сайта и подключили CRM для обработки входящих заявок. Отдел продаж получил единый журнал лидов, задач и источников обращений.',
  },
];

export const partners = [
  {
    name: 'ОРЁЛ',
    fullName: 'ОБПмУ по городу Орёл',
    descriptor: 'Городская инфраструктура',
    code: 'ОР',
    mark: 'municipal',
    logoStyle: 'stack',
    accent: '#167D7F',
    surface: '#F1F7F7',
  },
  {
    name: 'REDWOOD',
    fullName: 'Музей Красного дерева',
    descriptor: 'Культура и события',
    code: 'RM',
    mark: 'tree',
    logoStyle: 'serif',
    accent: '#8F3F2D',
    surface: '#F8F1ED',
  },
  {
    name: 'Тёща',
    fullName: 'Сеть столовых «Тёща на кухне»',
    descriptor: 'Сеть общепита',
    code: 'ТК',
    mark: 'table',
    logoStyle: 'warm',
    accent: '#C7872C',
    surface: '#FAF4E8',
  },
  {
    name: 'Allegro',
    fullName: 'Компания «Аллегро»',
    descriptor: 'Продажи и CRM',
    code: 'AG',
    mark: 'allegro',
    logoStyle: 'italic',
    accent: '#254E7B',
    surface: '#EEF3F8',
  },
  {
    name: 'North Service',
    fullName: 'Северный сервисный центр',
    descriptor: 'Сервисные заявки',
    code: 'NS',
    mark: 'north',
    logoStyle: 'tech',
    accent: '#315D5F',
    surface: '#EEF5F4',
  },
  {
    name: 'ПромТех Учёт',
    fullName: 'ПромТех Учёт',
    descriptor: 'Учётные системы',
    code: 'ПУ',
    mark: 'ledger',
    logoStyle: 'mono',
    accent: '#36465F',
    surface: '#F0F3F8',
  },
  {
    name: 'Горпространства',
    fullName: 'Городские пространства',
    descriptor: 'Публичные сервисы',
    code: 'ГП',
    mark: 'city',
    logoStyle: 'wide',
    accent: '#4B6B4F',
    surface: '#F0F5EF',
  },
  {
    name: 'Лаб. решений',
    fullName: 'Лаборатория решений',
    descriptor: 'Автоматизация',
    code: 'ЛР',
    mark: 'lab',
    logoStyle: 'light',
    accent: '#5B5069',
    surface: '#F4F1F7',
  },
];

export const principles = [
  { icon: BadgeCheck, text: 'Сначала задача, затем технология' },
  { icon: Network, text: 'Архитектура, которую можно сопровождать' },
  { icon: ShieldCheck, text: 'Прозрачные сроки и понятные этапы' },
  { icon: Handshake, text: 'Спокойная коммуникация без технической воды' },
];

export const workflow = ['Анализ', 'Проектирование', 'Разработка', 'Запуск', 'Сопровождение'];
