const recordButton = document.querySelector("[data-record]");
const recordTitle = document.querySelector("[data-record-title]");
const recordLabel = document.querySelector("[data-record-label]");
const addEntryButton = document.querySelector("[data-add-entry]");
const entryList = document.querySelector("[data-entry-list]");
const emptyState = document.querySelector("[data-empty-state]");
const guideKicker = document.querySelector("[data-guide-kicker]");
const guideText = document.querySelector("[data-guide-text]");
const searchInput = document.querySelector("[data-search]");
const searchResult = document.querySelector("[data-search-result]");
const reviewPanel = document.querySelector("[data-review-panel]");
const reviewList = document.querySelector("[data-review-list]");
const saveReviewButton = document.querySelector("[data-save-review]");
const addReviewButton = document.querySelector("[data-add-review]");
const modeButtons = document.querySelectorAll("[data-mode]");
const modeMenuToggle = document.querySelector("[data-mode-menu-toggle]");
const modeMenu = document.querySelector("[data-mode-menu]");
const manualComposer = document.querySelector("[data-manual-composer]");
const manualText = document.querySelector("[data-manual-text]");
const saveManualButton = document.querySelector("[data-save-manual]");
const attachButtons = document.querySelectorAll("[data-attach]");
const waveBars = document.querySelectorAll(".wave-field i");
const pausePanel = document.querySelector("[data-pause-panel]");
const continueRecordButton = document.querySelector("[data-continue-record]");
const finishRecordButton = document.querySelector("[data-finish-record]");
const homeView = document.querySelector("[data-home-view]");
const recorderView = document.querySelector("[data-recorder-view]");
const diaryOpenButtons = document.querySelectorAll("[data-open-diary]");
const backHomeButton = document.querySelector("[data-back-home]");
const weatherCard = document.querySelector("[data-weather-card]");
const weatherRecordButton = document.querySelector("[data-weather-record]");
const weatherStatus = document.querySelector("[data-weather-status]");
const weatherTitle = document.querySelector("[data-weather-title]");
const weatherDetail = document.querySelector("[data-weather-detail]");
const inlineWeatherButton = document.querySelector("[data-record-weather-inline]");
const topWeather = document.querySelector("[data-top-weather]");
const topLocation = document.querySelector("[data-top-location]");
const monthlyDrawer = document.querySelector("[data-monthly-drawer]");
const openMonthlyButton = document.querySelector("[data-open-monthly]");
const closeMonthlyButton = document.querySelector("[data-close-monthly]");
const newBookForm = document.querySelector("[data-new-book-form]");
const toggleNewBookButton = document.querySelector("[data-toggle-new-book]");
const closeNewBookButton = document.querySelector("[data-close-new-book]");
const createBookButton = document.querySelector("[data-create-book]");
const bookNameInput = document.querySelector("[data-book-name]");
const choiceSelects = document.querySelectorAll("[data-choice]");
const bookRail = document.querySelector("[data-book-rail]");
const coverPreviews = document.querySelectorAll("[data-cover-preview]");
const coverOptionButtons = document.querySelectorAll("[data-cover-option]");
const coverUploadInputs = document.querySelectorAll("[data-cover-upload]");
const coverPopover = document.querySelector("[data-cover-popover]");
const closeCoverPopoverButton = document.querySelector("[data-close-cover-popover]");
const bookSettingsTitle = document.querySelector("[data-book-settings-title]");
const bookSettingsName = document.querySelector("[data-book-settings-name]");
const bookSettingsVisibility = document.querySelector("[data-book-settings-visibility]");
const bookSettingsDuration = document.querySelector("[data-book-settings-duration]");
const bookSettingsFeedback = document.querySelector("[data-book-settings-feedback]");
const bookReleaseNote = document.querySelector("[data-book-release-note]");
const releaseBookButton = document.querySelector("[data-release-book]");
const saveBookSettingsButton = document.querySelector("[data-save-book-settings]");
const tabButtons = document.querySelectorAll("[data-tab]");
const appScreens = document.querySelectorAll("[data-screen]");
const searchScreen = document.querySelector('[data-screen="search"]');
const searchBackTopButton = document.querySelector("[data-search-back-top]");
const homeTabButton = document.querySelector("[data-home-tab]");
const homeNavButtons = document.querySelectorAll("[data-home-nav]");
const contextToggle = document.querySelector("[data-context-toggle]");
const contextDrawer = document.querySelector("[data-context-drawer]");
const closeContextButton = document.querySelector("[data-close-context]");
const contextRail = document.querySelector("[data-context-rail]");
const contextDefault = document.querySelector("[data-context-default]");
const recordingCompanion = document.querySelector("[data-recording-companion]");
const currentContextLabel = document.querySelector("[data-current-context]");
const manageTopicsButton = document.querySelector("[data-manage-topics]");
const moodOrbit = document.querySelector("[data-mood-orbit]");
const moodLabel = document.querySelector("[data-mood-label]");
const moodSource = document.querySelector("[data-mood-source]");
const moodEmoji = document.querySelector("[data-mood-emoji]");
const openMoodButton = document.querySelector("[data-open-mood]");
const moodSheet = document.querySelector("[data-mood-sheet]");
const closeMoodButton = document.querySelector("[data-close-mood]");
const moodOptionGrid = document.querySelector("[data-mood-options]");
const moodIntensity = document.querySelector("[data-mood-intensity]");
const useAiMoodButton = document.querySelector("[data-use-ai-mood]");
const confirmMoodButton = document.querySelector("[data-confirm-mood]");
const phoneSearchInput = document.querySelector("[data-phone-search]");
const phoneSearchAnswer = document.querySelector("[data-phone-search-answer]");
const runMemoryQueryButton = document.querySelector("[data-run-memory-query]");
const regenerateWeeklyButton = document.querySelector("[data-regenerate-weekly]");
const weeklyCopy = document.querySelector("[data-weekly-copy]");
const refreshTagsButton = document.querySelector("[data-refresh-tags]");
const tagCloud = document.querySelector("[data-tag-cloud]");
const futureLetter = document.querySelector("[data-future-letter]");
const writeFutureButton = document.querySelector("[data-write-future]");
const radioCard = document.querySelector(".radio-card");
const radioCopy = document.querySelector("[data-radio-copy]");
const playRadioButton = document.querySelector("[data-play-radio]");
const memoryDetail = document.querySelector("[data-memory-detail]");
const memoryDetailKicker = document.querySelector("[data-memory-detail-kicker]");
const memoryDetailTitle = document.querySelector("[data-memory-detail-title]");
const memoryDetailBody = document.querySelector("[data-memory-detail-body]");
const closeMemoryDetailButton = document.querySelector("[data-close-memory-detail]");
const memoryToolButtons = document.querySelectorAll("[data-open-memory-detail]");
const featureModal = document.querySelector("[data-feature-modal]");
const featureKicker = document.querySelector("[data-feature-kicker]");
const featureTitle = document.querySelector("[data-feature-title]");
const featureBody = document.querySelector("[data-feature-body]");
const closeFeatureButton = document.querySelector("[data-close-feature]");
const editSheet = document.querySelector("[data-edit-sheet]");
const closeEditButton = document.querySelector("[data-close-edit]");
const editTitle = document.querySelector("[data-edit-title]");
const editKicker = document.querySelector("[data-edit-kicker]");
const editText = document.querySelector("[data-edit-text]");
const editModeButtons = document.querySelectorAll("[data-edit-mode]");
const editVoicePanel = document.querySelector("[data-edit-voice]");
const editMediaGrid = document.querySelector("[data-edit-media]");
const saveEditButton = document.querySelector("[data-save-edit]");
const deleteEditButton = document.querySelector("[data-delete-edit]");
const simulateVoiceEditButton = document.querySelector("[data-simulate-voice-edit]");
const editMediaButtons = document.querySelectorAll("[data-edit-media-type]");
const attachmentViewer = document.querySelector("[data-attachment-viewer]");
const attachmentTitle = document.querySelector("[data-attachment-title]");
const attachmentMeta = document.querySelector("[data-attachment-meta]");
const attachmentBody = document.querySelector("[data-attachment-body]");
const closeAttachmentButtons = document.querySelectorAll("[data-close-attachment]");
const deleteAttachmentButton = document.querySelector("[data-delete-attachment]");
const themeGrid = document.querySelector("[data-theme-grid]");
const themeStatus = document.querySelector("[data-theme-status]");
const followButtons = document.querySelectorAll("[data-follow-toggle]");
const avatarInput = document.querySelector("[data-avatar-input]");
const profileAvatar = document.querySelector("[data-profile-avatar]");
const photoInput = document.querySelector("[data-photo-input]");
const photoGrid = document.querySelector("[data-photo-grid]");
const engagementButtons = document.querySelectorAll("[data-engage]");
const openCalendarButton = document.querySelector("[data-open-calendar]");
const calendarSheet = document.querySelector("[data-calendar-sheet]");
const closeCalendarButton = document.querySelector("[data-close-calendar]");
const calendarGrid = document.querySelector("[data-calendar-grid]");
const calendarSummary = document.querySelector("[data-calendar-summary]");
const viewDayButton = document.querySelector("[data-view-day]");
const markWeatherButton = document.querySelector("[data-mark-weather]");
const dayDetail = document.querySelector("[data-day-detail]");
const dayDetailMeta = document.querySelector("[data-day-detail-meta]");
const dayDetailTitle = document.querySelector("[data-day-detail-title]");
const dayDetailBody = document.querySelector("[data-day-detail-body]");
const closeDayDetailButton = document.querySelector("[data-close-day-detail]");
const welcomeOverlay = document.querySelector("[data-welcome-overlay]");
const welcomeSlides = document.querySelectorAll("[data-welcome-slide]");
const welcomeDots = document.querySelectorAll("[data-welcome-dots] span");
const welcomeNextButton = document.querySelector("[data-welcome-next]");
const companionOverlay = document.querySelector("[data-companion-overlay]");
const companionOptionButtons = document.querySelectorAll("[data-companion]");
const startCompanionButton = document.querySelector("[data-start-companion]");
const seedCard = document.querySelector("[data-seed-card]");
const seedPrompt = document.querySelector("[data-seed-prompt]");
const openCollectionButton = document.querySelector("[data-open-collection]");
const closeCollectionButton = document.querySelector("[data-close-collection]");
const collectionTypeButtons = document.querySelectorAll("[data-collection-type]");
const collectionPanels = document.querySelectorAll("[data-collection-panel]");
const collectionText = document.querySelector("[data-collection-text]");
const saveCollectionTextButton = document.querySelector("[data-save-collection-text]");
const collectionImageInput = document.querySelector("[data-collection-image-input]");
const collectionFeedback = document.querySelector("[data-collection-feedback]");
const collectionCount = document.querySelector("[data-collection-count]");
const collectionEmpty = document.querySelector("[data-collection-empty]");
const collectionList = document.querySelector("[data-collection-list]");
const collectionDeleteDialog = document.querySelector("[data-collection-delete-dialog]");
const cancelCollectionDeleteButton = document.querySelector("[data-cancel-collection-delete]");
const confirmCollectionDeleteButton = document.querySelector("[data-confirm-collection-delete]");

const FTUE_KEY = "koushui-ftue-complete";
const COMPANION_KEY = "koushui-companion-style";
const COLLECTION_DB_NAME = "koushui-memory-collection";
const COLLECTION_STORE_NAME = "entries";

const sampleEntries = [
  {
    time: "09:41",
    tag: "记录",
    tagClass: "tag-life",
    title: "第一次打开时的引导状态",
    text: "今天还没有内容，所以首页应该温和地邀请用户说说发生了什么，而不是展示已完成的日记。"
  },
  {
    time: "23:11",
    tag: "灵感",
    tagClass: "tag-work",
    title: "确认后再保存",
    text: "用户说话可能会改口，AI 需要先把正确内容整理成一页记录本，让用户确认后再入档。"
  }
];

const reviewSeeds = [
  {
    title: "上午看亚马逊后台，发现变体显示异常。",
    text: "上午主要在看亚马逊后台，库存管理里的变体显示突然变了，看不到父体，只能看到子体。一开始以为是系统坏了，后来查到可能是亚马逊在严查变体规则。虽然有点麻烦，但还好不是账户出问题，属于需要解决但不算紧急的事。"
  },
  {
    title: "下午处理了一个夏威夷 FBM 订单。",
    text: "下午遇到一个 FBM 订单，买家在夏威夷，运费高得离谱。原本想直接取消，后来先给买家发了消息，说明物流送不到，建议他重新用 FBA 下单。买家暂时没有回复，最后还是先取消了订单。即使绩效被扣，也比硬亏运费更合理。"
  },
  {
    title: "今天是女儿生日，晚上很值得纪念。",
    text: "下班时给女儿买了一个小蛋糕和生日礼物，女儿特别开心。孩子妈也准备了一桌菜，还有你最爱的西瓜。晚上拍了很多照片，这一天很有纪念意义。"
  },
  {
    title: "晚上刷到一个猫喝水的视频，突然有点感慨。",
    text: "晚上没什么特别的事，翻手机时刷到一个猫喝水的视频，莫名笑了好一会儿。也突然感觉时间过得很快，宝宝一转眼就长这么大了。"
  },
  {
    title: "今天整体不算忙，但也不算轻松。",
    text: "这一天有工作上的麻烦，也有家庭里的温暖。亚马逊和订单的事情让人有点烦，但女儿生日让今天变得特别。整体情绪像是疲惫里带着一点满足。"
  }
];

let entryIndex = 0;
let hasRecords = false;
let recordingState = "idle";
let waveTimer;
let audioContext;
let analyser;
let micStream;
let reviewItems = [...reviewSeeds];
let newBookCount = 0;
let weeklyToneIndex = 0;
let tagSetIndex = 0;
let editingIndex = null;
let selectedCoverClass = "cover-neon";
let selectedCoverImage = "";
let activeCoverTargetBook = null;
let isWeatherRecorded = false;
let selectedMood = "calm";
let selectedMoodIntensity = "normal";
let moodSelectionSource = "ai";
let currentMood = {
  mood: "calm",
  intensity: "normal",
  source: "ai"
};
let currentWeather = {
  city: "深圳",
  condition: "多云",
  temperature: 29,
  kind: "cloudy",
  isDay: true
};
let activeRadioScope = "today";
let collectionEntries = [];
let collectionDeleteId = null;
let activeRadioVoice = "sleep";
let radioUtterance = null;
let radioPlaying = false;
let radioProgressTimer = null;
let radioProgressValue = 0;

