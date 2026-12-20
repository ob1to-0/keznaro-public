export type Locale = "en" | "ru";

export interface LifecycleStage {
  id: string;
  step: string;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  safeguard: Record<Locale, string>;
  statusBadge: Record<Locale, string>;
  previewTitle: Record<Locale, string>;
  previewRows: Array<{
    label: Record<Locale, string>;
    value: Record<Locale, string>;
    tone?: "accent" | "success" | "neutral";
  }>;
}

export interface RoleWorkspace {
  id: string;
  label: Record<Locale, string>;
  headline: Record<Locale, string>;
  description: Record<Locale, string>;
  capabilities: Record<Locale, string[]>;
  boundary: Record<Locale, string>;
}

export const PLATFORM_LOCALES: Array<{ code: string; label: string }> = [
  { code: "en", label: "English" },
  { code: "ru", label: "Русский" },
  { code: "kk", label: "Қазақша" },
  { code: "uz-Latn", label: "O‘zbekcha" },
  { code: "ky", label: "Кыргызча" },
  { code: "be", label: "Беларуская" },
  { code: "az-Latn", label: "Azərbaycan" },
  { code: "hy", label: "Հայերեն" },
  { code: "zh-Hans-CN", label: "简体中文" },
  { code: "zh-Hant-TW", label: "繁體中文" },
  { code: "ja-JP", label: "日本語" },
  { code: "ko-KR", label: "한국어" },
];

