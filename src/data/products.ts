export type ProductStatus = 'Released' | 'Development' | 'Planned';

export interface Product {
  slug: string;
  name: string;
  category: string;
  status: ProductStatus;
  summary: string;
  description: string;
  tags: string[];
}

export const products: Product[] = [
  {
    slug: 'xionshell',
    name: 'XionShell',
    category: 'System tools',
    status: 'Released',
    summary: 'Командная оболочка Windows с собственным интерфейсом и набором внутренних команд.',
    description: 'Самый ранний известный проект линейки. Разрабатывался на Python с использованием встроенных BAT-сценариев. XMD (Xion Command) и XSH CLI Terminal являются альтернативными названиями одного продукта и описываются в рамках этой страницы.',
    tags: ['Python', 'Windows', 'Shell']
  },
  {
    slug: 'easyreserve',
    name: 'EasyReserve',
    category: 'Backup utilities',
    status: 'Released',
    summary: 'CLI-утилита резервного копирования с UX-ориентированным интерфейсом.',
    description: 'Консольная утилита для создания, восстановления и управления резервными копиями. Проект включает операции проверки целостности, сравнения копий и выборочного восстановления.',
    tags: ['Python', 'CLI', 'Backup']
  },
  {
    slug: 'xquick',
    name: 'XQuick',
    category: 'Backup software',
    status: 'Released',
    summary: 'Настольное приложение для создания и управления резервными копиями.',
    description: 'Графическое продолжение направления резервного копирования. Приложение ориентировано на ручное и запланированное резервирование, восстановление, анализ копий, журналы и обслуживание кэша.',
    tags: ['Python', 'PyQt6', 'Desktop']
  },
  {
    slug: 'xhub',
    name: 'XHub',
    category: 'Developer tools',
    status: 'Development',
    summary: 'Единая рабочая среда для инструментов разработчика.',
    description: 'Концепция объединяет быстрый доступ к инструментам, сведения о системе, файловые операции, мини-браузер и средства разработчика. Детали реализации и состав функций уточняются по мере развития проекта.',
    tags: ['Windows', 'Developer tools']
  },
  {
    slug: 'xpad',
    name: 'XPad',
    category: 'Text editors',
    status: 'Planned',
    summary: 'Интеллектуальный текстовый редактор с подсказками и поддержкой языков.',
    description: 'Планируемый редактор с функциями автокоррекции, подсказок, подсветки синтаксиса и языковых словарей.',
    tags: ['Editor', 'Productivity']
  },
  {
    slug: 'xstorage',
    name: 'XStorage',
    category: 'File management',
    status: 'Planned',
    summary: 'Файловый менеджер с контекстными действиями и перетаскиванием.',
    description: 'Планируемый инструмент управления файлами и папками с контекстными операциями и интеграцией с другими приложениями экосистемы.',
    tags: ['File manager', 'Windows']
  },
  {
    slug: 'xmedia',
    name: 'XMedia',
    category: 'Media tools',
    status: 'Planned',
    summary: 'Мультимедийный просмотрщик в экосистеме Usersoft.',
    description: 'Запланированное приложение для просмотра мультимедийных файлов. Подробные спецификации будут добавлены после фиксации требований.',
    tags: ['Media', 'Viewer']
  },
  {
    slug: 'wave-terminal',
    name: 'Wave Terminal',
    category: 'System tools',
    status: 'Development',
    summary: 'Самостоятельная командная оболочка с перспективой интеграции продуктов Usersoft.',
    description: 'Отдельный проект оболочки (Shell), а не диспетчер команд и не надстройка над CMD или PowerShell. Архитектура предусматривает собственную среду выполнения и дальнейшую интеграцию с продуктами экосистемы.',
    tags: ['Shell', 'Terminal', 'Development']
  }
];