const STORAGE_KEYS = {
  stats: 'znamenata-stats',
  bestScore: 'znamenata-best-score',
  leaderboard: 'znamenata-leaderboard',
  player: 'znamenata-player',
  theme: 'znamenata-theme',
  sound: 'znamenata-sound',
};

const CONTINENT_BY_NAME = Object.fromEntries([
  ['България', 'Europe'],
  ['Франция', 'Europe'],
  ['Германия', 'Europe'],
  ['Италия', 'Europe'],
  ['Испания', 'Europe'],
  ['Португалия', 'Europe'],
  ['Нидерландия', 'Europe'],
  ['Белгия', 'Europe'],
  ['Австрия', 'Europe'],
  ['Швейцария', 'Europe'],
  ['Швеция', 'Europe'],
  ['Норвегия', 'Europe'],
  ['Дания', 'Europe'],
  ['Финландия', 'Europe'],
  ['Полша', 'Europe'],
  ['Чехия', 'Europe'],
  ['Словакия', 'Europe'],
  ['Словения', 'Europe'],
  ['Хърватия', 'Europe'],
  ['Румъния', 'Europe'],
  ['Унгария', 'Europe'],
  ['Сърбия', 'Europe'],
  ['Черна гора', 'Europe'],
  ['Северна Македония', 'Europe'],
  ['Албания', 'Europe'],
  ['Гърция', 'Europe'],
  ['Кипър', 'Europe'],
  ['Естония', 'Europe'],
  ['Латвия', 'Europe'],
  ['Литва', 'Europe'],
  ['Ирландия', 'Europe'],
  ['Люксембург', 'Europe'],
  ['Монако', 'Europe'],
  ['Андора', 'Europe'],
  ['Сан Марино', 'Europe'],
  ['Ватикана', 'Europe'],
  ['Русия', 'Europe'],
  ['Украйна', 'Europe'],
  ['Беларус', 'Europe'],
  ['Молдова', 'Europe'],
  ['Грузия', 'Europe'],
  ['Армения', 'Europe'],
  ['Азербайджан', 'Europe'],
  ['Казахстан', 'Asia'],
  ['Киргизстан', 'Asia'],
  ['Таджикистан', 'Asia'],
  ['Туркменистан', 'Asia'],
  ['Узбекистан', 'Asia'],
  ['Турция', 'Asia'],
  ['Сирия', 'Asia'],
  ['Йордания', 'Asia'],
  ['Ирак', 'Asia'],
  ['Иран', 'Asia'],
  ['Израел', 'Asia'],
  ['Ливан', 'Asia'],
  ['Кувейт', 'Asia'],
  ['Саудитска Арабия', 'Asia'],
  ['Оман', 'Asia'],
  ['Катар', 'Asia'],
  ['ОАЕ', 'Asia'],
  ['Йемен', 'Asia'],
  ['Египет', 'Africa'],
  ['Либия', 'Africa'],
  ['Тунис', 'Africa'],
  ['Алжир', 'Africa'],
  ['Мароко', 'Africa'],
  ['Мавритания', 'Africa'],
  ['Мали', 'Africa'],
  ['Нигер', 'Africa'],
  ['Чад', 'Africa'],
  ['Судан', 'Africa'],
  ['Южния Судан', 'Africa'],
  ['Етиопия', 'Africa'],
  ['Еритрея', 'Africa'],
  ['Джибути', 'Africa'],
  ['Сомалия', 'Africa'],
  ['Кения', 'Africa'],
  ['Танзания', 'Africa'],
  ['Уганда', 'Africa'],
  ['Руанда', 'Africa'],
  ['Бурунди', 'Africa'],
  ['Камерун', 'Africa'],
  ['Нигерия', 'Africa'],
  ['Гана', 'Africa'],
  ['Кот д’Ивоар', 'Africa'],
  ['Бенин', 'Africa'],
  ['Того', 'Africa'],
  ['Буркина Фасо', 'Africa'],
  ['Кабо Верде', 'Africa'],
  ['Гамбия', 'Africa'],
  ['Сенегал', 'Africa'],
  ['Гвинея', 'Africa'],
  ['Гвинея-Бисау', 'Africa'],
  ['Сиера Леоне', 'Africa'],
  ['Либерия', 'Africa'],
  ['Габон', 'Africa'],
  ['Република Конго', 'Africa'],
  ['ДР Конго', 'Africa'],
  ['Ангола', 'Africa'],
  ['Намибия', 'Africa'],
  ['Ботсвана', 'Africa'],
  ['Зимбабве', 'Africa'],
  ['Замбия', 'Africa'],
  ['Малави', 'Africa'],
  ['Мозамбик', 'Africa'],
  ['Мадагаскар', 'Africa'],
  ['Коморски острови', 'Africa'],
  ['Сейшели', 'Africa'],
  ['Мавриций', 'Africa'],
  ['ЮАР', 'Africa'],
  ['Есватини', 'Africa'],
  ['Лесото', 'Africa'],
  ['Канада', 'North America'],
  ['Съединени щати', 'North America'],
  ['Мексико', 'North America'],
  ['Куба', 'North America'],
  ['Доминиканска република', 'North America'],
  ['Ямайка', 'North America'],
  ['Хаити', 'North America'],
  ['Коста Рика', 'North America'],
  ['Панама', 'North America'],
  ['Гватемала', 'North America'],
  ['Салвадор', 'North America'],
  ['Хондурас', 'North America'],
  ['Никарагуа', 'North America'],
  ['Белиз', 'North America'],
  ['Бразилия', 'South America'],
  ['Аржентина', 'South America'],
  ['Чили', 'South America'],
  ['Перу', 'South America'],
  ['Колумбия', 'South America'],
  ['Венецуела', 'South America'],
  ['Еквадор', 'South America'],
  ['Боливия', 'South America'],
  ['Парагвай', 'South America'],
  ['Уругвай', 'South America'],
  ['Австралия', 'Oceania'],
  ['Нова Зеландия', 'Oceania'],
  ['Папуа Нова Гвинея', 'Oceania'],
  ['Фиджи', 'Oceania'],
  ['Соломонови острови', 'Oceania'],
  ['Вануату', 'Oceania'],
  ['Тувалу', 'Oceania'],
  ['Самоа', 'Oceania'],
  ['Тонга', 'Oceania'],
  ['Кирибати', 'Oceania'],
  ['Маршалови острови', 'Oceania'],
  ['Микронезия', 'Oceania'],
  ['Палау', 'Oceania'],
  ['Науру', 'Oceania'],
  ['Тайван', 'Asia'],
  ['Палестина', 'Asia'],
  ['Малдиви', 'Asia'],
  ['Бангладеш', 'Asia'],
  ['Непал', 'Asia'],
  ['Бутан', 'Asia'],
  ['Шри Ланка', 'Asia'],
  ['Мианмар', 'Asia'],
  ['Тайланд', 'Asia'],
  ['Камбоджа', 'Asia'],
  ['Лаос', 'Asia'],
  ['Виетнам', 'Asia'],
  ['Малайзия', 'Asia'],
  ['Сингапур', 'Asia'],
  ['Индонезия', 'Asia'],
  ['Филипини', 'Asia'],
  ['Индия', 'Asia'],
  ['Пакистан', 'Asia'],
  ['Афганистан', 'Asia'],
  ['Бруней', 'Asia'],
  ['Китай', 'Asia'],
  ['Япония', 'Asia'],
  ['Южна Корея', 'Asia'],
  ['Северна Корея', 'Asia'],
  ['Монголия', 'Asia'],
]);

