(() => {
  'use strict';

  const STORAGE_KEY = 'bankrotstvo74_config_v3';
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
    factDebt: 'от 250 000 ₽',
    factPlan: 'Без давления',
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

  /* ---------------- QUIZ DATA ---------------- */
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
    quizNextBtn.textContent = currentStep === QUESTIONS.length - 1 ? 'Посмотреть разбор →' : 'Далее →';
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

    if (answers.debtAmount === 'under250' && (answers.income === 'none' || answers.income === 'pension')) {
      badge = 'Есть упрощённый вариант';
      title = 'Возможно, вам подойдёт бесплатное списание через МФЦ';
      desc = 'При сумме до 250 000 ₽ и таком доходе обязательно проверим внесудебную процедуру через МФЦ — это бесплатно. На коротком разборе сразу уточним детали.';
      path = 'МФЦ или суд';
      term = 'около 6 месяцев';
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
      desc = 'Сейчас закон позволяет в ряде случаев сохранить единственное ипотечное жильё — на бесплатной консультации спокойно проверим, подходит ли это под ваш банк.';
    }

    if (answers.overdue === 'fssp') {
      desc += ' А после старта процедуры удержания приставов с карт прекращаются.';
    }

    return { badge, title, desc, path, term, property };
  }

  function showResult() {
    const v = buildVerdict();
    document.getElementById('resBadge').textContent = v.badge;
    document.getElementById('resTitle').textContent = v.title;
    document.getElementById('resDesc').textContent = v.desc;
    document.getElementById('resPath').textContent = v.path;
    document.getElementById('resTerm').textContent = v.term;
    document.getElementById('resProperty').textContent = v.property;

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

  /* ---------------- OVERPAYMENT CALCULATOR ---------------- */
  const debtRange = document.getElementById('debtRange');
  const monthlyRange = document.getElementById('monthlyRange');
  const debtRangeVal = document.getElementById('debtRangeVal');
  const monthlyRangeVal = document.getElementById('monthlyRangeVal');
  const calcThreeYears = document.getElementById('calcThreeYears');
  const calcSavings = document.getElementById('calcSavings');

  function formatRub(num) {
    return `${Math.round(num).toLocaleString('ru-RU')} ₽`;
  }

  function updateCalc() {
    const debt = Number(debtRange.value);
    const monthly = Number(monthlyRange.value);
    const threeYears = monthly * 36;
    const estProcedure = 150000;
    const saved = Math.max(debt - estProcedure, threeYears - estProcedure, 80000);

    debtRangeVal.textContent = formatRub(debt);
    monthlyRangeVal.textContent = `${formatRub(monthly)} / мес`;
    calcThreeYears.textContent = formatRub(threeYears);
    calcSavings.textContent = `≈ ${formatRub(saved)}`;
  }

  debtRange.addEventListener('input', updateCalc);
  monthlyRange.addEventListener('input', updateCalc);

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
    document.getElementById('cfgFactDebt').value = config.factDebt;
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
      maxUrl: document.getElementById('cfgMaxUrl').value.trim() || DEFAULT_CONFIG.maxUrl,
      factDebt: document.getElementById('cfgFactDebt').value.trim() || DEFAULT_CONFIG.factDebt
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
  renderStep();
  updateCalc();
})();
