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
  githubUrl?: string;
  downloadUrl?: string;
}

export const products: Product[] = [
  {
    slug: 'xionshell', name: 'XionShell', category: 'Системные инструменты', categoryEn: 'System tools', status: 'Released',
    summary: 'Командная оболочка Windows с собственным интерфейсом и набором внутренних команд.',
    summaryEn: 'A Windows command shell with its own interface and set of internal commands.',
    description: 'Ранний CLI-проект Usersoft, созданный на Python с использованием встроенных BAT-сценариев. XionShell стал основой для логического продолжения линейки — настольного приложения XMD.',
    descriptionEn: 'An early Usersoft CLI project built with Python and embedded BAT scripts. XionShell became the foundation for XMD, the desktop successor in the same product line.',
    tags: ['Python', 'Windows', 'CLI', 'Shell']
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
    slug: 'xmd', name: 'XMD & XMD Commander', category: 'Системные инструменты', categoryEn: 'System tools', status: 'Released',
    summary: 'XMD v2.1: графическая командная среда Windows и панельный файловый менеджер.',
    summaryEn: 'XMD v2.1: a Windows graphical command environment and a panel-based file manager.',
    description: 'XMD — Desktop-продолжение XionShell. Пакет версии 2.1 включает терминал с командами управления файлами, запуском CMD и PowerShell, а также XMD Commander со встроенным редактором. Commander работает как интегрированная панель и как самостоятельное приложение.',
    descriptionEn: 'XMD is the desktop successor to XionShell. Version 2.1 includes a terminal with file-management commands and CMD/PowerShell sessions, plus XMD Commander with a built-in editor. Commander runs both as an integrated panel and as a standalone application.',
    tags: ['Python', 'PyQt6', 'Windows', 'Desktop', 'Terminal', 'File manager'],
    githubUrl: 'https://github.com/Usersoft-Inc/XMD',
    downloadUrl: 'https://github.com/Usersoft-Inc/XMD/releases'
  }
];