export const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    id: "rules",
    step: "01",
    title: {
      en: "Versioned rules & tracks",
      ru: "Версионируемые правила и треки",
    },
    summary: {
      en: "Organizers define stages, scoring criteria, weights, and deadlines. Once published, rule snapshots are immutable so participants and experts always reference the exact same baseline.",
      ru: "Организаторы задают этапы, критерии оценки, веса и дедлайны. После публикации снимок правил фиксируется — участники и эксперты всегда работают по одной неизменной базе.",
    },
    safeguard: {
      en: "Immutable rule versions prevent mid-stage scoring drift.",
      ru: "Неизменяемые версии правил исключают скрытое изменение критериев в ходе этапа.",
    },
    statusBadge: {
      en: "Rules frozen · v2",
      ru: "Правила зафиксированы · v2",
    },
    previewTitle: {
      en: "Sample Championship — Stage 2 Rubric",
      ru: "Демо-чемпионат — Критерии 2-го этапа",
    },
    previewRows: [
      {
        label: { en: "Problem decomposition", ru: "Декомпозиция задачи" },
        value: { en: "Weight 30% · 0–25 pts", ru: "Вес 30% · 0–25 баллов" },
        tone: "neutral",
      },
      {
        label: { en: "Technical feasibility", ru: "Техническая реализуемость" },
        value: { en: "Weight 40% · 0–40 pts", ru: "Вес 40% · 0–40 баллов" },
        tone: "accent",
      },
      {
        label: { en: "Economic impact & presentation", ru: "Экономический эффект и защита" },
        value: { en: "Weight 30% · 0–35 pts", ru: "Вес 30% · 0–35 баллов" },
        tone: "neutral",
      },
      {
        label: { en: "Rule integrity", ru: "Контроль целостности" },
        value: { en: "Frozen prior to admission", ru: "Зафиксировано до допуска" },
        tone: "success",
      },
    ],
  },
  {
    id: "registration",
    step: "02",
    title: {
      en: "Teams & personal roster consent",
      ru: "Команды и личное согласие состава",
    },
    summary: {
      en: "Participants form teams, invite teammates, and submit applications. Every member confirms participation personally before the organizer admits the roster.",
      ru: "Участники формируют команды, приглашают коллег и подают заявки. Каждый участник лично подтверждает состав до допуска организатором.",
    },
    safeguard: {
      en: "No teammate can be silently registered into a competition without explicit consent.",
      ru: "Нельзя заявить участника в чемпионат без его явного личного подтверждения.",
    },
    statusBadge: {
      en: "Roster verified · 4/4",
      ru: "Состав подтверждён · 4/4",
    },
    previewTitle: {
      en: "Team North Star (Synthetic Demo)",
      ru: "Команда «Северная звезда» (демо)",
    },
    previewRows: [
      {
        label: { en: "Captain & 3 members", ru: "Капитан и 3 участника" },
        value: { en: "4/4 personal consents recorded", ru: "4/4 личных согласий получено" },
        tone: "success",
      },
      {
        label: { en: "Roster revision", ru: "Ревизия состава" },
        value: { en: "Locked for Stage 1 & Final", ru: "Закреплена за этапами" },
        tone: "neutral",
      },
      {
        label: { en: "Admission decision", ru: "Статус допуска" },
        value: { en: "Admitted by organizer", ru: "Допущена организатором" },
        tone: "accent",
      },
    ],
  },
  {
    id: "submissions",
    step: "03",
    title: {
      en: "Validated private submissions",
      ru: "Проверенный приём решений",
    },
    summary: {
      en: "Uploaded solutions are stored privately, integrity-checked, scanned for malware, and structurally verified in an isolated pipeline before becoming visible to reviewers.",
      ru: "Загруженные решения хранятся приватно, проходят проверку целостности, антивирусное сканирование и структурную валидацию в изолированном контуре до передачи экспертам.",
    },
    safeguard: {
      en: "Fail-closed validation blocks unverified or corrupted documents from reaching experts.",
      ru: "Отказобезопасная проверка не пропускает непроверенные или повреждённые файлы к экспертам.",
    },
    statusBadge: {
      en: "Receipt confirmed",
      ru: "Квитанция подтверждена",
    },
    previewTitle: {
      en: "Submission Receipt — Stage 2",
      ru: "Квитанция о сдаче — Этап 2",
    },
    previewRows: [
      {
        label: { en: "Artifacts", ru: "Файлы решения" },
        value: { en: "solution-deck.pdf · model-archive.zip", ru: "solution-deck.pdf · model-archive.zip" },
        tone: "neutral",
      },
      {
        label: { en: "Integrity & scan", ru: "Целостность и проверка" },
        value: { en: "SHA-256 matched · Structural check passed", ru: "SHA-256 совпал · Структура проверена" },
        tone: "success",
      },
      {
        label: { en: "Access scope", ru: "Доступ к файлам" },
        value: { en: "Private storage · Assigned reviewers only", ru: "Приватное хранилище · Только экспертам" },
        tone: "accent",
      },
    ],
  },
  {
    id: "judging",
    step: "04",
    title: {
      en: "Named & anonymous expert review",
      ru: "Именное и анонимное оценивание",
    },
    summary: {
      en: "Experts review assigned PDF submissions in a split-screen workspace beside frozen rubrics. Anonymous mode masks team metadata, while organizers monitor jury score dispersion and outlier flags.",
      ru: "Эксперты проверяют назначенные PDF-решения в двухпанельном режиме рядом с критериями. Анонимный режим скрывает данные команд, а организатор отслеживает разброс и выбросы оценок жюри.",
    },
    safeguard: {
      en: "Assignments are explicitly scoped per event and stage on the server.",
      ru: "Права эксперта строго ограничены назначенным этапом и работами на стороне сервера.",
    },
    statusBadge: {
      en: "Blind review active",
      ru: "Анонимная оценка",
    },
    previewTitle: {
      en: "Expert Panel Evaluation",
      ru: "Панель экспертной оценки",
    },
    previewRows: [
      {
        label: { en: "Submission token", ru: "Код работы" },
        value: { en: "SUB-042 (Team identity masked)", ru: "SUB-042 (название команды скрыто)" },
        tone: "accent",
      },
      {
        label: { en: "Completed reviews", ru: "Завершено проверок" },
        value: { en: "3 of 3 independent reviewers", ru: "3 из 3 независимых экспертов" },
        tone: "success",
      },
      {
        label: { en: "Aggregate score", ru: "Итоговый балл" },
        value: { en: "91.67 / 100.00", ru: "91.67 / 100.00" },
        tone: "neutral",
      },
    ],
  },
  {
    id: "results",
    step: "05",
    title: {
      en: "Immutable results, appeals & reassessment",
      ru: "Публикации результатов, апелляции и пересмотр",
    },
    summary: {
      en: "Published standings are immutable and content-hashed. Appeals and reassessments create a new versioned publication linked to its predecessor rather than silently rewriting history.",
      ru: "Опубликованные таблицы результатов неизменяемы и защищены хешем содержимого. Апелляции и пересмотры выпускают новую версию публикации со ссылкой на предыдущую, не переписывая историю.",
    },
    safeguard: {
      en: "Superseding publications preserve full rank lineage without leaking reviewer identities.",
      ru: "Повторные публикации сохраняют историю изменения мест без раскрытия экспертов.",
    },
    statusBadge: {
      en: "Publication v2 · Current",
      ru: "Публикация v2 · Актуальна",
    },
    previewTitle: {
      en: "Standing Lineage & Reassessment",
      ru: "История рейтинга и пересмотр",
    },
    previewRows: [
      {
        label: { en: "Current rank", ru: "Текущее место" },
        value: { en: "#1 (was #2 · delta +1 after appeal)", ru: "1 место (было 2 · +1 после апелляции)" },
        tone: "success",
      },
      {
        label: { en: "Publication chain", ru: "Цепочка версий" },
        value: { en: "v2 supersedes v1 · SHA-256 archived", ru: "v2 заменяет v1 · SHA-256 сохранён" },
        tone: "accent",
      },
      {
        label: { en: "Shared places", ru: "Равные баллы" },
        value: { en: "Equal scores share competition rank", ru: "При равных баллах место разделяется" },
        tone: "neutral",
      },
    ],
  },
  {
    id: "certificates",
    step: "06",
    title: {
      en: "Unicode certificates & audit protocols",
      ru: "Unicode-сертификаты и протоколы",
    },
    summary: {
      en: "Participants download branded Unicode PDF certificates with embedded QR codes linking directly to public /verify checks, and share achievements to LinkedIn. Organizers export structured protocols in JSON, CSV, XLSX, and PDF.",
      ru: "Участники скачивают брендированные Unicode PDF-сертификаты со встроенным QR-кодом на публичную проверку /verify и делятся ими в LinkedIn. Организаторы выгружают протоколы в JSON, CSV, XLSX и PDF.",
    },
    safeguard: {
      en: "Public certificate verification hides personal names by default until the recipient opts in.",
      ru: "Публичная проверка сертификата по умолчанию скрывает ФИО до явного согласия владельца.",
    },
    statusBadge: {
      en: "PDF / JSON / XLSX / CSV",
      ru: "PDF / JSON / XLSX / CSV",
    },
    previewTitle: {
      en: "Verifiable Outputs",
      ru: "Проверяемые документы",
    },
    previewRows: [
      {
        label: { en: "Certificate & QR", ru: "Сертификат и QR-код" },
        value: { en: "Unicode PDF · Vector QR → /verify", ru: "Unicode PDF · Векторный QR → /verify" },
        tone: "success",
      },
      {
        label: { en: "Protocol export", ru: "Экспорт протокола" },
        value: { en: "Criterion averages, revision counts, rank deltas", ru: "Средние по критериям, пересмотры, дельта мест" },
        tone: "accent",
      },
      {
        label: { en: "Privacy guarantee", ru: "Защита данных" },
        value: { en: "No reviewer IDs, emails, or internal comments", ru: "Без ID экспертов, email и внутренних заметок" },
        tone: "neutral",
      },
    ],
  },
];

