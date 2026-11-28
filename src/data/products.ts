export type ProductStatus = 'Released' | 'Development' | 'Planned';

export interface Product {
  slug: string;
  name: string;
  category: string;
  categoryEn: string;
  status: ProductStatus;
  summary: string;
  summaryEn: string;
  description: string;
  descriptionEn: string;
  tags: string[];
}

export const products: Product[] = [
  {
    slug: 'xionshell', name: 'XionShell', category: 'Системные инструменты', categoryEn: 'System tools', status: 'Released',
    summary: 'Командная оболочка Windows с собственным интерфейсом и набором внутренних команд.',
    summaryEn: 'A Windows command shell with its own interface and set of internal commands.',
    description: 'Самый ранний известный проект линейки. Разрабатывался на Python с использованием встроенных BAT-сценариев. XMD (Xion Command) и XSH CLI Terminal являются альтернативными названиями одного продукта и описываются в рамках этой страницы.',
    descriptionEn: 'The earliest known project in the product line. Built with Python and embedded BAT scripts. XMD (Xion Command) and XSH CLI Terminal are alternative names for the same product and are documented on this page.',
    tags: ['Python', 'Windows', 'Shell']
  },
  {
    slug: 'easyreserve', name: 'EasyReserve', category: 'Утилиты резервирования', categoryEn: 'Backup utilities', status: 'Released',
    summary: 'CLI-утилита резервного копирования с UX-ориентированным интерфейсом.',
    summaryEn: 'A command-line backup utility with a user-focused interface.',
    description: 'Консольная утилита для создания, восстановления и управления резервными копиями. Проект включает операции проверки целостности, сравнения копий и выборочного восстановления.',
    descriptionEn: 'A console utility for creating, restoring, and managing backups. It includes integrity checks, backup comparison, and selective restore operations.',
    tags: ['Python', 'CLI', 'Backup']
  },
  {
    slug: 'xquick', name: 'XQuick', category: 'Программы резервного копирования', categoryEn: 'Backup software', status: 'Released',
    summary: 'Настольное приложение для создания и управления резервными копиями.',
    summaryEn: 'A desktop application for creating and managing backups.',
    description: 'Графическое продолжение направления резервного копирования. Приложение ориентировано на ручное и запланированное резервирование, восстановление, анализ копий, журналы и обслуживание кэша.',
    descriptionEn: 'A graphical continuation of the backup software line. It focuses on manual and scheduled backups, restore, backup analysis, logs, and cache maintenance.',
    tags: ['Python', 'PyQt6', 'Desktop']
  },
  {
    slug: 'xhub', name: 'XHub', category: 'Инструменты разработчика', categoryEn: 'Developer tools', status: 'Development',
    summary: 'Единая рабочая среда для инструментов разработчика.',
    summaryEn: 'A unified workspace for developer tools.',
    description: 'Концепция объединяет быстрый доступ к инструментам, сведения о системе, файловые операции, мини-браузер и средства разработчика. Детали реализации и состав функций уточняются по мере развития проекта.',
    descriptionEn: 'The concept brings together quick access to tools, system information, file operations, a mini browser, and developer utilities. Implementation details and the feature set are being refined.',
    tags: ['Windows', 'Developer tools']
  },
  {
    slug: 'xpad', name: 'XPad', category: 'Текстовые редакторы', categoryEn: 'Text editors', status: 'Planned',
    summary: 'Интеллектуальный текстовый редактор с подсказками и поддержкой языков.',
    summaryEn: 'An intelligent text editor with suggestions and language support.',
    description: 'Планируемый редактор с функциями автокоррекции, подсказок, подсветки синтаксиса и языковых словарей.',
    descriptionEn: 'A planned editor with autocorrection, suggestions, syntax highlighting, and language dictionaries.',
    tags: ['Editor', 'Productivity']
  },
  {
    slug: 'xstorage', name: 'XStorage', category: 'Управление файлами', categoryEn: 'File management', status: 'Planned',
    summary: 'Файловый менеджер с контекстными действиями и перетаскиванием.',
    summaryEn: 'A file manager with context-aware actions and drag-and-drop.',
    description: 'Планируемый инструмент управления файлами и папками с контекстными операциями и интеграцией с другими приложениями экосистемы.',
    descriptionEn: 'A planned file and folder manager with context actions and integration with other ecosystem applications.',
    tags: ['File manager', 'Windows']
  },
  {
    slug: 'xmedia', name: 'XMedia', category: 'Мультимедийные инструменты', categoryEn: 'Media tools', status: 'Planned',
    summary: 'Мультимедийный просмотрщик в экосистеме Usersoft.',
    summaryEn: 'A media viewer in the Usersoft ecosystem.',
    description: 'Запланированное приложение для просмотра мультимедийных файлов. Подробные спецификации будут добавлены после фиксации требований.',
    descriptionEn: 'A planned application for viewing media files. Detailed specifications will be added once requirements are finalized.',
    tags: ['Media', 'Viewer']
  },
  {
    slug: 'wave-terminal', name: 'Wave Terminal', category: 'Системные инструменты', categoryEn: 'System tools', status: 'Development',
    summary: 'Самостоятельная командная оболочка с перспективой интеграции продуктов Usersoft.',
    summaryEn: 'An independent command shell designed for future integration with Usersoft products.',
    description: 'Отдельный проект оболочки (Shell), а не диспетчер команд и не надстройка над CMD или PowerShell. Архитектура предусматривает собственную среду выполнения и дальнейшую интеграцию с продуктами экосистемы.',
    descriptionEn: 'An independent Shell project, not a command dispatcher or a layer on top of CMD or PowerShell. Its architecture calls for its own execution environment and future integration with Usersoft products.',
    tags: ['Shell', 'Terminal', 'Development']
  }
];