const radioVoices = {
  sleep: { label: "睡前低语", rate: .78, pitch: .82, volume: .9 },
  sister: { label: "温柔姐姐", rate: .9, pitch: 1.08, volume: .96 },
  friend: { label: "可靠朋友", rate: .96, pitch: .96, volume: .95 },
  morning: { label: "清晨男声", rate: .88, pitch: .72, volume: .92 }
};

const radioScopes = {
  today: "今日回放",
  week: "本周汇总",
  month: "本月精选"
};

const moodOptions = {
  calm: { label: "平静", emoji: "😌" },
  happy: { label: "开心", emoji: "😄" },
  content: { label: "满足", emoji: "😊" },
  excited: { label: "兴奋", emoji: "🤩" },
  tired: { label: "疲惫", emoji: "😮‍💨" },
  anxious: { label: "焦虑", emoji: "😟" },
  low: { label: "低落", emoji: "😔" },
  angry: { label: "生气", emoji: "😠" }
};

const moodIntensityLabels = {
  light: "有一点",
  normal: "",
  strong: "非常"
};

const coverChoices = [
  { className: "cover-neon", label: "霓虹" },
  { className: "cover-sunset", label: "日落" },
  { className: "cover-island", label: "海岛" },
  { className: "cover-forest", label: "森林" },
  { className: "cover-moon", label: "月光" },
  { className: "cover-paper", label: "纸张" },
  { className: "cover-candy", label: "糖果" },
  { className: "cover-metal", label: "金属" },
  { className: "cover-minimal", label: "极简" },
  { className: "cover-film", label: "胶片" }
];

const coverStyleClasses = [
  "personal-cover",
  "travel-cover",
  "work-cover",
  "custom-cover",
  ...coverChoices.map((item) => item.className)
];

const weeklyTones = [
  "这一周你处理了一些工作麻烦，也留下了很珍贵的家庭瞬间。你不是一直轻松，但你一直在把生活往前推。",
  "这一周的你像是在两条线上同时行走：一边解决工作里的现实问题，一边认真接住家里的温柔时刻。",
  "这一周并不完美，但很真实。你做了取舍，也留下了证据：有些辛苦不会白费，有些快乐值得被反复打开。"
];

const tagSets = [
  ["家庭 28", "跨境电商 17", "成长焦虑 12", "创业想法 9", "小确幸 8"],
  ["女儿成长 21", "订单决策 14", "平台规则 11", "产品设计 10", "生活感慨 7"],
  ["责任感 19", "长期主义 13", "陪伴 12", "赚钱项目 8", "情绪复盘 6"]
];

const memoryDetailTemplates = {
  weekly: {
    kicker: "记忆回放",
    title: "这一周的我",
    body: () => `
      <div class="weekly-letter detail-block">
        <div>
          <span>自动周记</span>
          <h3>这一周，你不是轻松，但一直在往前</h3>
          <p data-weekly-copy>${weeklyTones[weeklyToneIndex]}</p>
        </div>
        <div class="weekly-actions">
          <button type="button" data-detail-action="weekly-tone">换一种语气</button>
          <button type="button" data-detail-action="radio-week">播放这一周</button>
        </div>
      </div>
      <div class="memory-film">
        <article><span>家庭</span><p>女儿生日、照片、蛋糕和西瓜，是本周最亮的一帧。</p></article>
        <article><span>工作</span><p>亚马逊变体规则和 FBM 订单提醒你：亏损决策要果断。</p></article>
      </div>
    `
  },
  tags: {
    kicker: "人生标签",
    title: "长期主题发现",
    body: () => `
      <div class="life-tags detail-block">
        <div class="section-row">
          <span>AI 发现的长期主题</span>
          <button type="button" data-detail-action="refresh-tags">重新发现</button>
        </div>
        <div class="tag-cloud" data-detail-tag-cloud>
          ${tagSets[tagSetIndex].map((tag, index) => `<button class="${index === 0 ? "is-selected" : ""}" type="button">${tag}</button>`).join("")}
        </div>
      </div>
      <div class="mood-card"><span>主题建议</span><strong>女儿成长可以整理成专题</strong><p>它多次出现在家庭、照片、时间感和纪念日里，可以成为长期私密专题。</p></div>
    `
  },
  emotion: {
    kicker: "情绪地图",
    title: "什么时候最开心，什么时候最低落",
    body: () => `
      <div class="emotion-map detail-block">
        <div class="section-row">
          <span>本周情绪趋势</span>
          <strong>开心峰值：女儿生日</strong>
        </div>
        <div class="emotion-line" aria-label="情绪趋势图">
          <i style="--h:34%"></i><i style="--h:42%"></i><i style="--h:28%" class="low"></i><i style="--h:55%"></i><i style="--h:86%" class="high"></i><i style="--h:63%"></i><i style="--h:48%"></i>
        </div>
        <p>最低点多出现在工作订单和平台规则变化时；最高点通常和家庭、照片、孩子有关。</p>
      </div>
      <div class="heatmap" aria-label="记录热力图">
        <i></i><i class="on"></i><i class="on"></i><i></i><i class="hot"></i><i class="on"></i><i></i>
        <i class="on"></i><i></i><i class="hot"></i><i class="on"></i><i></i><i class="on"></i><i class="hot"></i>
      </div>
    `
  },
  future: {
    kicker: "未来的自己",
    title: "写给 30 天后的你",
    body: () => `
      <div class="future-self detail-block">
        <span>未来信</span>
        <h3>写给 30 天后的你</h3>
        <p data-future-letter>如果你读到这里，记得回头看看今天的你：他有点累，但没有逃避；他也很珍惜女儿生日这样的小小宇宙。</p>
        <button type="button" data-detail-action="future-letter">生成一封信</button>
      </div>
    `
  },
  radio: {
    kicker: "口水电台",
    title: "把日记变成一段温柔语音",
    body: () => `
      <div class="radio-studio detail-block" data-radio-studio>
        <div class="radio-studio-head">
          <div>
            <span>口水电台</span>
            <h3 data-radio-title>${radioScopes[activeRadioScope]}</h3>
          </div>
          <em data-radio-status>准备播放</em>
        </div>
        <div class="radio-tabs" aria-label="选择回顾范围">
          <button class="${activeRadioScope === "today" ? "active" : ""}" type="button" data-radio-scope="today">今日</button>
          <button class="${activeRadioScope === "week" ? "active" : ""}" type="button" data-radio-scope="week">本周</button>
          <button class="${activeRadioScope === "month" ? "active" : ""}" type="button" data-radio-scope="month">本月</button>
        </div>
        <div class="radio-voices" aria-label="选择声音模型">
          ${Object.entries(radioVoices).map(([key, voice]) => `
            <button class="${activeRadioVoice === key ? "active" : ""}" type="button" data-radio-voice="${key}">
              <strong>${voice.label}</strong>
              <small>${key === "sleep" ? "慢一点，适合睡前" : key === "sister" ? "轻柔、安抚感" : key === "friend" ? "稳定、像朋友复盘" : "低沉、清醒一点"}</small>
            </button>
          `).join("")}
        </div>
        <div class="radio-script">
          <span>即将朗读</span>
          <p data-radio-copy>${buildRadioScript(activeRadioScope)}</p>
        </div>
        <div class="radio-progress"><i data-radio-progress style="width: 0%"></i></div>
        <div class="radio-controls">
          <button class="primary" type="button" data-radio-play>播放</button>
          <button type="button" data-radio-stop>停止</button>
        </div>
      </div>
    `
  },
  query: {
    kicker: "找回某一天",
    title: "问一句，就能回到那天",
    body: () => `
      <div class="memory-query-card detail-block">
        <span>智能检索</span>
        <h3>“我上个月提到过那个客户几次？”</h3>
        <p>AI 会跨日期统计出现次数、相关日期、当时情绪和后续行动。这个入口更像你的私人记忆搜索台，不需要先知道事情发生在哪一天。</p>
        <button type="button" data-detail-action="query-sample">模拟查找</button>
      </div>
      <div class="result-stack">
        <article><time>5 月 12 日</time><strong>客户沟通不顺</strong><p>提到报价和物流时情绪偏焦虑，后续动作是重新整理沟通话术。</p></article>
        <article><time>5 月 18 日</time><strong>售后问题复盘</strong><p>客户再次出现，和订单处理、平台规则相关。</p></article>
      </div>
    `
  }
};

const calendarDayData = {
  "3": {
    title: "处理了一些零碎工作",
    meta: "6 月 3 日 · 平静",
    text: "深圳 · 阴 27°C。记录了库存检查、晚饭后散步和一个产品灵感。",
    mood: "calm"
  },
  "5": {
    title: "女儿生日，疲惫里带着满足",
    meta: "6 月 5 日 · 已记录",
    text: "深圳 · 多云 29°C。今天记录了亚马逊变体、夏威夷 FBM 订单、女儿生日和晚上刷到猫喝水视频。",
    mood: "warm"
  },
  "6": {
    title: "家庭照片整理日",
    meta: "6 月 6 日 · 开心",
    text: "深圳 · 晴 31°C。整理了女儿生日照片，也补充了一段写给未来自己的话。",
    mood: "happy"
  },
  "12": {
    title: "订单问题让人有点烦",
    meta: "6 月 12 日 · 低落",
    text: "广州 · 小雨 26°C。客户沟通不顺，晚上用口水电台做了情绪回顾。",
    mood: "low"
  },
  "17": {
    title: "项目想法推进了一点",
    meta: "6 月 17 日 · 开心",
    text: "深圳 · 多云 30°C。完善了公开日记和关注关系，感觉产品方向更清楚了。",
    mood: "happy"
  }
};

let selectedCalendarDay = "5";
let activeAttachment = null;
let currentContext = "今天的日记";
let activeMemoryDetail = null;
let memoryDetailReturnScrollY = null;
let isFirstTime = true;
let ftuePhase = "idle"; // idle → welcome → companion → seed → recording → review → complete
let companionStyle = "balanced";
let welcomeSlideIndex = 0;

const loadCompanionStyle = () => {
  try {
    const saved = localStorage.getItem(COMPANION_KEY);
    return saved && ["quiet", "balanced", "deep"].includes(saved) ? saved : "balanced";
  } catch {
    return "balanced";
  }
};

const saveCompanionStyle = (style) => {
  companionStyle = style;
  try {
    localStorage.setItem(COMPANION_KEY, style);
  } catch {
    // persist when available
  }
};

const setFtuePhase = (next) => {
  if (ftuePhase === next) return;
  const prev = ftuePhase;
  ftuePhase = next;
  console.log(`[FTUE] ${prev} → ${next}`);
};

const loadFtueState = () => {
  try {
    if (window.location.hash === "#ftue") return true;
    return localStorage.getItem(FTUE_KEY) !== "true";
  } catch {
    return true;
  }
};

const completeFtue = () => {
  if (!isFirstTime) return; // idempotent guard
  isFirstTime = false;
  try {
    localStorage.setItem(FTUE_KEY, "true");
  } catch {
    // FTUE state persists only when localStorage is available
  }
};

const nowTime = () => {
  const date = new Date();
  return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
};

const setWaveLevels = (levels) => {
  waveBars.forEach((bar, index) => {
    const level = levels[index] ?? Math.random();
    bar.style.setProperty("--level", level.toFixed(2));
  });
};

const startSimulatedWave = () => {
  clearInterval(waveTimer);
  waveTimer = setInterval(() => {
    setWaveLevels(Array.from(waveBars, (_, index) => {
      const beat = Math.sin(Date.now() / 180 + index * .9) * .5 + .5;
      return Math.max(.12, Math.min(.95, beat * Math.random() + .18));
    }));
  }, 120);
};

const tryStartMicWave = async () => {
  if (!navigator.mediaDevices?.getUserMedia || !window.AudioContext) {
    startSimulatedWave();
    return;
  }

  try {
    micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    audioContext = new AudioContext();
    analyser = audioContext.createAnalyser();
    analyser.fftSize = 64;
    audioContext.createMediaStreamSource(micStream).connect(analyser);

    const data = new Uint8Array(analyser.frequencyBinCount);
    clearInterval(waveTimer);
    waveTimer = setInterval(() => {
      analyser.getByteFrequencyData(data);
      const bucket = Math.max(1, Math.floor(data.length / waveBars.length));
      const levels = Array.from(waveBars, (_, index) => {
        const start = index * bucket;
        const slice = data.slice(start, start + bucket);
        const avg = slice.reduce((sum, value) => sum + value, 0) / slice.length;
        return Math.max(.12, Math.min(1, avg / 160));
      });
      setWaveLevels(levels);
    }, 80);
  } catch {
    startSimulatedWave();
  }
};

const stopWave = () => {
  clearInterval(waveTimer);
  setWaveLevels([.12, .18, .14, .2, .14, .18, .12]);
  micStream?.getTracks().forEach((track) => track.stop());
  micStream = undefined;
  if (audioContext?.state !== "closed") {
    audioContext?.close();
  }
  audioContext = undefined;
  analyser = undefined;
};