const MODE_META = {
  'flag-country': {
    title: 'Познай държавата по знамето',
    description: 'Избери коя държава се крие зад знамето.',
    icon: '🏁',
    type: 'flag-country',
  },
  'capital-country': {
    title: 'Познай столицата',
    description: 'Избери правилната столица за държавата.',
    icon: '🏛️',
    type: 'capital-country',
  },
  'flag-name': {
    title: 'Познай знамето',
    description: 'Свържи държавата с нейното знаме.',
    icon: '🎏',
    type: 'flag-name',
  },
  'country-capital': {
    title: 'Познай държавата по столицата',
    description: 'Познай държавата по нейната столица.',
    icon: '🗺️',
    type: 'country-capital',
  },
  mixed: {
    title: 'Смесен режим',
    description: 'Познавай по знаме, столица и държава в един режим.',
    icon: '🧠',
    type: 'mixed',
  },
  practice: {
    title: 'Практика',
    description: 'Без точки и без таймер – за спокойна тренировка.',
    icon: '🪴',
    type: 'practice',
  },
  challenge: {
    title: 'Предизвикателство',
    description: '100 въпроса, един живот и много напрежение.',
    icon: '⚡',
    type: 'challenge',
  },
  heroes: {
    title: 'Познай българската историческа личност',
    description: 'Познай известна българска историческа личност по портрета и избери верния отговор.',
    icon: '👤',
    type: 'heroes',
  },
};

class QuizApp {
  constructor() {
    this.countryData = (window.countryData || []).map((entry) => ({
      ...entry,
      continent: entry.continent || CONTINENT_BY_NAME[entry.name] || 'Europe',
    }));
    this.heroData = window.heroData || [];
    this.stats = this.loadStats();
    this.bestScore = Number(localStorage.getItem(STORAGE_KEYS.bestScore) || 0);
    this.leaderboard = this.loadLeaderboard();
    this.currentPlayer = this.loadCurrentPlayer();
    this.isMuted = localStorage.getItem(STORAGE_KEYS.sound) !== 'false';
    this.theme = localStorage.getItem(STORAGE_KEYS.theme) || 'light';

    this.state = {
      mode: null,
      continent: 'all',
      questions: [],
      currentIndex: 0,
      points: 0,
      xp: 0,
      combo: 0,
      bestCombo: 0,
      correctAnswers: 0,
      wrongAnswers: 0,
      currentQuestion: null,
      timer: 20,
      timerId: null,
      lives: 0,
      isActive: false,
      isAnswered: false,
      totalQuestions: 0,
      pendingNext: false,
      modeCounts: {},
    };

    this.cacheElements();
    this.bindEvents();
    this.bindBackgroundEffects();
    this.initTheme();
    this.renderContinentSelection();
    this.renderModeSelection();
    this.renderStats();
    this.renderLeaderboard();
    this.renderCurrentPlayer();
    this.updateSoundButton();
  }