export const ROLE_WORKSPACES: RoleWorkspace[] = [
  {
    id: "participant",
    label: { en: "Participant", ru: "Участник" },
    headline: {
      en: "Build teams, submit work, and verify achievements",
      ru: "Сборка команды, сдача решений и проверяемые сертификаты",
    },
    description: {
      en: "Participants discover public championships, recruit teammates, confirm competition rosters, upload validated files, track appeals, and control certificate privacy.",
      ru: "Участники находят открытые чемпионаты, собирают команды, подтверждают составы, загружают проверенные файлы, отслеживают апелляции и управляют приватностью сертификатов.",
    },
    capabilities: {
      en: [
        "Team creation, invitations, leadership transfer, and .ics schedule export",
        "Personal roster consent before organizer admission",
        "Submission receipts with integrity verification",
        "QR PDF certificates, LinkedIn sharing, opt-in PII consent, and HR Talent Pool profile",
      ],
      ru: [
        "Создание команд, приглашения, передача капитанства и экспорт расписания .ics",
        "Личное согласие на участие в составе до допуска",
        "Квитанции загрузки с проверкой целостности",
        "QR PDF-сертификаты, публикация в LinkedIn, согласие на ФИО и opt-in профиль в HR Talent Pool",
      ],
    },
    boundary: {
      en: "Cannot view other teams' private submissions, unpublished scores, or reviewer identities.",
      ru: "Нет доступа к чужим решениям, неопубликованным оценкам и личностям экспертов.",
    },
  },
  {
    id: "organizer",
    label: { en: "Organizer / Company", ru: "Организатор / Компания" },
    headline: {
      en: "Run verified corporate & university championships end to end",
      ru: "Полный цикл корпоративных и университетских чемпионатов",
    },
    description: {
      en: "Verified organizations author multi-stage competitions, manage scoped staff, assign experts, publish immutable results, customize branding, and export audit protocols.",
      ru: "Верифицированные организации проектируют многоэтапные чемпионаты, распределяют роли сотрудников, назначают экспертов, публикуют результаты, настраивают брендинг и выгружают протоколы.",
    },
    capabilities: {
      en: [
        "Organization verification, owner controls, scoped staff, and plan quotas",
        "Versioned championship rules, stages, task materials, and jury outlier checks",
        "Publication previews, immutable releases, and appeal adjudication",
        "Opt-in HR Talent Pool with private shortlists (zero email exposure) & branded protocols",
      ],
      ru: [
        "Верификация организации, владелец, роли сотрудников и квоты тарифного плана",
        "Версионируемые правила, этапы, задания и контроль разброса оценок жюри",
        "Предпросмотр публикаций, неизменяемые выпуски и разбор апелляций",
        "Opt-in база талантов HR с приватными шортлистами (без утечки email) и протоколы",
      ],
    },
    boundary: {
      en: "Revoked staff lose organization and team-activity access immediately; cannot alter a participant's certificate PII consent.",
      ru: "Отозванный сотрудник мгновенно теряет доступ к организации и активности команд; организатор не может менять согласие участника на раскрытие ФИО.",
    },
  },
  {
    id: "expert",
    label: { en: "Expert Reviewer", ru: "Эксперт" },
    headline: {
      en: "Focused evaluation workspace with blind judging support",
      ru: "Удобное рабочее место оценки с поддержкой анонимности",
    },
    description: {
      en: "Invited experts review only the submissions assigned to them, score structured rubrics, and handle reassessment requests when appeals are granted.",
      ru: "Приглашённые эксперты видят только назначенные им работы, выставляют оценки по критериям и проводят пересмотр при удовлетворении апелляций.",
    },
    capabilities: {
      en: [
        "Event-scoped availability and explicit reviewer assignments",
        "Split-screen inline PDF preview alongside structured rubric scoring",
        "Anonymous evaluation mode masking team identity metadata",
        "Protected workspace separated from organizer administrative controls",
      ],
      ru: [
        "Доступность по конкретному чемпионату и явные назначения",
        "Двухпанельный предпросмотр PDF рядом с формой оценки по критериям",
        "Анонимный режим со скрытием метаданных команды",
        "Изолированный кабинет без доступа к административным настройкам",
      ],
    },
    boundary: {
      en: "Zero visibility into unassigned submissions, other organizations, or participant personal contact details.",
      ru: "Нет доступа к неназначенным работам, другим организациям и личным контактам участников.",
    },
  },
  {
    id: "agency",
    label: { en: "Agency", ru: "Агентство" },
    headline: {
      en: "Multi-client portfolio operations without breaking tenant isolation",
      ru: "Управление портфелем клиентов без нарушения изоляции данных",
    },
    description: {
      en: "Event agencies coordinate championships for client organizations through explicit bilateral invitations, reusable templates, and per-championship delegation.",
      ru: "Операторские агентства ведут чемпионаты для заказчиков через двусторонние приглашения, шаблоны и точечное делегирование на уровне конкретных чемпионатов.",
    },
    capabilities: {
      en: [
        "Client portfolio overview with active invitation workflows",
        "Per-championship operational delegation approved by client owners",
        "Reusable championship templates across recurring seasons",
        "Auditable staff membership scoped per client organization",
      ],
      ru: [
        "Портфель клиентов и управляемый цикл приглашений",
        "Делегирование на конкретный чемпионат с одобрения владельца клиента",
        "Переиспользуемые шаблоны чемпионатов между сезонами",
        "Аудируемое членство сотрудников с привязкой к каждой организации",
      ],
    },
    boundary: {
      en: "Agencies never gain unilateral access to a client's staff or data without explicit client-owner authorization.",
      ru: "Агентство никогда не получает односторонний доступ к данным или сотрудникам клиента без согласия владельца.",
    },
  },
];