const setHomeState = () => {
  const isRecording = recordingState === "recording";
  const isPaused = recordingState === "paused";

  recordButton?.classList.toggle("is-recording", isRecording);
  recordButton?.classList.toggle("is-paused", isPaused);
  recordButton?.classList.toggle("has-records", hasRecords && recordingState === "idle");
  recordButton?.classList.toggle("first-time-pulse", isFirstTime && !hasRecords && !isRecording && !isPaused);
  pausePanel?.classList.toggle("is-active", isPaused);
  emptyState?.classList.toggle("is-hidden", hasRecords);
  contextDefault?.classList.toggle("is-hidden", isRecording);
  recordingCompanion?.classList.toggle("is-active", isRecording);

  if (!recordTitle || !recordLabel || !guideKicker || !guideText || !addEntryButton) {
    return;
  }

  if (isRecording) {
    recordTitle.textContent = "我在听";
    recordLabel.textContent = "说错也没关系，点一下可以先暂停。";
    if (isFirstTime) {
      guideKicker.textContent = "口水君正在倾听你的第一段记忆";
      guideText.textContent = "放轻松，就像跟朋友聊天。你可以自然说话、改口、补充。我会把你的第一段记忆整理成一页记录本，先给你确认。";
    } else {
      guideKicker.textContent = "口水君正在听";
      guideText.textContent = "你可以自然说话、改口、补充。完成后我会整理成一页记录本，先给你确认。";
    }
    addEntryButton.textContent = "暂停并选择";
    return;
  }

  if (isPaused) {
    recordTitle.textContent = "暂停中";
    recordLabel.textContent = "继续说，或者完成整理。";
    if (isFirstTime) {
      guideKicker.textContent = "第一段记忆已暂存";
      guideText.textContent = "你的第一段记忆已经被暂存。如果还没讲完就点继续；如果已经讲完，就点完成，我会把它整理成你的第一条正式记忆。";
    } else {
      guideKicker.textContent = "口水君先帮你按住";
      guideText.textContent = "如果还没讲完就点继续；如果已经讲完，就点完成，我会把内容整理成临时记录本。";
    }
    addEntryButton.textContent = "完成整理";
    return;
  }

  if (currentContext !== "今天的日记") {
    recordTitle.textContent = `${currentContext}，今天进展怎么样？`;
    recordLabel.textContent = "这段会同步到今天主线，也会沉淀到专题时间线里。";
    guideKicker.textContent = `正在写入：${currentContext}`;
    guideText.textContent = "你可以更聚焦地讲这个专题的进展、问题、数据和下一步。AI 会整理成适合主线日记和专题页的两种视图。";
    addEntryButton.textContent = "模拟专题记录完成";
    return;
  }

  if (hasRecords) {
    recordTitle.textContent = "还有想补充的吗？";
    recordLabel.textContent = "我一直在，随时可以继续说。";
    guideKicker.textContent = "AI 已经帮你收好";
    guideText.textContent = "确认后的内容会进入时间线。背后的分类、搜索索引和情绪识别可以自动完成，不必打扰记录界面。";
    addEntryButton.textContent = "模拟再补充一段";
  } else if (isFirstTime) {
    recordTitle.textContent = "种下你的第一颗记忆种子";
    recordLabel.textContent = "不用想太多，一句话就够了。";
    guideKicker.textContent = "今日记忆种子";
    guideText.textContent = "这不是记事本。你说的每一段话，都会被整理、索引、关联，成为你人生记忆数据库的第一颗种子。从这里开始，你的记忆可搜索、可回顾、可发现。";
    addEntryButton.textContent = "开始记录";
    seedCard?.classList.add("is-active");
    seedPrompt?.classList.add("is-active");
  } else {
    recordTitle.textContent = "今天发生了什么？";
    recordLabel.textContent = "想到什么就说什么，我会帮你整理。";
    guideKicker.textContent = "等待你的第一句话";
    guideText.textContent = "不用组织语言，也不用写得像日记。你可以只说：“今天有点累”“我想到一个产品点子”“晚上见了谁”。";
    addEntryButton.textContent = "模拟完成整理";
  }
};

const contextPrompts = {
  "今天的日记": {
    title: "今天发生了什么？",
    label: "想到什么就说什么，我会帮你整理。",
    kicker: "等待你的第一句话",
    text: "不用组织语言，也不用写得像日记。你可以只说：“今天有点累”“我想到一个产品点子”“晚上见了谁”。"
  },
  "夏日旅行": {
    title: "夏日旅行，今天想记住什么？",
    label: "路线、风景、同行的人和临时感受，都可以顺着说。",
    kicker: "专题语境：夏日旅行",
    text: "这条会同步到今天主线，也会沉淀成一段可以按旅程回看的旅行记录。"
  },
  "项目更新": {
    title: "项目更新，今天推进了什么？",
    label: "进展、问题、决定、数据和下一步，都可以集中记录。",
    kicker: "专题语境：项目更新",
    text: "AI 会把工作片段整理成项目进展，同时保留在今天的生活时间线里。"
  }
};

const getTopicBooks = () => Array.from(bookRail?.querySelectorAll(".diary-book") || []);

const getBookTopicMeta = (book) => ({
  name: book.dataset.topicName || book.querySelector(".book-cover strong")?.textContent?.trim() || "未命名专题",
  title: book.querySelector(".book-cover strong")?.textContent?.trim() || "未命名专题",
  type: book.querySelector("em")?.textContent?.trim() || "自定义专题",
  visibility: book.querySelector(".book-cover small")?.textContent?.trim() || "仅自己可见"
});

const getContextDisplayName = (contextName) => {
  const matchingBook = getTopicBooks().find((book) => getBookTopicMeta(book).name === contextName);
  return matchingBook ? getBookTopicMeta(matchingBook).title : contextName;
};

const renderContextTopics = () => {
  if (!contextRail) return;

  contextRail.replaceChildren();
  getTopicBooks().forEach((book) => {
    const topic = getBookTopicMeta(book);
    const button = document.createElement("button");
    const title = document.createElement("strong");
    const detail = document.createElement("small");

    button.type = "button";
    button.dataset.contextOption = topic.name;
    button.classList.toggle("active", topic.name === currentContext);
    title.textContent = topic.title;
    detail.textContent = `${topic.type} · ${topic.visibility}`;
    button.append(title, detail);
    contextRail.append(button);
  });

  const addButton = document.createElement("button");
  const addTitle = document.createElement("strong");
  const addDetail = document.createElement("small");
  addButton.type = "button";
  addButton.dataset.contextOption = "new";
  addTitle.textContent = "+";
  addDetail.textContent = "新建专题";
  addButton.append(addTitle, addDetail);
  contextRail.append(addButton);
};

const setContext = (contextName) => {
  currentContext = contextName;
  if (currentContextLabel) currentContextLabel.textContent = getContextDisplayName(currentContext);
  contextRail?.querySelectorAll("[data-context-option]").forEach((button) => {
    button.classList.toggle("active", button.dataset.contextOption === currentContext);
  });
  getTopicBooks().forEach((book) => {
    book.classList.toggle("active", getBookTopicMeta(book).name === currentContext);
  });
  contextDrawer?.classList.remove("is-active");
  const prompt = contextPrompts[currentContext] || {
    title: `${currentContext}，今天想记录什么？`,
    label: "先随口说，我会整理成主线日记和专题内容。",
    kicker: `专题语境：${currentContext}`,
    text: "专题会给记录一个更明确的侧重点，但不会把它从今天的日记里割裂出去。"
  };
  if (recordingState === "idle" && !hasRecords) {
    recordTitle.textContent = prompt.title;
    recordLabel.textContent = prompt.label;
    guideKicker.textContent = prompt.kicker;
    guideText.textContent = prompt.text;
  }
  setHomeState();
};

const syncMoodPicker = () => {
  moodOptionGrid?.querySelectorAll("[data-mood-option]").forEach((button) => {
    const isSelected = button.dataset.moodOption === selectedMood;
    button.classList.toggle("is-selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });
  moodIntensity?.querySelectorAll("[data-intensity]").forEach((button) => {
    const isSelected = button.dataset.intensity === selectedMoodIntensity;
    button.classList.toggle("is-selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });
  const isAiSelected = moodSelectionSource === "ai";
  useAiMoodButton?.classList.toggle("is-selected", isAiSelected);
  useAiMoodButton?.setAttribute("aria-pressed", String(isAiSelected));
};

const openMoodPicker = () => {
  selectedMood = currentMood.mood;
  selectedMoodIntensity = currentMood.intensity;
  moodSelectionSource = currentMood.source;
  syncMoodPicker();
  const phone = openMoodButton?.closest(".phone");
  if (phone && moodSheet) {
    const phoneRect = phone.getBoundingClientRect();
    const buttonRect = openMoodButton.getBoundingClientRect();
    const top = Math.max(14, buttonRect.bottom - phoneRect.top + 8);
    moodSheet.style.setProperty("--mood-sheet-top", `${top}px`);
  }
  moodSheet?.classList.add("is-active");
};

const closeMoodPicker = () => {
  moodSheet?.classList.remove("is-active");
};

const applyMoodSelection = () => {
  const mood = moodOptions[selectedMood] || moodOptions.calm;
  currentMood = {
    mood: selectedMood,
    intensity: selectedMoodIntensity,
    source: moodSelectionSource
  };
  if (moodOrbit) moodOrbit.dataset.mood = selectedMood;
  if (moodEmoji) moodEmoji.textContent = mood.emoji;
  if (moodLabel) {
    moodLabel.textContent = moodSelectionSource === "ai"
      ? "平静偏燃"
      : `${moodIntensityLabels[selectedMoodIntensity]}${mood.label}`;
  }
  if (moodSource) {
    moodSource.textContent = moodSelectionSource === "ai"
      ? "AI 从 4 条语音里识别"
      : "由你设定 · 将用于情绪地图";
  }
  closeMoodPicker();
};

const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  "\"": "&quot;",
  "'": "&#039;"
}[char]));

const openCollectionDatabase = () => new Promise((resolve, reject) => {
  if (!window.indexedDB) {
    reject(new Error("IndexedDB unavailable"));
    return;
  }

  const request = indexedDB.open(COLLECTION_DB_NAME, 1);
  request.addEventListener("upgradeneeded", () => {
    const database = request.result;
    if (!database.objectStoreNames.contains(COLLECTION_STORE_NAME)) {
      database.createObjectStore(COLLECTION_STORE_NAME, { keyPath: "id" });
    }
  });
  request.addEventListener("success", () => resolve(request.result));
  request.addEventListener("error", () => reject(request.error));
});

const runCollectionTransaction = async (mode, callback) => {
  const database = await openCollectionDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(COLLECTION_STORE_NAME, mode);
    const store = transaction.objectStore(COLLECTION_STORE_NAME);
    callback(store);
    transaction.addEventListener("complete", () => {
      database.close();
      resolve();
    });
    transaction.addEventListener("error", () => {
      database.close();
      reject(transaction.error);
    });
  });
};

const collectionTypeLabels = {
  text: "文字",
  image: "图片"
};

const collectionTypeIcons = {
  text: "文",
  image: "图"
};

const formatCollectionTime = (value) => new Intl.DateTimeFormat("zh-CN", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false
}).format(new Date(value));

const formatCollectionSize = (size = 0) => {
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${Math.round(size / 1024)} KB`;
  return `${(size / 1024 / 1024).toFixed(1)} MB`;
};

const setCollectionFeedback = (message = "", isError = false) => {
  if (!collectionFeedback) return;
  collectionFeedback.textContent = message;
  collectionFeedback.style.color = isError ? "var(--coral)" : "var(--mint)";
};

const getCollectionPreview = (entry) => {
  if (entry.type === "image" && entry.blob instanceof Blob) {
    const imageUrl = URL.createObjectURL(entry.blob);
    return `<span class="collection-item-preview"><img src="${imageUrl}" alt=""></span>`;
  }

  return `<span class="collection-item-preview">${collectionTypeIcons[entry.type] || "记"}</span>`;
};

const renderCollectionEntries = () => {
  if (!collectionList) return;

  const todayKey = new Date().toDateString();
  const todayEntries = collectionEntries
    .filter((entry) => new Date(entry.createdAt).toDateString() === todayKey)
    .sort((a, b) => b.createdAt - a.createdAt);

  if (collectionCount) {
    collectionCount.textContent = `${todayEntries.length} 条原始收录`;
  }
  collectionEmpty?.classList.toggle("is-hidden", todayEntries.length > 0);

  collectionList.innerHTML = todayEntries.map((entry) => {
    const primary = entry.type === "text"
      ? entry.text
      : entry.name || `${collectionTypeLabels[entry.type]}素材`;
    const detail = entry.type === "text"
      ? "文字素材"
      : `${entry.mime || collectionTypeLabels[entry.type]} · ${formatCollectionSize(entry.size)}`;

    return `
      <article class="collection-item" data-collection-id="${escapeHTML(entry.id)}">
        ${getCollectionPreview(entry)}
        <div class="collection-item-copy">
          <strong>${escapeHTML(primary)}</strong>
          <p>${escapeHTML(detail)} · ${formatCollectionTime(entry.createdAt)}</p>
          <span>原始收录 · 仅保存，未分析</span>
        </div>
        <button class="collection-item-delete" type="button" data-delete-collection="${escapeHTML(entry.id)}" aria-label="删除这条收录">×</button>
      </article>
    `;
  }).join("");
};

const loadCollectionEntries = async () => {
  try {
    const database = await openCollectionDatabase();
    collectionEntries = await new Promise((resolve, reject) => {
      const transaction = database.transaction(COLLECTION_STORE_NAME, "readonly");
      const request = transaction.objectStore(COLLECTION_STORE_NAME).getAll();
      request.addEventListener("success", () => resolve(request.result || []));
      request.addEventListener("error", () => reject(request.error));
      transaction.addEventListener("complete", () => database.close());
    });
  } catch {
    collectionEntries = [];
    setCollectionFeedback("当前浏览器无法长期保存素材。", true);
  }
  renderCollectionEntries();
};

const saveCollectionEntry = async (entry) => {
  const nextEntry = {
    id: `collection-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    status: "raw",
    createdAt: Date.now(),
    ...entry
  };

  try {
    await runCollectionTransaction("readwrite", (store) => store.put(nextEntry));
    collectionEntries.push(nextEntry);
    renderCollectionEntries();
    setCollectionFeedback("已保存为原始收录。没有生成日记，也没有分析内容。");
  } catch {
    setCollectionFeedback("这份素材暂时没有保存成功，请再试一次。", true);
  }
};

const saveCollectionFiles = async (files, type) => {
  const selectedFiles = Array.from(files || []);
  if (!selectedFiles.length) return;

  for (const file of selectedFiles) {
    await saveCollectionEntry({
      type,
      name: file.name,
      mime: file.type || "未知类型",
      size: file.size,
      blob: file
    });
  }
};

const deleteCollectionEntry = async (entryId) => {
  try {
    await runCollectionTransaction("readwrite", (store) => store.delete(entryId));
    collectionEntries = collectionEntries.filter((entry) => entry.id !== entryId);
    renderCollectionEntries();
    setCollectionFeedback("这条原始收录已删除。");
  } catch {
    setCollectionFeedback("删除没有完成，请再试一次。", true);
  }
};