  cacheElements() {
    this.homeScreen = document.getElementById('home-screen');
    this.continentScreen = document.getElementById('continent-screen');
    this.modeScreen = document.getElementById('mode-screen');
    this.gameScreen = document.getElementById('game-screen');
    this.statsScreen = document.getElementById('stats-screen');
    this.leaderboardScreen = document.getElementById('leaderboard-screen');
    this.resultOverlay = document.getElementById('result-overlay');
    this.settingsOverlay = document.getElementById('settings-overlay');
    this.modeGrid = document.getElementById('mode-grid');
    this.continentGrid = document.getElementById('continent-grid');
    this.questionCard = document.getElementById('question-card');
    this.questionPrompt = document.getElementById('question-prompt');
    this.modeLabel = document.getElementById('mode-label');
    this.questionBody = document.getElementById('question-body');
    this.answerGrid = document.getElementById('answer-grid');
    this.feedback = document.getElementById('feedback');
    this.progressText = document.getElementById('progress-text');
    this.progressFill = document.getElementById('progress-fill');
    this.timerRing = document.getElementById('timer-ring');
    this.timerLabel = document.getElementById('timer-label');
    this.pointsValue = document.getElementById('points-value');
    this.xpValue = document.getElementById('xp-value');
    this.comboValue = document.getElementById('combo-value');
    this.livesValue = document.getElementById('lives-value');
    this.resultGrid = document.getElementById('result-grid');
    this.statsGrid = document.getElementById('stats-grid');
    this.leaderboardList = document.getElementById('leaderboard-list');
    this.confettiLayer = document.getElementById('confetti-layer');
    this.comboBurst = document.getElementById('combo-burst');
    this.themeToggle = document.getElementById('theme-toggle');
    this.soundToggle = document.getElementById('sound-toggle');
    this.themeSetting = document.getElementById('theme-setting');
    this.soundSetting = document.getElementById('sound-setting');
    this.playerNameInput = document.getElementById('player-name-input');
    this.playerHint = document.getElementById('player-hint');
  }