export const UI_COPY = {
  en: {
    badge: "Keznaro 1.6.0 · Public Showcase",
    navLifecycle: "Lifecycle",
    navWorkspaces: "Workspaces",
    navVerify: "Verification",
    navUi: "UI Primitives",
    openLive: "Open keznaro.com",
    heroTitle: "Championships from application to verified results.",
    heroLead:
      "Keznaro is an international case-championship and team workspace platform. This public repository provides an interactive product showcase, architectural summary, and distribution notices while the production backend remains private.",
    ctaPrimary: "Visit live platform",
    ctaSecondary: "Explore interactive tour",
    localesLabel: "12 built-in interface & email locales",
    lifecycleEyebrow: "Interactive workflow",
    lifecycleTitle: "Six auditable stages, end to end",
    lifecycleDesc:
      "Select any stage below to inspect how Keznaro structures rules, consent, file intake, judging, appeals, and verifiable certificates using synthetic demo data.",
    safeguardLabel: "Security invariant",
    workspacesEyebrow: "Role boundaries",
    workspacesTitle: "Purpose-built workspaces for every role",
    workspacesDesc:
      "Authorization is enforced on the server. Each workspace exposes only the capabilities and records permitted for its role.",
    capabilitiesLabel: "Key capabilities",
    boundaryLabel: "Explicit access boundary",
    verifyEyebrow: "Privacy by default",
    verifyTitle: "Certificate verification & PII consent simulator",
    verifyDesc:
      "Public verification links prove placement, team, championship, and publication hash without exposing personal names unless the recipient explicitly opts in.",
    consentToggleLabel: "Recipient opted in to public name disclosure",
    consentOff: "Default · Personal name hidden",
    consentOn: "Opted in · Recipient name shown",
    verifyCodeLabel: "Verification code (synthetic demo)",
    verifyCardStatus: "Valid · Current publication",
    verifyPayloadLabel: "Simulated public API response",
    uiEyebrow: "Inspectable presentation primitives",
    uiTitle: "Legacy MIT components & design tokens",
    uiDesc:
      "The public repository retains inspectable layout primitives (PageHeader and SkeletonGrid under MIT) alongside this standalone showcase shell. No private API clients, database schemas, or backend logic are bundled.",
    previewCountLabel: "Skeleton cards",
    footerNote:
      "Standalone static preview using synthetic data — does not connect to any live API. Live platform: keznaro.com. Core implementation is maintained in a separate private repository.",
    footerLinks: {
      live: "keznaro.com",
      architecture: "Architecture",
      security: "Security",
      distribution: "Distribution",
      license: "License",
    },
    switchThemeDark: "Dark",
    switchThemeLight: "Light",
  },
  ru: {
    badge: "Keznaro 1.6.0 · Публичная витрина",
    navLifecycle: "Цикл чемпионата",
    navWorkspaces: "Кабинеты",
    navVerify: "Сертификаты",
    navUi: "UI-примитивы",
    openLive: "Открыть keznaro.com",
    heroTitle: "Чемпионаты — от заявки до подтверждённых результатов.",
    heroLead:
      "Keznaro — международная платформа для проведения кейс-чемпионатов и командной работы. В этом публичном репозитории собрана интерактивная витрина продукта, обзор архитектуры и условия распространения, а серверное ядро поддерживается приватно.",
    ctaPrimary: "Перейти на keznaro.com",
    ctaSecondary: "Интерактивный обзор",
    localesLabel: "12 встроенных языков интерфейса и писем",
    lifecycleEyebrow: "Интерактивный процесс",
    lifecycleTitle: "Шесть проверяемых этапов от старта до протокола",
    lifecycleDesc:
      "Нажмите на любой этап, чтобы посмотреть, как в Keznaro устроены правила, согласие состава, проверка файлов, оценивание, апелляции и сертификаты (на синтетических демо-данных).",
    safeguardLabel: "Гарантия целостности",
    workspacesEyebrow: "Разграничение доступа",
    workspacesTitle: "Отдельные рабочие кабинеты для каждой роли",
    workspacesDesc:
      "Права проверяются исключительно на сервере. Каждая роль видит только свои сценарии и данные в рамках явных границ доступа.",
    capabilitiesLabel: "Ключевые возможности",
    boundaryLabel: "Жёсткая граница доступа",
    verifyEyebrow: "Приватность по умолчанию",
    verifyTitle: "Симулятор проверки сертификата и согласия на PII",
    verifyDesc:
      "Публичная проверка подтверждает место, команду, чемпионат и хеш публикации, но скрывает ФИО получателя по умолчанию — пока он сам явно не разрешит показ.",
    consentToggleLabel: "Получатель разрешил публичный показ имени",
    consentOff: "По умолчанию · ФИО скрыто",
    consentOn: "С согласия · ФИО отображается",
    verifyCodeLabel: "Код проверки (синтетический пример)",
    verifyCardStatus: "Действителен · Актуальная публикация",
    verifyPayloadLabel: "Пример публичного ответа API",
    uiEyebrow: "Открытые компоненты представления",
    uiTitle: "MIT-компоненты и дизайн-токены",
    uiDesc:
      "Публичный репозиторий сохраняет открытые UI-примитивы (PageHeader и SkeletonGrid под лицензией MIT) и эту автономную витрину. Приватные API-клиенты, схемы БД и бизнес-логика бэкенда сюда не включаются.",
    previewCountLabel: "Карточек-скелетонов",
    footerNote:
      "Автономный статический предпросмотр на синтетических данных без подключения к API. Живая платформа: keznaro.com. Серверное ядро ведётся в отдельном приватном репозитории.",
    footerLinks: {
      live: "keznaro.com",
      architecture: "Архитектура",
      security: "Безопасность",
      distribution: "Распространение",
      license: "Лицензия",
    },
    switchThemeDark: "Тёмная",
    switchThemeLight: "Светлая",
  },
} as const;