const closeCollectionDeleteDialog = () => {
  collectionDeleteId = null;
  collectionDeleteDialog?.classList.remove("is-active");
};

const renderReviewItems = () => {
  if (!reviewList) return;

  reviewList.innerHTML = reviewItems.map((item, index) => `
    <article class="review-item ${item.uploadOpen ? "is-uploading" : ""}" data-review-item="${index}">
      <div class="review-item-header">
        <strong>${nowTime()} · 第 ${index + 1} 条</strong>
        <div class="review-menu">
          <button class="review-more" type="button" data-action="toggle" data-index="${index}" aria-label="展开第 ${index + 1} 条操作">···</button>
          <div class="review-item-actions" aria-label="第 ${index + 1} 条快捷操作">
            <button type="button" data-action="edit" data-index="${index}">编辑</button>
            <button type="button" data-action="upload" data-index="${index}">上传</button>
          </div>
        </div>
      </div>
      <h3>${escapeHTML(item.title)}</h3>
      <div class="review-upload-row" aria-label="上传素材类型">
        <button type="button" data-action="pick-file" data-upload-type="图片" data-index="${index}">图片</button>
        <button type="button" data-action="pick-file" data-upload-type="视频" data-index="${index}">视频</button>
        <button type="button" data-action="pick-file" data-upload-type="音频" data-index="${index}">音频</button>
        <button type="button" data-action="pick-file" data-upload-type="文件" data-index="${index}">文件</button>
        <input class="review-file-input" type="file" data-file-input data-index="${index}" hidden>
      </div>
      <p class="review-text" data-review-text data-index="${index}" contenteditable="false">${escapeHTML(item.text)}</p>
      ${item.attachments?.length ? `
        <div class="review-attachments">
          ${item.attachments.map((attachment, attachmentIndex) => `
            <button type="button" data-action="open-attachment" data-index="${index}" data-attachment-index="${attachmentIndex}">
              <span>${escapeHTML(attachment.type)}</span>
              <strong>${escapeHTML(attachment.name)}</strong>
            </button>
          `).join("")}
        </div>
      ` : ""}
    </article>
  `).join("");
};

const focusEditableText = (element) => {
  element.focus();
  const range = document.createRange();
  range.selectNodeContents(element);
  range.collapse(false);
  const selection = window.getSelection();
  selection?.removeAllRanges();
  selection?.addRange(range);
};

const startInlineEdit = (index) => {
  const text = reviewList?.querySelector(`[data-review-text][data-index="${index}"]`);
  if (!text) return;
  text.contentEditable = "true";
  text.classList.add("is-editing");
  focusEditableText(text);
};

const saveInlineEdit = (element) => {
  const index = Number(element.dataset.index);
  const nextText = element.textContent.trim();
  if (reviewItems[index] && nextText) {
    reviewItems[index].text = nextText;
  }
  element.textContent = reviewItems[index]?.text || nextText;
  element.contentEditable = "false";
  element.classList.remove("is-editing");
};

const uploadAcceptMap = {
  图片: "image/*",
  视频: "video/*",
  音频: "audio/*",
  文件: "*/*"
};

const closeReviewQuickActions = (exceptItem = null) => {
  reviewList?.querySelectorAll(".review-item.is-open, .review-item.is-uploading").forEach((reviewItem) => {
    if (reviewItem === exceptItem) return;
    const index = Number(reviewItem.dataset.reviewItem);
    reviewItem.classList.remove("is-open", "is-uploading");
    if (reviewItems[index]) {
      reviewItems[index].uploadOpen = false;
    }
  });
};

const renderAttachmentPreview = (attachment) => {
  if (!attachment) return "";
  const safeURL = attachment.url || "";
  const safeName = escapeHTML(attachment.name);
  const isImage = attachment.mime?.startsWith("image/") || attachment.type === "图片";
  const isVideo = attachment.mime?.startsWith("video/") || attachment.type === "视频";
  const isAudio = attachment.mime?.startsWith("audio/") || attachment.type === "音频";

  if (isImage && safeURL) {
    return `<img src="${safeURL}" alt="${safeName}">`;
  }

  if (isVideo && safeURL) {
    return `<video src="${safeURL}" controls></video>`;
  }

  if (isAudio && safeURL) {
    return `<div class="attachment-audio"><span>音频记录</span><audio src="${safeURL}" controls></audio></div>`;
  }

  return `
    <div class="attachment-file-card">
      <span>${escapeHTML(attachment.type || "文件")}</span>
      <strong>${safeName}</strong>
      ${safeURL ? `<a href="${safeURL}" target="_blank" rel="noreferrer">打开文件</a>` : ""}
    </div>
  `;
};

const openAttachmentViewer = (entryIndex, attachmentIndex) => {
  const attachment = reviewItems[entryIndex]?.attachments?.[attachmentIndex];
  if (!attachment || !attachmentViewer) return;
  activeAttachment = { entryIndex, attachmentIndex };
  if (attachmentTitle) attachmentTitle.textContent = attachment.name;
  if (attachmentMeta) attachmentMeta.textContent = `${attachment.type} · ${attachment.mime || "本地素材"}`;
  if (attachmentBody) attachmentBody.innerHTML = renderAttachmentPreview(attachment);
  attachmentViewer.classList.add("is-active");
};

const closeAttachmentViewer = () => {
  attachmentViewer?.classList.remove("is-active");
  activeAttachment = null;
};

const deleteActiveAttachment = () => {
  if (!activeAttachment) return;
  const attachments = reviewItems[activeAttachment.entryIndex]?.attachments;
  const attachment = attachments?.[activeAttachment.attachmentIndex];
  if (!attachments || !attachment) return;
  if (attachment.url) {
    URL.revokeObjectURL(attachment.url);
  }
  attachments.splice(activeAttachment.attachmentIndex, 1);
  closeAttachmentViewer();
  renderReviewItems();
};

const featureTemplates = {
  profile: ["个人资料", "个人主页预览", "这里会进入你的公开主页和私密资料管理。公开信息用于圈子展示，私密信息只用于提醒、天气、纪念日和 AI 回顾。"],
  "privacy-lock": ["隐私与安全", "隐私锁已开启", "当前原型会模拟锁住日记内容。正式版会支持密码、指纹、人脸和敏感关键词自动私密。"],
  export: ["导出日记", "导出格式准备中", "后续可把日记导出为 PDF、图片书或按日期打包。导出前会让用户选择是否隐藏私密标签和位置。"],
  "create-journal": ["日记本空间", "创建入口已迁移到专题管理", "现在核心记录入口保持在首页，专题只是记录语境。你可以在专题空间用加号创建长期主题。"],
  checkin: ["一起打卡", "已发送打卡邀请", "你已经加入对方今天的打卡节奏。这个动作会出现在圈子动态里，也会同步到对应专题。"],
  reply: ["回复评论", "给周予回复", "<textarea class=\"feature-textarea\" placeholder=\"写一句回复，比如：我准备继续把确认页做细一点。\"></textarea><button type=\"button\" data-feature-confirm>发送回复</button>"],
  chat: ["好友聊天", "聊天窗口", "<div class=\"chat-preview\"><p><strong>许然：</strong>你昨天说的产品想法，我觉得可以先做记录场景。</p><p><strong>你：</strong>我今晚准备把电台和回顾做完整。</p></div><textarea class=\"feature-textarea\" placeholder=\"输入一条消息\"></textarea><button type=\"button\" data-feature-confirm>发送</button>"],
  "profile-edit": ["个人主页", "编辑公开资料", "这里可以修改昵称、签名、公开标签和头像。私密资料不会展示给其他用户。"],
  birthday: ["私密资料", "生日和纪念日", "这里会维护家人生日、纪念日和重要日期，用于生成提醒和更有温度的回顾。"],
  city: ["私密资料", "常驻城市", "当前常驻城市：深圳。天气记录会优先使用这个城市，并允许当天手动修正。"],
  sensitive: ["隐私设置", "敏感关键词", "客户、订单、家庭等关键词默认私密。后续可新增行业词、人物名和不想公开的主题。"],
  memory: ["长期记忆", "本机索引已开启", "AI 会把日记整理成可搜索的长期索引。正式版会提供关闭、清空和仅本地保存选项。"],
  backup: ["自动备份", "仅 Wi-Fi 备份", "原型阶段不上传真实数据。正式版会支持云端备份、导出备份和本地加密备份。"],
  follow: ["关注关系", "关注权限设置", "你可以设置谁能关注你、公开专题是否允许被转发、评论是否需要审核。"],
  notification: ["关注通知", "重要更新提醒", "后续会支持只提醒评论、共同打卡、被关注和公开日记互动。"],
  publish: ["公开日记权限", "每本日记单独设置", "主线日记默认私密，专题可以单独开启公开、指定人可见或共同打卡。"],
  monster: ["口水君", "形象设置", "这里会更换口水君的皮肤、表情和互动动作。后续可开放更多角色外观。"],
  tone: ["口水君", "说话风格", "可选择温柔陪伴、理性复盘、轻松吐槽、睡前安抚等回应风格。"],
  "radio-voice": ["口水电台", "声音模型设置", "电台详情页已经提供 4 种温暖声音预设：睡前低语、温柔姐姐、可靠朋友、清晨男声。"]
};

const openFeatureModal = (type = "profile") => {
  const data = featureTemplates[type] || ["功能预览", "这个入口已经接入", "后续会继续补齐真实业务流。现在先给用户明确反馈，避免点了没反应。"];
  if (featureKicker) featureKicker.textContent = data[0];
  if (featureTitle) featureTitle.textContent = data[1];
  if (featureBody) {
    featureBody.innerHTML = typeof data[2] === "string" && data[2].includes("<")
      ? data[2]
      : `<p>${escapeHTML(data[2])}</p>`;
  }
  featureModal?.classList.add("is-active");
};

const closeFeatureModal = () => {
  featureModal?.classList.remove("is-active");
};

const buildRadioScript = (scope = activeRadioScope) => {
  const scripts = {
    today: "今晚的口水日记：今天不算轻松，但很值得保存。上午你处理了亚马逊变体显示的问题，下午面对夏威夷订单做了取舍。真正让这一天发亮的，是女儿生日的小蛋糕、礼物、饭菜和西瓜。你有点累，但也很认真地接住了生活。",
    week: "这一周的你，一边处理工作里的现实问题，一边没有错过家庭里的温柔时刻。亚马逊后台、订单、客户沟通让你消耗了一些能量，但女儿生日、照片和那些突然笑出来的小瞬间，把这一周重新托住了。",
    month: "这个月你留下了十八个生活片段。家庭、工作和灵感是最常出现的三条线。你在做产品，也在做父亲，还在努力把复杂的日子整理清楚。本月最值得回看的，是女儿生日、工作决策和口水日记这个项目慢慢成形。"
  };
  return scripts[scope] || scripts.today;
};

const getChineseSpeechVoice = () => {
  const voices = window.speechSynthesis?.getVoices?.() || [];
  return voices.find((voice) => /zh|Chinese|中文|普通话|Mandarin/i.test(`${voice.lang} ${voice.name}`)) || voices[0] || null;
};

const selectRadioVoice = (model = activeRadioVoice) => {
  return radioVoices[model] || radioVoices.sleep;
};

const stopRadio = () => {
  window.speechSynthesis?.cancel?.();
  radioUtterance = null;
  radioPlaying = false;
  clearInterval(radioProgressTimer);
  radioProgressTimer = null;
  radioProgressValue = 0;
  syncRadioUI();
};

const syncRadioUI = () => {
  const studio = memoryDetail?.querySelector("[data-radio-studio]");
  if (!studio) return;
  studio.querySelectorAll("[data-radio-scope]").forEach((button) => {
    button.classList.toggle("active", button.dataset.radioScope === activeRadioScope);
  });
  studio.querySelectorAll("[data-radio-voice]").forEach((button) => {
    button.classList.toggle("active", button.dataset.radioVoice === activeRadioVoice);
  });
  const title = studio.querySelector("[data-radio-title]");
  const copy = studio.querySelector("[data-radio-copy]");
  const status = studio.querySelector("[data-radio-status]");
  const playButton = studio.querySelector("[data-radio-play]");
  const progress = studio.querySelector("[data-radio-progress]");
  if (title) title.textContent = radioScopes[activeRadioScope];
  if (copy) copy.textContent = buildRadioScript(activeRadioScope);
  if (status) status.textContent = radioPlaying ? `正在播放 · ${radioVoices[activeRadioVoice].label}` : "准备播放";
  if (playButton) playButton.textContent = radioPlaying ? "暂停" : "播放";
  if (progress) progress.style.width = `${Math.min(96, radioProgressValue)}%`;
};

const playRadio = () => {
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
    openFeatureModal("radio-voice");
    return;
  }
  if (radioPlaying) {
    window.speechSynthesis.pause();
    radioPlaying = false;
    clearInterval(radioProgressTimer);
    syncRadioUI();
    return;
  }
  if (window.speechSynthesis.paused && radioUtterance) {
    window.speechSynthesis.resume();
    radioPlaying = true;
    syncRadioUI();
    return;
  }
  window.speechSynthesis.cancel();
  const config = selectRadioVoice(activeRadioVoice);
  radioUtterance = new SpeechSynthesisUtterance(buildRadioScript(activeRadioScope));
  radioUtterance.lang = "zh-CN";
  radioUtterance.rate = config.rate;
  radioUtterance.pitch = config.pitch;
  radioUtterance.volume = config.volume;
  radioUtterance.voice = getChineseSpeechVoice();
  radioUtterance.onend = () => stopRadio();
  radioUtterance.onerror = () => stopRadio();
  radioProgressValue = 8;
  radioPlaying = true;
  clearInterval(radioProgressTimer);
  radioProgressTimer = setInterval(() => {
    radioProgressValue = Math.min(96, radioProgressValue + 3);
    syncRadioUI();
  }, 700);
  window.speechSynthesis.speak(radioUtterance);
  syncRadioUI();
};

const openRadio = (scope = "today") => {
  stopRadio();
  activeRadioScope = scope;
  monthlyDrawer?.classList.remove("is-active");
  openRecorder("search");
  openMemoryDetail("radio");
  syncRadioUI();
};