  bindEvents() {
    this.bindClick('hero-play-btn', () => this.showScreen('mode'));
    this.bindClick('stats-top-btn', () => this.showScreen('stats'));
    this.bindClick('leaderboard-top-btn', () => this.showScreen('leaderboard'));
    this.bindClick('home-btn', () => this.showScreen('home'));
    this.bindClick('play-again-btn', () => this.startGame(this.state.mode || 'mixed'));
    this.bindClick('result-leaderboard-btn', () => this.showScreen('leaderboard'));
    this.bindClick('back-home-btn', () => this.showScreen('home'));
    this.bindClick('settings-btn', () => this.toggleSettings(true));
    this.bindClick('continent-back-btn', () => this.showScreen('mode'));
    this.bindClick('mode-back-btn', () => this.showScreen('home'));
    this.bindClick('leaderboard-back-btn', () => this.showScreen('home'));
    this.bindClick('leaderboard-reset-btn', () => this.resetLeaderboard());
    this.bindClick('save-player-btn', () => this.savePlayerFromInput());
    this.bindClick('close-settings-btn', () => this.toggleSettings(false));

    if (this.playerNameInput) {
      this.playerNameInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
          event.preventDefault();
          this.savePlayerFromInput();
        }
      });
    }

    if (this.themeToggle) {
      this.themeToggle.addEventListener('click', () => this.toggleTheme());
    }
    if (this.soundToggle) {
      this.soundToggle.addEventListener('click', () => this.toggleSound());
    }
    if (this.themeSetting) {
      this.themeSetting.addEventListener('change', (event) => {
        this.theme = event.target.checked ? 'dark' : 'light';
        this.applyTheme();
      });
    }
    if (this.soundSetting) {
      this.soundSetting.addEventListener('change', (event) => {
        this.isMuted = !event.target.checked;
        this.updateSoundButton();
        localStorage.setItem(STORAGE_KEYS.sound, String(!this.isMuted));
      });
    }

    if (this.continentGrid) {
      this.continentGrid.addEventListener('click', (event) => {
        const card = event.target.closest('button[data-continent]');
        if (!card) return;
        this.state.continent = card.dataset.continent;
        this.renderContinentSelection();
        this.startGame(this.state.mode || 'mixed');
      });
    }

    if (this.modeGrid) {
      this.modeGrid.addEventListener('click', (event) => {
        const button = event.target.closest('button[data-mode]');
        if (!button) return;
        this.state.mode = button.dataset.mode;
        if (this.state.mode === 'heroes') {
          this.startGame('heroes');
          return;
        }
        this.showScreen('continent');
      });
    }

    if (this.answerGrid) {
      this.answerGrid.addEventListener('click', (event) => {
        const button = event.target.closest('button[data-choice]');
        if (!button || this.state.isAnswered) return;
        this.handleAnswer(button.dataset.choice);
      });
    }
  }

  bindClick(id, handler) {
    const element = document.getElementById(id);
    if (element) {
      element.addEventListener('click', handler);
    }
  }

  bindBackgroundEffects() {
    window.addEventListener('pointermove', (event) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 12;
      const y = (event.clientY / window.innerHeight - 0.5) * 12;
      document.documentElement.style.setProperty('--bg-offset-x', `${x.toFixed(2)}px`);
      document.documentElement.style.setProperty('--bg-offset-y', `${y.toFixed(2)}px`);
    });
  }

  showScreen(screen) {
    this.homeScreen.classList.toggle('hidden', screen !== 'home');
    this.continentScreen.classList.toggle('hidden', screen !== 'continent');
    this.modeScreen.classList.toggle('hidden', screen !== 'mode');
    this.gameScreen.classList.toggle('hidden', screen !== 'game');
    this.statsScreen.classList.toggle('hidden', screen !== 'stats');
    this.leaderboardScreen.classList.toggle('hidden', screen !== 'leaderboard');
    this.resultOverlay.classList.add('hidden');
    this.settingsOverlay.classList.add('hidden');

    if (screen === 'home') {
      this.clearTimer();
      this.state.isActive = false;
    }

    if (screen === 'game') {
      if (!this.state.isActive) {
        this.startGame(this.state.mode || 'mixed');
      }
    }

    if (screen === 'leaderboard') {
      this.renderLeaderboard();
    }
  }

  loadCurrentPlayer() {
    const stored = localStorage.getItem(STORAGE_KEYS.player);
    return this.normalizePlayerName(stored) || 'Играч';
  }

  normalizePlayerName(value) {
    if (!value) return '';
    return String(value).trim().replace(/\s+/g, ' ').slice(0, 24);
  }

  saveCurrentPlayer(name) {
    this.currentPlayer = this.normalizePlayerName(name) || 'Играч';
    localStorage.setItem(STORAGE_KEYS.player, this.currentPlayer);
    this.renderCurrentPlayer();
  }

  savePlayerFromInput() {
    const nextPlayer = this.normalizePlayerName(this.playerNameInput?.value);
    this.saveCurrentPlayer(nextPlayer || 'Играч');
  }

  renderCurrentPlayer() {
    if (this.playerNameInput) {
      this.playerNameInput.value = this.currentPlayer;
    }
    if (this.playerHint) {
      this.playerHint.textContent = `Текущ играч: ${this.currentPlayer}`;
    }
  }

  initTheme() {
    this.theme = localStorage.getItem(STORAGE_KEYS.theme) || this.theme;
    this.applyTheme();
    this.themeSetting.checked = this.theme === 'dark';
    this.soundSetting.checked = !this.isMuted;
  }

  applyTheme() {
    document.body.classList.toggle('dark', this.theme === 'dark');
    localStorage.setItem(STORAGE_KEYS.theme, this.theme);
    this.themeToggle.textContent = this.theme === 'dark' ? '☀️' : '🌙';
  }

  toggleTheme() {
    this.theme = this.theme === 'dark' ? 'light' : 'dark';
    this.applyTheme();
    this.themeSetting.checked = this.theme === 'dark';
  }

  toggleSound() {
    this.isMuted = !this.isMuted;
    this.updateSoundButton();
    localStorage.setItem(STORAGE_KEYS.sound, String(!this.isMuted));
    this.playSound(this.isMuted ? 'off' : 'on');
  }

  updateSoundButton() {
    this.soundToggle.textContent = this.isMuted ? '🔈' : '🔊';
  }

  toggleSettings(open) {
    this.settingsOverlay.classList.toggle('hidden', !open);
    if (open) {
      this.themeSetting.checked = this.theme === 'dark';
      this.soundSetting.checked = !this.isMuted;
    }
  }

  renderContinentSelection() {
    const continents = [
      { key: 'all', title: 'Всички държави', icon: '🌍', count: this.countryData.length },
      { key: 'Europe', title: 'Европа', icon: '🌍', count: this.countryData.filter((entry) => entry.continent === 'Europe').length },
      { key: 'Asia', title: 'Азия', icon: '🌏', count: this.countryData.filter((entry) => entry.continent === 'Asia').length },
      { key: 'Africa', title: 'Африка', icon: '🌍', count: this.countryData.filter((entry) => entry.continent === 'Africa').length },
      { key: 'North America', title: 'Северна Америка', icon: '🗺️', count: this.countryData.filter((entry) => entry.continent === 'North America').length },
      { key: 'South America', title: 'Южна Америка', icon: '🌎', count: this.countryData.filter((entry) => entry.continent === 'South America').length },
      { key: 'Oceania', title: 'Океания', icon: '🌊', count: this.countryData.filter((entry) => entry.continent === 'Oceania').length },
    ];

    this.continentGrid.innerHTML = continents
      .map((continent) => `
        <button class="continent-card ${this.state.continent === continent.key ? 'active' : ''}" data-continent="${continent.key}">
          <span class="continent-icon">${continent.icon}</span>
          <div>
            <h3>${continent.title}</h3>
            <p>${continent.count} държави</p>
          </div>
        </button>
      `)
      .join('');
  }

  renderModeSelection() {
    this.modeGrid.innerHTML = Object.entries(MODE_META)
      .map(([key, meta]) => `
        <article class="mode-card">
          <div>
            <p class="eyebrow">${meta.icon} ${meta.title}</p>
            <h3>${meta.title}</h3>
            <p>${meta.description}</p>
          </div>
          <button data-mode="${key}">Започни</button>
        </article>
      `)
      .join('');
  }

  startGame(mode) {
    if (!this.currentPlayer) {
      this.saveCurrentPlayer('Играч');
    }

    this.state.mode = mode;
    this.state.questions = this.generateQuestions(mode);
    this.state.currentIndex = 0;
    this.state.points = 0;
    this.state.xp = 0;
    this.state.combo = 0;
    this.state.bestCombo = 0;
    this.state.correctAnswers = 0;
    this.state.wrongAnswers = 0;
    this.state.totalQuestions = this.state.questions.length;
    this.state.isActive = true;
    this.state.isAnswered = false;
    this.state.pendingNext = false;
    this.state.lives = mode === 'challenge' ? 1 : 0;
    this.state.modeCounts[mode] = (this.state.modeCounts[mode] || 0) + 1;
    this.showScreen('game');
    this.renderHeaderStats();
    this.loadQuestion();
  }

  generateQuestions(mode) {
    const sourceData = mode === 'heroes' ? this.heroData : this.getContinentData();
    const pool = this.shuffle([...sourceData]);
    const count = mode === 'challenge' ? 100 : 10;
    const questions = [];

    for (let index = 0; index < count; index += 1) {
      const item = pool[index];
      if (!item) break;
      questions.push(this.buildQuestion(item, mode));
    }

    return questions;
  }

  buildQuestion(item, mode) {
    if (mode === 'heroes') {
      return {
        type: 'heroes',
        hero: item,
        prompt: 'Коя българска историческа личност е на портрета?',
        promptValue: item.image,
        options: this.buildHeroOptions(item),
        correctValue: item.name,
        info: item,
      };
    }

    const type = this.getQuestionType(mode);
    let prompt;
    let promptValue;
    let options;
    let correctValue;

    if (type === 'flag-country') {
      prompt = 'Коя държава е това знаме?';
      promptValue = item.flag;
      options = this.buildOptions(item, 'name');
      correctValue = item.name;
    } else if (type === 'capital-country') {
      prompt = 'Коя е столицата на:';
      promptValue = item.name;
      options = this.buildOptions(item, 'capital');
      correctValue = item.capital;
    } else if (type === 'flag-name') {
      prompt = 'Кое е знамето на:';
      promptValue = item.name;
      options = this.buildOptions(item, 'flag');
      correctValue = item.name;
    } else if (type === 'country-capital') {
      prompt = 'Коя държава има столица:';
      promptValue = item.capital;
      options = this.buildOptions(item, 'name');
      correctValue = item.name;
    } else {
      prompt = 'Избери правилния отговор';
      promptValue = item.name;
      options = this.buildOptions(item, 'name');
      correctValue = item.name;
    }

    return {
      type,
      country: item,
      prompt,
      promptValue,
      options,
      correctValue,
    };
  }

  getQuestionType(mode) {
    if (mode === 'flag-country') return 'flag-country';
    if (mode === 'capital-country') return 'capital-country';
    if (mode === 'flag-name') return 'flag-name';
    if (mode === 'country-capital') return 'country-capital';
    if (mode === 'practice') return ['flag-country', 'capital-country', 'flag-name', 'country-capital'][Math.floor(Math.random() * 4)];
    if (mode === 'challenge') return ['flag-country', 'capital-country', 'flag-name', 'country-capital'][Math.floor(Math.random() * 4)];
    return ['flag-country', 'capital-country', 'flag-name', 'country-capital'][Math.floor(Math.random() * 4)];
  }

  getContinentData() {
    if (this.state.continent === 'all') return this.countryData;
    const filtered = this.countryData.filter((entry) => entry.continent === this.state.continent);
    return filtered.length ? filtered : this.countryData;
  }

  buildOptions(correctCountry, field) {
    const pool = this.getContinentData();
    const options = [];
    const distractors = this.shuffle(pool.filter((entry) => entry.name !== correctCountry.name)).slice(0, 3);

    for (const distractor of distractors) {
      options.push(this.createOption(distractor, field));
    }

    options.push(this.createOption(correctCountry, field));
    return this.shuffle(options);
  }

  buildHeroOptions(correctHero) {
    const options = [];
    const distractors = this.shuffle(this.heroData.filter((entry) => entry.name !== correctHero.name)).slice(0, 3);

    for (const distractor of distractors) {
      options.push({ value: distractor.name, label: distractor.name });
    }

    options.push({ value: correctHero.name, label: correctHero.name });
    return this.shuffle(options);
  }

  createOption(country, field) {
    if (field === 'capital') {
      return { value: country.capital, label: country.capital };
    }
    if (field === 'flag') {
      return { value: country.name, label: country.name, flag: country.flag };
    }
    return { value: country.name, label: country.name };
  }

  loadQuestion() {
    if (!this.state.questions.length) {
      this.finishGame();
      return;
    }

    const question = this.state.questions[this.state.currentIndex];
    this.state.currentQuestion = question;
    this.state.isAnswered = false;
    this.questionCard.classList.remove('correct', 'incorrect');
    this.feedback.innerHTML = '';
    this.comboBurst.classList.remove('show');
    this.comboBurst.textContent = '';

    this.modeLabel.textContent = MODE_META[this.state.mode].title;
    this.questionPrompt.textContent = question.prompt;
    this.progressText.textContent = `${this.state.currentIndex + 1} / ${this.state.totalQuestions}`;
    this.progressFill.style.width = `${((this.state.currentIndex + 1) / this.state.totalQuestions) * 100}%`;
    this.renderHeaderStats();

    if (this.shouldUseTimer()) {
      this.startTimer();
    } else {
      this.clearTimer();
      this.timerLabel.textContent = '∞';
      this.timerRing.style.background = 'conic-gradient(var(--accent) 0deg, rgba(148, 184, 255, 0.2) 0deg)';
    }

    this.renderQuestionBody(question);
    this.renderAnswerOptions(question.options);
  }

  shouldUseTimer() {
    return this.state.mode !== 'practice';
  }

  renderQuestionBody(question) {
    this.questionBody.className = 'question-body';

    if (question.type === 'heroes') {
      this.questionBody.className = 'question-body hero-mode';
      this.questionBody.innerHTML = `
        <div class="hero-portrait-frame">
          <img class="hero-portrait" src="${this.escapeHtml(question.promptValue)}" alt="${this.escapeHtml(question.hero.name)}" onerror="this.onerror=null;this.src='images/heroes/placeholder.svg';" />
        </div>
      `;
      const image = this.questionBody.querySelector('.hero-portrait');
      if (image) {
        image.addEventListener('error', () => {
          image.src = 'images/heroes/placeholder.svg';
        });
      }
      return;
    }

    if (question.type === 'flag-country') {
      this.questionBody.innerHTML = `
        <div class="flag-display-card">
          <img class="flag-image" src="${this.getSafeImageUrl(question.promptValue)}" alt="Знаме" onerror="this.onerror=null;this.src='images/heroes/placeholder.svg';" />
        </div>
      `;
      return;
    }

    if (question.type === 'flag-name') {
      this.questionBody.innerHTML = `
        <div class="flag-question-head">
          <h4>${this.escapeHtml(question.promptValue)}</h4>
        </div>
      `;
      return;
    }

    this.questionBody.innerHTML = `
      <div class="capital-question-head">
        <strong>${this.escapeHtml(question.promptValue)}</strong>
      </div>
    `;
  }

  renderAnswerOptions(options) {
    this.answerGrid.innerHTML = options
      .map((option) => {
        if (this.state.currentQuestion.type === 'flag-name') {
          return `
            <button class="answer-btn flag-option" data-choice="${this.escapeHtml(option.value)}">
              <img src="${this.getSafeImageUrl(option.flag)}" alt="Знаме" onerror="this.onerror=null;this.src='images/heroes/placeholder.svg';" />
            </button>
          `;
        }

        if (this.state.currentQuestion.type === 'flag-country') {
          return `
            <button class="answer-btn" data-choice="${this.escapeHtml(option.value)}">
              <span>${this.escapeHtml(option.label)}</span>
            </button>
          `;
        }

        return `
          <button class="answer-btn" data-choice="${this.escapeHtml(option.value)}">
            <span>${this.escapeHtml(option.label)}</span>
          </button>
        `;
      })
      .join('');
  }

  handleAnswer(choice) {
    if (!this.state.currentQuestion || this.state.isAnswered) return;
    this.state.isAnswered = true;
    this.clearTimer();

    const isCorrect = choice === this.state.currentQuestion.correctValue;
    const isHeroMode = this.state.mode === 'heroes';

    if (isCorrect) {
      this.state.correctAnswers += 1;
      this.state.combo += 1;
      this.state.bestCombo = Math.max(this.state.bestCombo, this.state.combo);
      if (isHeroMode) {
        this.state.points += 10;
        this.state.xp += 10 + this.state.combo * 2;
      } else {
        this.state.points += 100 + this.state.combo * 10;
        this.state.xp += 40 + this.state.combo * 5;
      }
      this.playSound('correct');
      this.questionCard.classList.add('correct');
      this.renderHeaderStats();

      if (isHeroMode) {
        const hero = this.state.currentQuestion.info;
        this.feedback.innerHTML = `
          <span>✓ Верно! ${this.escapeHtml(this.state.currentQuestion.correctValue)}</span>
          <span class="feedback-info">${this.escapeHtml(hero.years)} · ${this.escapeHtml(hero.category)}</span>
          <span class="feedback-desc">${this.escapeHtml(hero.description)}</span>
        `;
        this.showComboBurst(this.state.combo);
      } else {
        this.feedback.textContent = `✓ Верно! ${this.state.currentQuestion.correctValue}`;
      }
    } else {
      this.state.wrongAnswers += 1;
      this.state.combo = 0;
      this.playSound('wrong');
      this.questionCard.classList.add('incorrect');
      if (isHeroMode) {
        const hero = this.state.currentQuestion.info;
        this.feedback.innerHTML = `
          <span>✗ Грешно! Правилният отговор е ${this.escapeHtml(this.state.currentQuestion.correctValue)}</span>
          <span class="feedback-info">${this.escapeHtml(hero.years)} · ${this.escapeHtml(hero.category)}</span>
          <span class="feedback-desc">${this.escapeHtml(hero.description)}</span>
        `;
      } else {
        this.feedback.textContent = `✗ Грешно! Правилният отговор е ${this.state.currentQuestion.correctValue}`;
      }
      if (this.state.mode === 'challenge') {
        this.state.lives -= 1;
        this.renderHeaderStats();
      }
    }

    this.highlightSelectedAnswer(choice, isCorrect);

    window.setTimeout(() => {
      if (this.state.mode === 'challenge' && this.state.lives <= 0) {
        this.finishGame();
        return;
      }
      this.goToNextQuestion();
    }, isHeroMode ? 2000 : 1200);
  }

  showComboBurst(combo) {
    if (combo !== 2 && combo !== 3 && combo !== 5) {
      this.comboBurst.classList.remove('show');
      this.comboBurst.textContent = '';
      return;
    }

    this.comboBurst.textContent = `🔥 Серия x${combo}`;
    this.comboBurst.classList.remove('show');
    void this.comboBurst.offsetWidth;
    this.comboBurst.classList.add('show');
  }

  highlightSelectedAnswer(choice, isCorrect) {
    const buttons = this.answerGrid.querySelectorAll('button[data-choice]');
    buttons.forEach((button) => {
      const value = button.dataset.choice;
      if (value === this.state.currentQuestion.correctValue) {
        button.classList.add('correct');
      } else if (value === choice && !isCorrect) {
        button.classList.add('incorrect');
      }
    });
  }

  goToNextQuestion() {
    this.state.currentIndex += 1;
    if (this.state.currentIndex >= this.state.questions.length) {
      this.finishGame();
      return;
    }
    this.loadQuestion();
  }

  startTimer() {
    this.state.timer = 20;
    this.renderTimer();
    this.clearTimer();
    this.state.timerId = window.setInterval(() => {
      this.state.timer -= 1;
      this.renderTimer();
      if (this.state.timer <= 0) {
        this.clearTimer();
        this.handleAnswer('');
      }
    }, 1000);
  }

  renderTimer() {
    this.timerLabel.textContent = String(this.state.timer);
    const percent = (this.state.timer / 20) * 100;
    this.timerRing.style.background = `conic-gradient(var(--primary) ${percent}%, rgba(148, 184, 255, 0.2) ${percent}%)`;
  }

  clearTimer() {
    if (this.state.timerId) {
      window.clearInterval(this.state.timerId);
    }
    this.state.timerId = null;
  }

  renderHeaderStats() {
    this.pointsValue.textContent = this.state.points;
    this.xpValue.textContent = this.state.xp;
    this.comboValue.textContent = this.state.combo;
    this.livesValue.textContent = this.state.mode === 'challenge' ? this.state.lives : '∞';
  }

  finishGame() {
    this.clearTimer();
    this.state.isActive = false;

    this.stats.playedGames += 1;
    this.stats.correctAnswers += this.state.correctAnswers;
    this.stats.wrongAnswers += this.state.wrongAnswers;
    this.stats.totalXp += this.state.xp;
    this.stats.longestCombo = Math.max(this.stats.longestCombo, this.state.bestCombo);
    this.stats.favoriteMode = this.findFavoriteMode();

    if (this.state.mode === 'heroes') {
      this.stats.heroPlayedGames += 1;
      this.stats.heroCorrectAnswers += this.state.correctAnswers;
      this.stats.heroWrongAnswers += this.state.wrongAnswers;
      this.stats.heroBestScore = Math.max(this.stats.heroBestScore, this.state.points);
      this.stats.heroLongestCombo = Math.max(this.stats.heroLongestCombo, this.state.bestCombo);
    }

    this.bestScore = Math.max(this.bestScore, this.state.points);
    localStorage.setItem(STORAGE_KEYS.bestScore, String(this.bestScore));
    this.addLeaderboardEntry();
    this.saveStats();
    this.renderStats();

    this.renderResults();
    this.resultOverlay.classList.remove('hidden');
    if (this.state.correctAnswers === this.state.totalQuestions && this.state.totalQuestions >= 10) {
      this.triggerConfetti();
    }

    this.playSound('finish');
  }

  findFavoriteMode() {
    if (!Object.keys(this.state.modeCounts).length) return 'mixed';
    return Object.entries(this.state.modeCounts).sort((a, b) => b[1] - a[1])[0][0];
  }

  renderResults() {
    const accuracy = this.state.totalQuestions ? Math.round((this.state.correctAnswers / this.state.totalQuestions) * 100) : 0;
    this.resultGrid.innerHTML = `
      <div class="result-stat"><span>Играч</span><strong>${this.escapeHtml(this.currentPlayer)}</strong></div>
      <div class="result-stat"><span>Режим</span><strong>${this.escapeHtml(MODE_META[this.state.mode]?.title || this.state.mode)}</strong></div>
      <div class="result-stat"><span>Точки</span><strong>${this.state.points}</strong></div>
      <div class="result-stat"><span>XP</span><strong>${this.state.xp}</strong></div>
      <div class="result-stat"><span>Верни</span><strong>${this.state.correctAnswers}</strong></div>
      <div class="result-stat"><span>Грешни</span><strong>${this.state.wrongAnswers}</strong></div>
      <div class="result-stat"><span>Процент успеваемост</span><strong>${accuracy}%</strong></div>
      <div class="result-stat"><span>Най-дълга серия</span><strong>${this.state.bestCombo}</strong></div>
    `;
  }

  loadLeaderboard() {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.leaderboard);
      if (!stored) return [];
      const parsed = JSON.parse(stored);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  saveLeaderboard() {
    localStorage.setItem(STORAGE_KEYS.leaderboard, JSON.stringify(this.leaderboard));
  }

  addLeaderboardEntry() {
    const accuracy = this.state.totalQuestions ? Math.round((this.state.correctAnswers / this.state.totalQuestions) * 100) : 0;
    this.leaderboard.push({
      player: this.currentPlayer,
      mode: this.state.mode,
      points: this.state.points,
      xp: this.state.xp,
      accuracy,
      correctAnswers: this.state.correctAnswers,
      wrongAnswers: this.state.wrongAnswers,
      createdAt: Date.now(),
    });

    this.leaderboard.sort((a, b) => {
      if (b.points !== a.points) return b.points - a.points;
      if (b.accuracy !== a.accuracy) return b.accuracy - a.accuracy;
      if (b.xp !== a.xp) return b.xp - a.xp;
      return b.createdAt - a.createdAt;
    });

    this.leaderboard = this.leaderboard.slice(0, 100);
    this.saveLeaderboard();
    this.renderLeaderboard();
  }

  formatDate(timestamp) {
    if (!timestamp) return '-';
    return new Date(timestamp).toLocaleString('bg-BG', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  renderLeaderboard() {
    if (!this.leaderboardList) return;

    if (!this.leaderboard.length) {
      this.leaderboardList.innerHTML = '<p class="leaderboard-empty">Все още няма записани резултати.</p>';
      return;
    }

    const rows = this.leaderboard
      .slice(0, 20)
      .map((entry, index) => `
        <article class="leaderboard-row">
          <div class="leaderboard-rank">#${index + 1}</div>
          <div class="leaderboard-player">
            <strong>${this.escapeHtml(entry.player)}</strong>
            <span>${this.escapeHtml(MODE_META[entry.mode]?.title || entry.mode)}</span>
          </div>
          <div class="leaderboard-points">${entry.points} т.</div>
          <div class="leaderboard-meta">XP ${entry.xp} · ${entry.accuracy}% · ${this.formatDate(entry.createdAt)}</div>
        </article>
      `)
      .join('');

    this.leaderboardList.innerHTML = rows;
  }

  resetLeaderboard() {
    const shouldReset = window.confirm('Сигурен ли си, че искаш да изчистиш класацията?');
    if (!shouldReset) return;
    this.leaderboard = [];
    localStorage.removeItem(STORAGE_KEYS.leaderboard);
    this.renderLeaderboard();
  }

  renderStats() {
    const accuracy = this.stats.playedGames
      ? Math.round((this.stats.correctAnswers / (this.stats.correctAnswers + this.stats.wrongAnswers)) * 100)
      : 0;
    const heroAccuracy = this.stats.heroPlayedGames
      ? Math.round((this.stats.heroCorrectAnswers / (this.stats.heroCorrectAnswers + this.stats.heroWrongAnswers)) * 100)
      : 0;

    const cards = [
      { label: 'Изиграни игри', value: this.stats.playedGames },
      { label: 'Верни отговори', value: this.stats.correctAnswers },
      { label: 'Грешни', value: this.stats.wrongAnswers },
      { label: 'Точност', value: `${accuracy}%` },
      { label: 'Най-дълга серия', value: this.stats.longestCombo },
      { label: 'Общо XP', value: this.stats.totalXp },
      { label: 'Любим режим', value: MODE_META[this.stats.favoriteMode]?.title || 'mixed' },
      { label: 'Най-добър резултат', value: this.bestScore },
      { label: 'Исторически личности: игри', value: this.stats.heroPlayedGames },
      { label: 'Исторически личности: верни', value: this.stats.heroCorrectAnswers },
      { label: 'Исторически личности: грешни', value: this.stats.heroWrongAnswers },
      { label: 'Исторически личности: точност', value: `${heroAccuracy}%` },
      { label: 'Исторически личности: най-дълга серия', value: this.stats.heroLongestCombo },
      { label: 'Исторически личности: най-добър резултат', value: this.stats.heroBestScore },
    ];

    this.statsGrid.innerHTML = cards
      .map((card) => `
        <div class="stat-card">
          <span>${card.label}</span>
          <strong>${card.value}</strong>
        </div>
      `)
      .join('');
  }

  loadStats() {
    const stored = localStorage.getItem(STORAGE_KEYS.stats);
    if (!stored) {
      return {
        playedGames: 0,
        correctAnswers: 0,
        wrongAnswers: 0,
        totalXp: 0,
        longestCombo: 0,
        favoriteMode: 'mixed',
        heroPlayedGames: 0,
        heroCorrectAnswers: 0,
        heroWrongAnswers: 0,
        heroLongestCombo: 0,
        heroBestScore: 0,
      };
    }
    return {
      playedGames: 0,
      correctAnswers: 0,
      wrongAnswers: 0,
      totalXp: 0,
      longestCombo: 0,
      favoriteMode: 'mixed',
      heroPlayedGames: 0,
      heroCorrectAnswers: 0,
      heroWrongAnswers: 0,
      heroLongestCombo: 0,
      heroBestScore: 0,
      ...JSON.parse(stored),
    };
  }

  saveStats() {
    localStorage.setItem(STORAGE_KEYS.stats, JSON.stringify(this.stats));
  }

  playSound(type) {
    if (this.isMuted) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const context = new AudioContextClass();
    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.type = 'sine';

    const preset = {
      correct: { freq: 660, duration: 0.12, volume: 0.08 },
      wrong: { freq: 220, duration: 0.18, volume: 0.06 },
      finish: { freq: 880, duration: 0.2, volume: 0.05 },
      on: { freq: 520, duration: 0.08, volume: 0.04 },
      off: { freq: 320, duration: 0.08, volume: 0.04 },
    }[type];

    if (!preset) return;

    oscillator.frequency.setValueAtTime(preset.freq, context.currentTime);
    gain.gain.setValueAtTime(preset.volume, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.00001, context.currentTime + preset.duration);
    oscillator.start();
    oscillator.stop(context.currentTime + preset.duration);
    setTimeout(() => context.close(), preset.duration * 1000 + 50);
  }

  triggerConfetti() {
    this.confettiLayer.innerHTML = '';
    const colors = ['#1f6feb', '#2bcf76', '#ffd166', '#ff6b6b'];
    for (let i = 0; i < 60; i += 1) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.animationDuration = `${1.6 + Math.random() * 1.2}s`;
      piece.style.animationDelay = `${Math.random() * 0.2}s`;
      piece.style.transform = `rotate(${Math.random() * 360}deg)`;
      this.confettiLayer.appendChild(piece);
    }
    window.setTimeout(() => {
      this.confettiLayer.innerHTML = '';
    }, 2600);
  }

  getSafeImageUrl(url) {
    if (!url) return 'images/heroes/placeholder.svg';
    return url;
  }

  escapeHtml(value) {
    return String(value)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  shuffle(items) {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
    }
    return copy;
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.quizApp = new QuizApp();
  });
} else {
  window.quizApp = new QuizApp();
}

