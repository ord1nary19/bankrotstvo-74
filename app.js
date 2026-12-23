(() => {
  'use strict';

  const STORAGE_KEY = 'bankrotstvo74_config_v5';
  const THEME_KEY = 'bankrotstvo74_theme_v5';
  const ADMIN_PIN = '7412';

  const DEFAULT_CONFIG = {
    brandName: 'Спокойный выход · ФЗ-127',
    citySubtitle: 'Челябинск и вся Россия онлайн',
    heroMeta: 'Бережно, конфиденциально и онлайн',
    specialistName: 'Александра',
    specialistNameGen: 'Александрой',
    specialistFullName: 'Александра Комракова',
    specialistRole: 'Личная поддержка на каждом шаге · MAX',
    specialistRoleLong: 'Помогу разобраться и передать дело профильным юристам',
    maxUrl: 'https://max.ru/u/f9LHodD0cOJOcwatgQXEin3rV-ppF4YRqYUdlaHFUrw1hVovD7e1VW8daNs'
  };

  function loadConfig() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return { ...DEFAULT_CONFIG, ...saved };
    } catch {
      return { ...DEFAULT_CONFIG };
    }
  }

  let config = loadConfig();

  function applyConfig() {
    document.querySelectorAll('[data-bind]').forEach((el) => {
      const key = el.getAttribute('data-bind');
      if (config[key]) {
        el.textContent = config[key];
      }
    });
    document.querySelectorAll('.js-max-direct, .js-max-open-after').forEach((link) => {
      link.setAttribute('href', config.maxUrl);
    });
  }

  function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.hidden = false;
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => {
      toast.hidden = true;
    }, 3400);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    }
  }

  /* ---------------- READING PROGRESS & NIGHT THEME ---------------- */
  const readProgressBar = document.getElementById('readProgressBar');
  window.addEventListener(
    'scroll',
    () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      readProgressBar.style.width = `${pct}%`;
    },
    { passive: true }
  );

  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const themeLabel = document.getElementById('themeLabel');

  function applyTheme(theme) {
    if (theme === 'night') {
      document.documentElement.setAttribute('data-theme', 'night');
      themeIcon.textContent = '☀';
      themeLabel.textContent = 'Светлый';
    } else {
      document.documentElement.removeAttribute('data-theme');
      themeIcon.textContent = '☾';
      themeLabel.textContent = 'Ночной';
    }
  }

  applyTheme(localStorage.getItem(THEME_KEY) || 'day');

  themeToggle.addEventListener('click', () => {
    const isNight = document.documentElement.getAttribute('data-theme') === 'night';
    const next = isNight ? 'day' : 'night';
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
    showToast(next === 'night' ? 'Включён мягкий ночной режим для глаз' : 'Включён светлый дневной режим');
  });

  /* ---------------- MOBILE MENU ---------------- */
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.hasAttribute('hidden');
      if (isHidden) {
        mobileMenu.removeAttribute('hidden');
        burgerBtn.setAttribute('aria-expanded', 'true');
      } else {
        mobileMenu.setAttribute('hidden', '');
        burgerBtn.setAttribute('aria-expanded', 'false');
      }
    });

    mobileMenu.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        mobileMenu.setAttribute('hidden', '');
        burgerBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------------- HERO LIVE "BEFORE vs AFTER FZ-127" SIMULATOR ---------------- */
  const SIM_DATA = {
    before: [
      {
        type: 'alert',
        icon: '!',
        title: '12 пропущенных с незнакомых номеров',
        time: '09:14',
        text: 'Звонки из банков и отделов взыскания мешают спокойно работать и спать.'
      },
      {
        type: 'alert',
        icon: '₽',
        title: 'Начислены новые проценты и пени',
        time: '12:40',
        text: 'Долг продолжает расти каждый день, даже когда вы платите минимальный платёж.'
      },
      {
        type: 'alert',
        icon: '×',
        title: 'Удержание с карты и тревога за жильё',
        time: '18:05',
        text: 'Постоянный страх, что не хватит денег на базовые расходы и семью.'
      }
    ],
    after: [
      {
        type: 'calm',
        icon: '✓',
        title: 'Звонки и давление остановлены',
        time: 'ФЗ-127',
        text: 'После первого заседания банки и коллекторы больше не имеют права требовать платежи.'
      },
      {
        type: 'calm',
        icon: '0%',
        title: 'Рост процентов и пеней заморожен',
        time: 'Закон',
        text: 'Долг больше не увеличивается ни на рубль, аресты и удержания приставов снимаются.'
      },
      {
        type: 'calm',
        icon: '♡',
        title: 'Единственное жильё и минимум в защите',
        time: 'ст. 446',
        text: 'Квартира остаётся за семьёй, а прожиточный минимум сохраняется вам каждый месяц.'
      }
    ]
  };

  const lifeSim = document.getElementById('lifeSim');
  const simFeed = document.getElementById('simFeed');
  const simQuickToggle = document.getElementById('simQuickToggle');
  let simMode = 'before';

  function renderSim() {
    lifeSim.setAttribute('data-mode', simMode);
    document.querySelectorAll('.sim-switch__btn').forEach((btn) => {
      const active = btn.getAttribute('data-sim') === simMode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    simFeed.innerHTML = SIM_DATA[simMode]
      .map(
        (item) => `
        <div class="sim-notif sim-notif--${item.type}">
          <span class="sim-notif__dot" aria-hidden="true">${item.icon}</span>
          <div class="sim-notif__body">
            <div class="sim-notif__head">
              <strong>${item.title}</strong>
              <small>${item.time}</small>
            </div>
            <p>${item.text}</p>
          </div>
        </div>
      `
      )
      .join('');

    simQuickToggle.textContent = simMode === 'before' ? 'Включить тишину →' : '← Сравнить с «Сейчас»';
  }

  document.querySelectorAll('.sim-switch__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      simMode = btn.getAttribute('data-sim');
      renderSim();
    });
  });

  simQuickToggle.addEventListener('click', () => {
    simMode = simMode === 'before' ? 'after' : 'before';
    renderSim();
  });

  /* ---------------- INTERACTIVE 1: QUIZ + PERSONAL PDF PLAN ---------------- */
  const QUESTIONS = [
    {
      id: 'debtAmount',
      title: 'Какая у вас сейчас примерная сумма долгов?',
      sub: 'Примерно сложите кредиты, карты, микрозаймы и долги по ЖКХ — точность до рубля не нужна.',
      multi: false,
      options: [
        { value: 'under250', label: 'До 250 000 ₽', note: 'Посмотрим бесплатный вариант через МФЦ' },
        { value: '250_500', label: '250 000 – 500 000 ₽', note: 'Подходит суд или упрощённое списание' },
        { value: '500_1000', label: '500 000 – 1 000 000 ₽', note: 'Самый частый случай для полного списания' },
        { value: 'over1000', label: 'Более 1 000 000 ₽', note: 'Списание даст самую ощутимую передышку' }
      ]
    },
    {
      id: 'debtTypes',
      title: 'Какие именно долги сейчас беспокоят?',
      sub: 'Отметьте один или несколько пунктов, как есть на самом деле.',
      multi: true,
      options: [
        { value: 'Кредиты в банках', label: 'Кредиты в банках', note: 'Потребительские кредиты, рефинансирование' },
        { value: 'Кредитные карты', label: 'Кредитные карты', note: 'Карты, которые приходится постоянно пополнять' },
        { value: 'Микрозаймы (МФО)', label: 'Микрозаймы (МФО)', note: 'Онлайн-займы с быстро растущими процентами' },
        { value: 'ЖКХ, налоги или расписки', label: 'ЖКХ, налоги или расписки', note: 'Коммуналка, ФНС или долги физлицам' }
      ]
    },
    {
      id: 'overdue',
      title: 'Как сейчас обстоят дела с платежами?',
      sub: 'Не переживайте — обратиться за помощью можно на любом этапе, даже без просрочек.',
      multi: false,
      options: [
        { value: 'over3m', label: 'Просрочки больше 3 месяцев', note: 'Уже звонят банки или коллекторы' },
        { value: 'under3m', label: 'Просрочки до 3 месяцев', note: 'Начали капать штрафы и пени' },
        { value: 'no_yet', label: 'Пока плачу, но уже из последних сил', note: 'Почти весь доход уходит на кредиты' },
        { value: 'fssp', label: 'Уже удерживают приставы (ФССП)', note: 'Списывают часть зарплаты или арестовали карты' }
      ]
    },
    {
      id: 'property',
      title: 'Есть ли какое-то имущество в собственности?',
      sub: 'Единственную квартиру или дом без ипотеки закон не трогает — это нужно просто для точного плана.',
      multi: false,
      options: [
        { value: 'only_home', label: 'Только единственное жильё', note: 'Квартира, комната или дом без ипотеки' },
        { value: 'no_prop', label: 'Имущества на мне нет', note: 'Самый лёгкий и быстрый сценарий' },
        { value: 'car', label: 'Есть автомобиль или дача', note: 'Заранее продумаем, как поступить бережно' },
        { value: 'mortgage', label: 'Есть ипотека или залог', note: 'Аккуратно разберём варианты вместе с юристом' }
      ]
    },
    {
      id: 'income',
      title: 'Какой у вас сейчас доход?',
      sub: 'Подскажем, как сохранить прожиточный минимум и подобрать удобные условия.',
      multi: false,
      options: [
        { value: 'official', label: 'Официальная зарплата', note: 'Оставим прожиточный минимум на вас и детей' },
        { value: 'pension', label: 'Пенсия или пособия', note: 'Проверим упрощённый и самый мягкий путь' },
        { value: 'unofficial', label: 'Неофициальный доход / самозанятость', note: 'Подберём спокойный график рассрочки' },
        { value: 'none', label: 'Временно без дохода', note: 'Проверим право на бесплатное списание' }
      ]
    }
  ];

  const answers = {
    debtAmount: null,
    debtTypes: [],
    overdue: null,
    property: null,
    income: null
  };

  let currentStep = 0;
  let lastPayloadText = '';

  const quizTop = document.getElementById('quizTop');
  const quizStage = document.getElementById('quizStage');
  const quizNav = document.getElementById('quizNav');
  const quizResult = document.getElementById('quizResult');
  const quizStepLabel = document.getElementById('quizStepLabel');
  const quizPercent = document.getElementById('quizPercent');
  const quizBarWrap = document.getElementById('quizBarWrap');
  const quizBarFill = document.getElementById('quizBarFill');
  const quizBackBtn = document.getElementById('quizBackBtn');
  const quizNextBtn = document.getElementById('quizNextBtn');
  const quizHint = document.getElementById('quizHint');

  function getOptionLabel(qId, val) {
    const q = QUESTIONS.find((item) => item.id === qId);
    if (!q) return val;
    const found = q.options.find((opt) => opt.value === val);
    return found ? found.label : val;
  }

  function isStepValid(stepIdx) {
    const q = QUESTIONS[stepIdx];
    const val = answers[q.id];
    return q.multi ? Array.isArray(val) && val.length > 0 : Boolean(val);
  }

  function renderStep() {
    const q = QUESTIONS[currentStep];
    const pct = Math.round(((currentStep + 1) / QUESTIONS.length) * 100);

    quizStepLabel.textContent = `Шаг ${currentStep + 1} из ${QUESTIONS.length}`;
    quizPercent.textContent = `${pct}%`;
    quizBarFill.style.width = `${pct}%`;
    quizBarWrap.setAttribute('aria-valuenow', String(pct));

    const optionsHtml = q.options
      .map((opt) => {
        const selected = q.multi
          ? answers[q.id].includes(opt.value)
          : answers[q.id] === opt.value;
        return `
          <button type="button" class="quiz-option ${q.multi ? 'quiz-option--multi' : ''} ${selected ? 'is-selected' : ''}" data-value="${opt.value}">
            <span class="quiz-option__check" aria-hidden="true">${selected ? '✓' : ''}</span>
            <span class="quiz-option__text">
              <strong>${opt.label}</strong>
              <span>${opt.note}</span>
            </span>
          </button>
        `;
      })
      .join('');

    quizStage.innerHTML = `
      <h3 class="quiz-question-title">${q.title}</h3>
      <p class="quiz-question-sub">${q.sub}</p>
      <div class="quiz-options">${optionsHtml}</div>
    `;

    quizStage.querySelectorAll('.quiz-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-value');
        if (q.multi) {
          const list = answers[q.id];
          const idx = list.indexOf(val);
          if (idx >= 0) {
            list.splice(idx, 1);
          } else {
            list.push(val);
          }
          renderStep();
        } else {
          answers[q.id] = val;
          renderStep();
          window.setTimeout(() => {
            if (currentStep < QUESTIONS.length - 1) {
              currentStep += 1;
              renderStep();
            } else {
              showResult();
            }
          }, 210);
        }
      });
    });

    quizBackBtn.disabled = currentStep === 0;
    const valid = isStepValid(currentStep);
    quizNextBtn.disabled = !valid;
    quizNextBtn.textContent = currentStep === QUESTIONS.length - 1 ? 'Собрать мой план →' : 'Далее →';
    quizHint.textContent = q.multi
      ? 'Можно выбрать несколько вариантов и нажать «Далее»'
      : 'Просто нажмите на подходящий вариант';
  }

  function buildVerdict() {
    let badge = 'Хорошие шансы на списание';
    let title = 'Ваша ситуация подходит под законное списание долгов';
    let desc = 'По вашим ответам долги можно спокойно списать через суд по ФЗ-127. После первого заседания остановятся пени, штрафы и назойливые звонки.';
    let path = 'Через суд (ФЗ-127)';
    let term = '6–9 месяцев';
    let property = 'Единственное жильё в защите';
    const steps = [
      'Не берите новые микрозаймы для перекрытия старых и не переписывайте имущество на родных — это важно для чистоты процедуры.',
      'Соберите список банков/МФО (достаточно скриншотов из приложений, бумажные договоры искать не обязательно).',
      'Пройдите бесплатный 10-минутный разбор в MAX: проверим все нюансы, подберём рассрочку и зафиксируем защиту вашего дохода.'
    ];

    if (answers.debtAmount === 'under250' && (answers.income === 'none' || answers.income === 'pension')) {
      badge = 'Есть упрощённый вариант';
      title = 'Возможно, вам подойдёт бесплатное списание через МФЦ';
      desc = 'При сумме до 250 000 ₽ и таком доходе обязательно проверим внесудебную процедуру через МФЦ — это бесплатно. На коротком разборе сразу уточним детали.';
      path = 'МФЦ или суд';
      term = 'около 6 месяцев';
      steps[2] = 'Проверим на Госуслугах и ФССП, подходите ли вы под бесплатное МФЦ — если да, подскажем точный порядок подачи.';
    } else if (answers.debtAmount === 'under250') {
      badge = 'Нужно спокойно посчитать';
      title = 'Честно сравним выгоду до начала процедуры';
      desc = 'При сумме до 250 000 ₽ важно сначала посчитать, что выгоднее именно вам — бесплатное МФЦ или судебный вариант. Подскажем открыто и без навязывания.';
      path = 'Индивидуальный план';
      term = 'от 6 месяцев';
    }

    if (answers.property === 'no_prop') {
      property = 'Без рисков по имуществу';
    } else if (answers.property === 'car') {
      property = 'Продумаем защиту авто заранее';
      desc += ' По машине или дополнительному имуществу юрист заранее разберёт самый бережный вариант до подачи документов.';
    } else if (answers.property === 'mortgage') {
      badge = 'Нужен личный разбор';
      property = 'Разберём нюансы по ипотеке';
      desc = 'Сейчас закон позволяет в ряде случаев сохранить единственное ипотечное жильё через локальное мировое соглашение — на консультации проверим, подходит ли это под ваш банк.';
    }

    if (answers.overdue === 'fssp') {
      desc += ' А после старта процедуры удержания приставов с карт прекращаются.';
    }

    return { badge, title, desc, path, term, property, steps };
  }

  function showResult() {
    const v = buildVerdict();
    document.getElementById('resBadge').textContent = v.badge;
    document.getElementById('resTitle').textContent = v.title;
    document.getElementById('resDesc').textContent = v.desc;
    document.getElementById('resPath').textContent = v.path;
    document.getElementById('resTerm').textContent = v.term;
    document.getElementById('resProperty').textContent = v.property;

    const todayStr = new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
    document.getElementById('planDate').textContent = `Персональный разбор от ${todayStr}`;

    document.getElementById('resPlanSteps').innerHTML = v.steps.map((s) => `<li>${s}</li>`).join('');

    const listEl = document.getElementById('resAnswersList');
    listEl.innerHTML = `
      <li><span>Сумма долгов:</span> <strong>${getOptionLabel('debtAmount', answers.debtAmount)}</strong></li>
      <li><span>Какие долги:</span> <strong>${answers.debtTypes.join(', ')}</strong></li>
      <li><span>Платежи:</span> <strong>${getOptionLabel('overdue', answers.overdue)}</strong></li>
      <li><span>Имущество:</span> <strong>${getOptionLabel('property', answers.property)}</strong></li>
      <li><span>Доход:</span> <strong>${getOptionLabel('income', answers.income)}</strong></li>
    `;

    quizTop.hidden = true;
    quizStage.hidden = true;
    quizNav.hidden = true;
    quizResult.hidden = false;

    document.getElementById('leadForm').hidden = false;
    document.getElementById('dispatchBox').hidden = true;
  }

  quizBackBtn.addEventListener('click', () => {
    if (currentStep > 0) {
      currentStep -= 1;
      renderStep();
    }
  });

  quizNextBtn.addEventListener('click', () => {
    if (!isStepValid(currentStep)) return;
    if (currentStep < QUESTIONS.length - 1) {
      currentStep += 1;
      renderStep();
    } else {
      showResult();
    }
  });

  document.getElementById('quizRestartBtn').addEventListener('click', () => {
    currentStep = 0;
    answers.debtAmount = null;
    answers.debtTypes = [];
    answers.overdue = null;
    answers.property = null;
    answers.income = null;

    quizTop.hidden = false;
    quizStage.hidden = false;
    quizNav.hidden = false;
    quizResult.hidden = true;
    renderStep();
  });

  document.getElementById('printPlanBtn').addEventListener('click', () => {
    window.print();
  });

  /* ---------------- UNIQUE INTERACTIVE 2: COLLECTOR ANTI-STRESS TRAINER ---------------- */
  const TRAINER_SCENARIOS = [
    {
      label: 'Угроза визитом',
      threat: '«Сегодня к вам домой приедет выездная группа описывать имущество!»',
      reply: '«Я знаю свои права по ФЗ-230. Описывать имущество вправе только судебный пристав по решению суда, а не сотрудники банка или МФО. Без моего согласия вход в жильё запрещён. Все вопросы готов(а) решать официально через суд.»',
      law: '<strong>Почему это блеф (ст. 6 и 7 ФЗ-230):</strong> Коллекторы и сотрудники банков не имеют права входить к вам домой, описывать вещи или угрожать. Как правило, никакие «группы» никуда не выезжают — это шаблонный психологический приём.'
    },
    {
      label: 'Звонки на работу',
      threat: '«Мы позвоним вашему начальнику и родственникам, пусть все знают про ваши долги!»',
      reply: '«По статье 4 ФЗ-230 звонить третьим лицам без их письменного согласия запрещено. Я записываю этот разговор — при нарушении подам жалобу в ФССП и Центробанк.»',
      law: '<strong>Почему это работает мгновенно:</strong> За незаконные звонки родным или на работу на МФО и коллекторов накладывают штрафы до 500 000 ₽. Упоминание записи разговора и жалобы в ФССП почти всегда сразу прекращает давление.'
    },
    {
      label: 'Угроза полицией',
      threat: '«Подаём заявление в полицию по статье 159 УК РФ за мошенничество!»',
      reply: '«Я не скрываюсь и брал(а) займ по реальным документам. Трудная финансовая ситуация — это гражданско-правовой спор, а не преступление. Если считаете нужным — обращайтесь в суд.»',
      law: '<strong>Что говорит закон:</strong> Невозможность платить из-за потери дохода или долговой нагрузки — НЕ уголовное преступление. Полиция отказывает в таких заявлениях, если вы не подделывали справки.'
    },
    {
      label: 'Давление сроками',
      threat: '«Если не внесёте деньги сегодня до 18:00, завтра заблокируем все счета и заберём квартиру!»',
      reply: '«Я сейчас разбираю свою ситуацию с юристами по ФЗ-127 и не принимаю решения под давлением. Прошу направлять все требования письменно по адресу регистрации.»',
      law: '<strong>Важно помнить:</strong> Ни банк, ни МФО не могут сами «завтра забрать квартиру» или заблокировать счета без суда. А единственное жильё без ипотеки вообще защищено законом (ст. 446 ГПК РФ).'
    }
  ];

  let activeTrainerIdx = 0;
  const trainerPromptsEl = document.getElementById('trainerPrompts');
  const trainerStageEl = document.getElementById('trainerStage');

  function renderTrainer() {
    trainerPromptsEl.innerHTML = TRAINER_SCENARIOS.map((sc, idx) => `
      <button type="button" role="tab" aria-selected="${idx === activeTrainerIdx}" class="trainer-btn ${idx === activeTrainerIdx ? 'is-active' : ''}" data-sc="${idx}">
        <small>${sc.label}</small>
        <strong>${sc.threat}</strong>
      </button>
    `).join('');

    trainerPromptsEl.querySelectorAll('.trainer-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTrainerIdx = Number(btn.getAttribute('data-sc'));
        renderTrainer();
      });
    });

    const cur = TRAINER_SCENARIOS[activeTrainerIdx];
    trainerStageEl.innerHTML = `
      <div class="trainer-bubble trainer-bubble--threat">
        <span>Что говорят по телефону:</span>
        <p>${cur.threat}</p>
      </div>
      <div class="trainer-bubble trainer-bubble--reply">
        <span>Что спокойно ответить (можно прочитать прямо с экрана):</span>
        <p>${cur.reply}</p>
      </div>
      <div class="trainer-law-note">${cur.law}</div>
      <div class="trainer-actions">
        <button type="button" class="btn btn--primary" id="copyScriptBtn">Скопировать этот ответ</button>
        <a href="${config.maxUrl}" class="btn btn--outline js-max-direct" target="_blank" rel="noopener noreferrer">Спросить Александру в MAX</a>
      </div>
    `;

    document.getElementById('copyScriptBtn').addEventListener('click', async () => {
      await copyText(cur.reply.replace(/^«|»$/g, ''));
      showToast('Спокойный ответ скопирован — можно отправить или сохранить себе');
    });
  }

  /* ---------------- INTERACTIVE 3: PROPERTY SHIELD SIMULATOR ---------------- */
  const SHIELD_ITEMS = [
    {
      id: 'home',
      title: 'Единственная квартира или дом',
      short: 'Жильё, в котором вы живёте (не в ипотеке)',
      safe: true,
      badge: '100% защищено',
      detail: 'По ст. 446 ГПК РФ на единственное жильё действует полный иммунитет — его нельзя забрать или продать за долги по кредитам и МФО.'
    },
    {
      id: 'income',
      title: 'Зарплата или пенсия',
      short: 'Регулярный официальный доход',
      safe: true,
      badge: 'Минимум остаётся',
      detail: 'Каждый месяц вам гарантированно оставляют прожиточный минимум на вас и на каждого ребёнка — без средств к существованию вы не останетесь.'
    },
    {
      id: 'benefits',
      title: 'Детские пособия и маткапитал',
      short: 'Выплаты на детей, алименты, соцподдержка',
      safe: true,
      badge: 'Неприкосновенно',
      detail: 'Социальные и детские выплаты, а также материнский капитал полностью защищены законом — их не включают в конкурсную массу.'
    },
    {
      id: 'things',
      title: 'Мебель, одежда и техника',
      short: 'Обычные вещи дома, телефон, холодильник',
      safe: true,
      badge: 'Остаётся дома',
      detail: 'Никто не приходит домой описывать диван, посуду или стиральную машину — предметы обычной домашней обстановки не трогают.'
    },
    {
      id: 'car',
      title: 'Автомобиль или дача',
      short: 'Личный транспорт или второе имущество',
      safe: false,
      badge: 'Есть нюансы',
      detail: 'Говорим честно: если авто не нужно по медицинским показаниям или как единственный источник заработка, к нему нужен особый план. Разбираем это заранее до суда.'
    },
    {
      id: 'mortgage',
      title: 'Ипотечное жильё',
      short: 'Квартира, которая сейчас в залоге у банка',
      safe: false,
      badge: 'Разбор с юристом',
      detail: 'С 2024 года появилось право сохранять единственную ипотечную квартиру по мировому соглашению с банком — на консультации проверим, подойдёт ли это вам.'
    }
  ];

  const selectedShieldIds = new Set(['home', 'income', 'things']);
  const shieldCardsEl = document.getElementById('shieldCards');
  const shieldSummaryTitle = document.getElementById('shieldSummaryTitle');
  const shieldSummaryText = document.getElementById('shieldSummaryText');
  const shieldDetailsEl = document.getElementById('shieldDetails');

  function renderShield() {
    shieldCardsEl.innerHTML = SHIELD_ITEMS.map((item) => {
      const active = selectedShieldIds.has(item.id);
      return `
        <button type="button" class="shield-card ${active ? 'is-active' : ''} ${!item.safe ? 'is-nuance' : ''}" data-shield="${item.id}" aria-pressed="${active}">
          <div class="shield-card__head">
            <span class="shield-card__badge ${item.safe ? 'shield-card__badge--safe' : 'shield-card__badge--nuance'}">${item.badge}</span>
            <span class="shield-card__check" aria-hidden="true">${active ? '✓' : ''}</span>
          </div>
          <strong>${item.title}</strong>
          <p>${item.short}</p>
        </button>
      `;
    }).join('');

    shieldCardsEl.querySelectorAll('.shield-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-shield');
        if (selectedShieldIds.has(id)) {
          selectedShieldIds.delete(id);
        } else {
          selectedShieldIds.add(id);
        }
        renderShield();
      });
    });

    const chosen = SHIELD_ITEMS.filter((i) => selectedShieldIds.has(i.id));
    if (chosen.length === 0) {
      shieldSummaryTitle.textContent = 'Отметьте пункты слева';
      shieldSummaryText.textContent = 'Нажмите на то, что важно именно для вас — покажем реальную картину по закону.';
      shieldDetailsEl.innerHTML = '';
      return;
    }

    const safeCount = chosen.filter((i) => i.safe).length;
    const nuanceCount = chosen.length - safeCount;

    if (nuanceCount === 0) {
      shieldSummaryTitle.textContent = `Все ${safeCount} выбранных пункта защищены законом`;
      shieldSummaryText.textContent = 'В вашей ситуации процедура проходит максимально спокойно — ничего лишнего не затронут.';
    } else {
      shieldSummaryTitle.textContent = `Защищено сразу: ${safeCount} · Требуют плана: ${nuanceCount}`;
      shieldSummaryText.textContent = 'Мы честно предупреждаем о нюансах заранее, чтобы вы принимали решение с открытыми глазами.';
    }

    shieldDetailsEl.innerHTML = chosen
      .map(
        (item) => `
        <div class="shield-detail-item ${!item.safe ? 'shield-detail-item--nuance' : ''}">
          <strong>${item.title} — ${item.badge.toLowerCase()}</strong>
          <span>${item.detail}</span>
        </div>
      `
      )
      .join('');
  }

  /* ---------------- INTERACTIVE 4: FAMILY BUDGET CALCULATOR ---------------- */
  const debtRange = document.getElementById('debtRange');
  const monthlyRange = document.getElementById('monthlyRange');
  const debtRangeVal = document.getElementById('debtRangeVal');
  const monthlyRangeVal = document.getElementById('monthlyRangeVal');
  const calcThreeYears = document.getElementById('calcThreeYears');
  const calcSavings = document.getElementById('calcSavings');
  const calcProtectedIncome = document.getElementById('calcProtectedIncome');
  const calcProtectedNote = document.getElementById('calcProtectedNote');

  let calcRole = 'worker';
  let calcKids = 0;

  function formatRub(num) {
    return `${Math.round(num).toLocaleString('ru-RU')} ₽`;
  }

  function updateCalc() {
    const debt = Number(debtRange.value);
    const monthly = Number(monthlyRange.value);
    const threeYears = monthly * 36;
    const estProcedure = 150000;
    const saved = Math.max(debt - estProcedure, threeYears - estProcedure, 80000);

    const baseSelf = calcRole === 'pensioner' ? 15250 : 19329;
    const perKid = 17201;
    const protectedTotal = baseSelf + calcKids * perKid;

    debtRangeVal.textContent = formatRub(debt);
    monthlyRangeVal.textContent = `${formatRub(monthly)} / мес`;
    calcThreeYears.textContent = formatRub(threeYears);
    calcSavings.textContent = `≈ ${formatRub(saved)}`;
    calcProtectedIncome.textContent = `${formatRub(protectedTotal)} / мес`;

    calcProtectedNote.textContent =
      calcKids > 0
        ? `На вас + на ${calcKids === 1 ? '1 ребёнка' : `${calcKids} детей`} (детские пособия и маткапитал сохраняются дополнительно сверх этой суммы).`
        : 'Гарантированно остаётся вам на жизнь каждый месяц во время процедуры (плюс при необходимости можно учесть расходы на лекарства или аренду).';
  }

  document.querySelectorAll('#roleSegment .segmented__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#roleSegment .segmented__btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      calcRole = btn.getAttribute('data-role');
      updateCalc();
    });
  });

  document.querySelectorAll('#kidsSegment .segmented__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#kidsSegment .segmented__btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      calcKids = Number(btn.getAttribute('data-kids'));
      updateCalc();
    });
  });

  debtRange.addEventListener('input', updateCalc);
  monthlyRange.addEventListener('input', updateCalc);

  /* ---------------- INTERACTIVE 5: CALM TIMELINE ---------------- */
  const TIMELINE_STEPS = [
    {
      time: 'День 1',
      short: 'Спокойный разбор',
      badge: 'Бесплатно и без обязательств',
      title: 'Смотрим вашу ситуацию и говорим честно',
      desc: 'Вы общаетесь в MAX в удобном ритме. Мы оцениваем сумму долгов, доходы и имущество, проверяем возможность бесплатного МФЦ или судебного списания.',
      youDo: 'Просто отвечаете на несколько вопросов — никуда ехать не нужно.',
      banksDo: 'Пока всё без изменений, но у вас уже появляется чёткий план действий.',
      calmPct: 25,
      calmNote: 'Уходит главный страх неизвестности: вы точно понимаете, что выход есть.'
    },
    {
      time: '1-й месяц',
      short: 'Сбор документов',
      badge: 'Всё дистанционно',
      title: 'Готовим пакет справок и подаём заявление',
      desc: 'Команда юристов помогает собрать выписки, готовит заявление в Арбитражный суд и прикрепляет к делу финансового управляющего.',
      youDo: 'Присылаете базовые фото документов по понятному списку — основную бумажную работу берут юристы.',
      banksDo: 'Если звонят коллекторы — у вас уже есть готовые спокойные ответы выше.',
      calmPct: 45,
      calmNote: 'Документы поданы в суд — дело официально запущено.'
    },
    {
      time: '2–3-й месяц',
      short: 'Первое заседание',
      badge: 'Главный переломный момент',
      title: 'Останавливаются пени, штрафы и удержания',
      desc: 'Суд признаёт заявление обоснованным. С этого дня закон запрещает начислять новые проценты, а приставы снимают аресты и удержания с зарплаты.',
      youDo: 'В суд ходить не нужно — ваши интересы представляет юрист.',
      banksDo: 'Банки и коллекторы теряют право требовать с вас платежи напрямую.',
      calmPct: 78,
      calmNote: 'Наступает долгожданная тишина: звонки и рост процентов останавливаются.'
    },
    {
      time: '6–8-й месяц',
      short: 'Завершение дела',
      badge: 'Финальный этап',
      title: 'Суд выносит решение о списании долгов',
      desc: 'Финансовый управляющий сдаёт итоговый отчёт, и Арбитражный суд выносит определение об освобождении вас от дальнейшего исполнения требований кредиторов.',
      youDo: 'Получаете готовое судебное решение в электронном и бумажном виде.',
      banksDo: 'Кредиты, карты и микрозаймы закрываются по закону навсегда.',
      calmPct: 95,
      calmNote: 'Долговая нагрузка обнуляется — можно выдохнуть.'
    },
    {
      time: 'После',
      short: 'Свободная жизнь',
      badge: 'Чистый лист',
      title: 'Вся зарплата и бюджет снова ваши',
      desc: 'Вы свободно пользуетесь банковскими картами, спокойно работаете, можете выезжать за границу и планировать жизнь без страха перед звонками и приставами.',
      youDo: 'Строите планы на будущее без груза старых кредитов.',
      banksDo: 'Старые кредиторы больше не имеют права что-либо требовать.',
      calmPct: 100,
      calmNote: 'Полное финансовое спокойствие для вас и вашей семьи.'
    }
  ];

  let activeTimelineIdx = 0;
  const timelineTabsEl = document.getElementById('timelineTabs');
  const timelinePanelEl = document.getElementById('timelinePanel');

  function renderTimeline() {
    timelineTabsEl.innerHTML = TIMELINE_STEPS.map((st, idx) => `
      <button type="button" role="tab" aria-selected="${idx === activeTimelineIdx}" class="timeline-tab ${idx === activeTimelineIdx ? 'is-active' : ''}" data-tidx="${idx}">
        <small>${st.time}</small>
        <strong>${st.short}</strong>
      </button>
    `).join('');

    timelineTabsEl.querySelectorAll('.timeline-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTimelineIdx = Number(btn.getAttribute('data-tidx'));
        renderTimeline();
      });
    });

    const cur = TIMELINE_STEPS[activeTimelineIdx];
    timelinePanelEl.innerHTML = `
      <div>
        <span class="timeline-panel__badge">${cur.badge}</span>
        <h3>${cur.title}</h3>
        <p>${cur.desc}</p>
        <div class="timeline-facts">
          <div class="timeline-fact"><strong>Что делаете вы:</strong> ${cur.youDo}</div>
          <div class="timeline-fact"><strong>Что с банками и приставами:</strong> ${cur.banksDo}</div>
        </div>
      </div>
      <div class="calm-meter">
        <div class="calm-meter__top">
          <span>Уровень спокойствия</span>
          <strong>${cur.calmPct}%</strong>
        </div>
        <div class="calm-meter__bar">
          <div class="calm-meter__fill" style="width: ${cur.calmPct}%"></div>
        </div>
        <p>${cur.calmNote}</p>
      </div>
    `;
  }

  /* ---------------- INTERACTIVE 6: MYTHS VS LAW ---------------- */
  const MYTHS = [
    {
      fear: '«Придут домой и опишут холодильник с телевизором»',
      verdict: 'Страшилка',
      answer: 'Обычные вещи, мебель, одежда и бытовая техника не изымаются. Домой с описью имущества при банкротстве физлиц не приходят.',
      law: 'ст. 446 ГПК РФ'
    },
    {
      fear: '«Позвонят начальнику и меня уволят с работы»',
      verdict: 'Страшилка',
      answer: 'Ни юристы, ни суд не обзванивают работодателей. А уволить сотрудника из-за процедуры банкротства прямо запрещено Трудовым кодексом.',
      law: 'ст. 81 ТК РФ'
    },
    {
      fear: '«Запретят выезд за границу на 5 лет»',
      verdict: 'Страшилка',
      answer: 'После завершения процедуры никаких запретов на выезд нет — вы свободно летаете отдыхать или по делам. Ограничение бывает редко и только на время самой процедуры.',
      law: 'ст. 213.24 ФЗ-127'
    },
    {
      fear: '«Мои долги повесят на детей или родителей»',
      verdict: 'Страшилка',
      answer: 'По закону дети и родители не отвечают по вашим личным кредитам и МФО. Банкротство наоборот закрывает долг, чтобы он никогда не коснулся близких.',
      law: 'ст. 213.28 ФЗ-127'
    },
    {
      fear: '«Больше никогда нельзя будет открыть карту или купить жильё»',
      verdict: 'Страшилка',
      answer: 'Сразу после завершения дела вы снова свободно открываете любые банковские карты, получаете зарплату и можете покупать имущество на своё имя.',
      law: 'ст. 213.30 ФЗ-127'
    },
    {
      fear: '«Банкротство — это стыдно и испортит жизнь»',
      verdict: 'Правда в другом',
      answer: 'Это обычная государственная процедура, придуманная именно для помощи людям в трудный период. Её законно проходят сотни тысяч семей по всей России.',
      law: 'Федеральный закон № 127-ФЗ'
    }
  ];

  const openedMyths = new Set([0]);
  const mythsGridEl = document.getElementById('mythsGrid');

  function renderMyths() {
    mythsGridEl.innerHTML = MYTHS.map((m, idx) => {
      const open = openedMyths.has(idx);
      return `
        <button type="button" class="myth-card ${open ? 'is-open' : ''}" data-midx="${idx}" aria-expanded="${open}">
          <div class="myth-card__kicker">
            <span class="myth-tag">${open ? m.verdict : 'Частый страх'}</span>
            <span class="myth-toggle">${open ? 'Свернуть' : 'Проверить →'}</span>
          </div>
          <h3>${m.fear}</h3>
          ${
            open
              ? `<div class="myth-answer">
                  ${m.answer}
                  <div><span class="myth-law">${m.law}</span></div>
                </div>`
              : ''
          }
        </button>
      `;
    }).join('');

    mythsGridEl.querySelectorAll('.myth-card').forEach((card) => {
      card.addEventListener('click', () => {
        const idx = Number(card.getAttribute('data-midx'));
        if (openedMyths.has(idx)) {
          openedMyths.delete(idx);
        } else {
          openedMyths.add(idx);
        }
        renderMyths();
      });
    });
  }

  /* ---------------- PHONE MASK & LEAD FORM ---------------- */
  const phoneInput = document.getElementById('clientPhone');
  phoneInput.addEventListener('input', (e) => {
    let digits = e.target.value.replace(/\D/g, '');
    if (!digits) {
      e.target.value = '';
      return;
    }
    if (digits[0] === '8') digits = '7' + digits.slice(1);
    if (digits[0] !== '7') digits = '7' + digits;
    digits = digits.slice(0, 11);

    let formatted = '+7';
    if (digits.length > 1) formatted += ' (' + digits.slice(1, 4);
    if (digits.length >= 4) formatted += ') ' + digits.slice(4, 7);
    if (digits.length >= 7) formatted += '-' + digits.slice(7, 9);
    if (digits.length >= 9) formatted += '-' + digits.slice(9, 11);
    e.target.value = formatted;
  });

  const leadForm = document.getElementById('leadForm');
  const dispatchBox = document.getElementById('dispatchBox');
  const dispatchPreview = document.getElementById('dispatchPreview');

  leadForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('clientName').value.trim();
    const phone = phoneInput.value.trim();
    const time = document.getElementById('clientTime').value;

    if (!name) {
      showToast('Напишите, пожалуйста, как к вам обращаться');
      document.getElementById('clientName').focus();
      return;
    }
    if (phone.replace(/\D/g, '').length < 11) {
      showToast('Проверьте, пожалуйста, номер телефона');
      phoneInput.focus();
      return;
    }

    lastPayloadText = [
      'Здравствуйте! Прошёл(а) тест по списанию долгов (ФЗ-127):',
      `• Имя: ${name}`,
      `• Телефон: ${phone}`,
      `• Удобно связаться: ${time}`,
      `• Сумма долгов: ${getOptionLabel('debtAmount', answers.debtAmount)}`,
      `• Какие долги: ${answers.debtTypes.join(', ')}`,
      `• Платежи: ${getOptionLabel('overdue', answers.overdue)}`,
      `• Имущество: ${getOptionLabel('property', answers.property)}`,
      `• Доход: ${getOptionLabel('income', answers.income)}`
    ].join('\n');

    await copyText(lastPayloadText);
    dispatchPreview.textContent = lastPayloadText;
    leadForm.hidden = true;
    dispatchBox.hidden = false;

    showToast('Анкета скопирована! Открываем чат MAX…');
    window.open(config.maxUrl, '_blank', 'noopener,noreferrer');
  });

  document.getElementById('copyPayloadBtn').addEventListener('click', async () => {
    if (!lastPayloadText) return;
    await copyText(lastPayloadText);
    showToast('Текст анкеты скопирован — вставьте в чат MAX');
  });

  document.getElementById('copyGuideBtn').addEventListener('click', async () => {
    const msg = 'Здравствуйте! Можно получить короткую памятку, как спокойно общаться с банками и коллекторами, и задать пару вопросов по моей ситуации?';
    await copyText(msg);
    showToast('Сообщение скопировано — открываем чат MAX с Александрой…');
    window.open(config.maxUrl, '_blank', 'noopener,noreferrer');
  });

  /* ---------------- ADMIN MODAL (PIN 7412) ---------------- */
  const adminModal = document.getElementById('adminModal');
  const adminLockView = document.getElementById('adminLockView');
  const adminEditForm = document.getElementById('adminEditForm');
  const adminPinInput = document.getElementById('adminPinInput');
  const adminPinError = document.getElementById('adminPinError');
  const adminSavedMsg = document.getElementById('adminSavedMsg');

  function openAdmin() {
    adminModal.hidden = false;
    adminLockView.hidden = false;
    adminEditForm.hidden = true;
    adminPinError.hidden = true;
    adminSavedMsg.hidden = true;
    adminPinInput.value = '';
    window.setTimeout(() => adminPinInput.focus(), 50);
  }

  function closeAdmin() {
    adminModal.hidden = true;
  }

  function fillAdminForm() {
    document.getElementById('cfgBrandName').value = config.brandName;
    document.getElementById('cfgCitySubtitle').value = config.citySubtitle;
    document.getElementById('cfgSpecialistName').value = config.specialistName;
    document.getElementById('cfgSpecialistFullName').value = config.specialistFullName;
    document.getElementById('cfgMaxUrl').value = config.maxUrl;
  }

  document.getElementById('openAdminBtn').addEventListener('click', openAdmin);
  document.getElementById('closeAdminBtn').addEventListener('click', closeAdmin);
  document.getElementById('adminBackdrop').addEventListener('click', closeAdmin);

  function tryUnlock() {
    if (adminPinInput.value.trim() === ADMIN_PIN) {
      adminLockView.hidden = true;
      adminEditForm.hidden = false;
      adminPinError.hidden = true;
      fillAdminForm();
    } else {
      adminPinError.hidden = false;
    }
  }

  document.getElementById('adminUnlockBtn').addEventListener('click', tryUnlock);
  adminPinInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      tryUnlock();
    }
  });

  adminEditForm.addEventListener('submit', (e) => {
    e.preventDefault();
    config = {
      ...config,
      brandName: document.getElementById('cfgBrandName').value.trim() || DEFAULT_CONFIG.brandName,
      citySubtitle: document.getElementById('cfgCitySubtitle').value.trim() || DEFAULT_CONFIG.citySubtitle,
      specialistName: document.getElementById('cfgSpecialistName').value.trim() || DEFAULT_CONFIG.specialistName,
      specialistFullName: document.getElementById('cfgSpecialistFullName').value.trim() || DEFAULT_CONFIG.specialistFullName,
      maxUrl: document.getElementById('cfgMaxUrl').value.trim() || DEFAULT_CONFIG.maxUrl
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    applyConfig();
    adminSavedMsg.hidden = false;
    showToast('Настройки сайта обновлены');
  });

  document.getElementById('adminResetBtn').addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    config = { ...DEFAULT_CONFIG };
    applyConfig();
    fillAdminForm();
    adminSavedMsg.hidden = true;
    showToast('Настройки сброшены к стандартным');
  });

  /* ---------------- INIT ---------------- */
  applyConfig();
  renderSim();
  renderStep();
  renderTrainer();
  renderShield();
  updateCalc();
  renderTimeline();
  renderMyths();
})();