const openMemoryDetail = (type) => {
  const detail = memoryDetailTemplates[type];
  if (!detail || !memoryDetail) return;
  const isAlreadyOpen = memoryDetail.classList.contains("is-active");
  if (!isAlreadyOpen) {
    memoryDetailReturnScrollY = window.scrollY;
  }
  activeMemoryDetail = type;
  memoryDetail.dataset.memoryDetailType = type;
  if (memoryDetailKicker) memoryDetailKicker.textContent = detail.kicker;
  if (memoryDetailTitle) memoryDetailTitle.textContent = detail.title;
  if (memoryDetailBody) memoryDetailBody.innerHTML = detail.body();
  memoryDetail.classList.add("is-active");
  if (!isAlreadyOpen) {
    requestAnimationFrame(() => {
      memoryDetail.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
  if (type === "radio") syncRadioUI();
};

const closeMemoryDetail = () => {
  stopRadio();
  memoryDetail?.classList.remove("is-active");
  if (memoryDetail) delete memoryDetail.dataset.memoryDetailType;
  activeMemoryDetail = null;
  if (memoryDetailReturnScrollY !== null) {
    window.scrollTo(0, memoryDetailReturnScrollY);
    memoryDetailReturnScrollY = null;
  }
};

const refreshMemoryDetail = () => {
  if (activeMemoryDetail) {
    openMemoryDetail(activeMemoryDetail);
  }
};

const getCoverLabel = (className) => ({
  "personal-cover": "生活渐变",
  "travel-cover": "海岛",
  "work-cover": "金属"
}[className] || coverChoices.find((item) => item.className === className)?.label || "自定义");

const clearCoverStyle = (coverElement) => {
  coverStyleClasses.forEach((className) => coverElement.classList.remove(className));
  coverElement.style.backgroundImage = "";
};

const renderCoverPreview = (scope, cover) => {
  const preview = Array.from(coverPreviews).find((item) => item.dataset.coverPreview === scope);
  if (!preview) return;
  clearCoverStyle(preview);
  const label = cover.type === "image" ? "自定义" : getCoverLabel(cover.value);
  if (cover.type === "image") {
    preview.classList.add("custom-cover");
    preview.style.backgroundImage = `linear-gradient(180deg, rgba(0,0,0,.08), rgba(0,0,0,.42)), url("${cover.value}")`;
  } else {
    preview.classList.add(cover.value);
  }
  const title = preview.querySelector("strong");
  const meta = preview.querySelector("small");
  if (title) {
    title.textContent = scope === "edit" && activeCoverTargetBook
      ? getBookTopicMeta(activeCoverTargetBook).title
      : "封面预览";
  }
  if (meta) meta.textContent = label;
};

const syncCoverOptionState = (scope, className = "") => {
  coverOptionButtons.forEach((button) => {
    const group = button.closest("[data-cover-scope]");
    if (group?.dataset.coverScope !== scope) return;
    button.classList.toggle("is-selected", button.dataset.coverOption === className);
  });
};

const getBookCoverSource = (book) => {
  const coverElement = book?.querySelector(".book-cover");
  if (!coverElement) return { type: "class", value: "cover-neon" };
  if (coverElement.dataset.coverImage) return { type: "image", value: coverElement.dataset.coverImage };
  const className = coverStyleClasses.find((item) => coverElement.classList.contains(item));
  return { type: "class", value: className || "cover-neon" };
};

const applyCoverToBook = (book, cover) => {
  const coverElement = book?.querySelector(".book-cover");
  if (!coverElement) return;
  clearCoverStyle(coverElement);
  if (cover.type === "image") {
    coverElement.classList.add("custom-cover");
    coverElement.style.backgroundImage = `linear-gradient(180deg, rgba(0,0,0,.08), rgba(0,0,0,.48)), url("${cover.value}")`;
    coverElement.dataset.coverImage = cover.value;
    delete coverElement.dataset.coverClass;
    return;
  }
  coverElement.classList.add(cover.value);
  coverElement.dataset.coverClass = cover.value;
  delete coverElement.dataset.coverImage;
};

const visibilityOptions = ["仅自己可见", "指定人可见", "公开可关注"];
const durationOptions = ["长期记录", "短期项目"];

const getCompactVisibility = (value) => ({
  "仅自己可见": "私密",
  "指定人可见": "指定人",
  "公开可关注": "公开关注"
}[value] || value);

const getCompactDuration = (value) => ({
  "长期记录": "长期",
  "短期项目": "短期"
}[value] || value);

const updateBookMeta = (book) => {
  if (!book) return;
  const meta = book.querySelector(".book-cover small");
  const visibility = book.dataset.bookVisibility || "仅自己可见";
  const duration = book.dataset.bookDuration || "长期记录";
  if (meta) {
    meta.textContent = `${getCompactVisibility(visibility)} · ${getCompactDuration(duration)}`;
  }
  if (bookSettingsVisibility) bookSettingsVisibility.textContent = visibility;
  if (bookSettingsDuration) bookSettingsDuration.textContent = duration;
  renderContextTopics();
};

const showBookSettingsFeedback = (message = "修改已保存") => {
  if (!bookSettingsFeedback) return;
  bookSettingsFeedback.textContent = message;
  bookSettingsFeedback.classList.add("is-saved");
  window.setTimeout(() => bookSettingsFeedback?.classList.remove("is-saved"), 1200);
};

const renameBook = (book, nextName) => {
  const cleanName = nextName.trim();
  if (!book || !cleanName) return;
  const oldContextName = book.dataset.topicName;
  const isMainDiary = book.hasAttribute("data-main-diary");
  const title = book.querySelector(".book-cover strong");
  if (title) title.textContent = cleanName;
  if (!isMainDiary) {
    book.dataset.topicName = cleanName;
    if (currentContext === oldContextName) currentContext = cleanName;
  }
  const settingsTrigger = book.querySelector("[data-edit-book]");
  if (settingsTrigger) settingsTrigger.setAttribute("aria-label", `设置${cleanName}`);
  if (bookSettingsTitle) bookSettingsTitle.textContent = `设置「${cleanName}」`;
  if (currentContextLabel && (currentContext === book.dataset.topicName || isMainDiary && currentContext === "今天的日记")) {
    currentContextLabel.textContent = cleanName;
  }
  renderContextTopics();
  showBookSettingsFeedback("名称已保存");
};

const selectCover = (cover, scope = "new") => {
  if (scope === "edit") {
    if (activeCoverTargetBook) {
      applyCoverToBook(activeCoverTargetBook, cover);
      showBookSettingsFeedback("封面已更换");
    }
    renderCoverPreview("edit", cover);
    syncCoverOptionState("edit", cover.type === "class" ? cover.value : "");
    return;
  }

  selectedCoverClass = cover.type === "class" ? cover.value : "";
  selectedCoverImage = cover.type === "image" ? cover.value : "";
  renderCoverPreview("new", cover);
  syncCoverOptionState("new", selectedCoverClass);
};

const resetNewCoverSelection = () => {
  selectCover({ type: "class", value: "cover-neon" }, "new");
};

const openCoverPopover = (book) => {
  activeCoverTargetBook = book;
  const source = getBookCoverSource(book);
  const topic = getBookTopicMeta(book);
  const isMainDiary = book.hasAttribute("data-main-diary");
  renderCoverPreview("edit", source);
  syncCoverOptionState("edit", source.type === "class" ? source.value : "");
  if (bookSettingsTitle) bookSettingsTitle.textContent = `设置「${topic.title}」`;
  if (bookSettingsName) bookSettingsName.value = topic.title;
  if (bookSettingsVisibility) {
    bookSettingsVisibility.textContent = book.dataset.bookVisibility || "仅自己可见";
  }
  if (bookSettingsDuration) {
    bookSettingsDuration.textContent = book.dataset.bookDuration || "长期记录";
  }
  if (bookReleaseNote) {
    bookReleaseNote.textContent = isMainDiary
      ? "主线生活本承载全部时间线，不能释放；你仍然可以修改名称、封面和隐私设置。"
      : "释放专题只会移除这个聚合入口，历史日记仍保留在时间线、搜索和回顾中。";
  }
  if (releaseBookButton) {
    releaseBookButton.disabled = isMainDiary;
    releaseBookButton.textContent = isMainDiary ? "主线日记不可释放" : "释放这个专题";
    delete releaseBookButton.dataset.confirmRelease;
  }
  coverPopover?.querySelectorAll("[data-book-setting-toggle]").forEach((button) => {
    const key = button.dataset.bookSettingToggle;
    const defaultValue = key !== "checkin";
    const savedValue = book.dataset[`setting${key[0].toUpperCase()}${key.slice(1)}`];
    const isActive = savedValue === undefined ? defaultValue : savedValue === "true";
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  if (bookSettingsFeedback) bookSettingsFeedback.textContent = "修改会即时保存";
  coverPopover?.classList.add("is-active");
};

const closeCoverPopover = () => {
  coverPopover?.classList.remove("is-active");
  activeCoverTargetBook = null;
};

const recordWeather = () => {
  isWeatherRecorded = true;
  weatherCard?.classList.add("is-recorded");
  if (weatherStatus) {
    weatherStatus.textContent = "今日天气和位置已记录";
  }
  if (weatherRecordButton) {
    weatherRecordButton.innerHTML = "<span>✓</span><strong>已记录</strong>";
  }
  if (inlineWeatherButton) {
    inlineWeatherButton.classList.add("is-recorded");
  }
  if (topWeather) {
    topWeather.textContent = `已记录 ${nowTime()}`;
  }
  if (topLocation) {
    topLocation.textContent = `${currentWeather.city} · ${currentWeather.condition} ${Math.round(currentWeather.temperature)}°C`;
  }
};

const weatherCodeMap = [
  { codes: [0], condition: "晴", kind: "clear" },
  { codes: [1, 2, 3], condition: "多云", kind: "cloudy" },
  { codes: [45, 48], condition: "有雾", kind: "fog" },
  { codes: [51, 53, 55, 56, 57], condition: "细雨", kind: "rain" },
  { codes: [61, 63, 65, 66, 67, 80, 81, 82], condition: "有雨", kind: "rain" },
  { codes: [71, 73, 75, 77, 85, 86], condition: "有雪", kind: "snow" },
  { codes: [95, 96, 99], condition: "雷雨", kind: "storm" }
];

const getWeatherCondition = (code) => (
  weatherCodeMap.find((item) => item.codes.includes(Number(code)))
  || { condition: "天气变化", kind: "cloudy" }
);

const setWeatherVisual = (weather) => {
  if (!weatherCard) return;
  currentWeather = weather;
  weatherCard.classList.remove(
    "weather-clear",
    "weather-cloudy",
    "weather-rain",
    "weather-snow",
    "weather-fog",
    "weather-storm",
    "is-night"
  );
  weatherCard.classList.add(`weather-${weather.kind}`);
  weatherCard.classList.toggle("is-night", !weather.isDay);

  if (weatherTitle) {
    weatherTitle.textContent = `${weather.city} · ${weather.condition} ${Math.round(weather.temperature)}°C`;
  }
  if (weatherDetail) {
    const apparent = Number.isFinite(weather.apparentTemperature)
      ? `体感 ${Math.round(weather.apparentTemperature)}°C`
      : "实时天气";
    const wind = Number.isFinite(weather.windSpeed)
      ? `风速 ${Math.round(weather.windSpeed)} km/h`
      : "轻量动态特效";
    weatherDetail.textContent = `${apparent} · ${wind} · 已同步当前天气特效`;
  }
  if (weatherStatus && !isWeatherRecorded) {
    weatherStatus.textContent = weather.isFallback
      ? "定位不可用，展示深圳实时天气"
      : "当前位置实时天气 · 点击记录";
  }
  if (topWeather && !isWeatherRecorded) {
    topWeather.textContent = `${weather.condition} ${Math.round(weather.temperature)}°C`;
  }
  if (topLocation) {
    topLocation.textContent = weather.city;
  }
};

const getCurrentCoordinates = () => new Promise((resolve, reject) => {
  if (!navigator.geolocation) {
    reject(new Error("Geolocation is unavailable"));
    return;
  }
  navigator.geolocation.getCurrentPosition(
    ({ coords }) => resolve({ latitude: coords.latitude, longitude: coords.longitude }),
    reject,
    { enableHighAccuracy: false, timeout: 8000, maximumAge: 10 * 60 * 1000 }
  );
});

const fetchLocality = async ({ latitude, longitude }) => {
  const url = new URL("https://api.bigdatacloud.net/data/reverse-geocode-client");
  url.searchParams.set("latitude", latitude);
  url.searchParams.set("longitude", longitude);
  url.searchParams.set("localityLanguage", "zh");
  const response = await fetch(url);
  if (!response.ok) throw new Error("Location lookup failed");
  const data = await response.json();
  return data.city || data.locality || data.principalSubdivision || "当前位置";
};

const fetchWeather = async ({ latitude, longitude }) => {
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.searchParams.set("latitude", latitude);
  url.searchParams.set("longitude", longitude);
  url.searchParams.set(
    "current",
    "temperature_2m,apparent_temperature,weather_code,is_day,wind_speed_10m"
  );
  url.searchParams.set("timezone", "auto");
  url.searchParams.set("forecast_days", "1");
  const response = await fetch(url);
  if (!response.ok) throw new Error("Weather lookup failed");
  const data = await response.json();
  return data.current;
};

const loadLocalWeather = async () => {
  const fallbackCoordinates = { latitude: 22.5431, longitude: 114.0579 };
  let coordinates = fallbackCoordinates;
  let isFallback = false;

  try {
    coordinates = await getCurrentCoordinates();
  } catch {
    isFallback = true;
  }

  try {
    const [weather, city] = await Promise.all([
      fetchWeather(coordinates),
      isFallback ? Promise.resolve("深圳") : fetchLocality(coordinates).catch(() => "当前位置")
    ]);
    const condition = getWeatherCondition(weather.weather_code);
    setWeatherVisual({
      city,
      condition: condition.condition,
      kind: condition.kind,
      temperature: weather.temperature_2m,
      apparentTemperature: weather.apparent_temperature,
      windSpeed: weather.wind_speed_10m,
      isDay: Boolean(weather.is_day),
      isFallback
    });
  } catch {
    setWeatherVisual({ ...currentWeather, isFallback: true });
    if (weatherDetail) {
      weatherDetail.textContent = "网络暂时不可用，已保留演示天气和轻量动态特效。";
    }
  }
};

const updateSearchBackTop = () => {
  const searchActive = searchScreen?.classList.contains("active");
  const shouldShow = Boolean(searchActive && searchScreen.getBoundingClientRect().top < -120);
  searchBackTopButton?.classList.toggle("is-visible", shouldShow);
};

const scrollSearchToTop = () => {
  searchScreen?.scrollIntoView({ behavior: "smooth", block: "start" });
};

const setEditMode = (mode) => {
  editModeButtons.forEach((button) => button.classList.toggle("active", button.dataset.editMode === mode));
  editVoicePanel?.classList.toggle("is-active", mode === "voice");
  editMediaGrid?.classList.toggle("is-active", mode === "media");
  if (editText) {
    editText.style.display = mode === "text" ? "block" : "none";
  }
  if (editTitle) {
    editTitle.textContent = mode === "voice" ? "语音修改" : mode === "media" ? "添加素材" : "手动修改";
  }
};

const openEditSheet = (index, mode = "text") => {
  editingIndex = index;
  const item = reviewItems[index];
  if (!item) return;

  if (editKicker) editKicker.textContent = `第 ${index + 1} 条日记片段`;
  if (editText) editText.value = item.text;
  editSheet?.classList.add("is-active");
  setEditMode(mode);
};

const closeEditSheet = () => {
  editSheet?.classList.remove("is-active");
  editingIndex = null;
};

const showReview = (source = "voice") => {
  if (ftuePhase === "recording" || ftuePhase === "seed") setFtuePhase("review");
  reviewPanel?.classList.add("is-active");
  reviewItems = source === "manual"
    ? [
        {
          title: "手动输入记录。",
          text: manualText?.value.trim() || "用户通过文字补充了一段日记，可以继续添加图片、视频或文件。"
        },
        {
          title: "这条内容同样先确认，再入档。",
          text: "不管是语音还是手动输入，都应该进入同一套确认流程，保持日记档案干净。"
        }
      ]
    : [...reviewSeeds];
  renderReviewItems();
};

const addEntry = (item, isFirstMemory = false) => {
  const entry = item || sampleEntries[entryIndex % sampleEntries.length];
  entryIndex += 1;

  const article = document.createElement("article");
  article.className = `entry${isFirstMemory ? " first-memory" : ""}`;
  article.innerHTML = `
    <time>${entry.time || nowTime()}</time>
    <div>
      <span class="tag ${entry.tagClass || "tag-life"}">${entry.tag || "日记"}</span>
      ${isFirstMemory ? '<span class="first-memory-badge">🌱 第一条记忆</span>' : ""}
      <h3>${entry.title}</h3>
      <p>${entry.text}</p>
    </div>
  `;
  entryList?.prepend(article);

  if (isFirstMemory) {
    requestAnimationFrame(() => {
      article.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  hasRecords = true;
  setHomeState();
};

const saveReview = () => {
  const isFirstSave = isFirstTime;
  let savedCount = 0;

  reviewItems.forEach((item) => {
    const attachmentText = item.attachments?.length
      ? `（已上传：${item.attachments.map((attachment) => `${attachment.type}《${attachment.name}》`).join("、")}）`
      : "";
    const isFirstEntry = isFirstSave && savedCount === 0;
    addEntry({
      time: nowTime(),
      tag: currentContext === "今天的日记" ? "日记" : currentContext,
      tagClass: "tag-life",
      title: item.title.replace(/。$/, ""),
      text: `${item.text}${attachmentText}`
    }, isFirstEntry);
    savedCount++;
  });
  reviewPanel?.classList.remove("is-active");

  if (isFirstTime) {
    setFtuePhase("complete");
    completeFtue();
    seedCard?.classList.remove("is-active");
    seedPrompt?.classList.remove("is-active");
    recordButton?.classList.remove("first-time-pulse");

    const feedbackCard = document.createElement("article");
    feedbackCard.className = "value-feedback-card";
    feedbackCard.innerHTML = `
      <span class="feedback-icon">🌱</span>
      <div class="feedback-body">
        <h3>你的第一颗记忆种子已种下</h3>
        <p>这条记忆已经被索引、关联了情绪和天气、加入了你的时间线。从现在开始，你说的每一段话都可以被<b>搜索</b>、<b>回顾</b>和<b>发现</b>。</p>
        <p class="feedback-tagline">这不是记事本——这是你<span>人生记忆数据库</span>的起点。</p>
      </div>
    `;
    entryList?.prepend(feedbackCard);

    requestAnimationFrame(() => {
      feedbackCard.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    setTimeout(() => {
      feedbackCard.classList.add("is-fading");
      setTimeout(() => feedbackCard?.remove(), 700);
    }, 10000);

    setHomeState();
  }
};

const startRecording = async () => {
  recordingState = "recording";
  if (ftuePhase === "seed") setFtuePhase("recording");
  reviewPanel?.classList.remove("is-active");
  setHomeState();
  await tryStartMicWave();
};

const pauseRecording = () => {
  recordingState = "paused";
  stopWave();
  setHomeState();
};

const finishRecording = () => {
  recordingState = "idle";
  stopWave();
  showReview("voice");
  setHomeState();
};

recordButton?.addEventListener("click", () => {
  if (recordingState === "recording") {
    pauseRecording();
    return;
  }

  if (recordingState === "paused") {
    return;
  }

  startRecording();
});

continueRecordButton?.addEventListener("click", () => {
  startRecording();
});

finishRecordButton?.addEventListener("click", () => {
  finishRecording();
});

addEntryButton?.addEventListener("click", () => {
  if (recordingState === "recording") {
    pauseRecording();
    return;
  }

  if (recordingState === "paused") {
    finishRecording();
    return;
  }

  showReview("voice");
});

reviewList?.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const index = Number(button.dataset.index);
  const action = button.dataset.action;
  const item = reviewItems[index];
  const reviewItem = button.closest(".review-item");

  if (action === "toggle") {
    const wasOpen = reviewItem?.classList.contains("is-open");
    closeReviewQuickActions();
    if (!wasOpen) {
      reviewItem?.classList.add("is-open");
    }
    return;
  }

  if (!item) return;

  if (action === "edit") {
    closeReviewQuickActions();
    startInlineEdit(index);
    return;
  }

  if (action === "upload") {
    const nextUploadState = !reviewItem?.classList.contains("is-uploading");
    closeReviewQuickActions(reviewItem);
    item.uploadOpen = nextUploadState;
    reviewItem?.classList.toggle("is-uploading", item.uploadOpen);
    reviewItem?.classList.remove("is-open");
    return;
  }

  if (action === "pick-file") {
    const input = reviewItem?.querySelector("[data-file-input]");
    if (!input) return;
    input.dataset.uploadType = button.dataset.uploadType;
    input.accept = uploadAcceptMap[button.dataset.uploadType] || "*/*";
    input.click();
    return;
  }

  if (action === "open-attachment") {
    const attachmentIndex = Number(button.dataset.attachmentIndex);
    closeReviewQuickActions();
    openAttachmentViewer(index, attachmentIndex);
  }
});

reviewList?.addEventListener("keydown", (event) => {
  const text = event.target.closest("[data-review-text]");
  if (!text || event.key !== "Enter") return;
  event.preventDefault();
  saveInlineEdit(text);
  text.blur();
});

reviewList?.addEventListener("focusout", (event) => {
  const text = event.target.closest("[data-review-text]");
  if (!text?.classList.contains("is-editing")) return;
  saveInlineEdit(text);
});

reviewList?.addEventListener("change", (event) => {
  const input = event.target.closest("[data-file-input]");
  if (!input) return;
  const index = Number(input.dataset.index);
  const file = input.files?.[0];
  if (!file || !reviewItems[index]) return;
  const type = input.dataset.uploadType || "文件";
  reviewItems[index].attachments = reviewItems[index].attachments || [];
  reviewItems[index].attachments.push({
    type,
    name: file.name,
    mime: file.type,
    url: URL.createObjectURL(file)
  });
  reviewItems[index].uploadOpen = true;
  renderReviewItems();
});

document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  if (target.closest(".review-menu, .review-upload-row")) return;
  closeReviewQuickActions();
});

saveReviewButton?.addEventListener("click", saveReview);

closeAttachmentButtons.forEach((button) => {
  button.addEventListener("click", closeAttachmentViewer);
});

deleteAttachmentButton?.addEventListener("click", deleteActiveAttachment);

attachmentViewer?.addEventListener("click", (event) => {
  if (event.target === attachmentViewer) {
    closeAttachmentViewer();
  }
});

addReviewButton?.addEventListener("click", () => {
  reviewItems.push({
    title: "新增补充片段。",
    text: "这里可以继续追加用户刚刚想起来的内容，再一起保存进今天的日记。"
  });
  renderReviewItems();
});

closeEditButton?.addEventListener("click", closeEditSheet);

editSheet?.addEventListener("click", (event) => {
  if (event.target === editSheet) {
    closeEditSheet();
  }
});

editModeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setEditMode(button.dataset.editMode);
  });
});

saveEditButton?.addEventListener("click", () => {
  if (editingIndex === null || !reviewItems[editingIndex]) return;
  const nextText = editText?.value.trim();
  if (nextText) {
    reviewItems[editingIndex].text = nextText;
  }
  renderReviewItems();
  closeEditSheet();
});

deleteEditButton?.addEventListener("click", () => {
  if (editingIndex === null) return;
  reviewItems.splice(editingIndex, 1);
  renderReviewItems();
  closeEditSheet();
});

simulateVoiceEditButton?.addEventListener("click", () => {
  if (editText) {
    editText.value = `${editText.value}（已用语音重新补充：这条表达更准确了。）`;
  }
  setEditMode("text");
});

editMediaButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const type = button.dataset.editMediaType;
    if (editText) {
      editText.value = `${editText.value}（已添加 1 个${type}。）`;
    }
    setEditMode("text");
  });
});

modeButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    const mode = button.dataset.mode;
    modeButtons.forEach((item) => item.classList.toggle("active", item === button));
    manualComposer?.classList.toggle("is-active", mode === "manual");
    recordButton?.classList.toggle("is-hidden", mode === "manual");
    pausePanel?.classList.remove("is-active");
    if (mode === "manual" && recordingState !== "idle") {
      recordingState = "idle";
      stopWave();
      setHomeState();
    }
    modeMenu?.classList.remove("is-active");
    modeMenuToggle?.setAttribute("aria-expanded", "false");
  });
});

modeMenuToggle?.addEventListener("click", (event) => {
  event.stopPropagation();
  const isOpen = modeMenu?.classList.toggle("is-active");
  modeMenuToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
});

document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof Element) || target.closest("[data-mode-menu], [data-mode-menu-toggle]")) return;
  modeMenu?.classList.remove("is-active");
  modeMenuToggle?.setAttribute("aria-expanded", "false");
});

saveManualButton?.addEventListener("click", () => {
  showReview("manual");
});

attachButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const type = button.dataset.attach;
    const input = document.createElement("input");
    input.type = "file";
    input.accept = type === "图片" ? "image/*" : type === "视频" ? "video/*" : "*/*";
    input.addEventListener("change", () => {
      const file = input.files?.[0];
      button.textContent = file ? `${type} +1` : type;
      if (manualText && file) {
        manualText.value = `${manualText.value}${manualText.value ? "\n" : ""}（已添加${type}：${file.name}）`;
      }
    });
    input.click();
  });
});

searchInput?.addEventListener("input", () => {
  const value = searchInput.value.trim();
  if (!value) {
    searchResult.innerHTML = `
      <span>智能搜索结果</span>
      <h3>6 月 5 日 14:20</h3>
      <p>你提到希望《口水日记》未来能成为赚钱项目，但目前需要先验证用户是否愿意每天用语音记录。</p>
    `;
    return;
  }

  searchResult.innerHTML = `
    <span>搜索：“${value}”</span>
    <h3>找到 3 条相关记忆</h3>
    <p>AI 会按事件、人物、情绪和时间排序，不只是匹配关键词。第一版 MVP 里我们可以先做关键词搜索，再升级自然语言问答。</p>
  `;
});

// --- Welcome carousel: see inline <script> in index.html ---

// --- Companion style selection ---

const syncCompanionSelection = (style) => {
  companionOptionButtons.forEach((o) => {
    o.classList.toggle("is-selected", o.dataset.companion === style);
  });
};

// _welcomeNext handled by inline <script> in index.html
// _selectCompanion handled by inline <script> in index.html
// _startCompanion handled by inline <script> in index.html

// --- Init FTUE state ---

isFirstTime = loadFtueState();
companionStyle = loadCompanionStyle();
syncCompanionSelection(companionStyle);

// [DEBUG] Force FTUE for Founder Round 2 demo — remove after verification
isFirstTime = true;
ftuePhase = "idle";

setHomeState();
setWaveLevels([.12, .18, .14, .2, .14, .18, .12]);

if (isFirstTime) {
  setFtuePhase("welcome");
  // welcome carousel auto-starts via inline <script> in index.html
} else {
  setFtuePhase("complete");
  if (welcomeOverlay) { welcomeOverlay.classList.remove("is-active"); welcomeOverlay.style.display = "none"; }
  if (companionOverlay) { companionOverlay.classList.remove("is-active"); companionOverlay.style.display = "none"; }
}

// _selectCompanion handled by inline <script> in index.html

// _startCompanion handled by inline <script> in index.html

const setPhoneScreen = (target = "record") => {
  tabButtons.forEach((item) => item.classList.toggle("active", item.dataset.tab === target));
  appScreens.forEach((screen) => {
    screen.classList.toggle("active", screen.dataset.screen === target);
  });
  updateSearchBackTop();
};

const setHomeNavActive = (target = "home") => {
  homeNavButtons.forEach((button) => button.classList.toggle("active", button.dataset.homeNav === target));
};

const openRecorder = (target = "record") => {
  homeView?.classList.add("is-hidden");
  recorderView?.classList.remove("is-hidden");
  setPhoneScreen(target);
  setHomeNavActive(target);
};

const openHome = () => {
  recorderView?.classList.add("is-hidden");
  homeView?.classList.remove("is-hidden");
  setHomeNavActive("home");
};

const openCollection = () => {
  setPhoneScreen("collection");
  loadCollectionEntries();
};

const closeCollection = () => {
  setPhoneScreen("record");
};

openCollectionButton?.addEventListener("click", openCollection);
closeCollectionButton?.addEventListener("click", closeCollection);

collectionTypeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const type = button.dataset.collectionType;
    collectionTypeButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    collectionPanels.forEach((panel) => panel.classList.toggle("is-active", panel.dataset.collectionPanel === type));
    setCollectionFeedback("");
  });
});

saveCollectionTextButton?.addEventListener("click", async () => {
  const text = collectionText?.value.trim();
  if (!text) {
    setCollectionFeedback("先写下一点想保存的内容。", true);
    collectionText?.focus();
    return;
  }

  await saveCollectionEntry({
    type: "text",
    text,
    name: text.slice(0, 30),
    mime: "text/plain",
    size: new Blob([text]).size
  });
  if (collectionText) collectionText.value = "";
});

collectionImageInput?.addEventListener("change", async () => {
  await saveCollectionFiles(collectionImageInput.files, "image");
  collectionImageInput.value = "";
});

collectionList?.addEventListener("click", (event) => {
  const button = event.target instanceof Element ? event.target.closest("[data-delete-collection]") : null;
  if (!button) return;
  collectionDeleteId = button.dataset.deleteCollection;
  collectionDeleteDialog?.classList.add("is-active");
});

cancelCollectionDeleteButton?.addEventListener("click", closeCollectionDeleteDialog);
confirmCollectionDeleteButton?.addEventListener("click", async () => {
  if (collectionDeleteId) await deleteCollectionEntry(collectionDeleteId);
  closeCollectionDeleteDialog();
});

collectionDeleteDialog?.addEventListener("click", (event) => {
  if (event.target === collectionDeleteDialog) closeCollectionDeleteDialog();
});

diaryOpenButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest("[data-edit-book]")) {
      event.stopPropagation();
      openCoverPopover(button);
      return;
    }
    const topicName = button.dataset.topicName || button.querySelector(".book-cover strong")?.textContent?.trim() || "今天的日记";
    getTopicBooks().forEach((item) => item.classList.toggle("active", item === button));
    setContext(topicName);
    openRecorder("record");
  });
});

backHomeButton?.addEventListener("click", openHome);
homeTabButton?.addEventListener("click", openHome);
manageTopicsButton?.addEventListener("click", openHome);

contextToggle?.addEventListener("click", () => {
  contextDrawer?.classList.toggle("is-active");
});

openMoodButton?.addEventListener("click", openMoodPicker);
closeMoodButton?.addEventListener("click", closeMoodPicker);

moodOptionGrid?.addEventListener("click", (event) => {
  const button = event.target instanceof Element ? event.target.closest("[data-mood-option]") : null;
  if (!button) return;
  selectedMood = button.dataset.moodOption;
  moodSelectionSource = "manual";
  syncMoodPicker();
});

moodIntensity?.addEventListener("click", (event) => {
  const button = event.target instanceof Element ? event.target.closest("[data-intensity]") : null;
  if (!button) return;
  selectedMoodIntensity = button.dataset.intensity;
  moodSelectionSource = "manual";
  syncMoodPicker();
});

useAiMoodButton?.addEventListener("click", () => {
  selectedMood = "calm";
  selectedMoodIntensity = "normal";
  moodSelectionSource = "ai";
  syncMoodPicker();
});

confirmMoodButton?.addEventListener("click", applyMoodSelection);

moodSheet?.addEventListener("click", (event) => {
  if (event.target === moodSheet) closeMoodPicker();
});

closeContextButton?.addEventListener("click", () => {
  contextDrawer?.classList.remove("is-active");
});

contextRail?.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target.closest("[data-context-option]") : null;
  if (!target) return;

  if (target.dataset.contextOption === "new") {
    contextDrawer?.classList.remove("is-active");
    openHome();
    newBookForm?.classList.add("is-active");
    bookNameInput?.focus();
    return;
  }

  setContext(target.dataset.contextOption);
});

renderContextTopics();
setContext(currentContext);

document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  if (target.closest("[data-context-drawer], [data-context-toggle]")) return;
  contextDrawer?.classList.remove("is-active");
});

homeNavButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.dataset.homeNav;
    if (target === "home") {
      openHome();
      return;
    }
    if (target === "record") {
      setContext("今天的日记");
    }
    openRecorder(target);
  });
});

weatherRecordButton?.addEventListener("click", recordWeather);
inlineWeatherButton?.addEventListener("click", recordWeather);
loadLocalWeather();

openMonthlyButton?.addEventListener("click", () => {
  monthlyDrawer?.classList.add("is-active");
});

closeMonthlyButton?.addEventListener("click", () => {
  monthlyDrawer?.classList.remove("is-active");
});

toggleNewBookButton?.addEventListener("click", () => {
  newBookForm?.classList.toggle("is-active");
});

closeNewBookButton?.addEventListener("click", () => {
  newBookForm?.classList.remove("is-active");
  resetNewCoverSelection();
});

document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  if (target.closest("[data-new-book-form], [data-toggle-new-book]")) return;
  if (newBookForm?.classList.contains("is-active")) {
    newBookForm.classList.remove("is-active");
    resetNewCoverSelection();
  }
});

createBookButton?.addEventListener("click", () => {
  const name = bookNameInput?.value.trim() || "新的专题";
  const share = document.querySelector('[data-choice="share"] [data-choice-value]')?.textContent || "仅自己可见";
  const duration = document.querySelector('[data-choice="duration"] [data-choice-value]')?.textContent || "长期记录";
  const coverSource = selectedCoverImage
    ? { type: "image", value: selectedCoverImage }
    : { type: "class", value: selectedCoverClass || "cover-neon" };
  newBookCount += 1;

  const button = document.createElement("button");
  button.className = "diary-book";
  button.type = "button";
  button.dataset.openDiary = "true";
  button.dataset.topicName = name;
  button.dataset.bookVisibility = share;
  button.dataset.bookDuration = duration;
  button.innerHTML = `
    <span class="book-cover">
      <i class="cover-edit" data-edit-book role="button" tabindex="0" aria-label="设置${escapeHTML(name)}">···</i>
      <strong>${escapeHTML(name)}</strong>
      <small>${escapeHTML(share)} · ${escapeHTML(duration)}</small>
    </span>
    <em>自定义专题</em>
  `;
  applyCoverToBook(button, coverSource);
  button.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest("[data-edit-book]")) {
      event.stopPropagation();
      openCoverPopover(button);
      return;
    }
    bookRail?.querySelectorAll(".diary-book").forEach((item) => item.classList.toggle("active", item === button));
    setContext(name);
    openRecorder("record");
  });
  bookRail?.append(button);
  updateBookMeta(button);

  if (bookNameInput) {
    bookNameInput.value = "";
  }
  newBookForm?.classList.remove("is-active");
  resetNewCoverSelection();
  button.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
});

coverOptionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const scope = button.closest("[data-cover-scope]")?.dataset.coverScope || "new";
    selectCover({ type: "class", value: button.dataset.coverOption }, scope);
  });
});

coverUploadInputs.forEach((input) => {
  input.addEventListener("change", () => {
    const file = input.files?.[0];
    if (!file) return;
    const scope = input.dataset.coverScope || "new";
    selectCover({ type: "image", value: URL.createObjectURL(file) }, scope);
    input.value = "";
  });
});

closeCoverPopoverButton?.addEventListener("click", closeCoverPopover);
saveBookSettingsButton?.addEventListener("click", closeCoverPopover);

bookSettingsName?.addEventListener("change", () => {
  if (activeCoverTargetBook) renameBook(activeCoverTargetBook, bookSettingsName.value);
});

bookSettingsName?.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  event.preventDefault();
  if (activeCoverTargetBook) renameBook(activeCoverTargetBook, bookSettingsName.value);
  bookSettingsName.blur();
});

document.querySelector("[data-book-setting-visibility]")?.addEventListener("click", () => {
  if (!activeCoverTargetBook) return;
  const current = activeCoverTargetBook.dataset.bookVisibility || visibilityOptions[0];
  const next = visibilityOptions[(visibilityOptions.indexOf(current) + 1) % visibilityOptions.length];
  activeCoverTargetBook.dataset.bookVisibility = next;
  updateBookMeta(activeCoverTargetBook);
  showBookSettingsFeedback(`权限已改为：${next}`);
});

document.querySelector("[data-book-setting-duration]")?.addEventListener("click", () => {
  if (!activeCoverTargetBook) return;
  const current = activeCoverTargetBook.dataset.bookDuration || durationOptions[0];
  const next = durationOptions[(durationOptions.indexOf(current) + 1) % durationOptions.length];
  activeCoverTargetBook.dataset.bookDuration = next;
  updateBookMeta(activeCoverTargetBook);
  showBookSettingsFeedback(`周期已改为：${next}`);
});

coverPopover?.querySelectorAll("[data-book-setting-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.toggle("is-active");
    const isActive = button.classList.contains("is-active");
    const key = button.dataset.bookSettingToggle;
    if (activeCoverTargetBook && key) {
      activeCoverTargetBook.dataset[`setting${key[0].toUpperCase()}${key.slice(1)}`] = String(isActive);
    }
    button.setAttribute("aria-pressed", String(isActive));
    showBookSettingsFeedback(isActive ? "功能已开启" : "功能已关闭");
  });
});

releaseBookButton?.addEventListener("click", () => {
  if (!activeCoverTargetBook || activeCoverTargetBook.hasAttribute("data-main-diary")) return;
  if (!releaseBookButton.dataset.confirmRelease) {
    releaseBookButton.dataset.confirmRelease = "true";
    releaseBookButton.textContent = "再次点击，确认释放";
    showBookSettingsFeedback("原始日记不会被删除");
    return;
  }

  const releasedBook = activeCoverTargetBook;
  const releasedContext = releasedBook.dataset.topicName;
  closeCoverPopover();
  releasedBook.remove();
  if (currentContext === releasedContext) setContext("今天的日记");
  renderContextTopics();
});

coverPopover?.addEventListener("click", (event) => {
  if (event.target === coverPopover) {
    closeCoverPopover();
  }
});

document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  if (target.closest("[data-cover-popover], [data-edit-book]")) return;
  closeCoverPopover();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && moodSheet?.classList.contains("is-active")) {
    closeMoodPicker();
    return;
  }
  if (event.key === "Escape" && coverPopover?.classList.contains("is-active")) {
    closeCoverPopover();
    return;
  }
  const target = event.target;
  if (!(target instanceof Element) || !target.matches("[data-edit-book]")) return;
  if (event.key !== "Enter" && event.key !== " ") return;
  event.preventDefault();
  const book = target.closest(".diary-book");
  if (book) openCoverPopover(book);
});

choiceSelects.forEach((select) => {
  const toggle = select.querySelector("[data-choice-toggle]");
  const value = select.querySelector("[data-choice-value]");
  const options = select.querySelectorAll("[data-choice-option]");

  toggle?.addEventListener("click", () => {
    choiceSelects.forEach((item) => {
      if (item !== select) item.classList.remove("is-open");
    });
    select.classList.toggle("is-open");
  });

  options.forEach((option) => {
    option.addEventListener("click", () => {
      if (value) value.textContent = option.textContent;
      options.forEach((item) => item.classList.toggle("is-selected", item === option));
      select.classList.remove("is-open");
    });
  });
});

document.addEventListener("click", (event) => {
  if (event.target.closest("[data-choice]")) return;
  choiceSelects.forEach((select) => select.classList.remove("is-open"));
});

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.dataset.tab;
    setPhoneScreen(target);
    setHomeNavActive(target);
  });
});

window.addEventListener("scroll", updateSearchBackTop, { passive: true });
searchBackTopButton?.addEventListener("click", scrollSearchToTop);

document.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;

  const featureButton = target.closest("[data-open-feature]");
  if (featureButton) {
    openFeatureModal(featureButton.dataset.openFeature);
    return;
  }

  const radioScopeButton = target.closest("[data-open-radio-scope]");
  if (radioScopeButton) {
    openRadio(radioScopeButton.dataset.openRadioScope || "today");
    return;
  }

  const circleButton = target.closest(".circle-screen .circle-feed article button");
  if (circleButton) {
    openFeatureModal(circleButton.textContent.includes("打卡") ? "checkin" : "reply");
    return;
  }

  const chatButton = target.closest(".circle-screen .chat-list > button");
  if (chatButton) {
    openFeatureModal("chat");
    return;
  }

  if (target.closest(".profile-card-head button")) {
    openFeatureModal("profile-edit");
    return;
  }

  const privateButton = target.closest(".private-profile button");
  if (privateButton) {
    const index = Array.from(document.querySelectorAll(".private-profile button")).indexOf(privateButton);
    openFeatureModal(["birthday", "city", "sensitive"][index] || "profile-edit");
    return;
  }

  const settingsButton = target.closest(".settings-group button");
  if (settingsButton) {
    const groups = Array.from(document.querySelectorAll(".settings-group"));
    const groupIndex = groups.indexOf(settingsButton.closest(".settings-group"));
    const buttonIndex = Array.from(settingsButton.closest(".settings-group").querySelectorAll("button")).indexOf(settingsButton);
    const maps = [
      ["privacy-lock", "memory", "backup", "export"],
      ["follow", "notification", "publish"],
      ["monster", "tone", "radio-voice"]
    ];
    openFeatureModal(maps[groupIndex]?.[buttonIndex] || "profile");
  }
});

closeFeatureButton?.addEventListener("click", closeFeatureModal);

featureModal?.addEventListener("click", (event) => {
  if (event.target === featureModal) {
    closeFeatureModal();
  }
  const target = event.target instanceof Element ? event.target : null;
  const confirm = target?.closest("[data-feature-confirm]");
  if (confirm) {
    confirm.textContent = "已发送";
    confirm.disabled = true;
  }
});

document.querySelector(".quick-prompts")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-search-prompt]");
  if (!button || !phoneSearchInput || !phoneSearchAnswer) return;
  const prompt = button.dataset.searchPrompt;
  phoneSearchInput.value = prompt;
  const answers = {
    "最近让我烦的事": ["最近让你烦的事", "主要集中在平台规则和订单取舍", "亚马逊变体规则变化、夏威夷 FBM 运费过高，是最近最消耗你的两个点。AI 建议把它们归到“工作决策”和“平台风险”主题里，后续方便复盘。"],
    "家庭纪念日": ["家庭纪念日", "6 月 5 日 · 女儿生日", "你下班买了小蛋糕和生日礼物，家里准备了饭菜和西瓜。这个片段适合进入家庭纪念日，也适合生成一段温柔电台。"],
    "工作决策": ["工作决策", "取消高运费订单是一次止损决策", "你选择先联系买家，再取消夏威夷 FBM 订单。虽然可能影响绩效，但避免了硬亏，是一个明确的经营取舍。"]
  };
  const answer = answers[prompt];
  phoneSearchAnswer.innerHTML = `
    <span>${answer[0]}</span>
    <h3>${answer[1]}</h3>
    <p>${answer[2]}</p>
  `;
});

phoneSearchInput?.addEventListener("input", () => {
  const query = phoneSearchInput.value.trim();
  if (!phoneSearchAnswer) return;

  if (!query) {
    phoneSearchAnswer.innerHTML = `
      <span>推荐回看</span>
      <h3>6 月 5 日 · 女儿生日</h3>
      <p>你下班买了小蛋糕和生日礼物，孩子很开心。家里准备了一桌菜和西瓜，这一天被记录为“疲惫里带着满足”。</p>
    `;
    return;
  }

  phoneSearchAnswer.innerHTML = `
    <span>关于“${query}”</span>
    <h3>找到 2 段高相关记忆</h3>
    <p>最相关的是女儿生日和夏威夷 FBM 订单。一个是家庭纪念，一个是工作决策，AI 会把它们按时间、人物和情绪一起关联起来。</p>
  `;
});

runMemoryQueryButton?.addEventListener("click", () => {
  if (!phoneSearchAnswer) return;

  phoneSearchAnswer.innerHTML = `
    <span>找回某一天 · 已统计</span>
    <h3>上个月提到“客户”共 4 次</h3>
    <p>相关日期集中在 5 月 12 日、5 月 18 日和 5 月 29 日。出现最多的上下文是“报价”“物流”“售后”，其中 5 月 18 日那次情绪最焦虑。</p>
  `;
});

memoryToolButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.openMemoryDetail === "radio") {
      activeRadioScope = "today";
    }
    openMemoryDetail(button.dataset.openMemoryDetail);
  });
});

closeMemoryDetailButton?.addEventListener("click", closeMemoryDetail);

memoryDetail?.addEventListener("click", (event) => {
  if (event.target === memoryDetail) {
    closeMemoryDetail();
    return;
  }

  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;

  const radioScopeButton = target.closest("[data-radio-scope]");
  if (radioScopeButton) {
    stopRadio();
    activeRadioScope = radioScopeButton.dataset.radioScope;
    syncRadioUI();
    return;
  }

  const radioVoiceButton = target.closest("[data-radio-voice]");
  if (radioVoiceButton) {
    stopRadio();
    activeRadioVoice = radioVoiceButton.dataset.radioVoice;
    syncRadioUI();
    return;
  }

  if (target.closest("[data-radio-play]")) {
    playRadio();
    return;
  }

  if (target.closest("[data-radio-stop]")) {
    stopRadio();
    return;
  }

  const actionButton = target.closest("[data-detail-action]");
  if (!actionButton) return;
  const action = actionButton.dataset.detailAction;

  if (action === "weekly-tone") {
    weeklyToneIndex = (weeklyToneIndex + 1) % weeklyTones.length;
    refreshMemoryDetail();
    return;
  }

  if (action === "radio-week") {
    activeRadioScope = "week";
    openMemoryDetail("radio");
    return;
  }

  if (action === "refresh-tags") {
    tagSetIndex = (tagSetIndex + 1) % tagSets.length;
    refreshMemoryDetail();
    return;
  }

  if (action === "query-sample") {
    actionButton.textContent = "已找到 2 条";
    actionButton.closest(".memory-query-card")?.classList.add("is-active");
    return;
  }

  if (action === "future-letter") {
    const detailLetter = memoryDetail.querySelector("[data-future-letter]");
    if (detailLetter) {
      detailLetter.textContent = "30 天后的你，如果最近又有点焦虑，就回来看看这一天：你一边处理平台和订单，一边没有错过女儿生日。你其实已经在守住很重要的东西。";
    }
    actionButton.textContent = "已生成";
    return;
  }

  if (action === "radio-play") {
    playRadio();
  }
});

regenerateWeeklyButton?.addEventListener("click", () => {
  weeklyToneIndex = (weeklyToneIndex + 1) % weeklyTones.length;
  if (weeklyCopy) {
    weeklyCopy.textContent = weeklyTones[weeklyToneIndex];
  }
});

refreshTagsButton?.addEventListener("click", () => {
  tagSetIndex = (tagSetIndex + 1) % tagSets.length;
  if (!tagCloud) return;

  tagCloud.innerHTML = tagSets[tagSetIndex].map((tag, index) => (
    `<button class="${index === 0 ? "is-selected" : ""}" type="button">${tag}</button>`
  )).join("");
});

tagCloud?.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  tagCloud.querySelectorAll("button").forEach((item) => item.classList.toggle("is-selected", item === button));
});

writeFutureButton?.addEventListener("click", () => {
  if (!futureLetter) return;

  futureLetter.textContent = "30 天后的你，如果最近又有点焦虑，就回来看看这一天：你一边处理平台和订单，一边没有错过女儿生日。你其实已经在守住很重要的东西。";
  writeFutureButton.textContent = "已生成";
});

playRadioButton?.addEventListener("click", () => {
  radioCard?.classList.toggle("is-playing");
  const isPlaying = radioCard?.classList.contains("is-playing");
  if (radioCopy) {
    radioCopy.textContent = isPlaying
      ? "正在播放：今天不算轻松，但你把麻烦处理了，也把女儿的快乐保存下来了。"
      : "一段适合睡前听的日记总结，会用更温和的语气把今天讲给你听。";
  }
});

const applyTheme = (themeId = "dark", persist = true) => {
  const themeButton = themeGrid?.querySelector(`[data-theme="${themeId}"]`)
    || themeGrid?.querySelector('[data-theme="dark"]');
  if (!themeButton) return;

  document.body.dataset.theme = themeButton.dataset.theme;
  themeGrid.querySelectorAll("[data-theme]").forEach((item) => {
    item.classList.toggle("active", item === themeButton);
    item.setAttribute("aria-pressed", String(item === themeButton));
  });
  if (themeStatus) {
    themeStatus.textContent = `当前：${themeButton.dataset.themeName}`;
  }

  if (persist) {
    try {
      localStorage.setItem("koushui-theme", themeButton.dataset.theme);
    } catch {
      // The prototype still works when local storage is unavailable.
    }
  }
};

themeGrid?.addEventListener("click", (event) => {
  const button = event.target instanceof Element ? event.target.closest("[data-theme]") : null;
  if (!button) return;
  applyTheme(button.dataset.theme);
});

let savedTheme = "dark";
try {
  savedTheme = localStorage.getItem("koushui-theme") || "dark";
} catch {
  savedTheme = "dark";
}
applyTheme(savedTheme, false);

followButtons.forEach((button) => {
  button.classList.toggle("is-following", button.textContent.trim() === "已关注");
  button.addEventListener("click", () => {
    const next = !button.classList.contains("is-following");
    button.classList.toggle("is-following", next);
    button.textContent = next ? "已关注" : "关注";
  });
});

const readImageFile = (file, callback) => {
  if (!file || !file.type.startsWith("image/")) return;
  const reader = new FileReader();
  reader.addEventListener("load", () => callback(reader.result));
  reader.readAsDataURL(file);
};

avatarInput?.addEventListener("change", () => {
  const file = avatarInput.files?.[0];
  readImageFile(file, (url) => {
    if (!profileAvatar) return;
    profileAvatar.textContent = "";
    profileAvatar.style.backgroundImage = `url("${url}")`;
  });
});

photoInput?.addEventListener("change", () => {
  const files = Array.from(photoInput.files || []).slice(0, 6);
  if (!files.length || !photoGrid) return;
  photoGrid.innerHTML = "";

  files.forEach((file) => {
    const item = document.createElement("span");
    photoGrid.append(item);
    readImageFile(file, (url) => {
      item.style.backgroundImage = `url("${url}")`;
    });
  });
});

engagementButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const active = !button.classList.contains("is-active");
    button.classList.toggle("is-active", active);
    const text = button.textContent.trim();
    const match = text.match(/^(.*?)(\d+)$/);
    if (!match) return;
    const label = match[1].trim();
    const count = Number(match[2]) + (active ? 1 : -1);
    button.textContent = `${label} ${Math.max(0, count)}`;
  });
});

const calendarEntryDetails = {
  "3": [
    { time: "09:20", tag: "工作", text: "检查库存后台，把异常变体先标记为待观察。" },
    { time: "20:10", tag: "生活", text: "晚饭后散步，顺手记下一个产品灵感。" }
  ],
  "5": [
    { time: "上午", tag: "工作", text: "看亚马逊后台，发现库存管理只显示子体，后来判断是平台严查变体规则，不是账户异常。" },
    { time: "下午", tag: "订单", text: "处理夏威夷 FBM 订单，运费过高，给买家留言建议改用 FBA 后取消订单。" },
    { time: "傍晚", tag: "家庭", text: "下班给女儿买了小蛋糕和生日礼物，她很开心，家里也准备了饭菜和西瓜。" },
    { time: "晚上", tag: "心情", text: "刷到猫喝水视频笑了很久，也感叹宝宝一转眼就长大了。" }
  ],
  "6": [
    { time: "下午", tag: "照片", text: "整理女儿生日照片，把值得留念的画面补进家庭记录。" },
    { time: "夜间", tag: "未来", text: "补充了一段写给未来自己的话，希望记得这段柔软的日子。" }
  ],
  "12": [
    { time: "下午", tag: "沟通", text: "客户沟通不太顺，情绪有点被消耗。" },
    { time: "睡前", tag: "回顾", text: "用口水电台做了一段情绪回顾，把焦躁慢慢放下来。" }
  ],
  "17": [
    { time: "上午", tag: "产品", text: "继续完善公开日记、关注关系和专题空间的使用逻辑。" },
    { time: "晚上", tag: "判断", text: "感觉产品方向更清楚了：主线记录今天，专题承接长期场景。" }
  ]
};

const moodLabels = {
  happy: "开心",
  warm: "纪念",
  low: "低落",
  calm: "平静"
};

const getCalendarDetailItems = (day, data) => {
  if (calendarEntryDetails[day]) return calendarEntryDetails[day];
  if (!data) return [];
  return [{ time: "全天", tag: moodLabels[data.mood] || "日记", text: data.text }];
};

const openDayDetail = (day) => {
  const data = calendarDayData[day] || {
    meta: `6 月 ${day} 日 · 暂无记录`,
    title: "这一天还没有写下内容",
    text: "可以先补记当天发生的事情，或者只记录天气和位置，给记忆留一个锚点。"
  };
  const items = getCalendarDetailItems(day, calendarDayData[day]);

  if (dayDetailMeta) dayDetailMeta.textContent = data.meta;
  if (dayDetailTitle) dayDetailTitle.textContent = data.title;
  if (dayDetailBody) {
    const itemMarkup = items.length
      ? items.map((item) => `
          <article class="day-entry">
            <span>${escapeHTML(item.time)}</span>
            <strong>${escapeHTML(item.tag)}</strong>
            <p>${escapeHTML(item.text)}</p>
          </article>
        `).join("")
      : `<article class="day-empty">
          <strong>还没有日记片段</strong>
          <p>这一天可以从补记天气、位置或一句简单感受开始。</p>
        </article>`;

    dayDetailBody.innerHTML = `
      <div class="day-detail-note">
        <span>当天摘要</span>
        <p>${escapeHTML(data.text)}</p>
      </div>
      <div class="day-entry-list">
        ${itemMarkup}
      </div>
    `;
  }

  calendarSheet?.classList.remove("is-active");
  dayDetail?.classList.add("is-active");
};

const closeDayDetail = () => {
  dayDetail?.classList.remove("is-active");
};

const updateCalendarSummary = (day) => {
  const data = calendarDayData[day] || {
    meta: `6 月 ${day} 日 · 暂无记录`,
    title: "这一天还没有写下内容",
    text: "可以补记当天发生的事情，或者只记录天气和位置，先给记忆留一个锚点。"
  };

  selectedCalendarDay = day;
  calendarGrid?.querySelectorAll("button").forEach((button) => {
    button.classList.toggle("active", button.textContent.trim() === day);
  });

  if (calendarSummary) {
    calendarSummary.innerHTML = `
      <span>${data.meta}</span>
      <h3>${data.title}</h3>
      <p>${data.text}</p>
      <div>
        <button type="button" data-view-day>查看这一天</button>
        <button type="button" data-mark-weather>补记天气位置</button>
      </div>
    `;
  }
};

openCalendarButton?.addEventListener("click", () => {
  calendarSheet?.classList.add("is-active");
  updateCalendarSummary(selectedCalendarDay);
});

closeCalendarButton?.addEventListener("click", () => {
  calendarSheet?.classList.remove("is-active");
});

calendarSheet?.addEventListener("click", (event) => {
  if (event.target === calendarSheet) {
    calendarSheet.classList.remove("is-active");
  }
});

calendarGrid?.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  updateCalendarSummary(button.textContent.trim());
});

calendarSummary?.addEventListener("click", (event) => {
  const viewButton = event.target.closest("[data-view-day]");
  const weatherButton = event.target.closest("[data-mark-weather]");

  if (viewButton) {
    openDayDetail(selectedCalendarDay);
    return;
  }

  if (weatherButton) {
    recordWeather();
    weatherButton.textContent = "已补记";
    weatherButton.classList.add("is-active");
  }
});

closeDayDetailButton?.addEventListener("click", closeDayDetail);

dayDetail?.addEventListener("click", (event) => {
  if (event.target === dayDetail) {
    closeDayDetail();
  }
});
