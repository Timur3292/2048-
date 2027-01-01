(function() {
  const now = new Date();
  const curMonth = now.getMonth();
  const seasonKey = now.getFullYear() + '-' + curMonth;
  const daysLeft = Math.max(1, new Date(now.getFullYear(), curMonth + 1, 0).getDate() - now.getDate() + 1);

  const MONTHLY_PACKS = [
    { name: 'Январь • Ледяной Трон 🧊', short: 'Янв', t1: 'Снежный Странник ❄️', t2: 'Ледяной Страж 🧊', t3: 'Повелитель Вьюги 🌨️', t4: 'Император Льда 👑', a1: '🐧', a2: '🐻‍❄️', a3: '🧊', a4: '☃️', skin: 'theme-m0', skinName: 'Январский Ледник 🧊' },
    { name: 'Февраль • Кибер-Шторм ⚡', short: 'Фев', t1: 'Искатель Искр ⚡', t2: 'Хакер Сети 💻', t3: 'Властелин Молний 🌩️', t4: 'Кибер-Титан 🦾', a1: '🤖', a2: '👾', a3: '🛸', a4: '⚡', skin: 'theme-m1', skinName: 'Февральский Шторм ⚡' },
    { name: 'Март • Пробуждение 🌷', short: 'Мар', t1: 'Весенний Гость 🌱', t2: 'Хранитель Рощи 🌿', t3: 'Повелитель Ветра 🦋', t4: 'Дух Природы 🌷', a1: '🦊', a2: '🦋', a3: '🐝', a4: '🌷', skin: 'theme-m2', skinName: 'Мартовский Первоцвет 🌷' },
    { name: 'Апрель • Звёздный Путь 🚀', short: 'Апр', t1: 'Кадет Орбиты 🛰️', t2: 'Пилот Звездолёта 🚀', t3: 'Звёздный Навигатор 🪐', t4: 'Покоритель Галактик 🌌', a1: '👽', a2: '🚀', a3: '🪐', a4: '☄️', skin: 'theme-m3', skinName: 'Апрельская Орбита 🪐' },
    { name: 'Май • Изумрудный Пик 🌿', short: 'Май', t1: 'Следопыт 🍀', t2: 'Мастер Клинка ⚔️', t3: 'Изумрудный Рыцарь 🛡️', t4: 'Легенда Майского Пика 💎', a1: '🐉', a2: '🦚', a3: '🐢', a4: '💎', skin: 'theme-m4', skinName: 'Майский Изумруд 🌿' },
    { name: 'Июнь • Солнечный Удар 🌅', short: 'Июн', t1: 'Ловец Волн 🌊', t2: 'Огненный Танцор 🔥', t3: 'Хранитель Солнца ☀️', t4: 'Владыка Рассвета 🌅', a1: '🦩', a2: '🦁', a3: '☀️', a4: '🔥', skin: 'theme-m5', skinName: 'Июньский Рассвет 🌅' },
    { name: 'Июль • Глубина Океана 🌊', short: 'Июл', t1: 'Ныряльщик 🫧', t2: 'Капитан Рифа ⚓', t3: 'Повелитель Приливов 🐬', t4: 'Тритон Океана 🔱', a1: '🐙', a2: '🦈', a3: '🐬', a4: '🐳', skin: 'theme-season-summer', skinName: 'Солнечный Сезон ☀️' },
    { name: 'Август • Золотой Век 👑', short: 'Авг', t1: 'Охотник за Золотом 🪙', t2: 'Барон Казны 💰', t3: 'Золотой Магнат 🏆', t4: 'Абсолютный Монарх 👑', a1: '🐯', a2: '🦅', a3: '👑', a4: '🏆', skin: 'theme-gold', skinName: 'Золотой люкс 👑' },
    { name: 'Сентябрь • Аметист 🔮', short: 'Сен', t1: 'Ученик Магии ✨', t2: 'Алхимик ⚗️', t3: 'Архимаг Теней 🧙', t4: 'Властелин Аметиста 🔮', a1: '🧙', a2: '🦄', a3: '🔮', a4: '💜', skin: 'theme-amethyst', skinName: 'Королевский аметист 💎' },
    { name: 'Октябрь • Ночь Теней 🎃', short: 'Окт', t1: 'Ночной Путник 🕯️', t2: 'Охотник на Призраков 👻', t3: 'Повелитель Тыкв 🎃', t4: 'Князь Тьмы 🦇', a1: '👻', a2: '🎃', a3: '🦇', a4: '💀', skin: 'theme-halloween', skinName: 'Хэллоуин 🎃' },
    { name: 'Ноябрь • Неон-Сити 🌃', short: 'Ноя', t1: 'Неоновый Бегун 👟', t2: 'Кибер-Самурай 🗡️', t3: 'Призрак Мегаполиса 🕶️', t4: 'Босс Ночного Города 💎', a1: '🐺', a2: '🤖', a3: '👾', a4: '💎', skin: 'theme-neon', skinName: 'Кибер-Неон ⚡' },
    { name: 'Декабрь • Новогодний 🎄', short: 'Дек', t1: 'Помощник Санты 🎁', t2: 'Хранитель Ёлки 🎄', t3: 'Зимний Чародей ✨', t4: 'Легенда Нового Года 🎅', a1: '🦌', a2: '⛄', a3: '🎅', a4: '🎄', skin: 'theme-xmas', skinName: 'Новый год 🎄' }
  ];
  const CUR_SEASON = MONTHLY_PACKS[curMonth];

  const M_FRAME_SETS = [
    ['fm0_1', 'Морозная ❄️', '3px solid #7dd3fc; box-shadow: 0 0 10px #7dd3fc', 'fm0_2', 'Снежная буря 🌨️', '3px solid #38bdf8; box-shadow: 0 0 13px #38bdf8', 'fm0_3', 'Ледяной трон 🧊', '3px solid #0284c7; box-shadow: 0 0 16px #38bdf8, 0 0 6px #fff'],
    ['fm1_1', 'Искра ⚡', '3px solid #f0abfc; box-shadow: 0 0 10px #f0abfc', 'fm1_2', 'Плазма 🔮', '3px solid #d946ef; box-shadow: 0 0 13px #d946ef', 'fm1_3', 'Кибер-шторм 🌩️', '3px solid #8b5cf6; box-shadow: 0 0 16px #e879f9, 0 0 6px #22d3ee'],
    ['fm2_1', 'Росток 🌱', '3px solid #86efac; box-shadow: 0 0 10px #86efac', 'fm2_2', 'Первоцвет 🌷', '3px solid #4ade80; box-shadow: 0 0 13px #4ade80', 'fm2_3', 'Дыхание весны 🦋', '3px solid #16a34a; box-shadow: 0 0 16px #4ade80, 0 0 6px #fb7185'],
    ['fm3_1', 'Спутник 🛰️', '3px solid #a5b4fc; box-shadow: 0 0 10px #a5b4fc', 'fm3_2', 'Комета ☄️', '3px solid #818cf8; box-shadow: 0 0 13px #818cf8', 'fm3_3', 'Галактика 🌌', '3px solid #4f46e5; box-shadow: 0 0 16px #818cf8, 0 0 6px #fbbf24'],
    ['fm4_1', 'Клевер 🍀', '3px solid #6ee7b7; box-shadow: 0 0 10px #6ee7b7', 'fm4_2', 'Малахит 🌿', '3px solid #34d399; box-shadow: 0 0 13px #34d399', 'fm4_3', 'Изумрудный пик 💎', '3px solid #059669; box-shadow: 0 0 16px #34d399, 0 0 6px #f59e0b'],
    ['fm5_1', 'Блик ☀️', '3px solid #fbcfe8; box-shadow: 0 0 10px #fbcfe8', 'fm5_2', 'Заря 🌅', '3px solid #f472b6; box-shadow: 0 0 13px #f472b6', 'fm5_3', 'Солнечный удар 🔥', '3px solid #ea580c; box-shadow: 0 0 16px #f472b6, 0 0 6px #fde047'],
    ['fm6_1', 'Волна 🌊', '3px solid #67e8f9; box-shadow: 0 0 10px #67e8f9', 'fm6_2', 'Риф 🪸', '3px solid #22d3ee; box-shadow: 0 0 13px #22d3ee', 'fm6_3', 'Бездна океана 🔱', '3px solid #0284c7; box-shadow: 0 0 16px #22d3ee, 0 0 6px #38bdf8'],
    ['fm7_1', 'Слиток 🪙', '3px solid #fef08a; box-shadow: 0 0 10px #fef08a', 'fm7_2', 'Корона 👑', '3px solid #facc15; box-shadow: 0 0 13px #facc15', 'fm7_3', 'Золотой век 🏆', '3px solid #ca8a04; box-shadow: 0 0 16px #facc15, 0 0 6px #ea580c'],
    ['fm8_1', 'Руна ✨', '3px solid #e9d5ff; box-shadow: 0 0 10px #e9d5ff', 'fm8_2', 'Кристалл 🔮', '3px solid #c084fc; box-shadow: 0 0 13px #c084fc', 'fm8_3', 'Аметист теней 🧙', '3px solid #7e22ce; box-shadow: 0 0 16px #c084fc, 0 0 6px #f472b6'],
    ['fm9_1', 'Свеча 🕯️', '3px solid #fdba74; box-shadow: 0 0 10px #fdba74', 'fm9_2', 'Призрак 👻', '3px solid #fb923c; box-shadow: 0 0 13px #fb923c', 'fm9_3', 'Ночь тыкв 🎃', '3px solid #ea580c; box-shadow: 0 0 16px #fb923c, 0 0 6px #a855f7'],
    ['fm10_1', 'Сигнал 📡', '3px solid #67e8f9; box-shadow: 0 0 10px #67e8f9', 'fm10_2', 'Кибер-код 💻', '3px solid #00f3ff; box-shadow: 0 0 13px #00f3ff', 'fm10_3', 'Неон-сити 🌃', '3px solid #06b6d4; box-shadow: 0 0 16px #00f3ff, 0 0 6px #ff007f'],
    ['fm11_1', 'Гирлянда ✨', '3px solid #fca5a5; box-shadow: 0 0 10px #fca5a5', 'fm11_2', 'Хлопушка 🎉', '3px solid #ef4444; box-shadow: 0 0 13px #ef4444', 'fm11_3', 'Новогодняя 🎄', '3px solid #dc2626; box-shadow: 0 0 16px #ef4444, 0 0 6px #22c55e']
  ];
  const FRAMES = [
    { id: 'f0', name: 'Базовая', css: '2px solid rgba(255,255,255,0.4)' },
    { id: 'f1', name: 'Изумруд', css: '3px solid #10ac84; box-shadow: 0 0 10px #10ac84' },
    { id: 'f2', name: 'Золото', css: '3px solid #ffd700; box-shadow: 0 0 12px #ffd700' },
    { id: 'f3', name: 'Неон', css: '3px solid #00f3ff; box-shadow: 0 0 14px #00f3ff' },
    { id: 'f4', name: 'Сезонная', css: '3px solid #ff4757; box-shadow: 0 0 16px #ff4757, 0 0 6px #ffd700' },
    { id: 'f5', name: 'Рубин ♦️', css: '3px solid #f43f5e; box-shadow: 0 0 15px #f43f5e, 0 0 6px #fda4af' }
  ];
  M_FRAME_SETS.forEach(s => { for (let i = 0; i !== 9; i += 3) FRAMES.push({ id: s[i], name: s[i + 1], css: s[i + 2] }); });
  const CUR_F = M_FRAME_SETS[curMonth];
  const CATS = {
    '2048.html': 'puzzle', 'minesweeper.html': 'puzzle', 'blockgrid.html': 'puzzle', 'memory.html': 'puzzle',
    'connect4.html': 'board', 'dots.html': 'board', 'snake.html': 'arcade', 'ultimatettt.html': 'board',
    'ballsort.html': 'puzzle', 'reversi.html': 'board', 'dropmerge.html': 'puzzle', 'simon.html': 'arcade',
    'parking.html': 'puzzle', 'match3.html': 'puzzle', 'battleship.html': 'board', 'aim.html': 'arcade',
    'checkers.html': 'board', 'wallkickers.html': 'arcade', 'flappy.html': 'arcade', 'corners.html': 'board'
  };

  ICONS['checkers.html'] = '<svg class="svg-ico" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#5d4037"/><rect x="10" y="10" width="22" height="22" fill="#f0d9b5"/><rect x="32" y="10" width="22" height="22" fill="#b58863"/><rect x="10" y="32" width="22" height="22" fill="#b58863"/><rect x="32" y="32" width="22" height="22" fill="#f0d9b5"/><circle cx="21" cy="43" r="8" fill="#fff" stroke="#7f8fa6" stroke-width="2"/><circle cx="43" cy="21" r="8" fill="#1e272e" stroke="#ffd700" stroke-width="2"/><text x="43" y="24" text-anchor="middle" font-size="9" fill="#ffd700">👑</text></svg>';
  ICONS['wallkickers.html'] = '<svg class="svg-ico" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#18202c"/><rect x="6" y="6" width="8" height="52" rx="2" fill="#4b5563"/><rect x="50" y="6" width="8" height="52" rx="2" fill="#4b5563"/><line x1="14" y1="6" x2="14" y2="58" stroke="#00f3ff" stroke-width="2"/><line x1="50" y1="6" x2="50" y2="58" stroke="#00f3ff" stroke-width="2"/><polygon points="50,18 42,22 50,26" fill="#ff4757"/><polygon points="50,26 42,30 50,34" fill="#ff4757"/><rect x="24" y="26" width="16" height="16" rx="4" transform="rotate(-18 32 34)" fill="#2ed573" stroke="#fff" stroke-width="2"/></svg>';
  ICONS['flappy.html'] = '<svg class="svg-ico" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#38bdf8"/><rect x="38" y="6" width="14" height="18" fill="#22c55e" stroke="#15803d" stroke-width="2"/><rect x="38" y="40" width="14" height="18" fill="#22c55e" stroke="#15803d" stroke-width="2"/><ellipse cx="24" cy="31" rx="11" ry="9" fill="#facc15" stroke="#1e293b" stroke-width="2"/><circle cx="28" cy="28" r="3" fill="#fff"/><circle cx="29" cy="28" r="1.5" fill="#000"/><polygon points="34,30 42,32 34,35" fill="#f97316"/></svg>';
  ICONS['corners.html'] = '<svg class="svg-ico" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#b58863"/><circle cx="19" cy="45" r="7" fill="#10ac84" stroke="#fff" stroke-width="1.8"/><circle cx="33" cy="45" r="7" fill="#10ac84" stroke="#fff" stroke-width="1.8"/><circle cx="19" cy="31" r="7" fill="#10ac84" stroke="#fff" stroke-width="1.8"/><circle cx="45" cy="19" r="7" fill="#ff4757" stroke="#fff" stroke-width="1.8"/><path d="M26 38 L38 26 M32 26 L38 26 L38 32" stroke="#ffd700" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';

  if (GAMES.length === 16) {
    GAMES.push(
      { f: 'checkers.html', n: 'Шашки', v: () => gMax(['winsCheckers']), t: v => v !== 0 ? 'Побед: ' + v : 'Бот и на двоих' },
      { f: 'wallkickers.html', n: 'Прыгун по стенам', v: () => gMax(['bestWall']), t: v => v !== 0 ? 'Рекорд: ' + v + ' м' : 'Прыжки по стенам' },
      { f: 'flappy.html', n: 'Птичий полёт', v: () => gMax(['bestFlappy']), t: v => v !== 0 ? 'Рекорд: ' + v : 'Полёт между труб' },
      { f: 'corners.html', n: 'Уголки', v: () => gMax(['winsCorners']), t: v => v !== 0 ? 'Побед: ' + v : 'Займи угол врага' }
    );
  }

  const absAch = ACHS.find(a => a.id === 'g5');
  if (absAch) { absAch.d = 'Рекорды во всех 20 играх!'; absAch.c = 1500; }

  const EXTRA_RULES = [
    [16, 'Шашки', Array.of(3, 10, 20, 35), 'побед'],
    [17, 'Прыгун по стенам', Array.of(40, 100, 200, 350), 'м'],
    [18, 'Птичий полёт', Array.of(10, 25, 50, 100), 'труб'],
    [19, 'Уголки', Array.of(3, 10, 20, 35), 'побед']
  ];
  EXTRA_RULES.forEach(([gi, nm, arr, unit]) => arr.forEach((val, idx) => {
    const aid = 'hr20_' + gi + '_' + idx;
    if (!ACHS.some(a => a.id === aid)) {
      ACHS.push({ id: aid, t: nm + ' • Ранг ' + (idx + 1), d: 'Набери ' + val + ' ' + unit, c: 130 + idx * 95, x: 45, ok: () => { let cur = GAMES[gi].v(); return cur !== 0 && Math.max(cur, val) === cur; } });
    }
  }));

  ACHS.forEach(a => {
    if (a.id.endsWith('_0')) a.x = 45;
    else if (a.id.endsWith('_1')) a.x = 95;
    else if (a.id.endsWith('_2')) a.x = 165;
    else if (a.id.endsWith('_3')) a.x = 260;
    else a.x = Math.min(250, Math.round(a.x * 0.45));
  });

  const STEP_XP = 450;
  function calcTotalXP() {
    let xp = (parseInt(localStorage.getItem('portalBonusXP')) || 0) + (parseInt(localStorage.getItem('seasonPlaysCount')) || 0) * 15;
    GAMES.forEach((g, idx) => { let v = g.v(); if (v !== 0) xp += (idx === 1 || idx === 3) ? 60 : (20 + Math.min(140, Math.floor(v / 25))); });
    return xp;
  }

  if (localStorage.getItem('portalSeasonKey') && localStorage.getItem('portalSeasonKey') !== seasonKey) {
    localStorage.setItem('claimedBP', '[]');
    localStorage.setItem('seasonPlaysCount', '0');
    localStorage.setItem('seasonBaseXP', String(calcTotalXP()));
  }
  localStorage.setItem('portalSeasonKey', seasonKey);

  const getSeasonXP = () => Math.max(0, calcTotalXP() - (parseInt(localStorage.getItem('seasonBaseXP')) || 0));
  const getSeasonLvl = () => Math.min(40, Math.floor(getSeasonXP() / STEP_XP) + 1);

  BP.length = 0;
  const REWARDS = {
    2:  { t: 'Титул: ' + CUR_SEASON.t1, d: 'Сезонный титул (' + CUR_SEASON.short + ')', badge: CUR_SEASON.t1 },
    4:  { t: 'Аватар: ' + CUR_SEASON.a1, d: 'Сезонный аватар (' + CUR_SEASON.short + ')', avatar: CUR_SEASON.a1 },
    6:  { t: 'Рамка: ' + CUR_F[1], d: 'Эксклюзивная рамка (' + CUR_SEASON.short + ')', frame: CUR_F[0] },
    10: { t: 'Титул: ' + CUR_SEASON.t2, d: 'Редкий титул (' + CUR_SEASON.short + ')', badge: CUR_SEASON.t2 },
    14: { t: 'Аватар: ' + CUR_SEASON.a2, d: 'Редкий аватар (' + CUR_SEASON.short + ')', avatar: CUR_SEASON.a2 },
    18: { t: 'Рамка: ' + CUR_F[4], d: 'Редкая рамка (' + CUR_SEASON.short + ')', frame: CUR_F[3] },
    22: { t: 'Титул: ' + CUR_SEASON.t3, d: 'Эпический титул (' + CUR_SEASON.short + ')', badge: CUR_SEASON.t3 },
    26: { t: 'Аватар: ' + CUR_SEASON.a3, d: 'Эпический аватар (' + CUR_SEASON.short + ')', avatar: CUR_SEASON.a3 },
    30: { t: 'Рамка: ' + CUR_F[7], d: 'Легендарная рамка (' + CUR_SEASON.short + ')', frame: CUR_F[6] },
    34: { t: 'Аватар: ' + CUR_SEASON.a4, d: 'Мифический аватар (' + CUR_SEASON.short + ')', avatar: CUR_SEASON.a4 },
    37: { t: 'Главный титул: ' + CUR_SEASON.t4, d: 'Высший титул месяца!', badge: CUR_SEASON.t4 },
    40: { t: 'Стиль: ' + CUR_SEASON.skinName, d: 'Эксклюзивная тема месяца!', skin: CUR_SEASON.skin }
  };

  for (let i = 1; i !== 41; i++) {
    if (REWARDS[i]) BP.push(Object.assign({ l: i }, REWARDS[i]));
    else { const c = 120 + Math.floor(i / 5) * 60; BP.push({ l: i, t: 'Казна уровня ' + i, d: '+' + c + ' 🪙', c }); }
  }
  function syncRewards() {
    const cl = JSON.parse(localStorage.getItem('claimedBP') || '[]');
    const ua = JSON.parse(localStorage.getItem('unlockedAvatars') || '["🎮","🦊","🦁","🐱"]');
    const uf = JSON.parse(localStorage.getItem('unlockedFrames') || '["f0"]');
    const ut = JSON.parse(localStorage.getItem('unlockedTitles') || '["Новичок"]');
    const os = JSON.parse(localStorage.getItem('ownedSkins') || '["","theme-sakura"]');
    const curA = localStorage.getItem('portalAvatar') || '🎮', curT = localStorage.getItem('portalTitle') || 'Новичок';
    if (!ua.includes(curA)) ua.push(curA);
    if (!ut.includes('Новичок')) ut.push('Новичок');
    if (!ut.includes(curT)) ut.push(curT);

    BP.forEach(r => {
      if (!cl.includes(r.l)) return;
      if (r.avatar && !ua.includes(r.avatar)) ua.push(r.avatar);
      if (r.frame && !uf.includes(r.frame)) uf.push(r.frame);
      if (r.badge && !ut.includes(r.badge)) ut.push(r.badge);
      if (r.skin && !os.includes(r.skin)) os.push(r.skin);
    });
    localStorage.setItem('unlockedAvatars', JSON.stringify(ua));
    localStorage.setItem('unlockedFrames', JSON.stringify(uf));
    localStorage.setItem('unlockedTitles', JSON.stringify(ut));
    localStorage.setItem('ownedSkins', JSON.stringify(os));
    return { ua, uf, ut, os };
  }

  const css = document.createElement('style');
  css.innerHTML = [
    '.pill { position: relative !important; z-index: 999 !important; cursor: pointer !important; }',
    '.modal { max-height: 86vh !important; margin: auto !important; }',
    '.cat-bar { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; max-width: 820px; width: 100%; margin-bottom: 12px; }',
    '.cat-btn { padding: 6px 11px; border-radius: 11px; border: 1.5px solid var(--brd); background: var(--card); color: var(--txt); font-size: 12px; font-weight: 800; cursor: pointer; }',
    '.cat-btn.active { background: var(--accent); color: #fff; border-color: var(--accent); }',
    '.g-card { position: relative !important; }',
    '.fav-star { position: absolute; top: 7px; right: 8px; font-size: 16px; z-index: 5; cursor: pointer; opacity: 0.45; }',
    '.fav-star.on { opacity: 1; filter: drop-shadow(0 0 4px #ffd700); }',
    '.g-medal { position: absolute; top: 7px; left: 8px; font-size: 15px; z-index: 5; pointer-events: none; }',
    '.top-chip { display: inline-flex; align-items: center; gap: 4px; background: rgba(255,159,28,0.2); border: 1.5px solid #ff9f1c; color: inherit; padding: 4px 9px; border-radius: 12px; font-size: 12px; font-weight: 900; cursor: pointer; position: relative; }',
    '.top-dot { position: absolute; top: -3px; right: -3px; width: 9px; height: 9px; border-radius: 50%; background: #ff4757; border: 1.5px solid #fff; display: none; }',
    '.top-dot.show { display: block; }',
    '.d-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; }',
    '.d-card { background: rgba(128,128,128,0.12); border: 1.5px solid rgba(128,128,128,0.25); border-radius: 11px; padding: 8px 6px; text-align: center; }',
    '.d-card.day7 { grid-column: span 3; background: linear-gradient(135deg, rgba(255,215,0,0.18), rgba(255,71,87,0.18)); border-color: #ffd700; }',
    '.d-card.done { opacity: 0.55; border-color: #10ac84; }',
    '.d-card.active { border-color: #ff9f1c; box-shadow: 0 0 12px rgba(255,159,28,0.45); }',
    '.prof-head { display: flex; align-items: center; gap: 12px; background: rgba(128,128,128,0.12); padding: 12px; border-radius: 12px; }',
    '.prof-ava { width: 54px; height: 54px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 30px; background: var(--accent); flex-shrink: 0; }',
    '.nick-inp { width: 100%; padding: 6px 8px; border-radius: 8px; border: 1px solid var(--brd); background: var(--card); color: var(--txt); font-weight: 800; font-size: 14px; }',
    '.chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }',
    '.chip { padding: 5px 9px; border-radius: 8px; border: 1px solid var(--brd); background: rgba(128,128,128,0.14); font-size: 12px; font-weight: bold; cursor: pointer; }',
    '.chip.active { background: #10ac84; color: #fff; border-color: #10ac84; }',
    '.stat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }',
    '.stat-box { background: rgba(128,128,128,0.12); padding: 8px; border-radius: 9px; text-align: center; }',
    '.save-box { width: 100%; height: 54px; font-size: 11px; border-radius: 8px; border: 1px solid var(--brd); background: rgba(0,0,0,0.08); color: inherit; padding: 6px; resize: none; }',
    '.chest-shake { animation: cShk 0.45s ease infinite; display: inline-block; font-size: 52px; }',
    '@keyframes cShk { 0%,100% { transform: rotate(0deg); } 25% { transform: rotate(-12deg) scale(1.1); } 75% { transform: rotate(12deg) scale(1.1); } }'
  ].join('\n');
  document.head.appendChild(css);

  let activeCat = 'all', achTab = 'all';
  const gridEl = document.getElementById('games-grid') || document.querySelector('.games-grid, .grid');
  const catBar = document.createElement('div');
  catBar.className = 'cat-bar';
  if (gridEl) gridEl.parentNode.insertBefore(catBar, gridEl);

  function renderCatBar() {
    catBar.innerHTML = '';
    [['all', 'Все (20)'], ['fav', '⭐ Избранное'], ['board', '♟️ Настольные'], ['arcade', '🕹️ Аркады'], ['puzzle', '🧩 Головоломки']].forEach(([cid, label]) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'cat-btn' + (activeCat === cid ? ' active' : '');
      b.innerText = label; b.onclick = () => { activeCat = cid; renderCatBar(); window.renderGrid(); };
      catBar.appendChild(b);
    });
  }

  const origRenderGrid = window.renderGrid;
  window.renderGrid = function() {
    origRenderGrid();
    if (!gridEl) return;
    const favs = JSON.parse(localStorage.getItem('portalFavGames') || '[]');
    const cards = Array.from(gridEl.children);

    cards.forEach((card, idx) => {
      if (!card.classList.contains('g-card') && card.tagName !== 'A') return;
      const g = GAMES[card.dataset.idx !== undefined ? Number(card.dataset.idx) : idx];
      if (!g) return;
      const isFav = favs.includes(g.f);
      card.dataset.fav = isFav ? '1' : '0'; card.dataset.idx = String(idx);

      const star = document.createElement('span');
      star.className = 'fav-star' + (isFav ? ' on' : ''); star.innerText = isFav ? '⭐' : '☆';
      star.onclick = e => {
        e.preventDefault(); e.stopPropagation();
        const cur = JSON.parse(localStorage.getItem('portalFavGames') || '[]');
        const pos = cur.indexOf(g.f);
        if (pos === -1) cur.push(g.f); else cur.splice(pos, 1);
        localStorage.setItem('portalFavGames', JSON.stringify(cur));
        window.renderGrid();
      };
      card.appendChild(star);

      let done = 0;
      for (let r = 0; r !== 4; r++) {
        const a = ACHS.find(x => x.id === 'hr_' + idx + '_' + r || x.id === 'hr20_' + idx + '_' + r);
        if (a && a.ok()) done++;
      }
      if (done > 0) {
        const mEl = document.createElement('span'); mEl.className = 'g-medal'; mEl.innerText = ['','🥉','🥈','🥇','🏆'][done];
        card.appendChild(mEl);
      }
      card.style.display = (activeCat === 'all' || (activeCat === 'fav' && isFav) || CATS[g.f] === activeCat) ? '' : 'none';
    });

    cards.sort((a, b) => (b.dataset.fav - a.dataset.fav) || (a.dataset.idx - b.dataset.idx)).forEach(c => gridEl.appendChild(c));
  };
  function getTodayQuests() {
    const todayKey = now.getFullYear() + '-' + (now.getMonth() + 1) + '-' + now.getDate();
    const daily = JSON.parse(localStorage.getItem('portalDaily_' + todayKey) || '{"total":0,"games":{}}');
    const claimedQ = JSON.parse(localStorage.getItem('claimedDaily_' + todayKey) || '[]');
    const gameOfDay = GAMES[(now.getDate() + now.getMonth() * 31) % GAMES.length];
    return { todayKey, claimedQ, list: [
      { id: 'dq1', t: 'Разминка дня', d: 'Сыграй 3 партии в любые игры', cur: Math.min(3, daily.total || 0), req: 3, xp: 150, c: 80 },
      { id: 'dq2', t: 'Игра дня: ' + gameOfDay.n, d: 'Сыграй 2 партии в «' + gameOfDay.n + '»', cur: Math.min(2, (daily.games && daily.games[gameOfDay.f]) || 0), req: 2, xp: 200, c: 110 },
      { id: 'dq3', t: 'Марафонец портала', d: 'Сыграй 6 партий за сегодня', cur: Math.min(6, daily.total || 0), req: 6, xp: 220, c: 140 }
    ]};
  }

  window.updateUI = function() {
    const pill = document.querySelector('.pill');
    if (pill) {
      const ava = localStorage.getItem('portalAvatar') || '🎮', nick = localStorage.getItem('portalNick') || 'Игрок', title = localStorage.getItem('portalTitle') || 'Новичок';
      pill.innerHTML = '<span>' + ava + '</span> <b>' + nick + '</b> • 🪙 <span id="coins">' + getC() + '</span> | <span id="badge">' + title + '</span>';
    }
    const xp = getSeasonXP(), lvl = getSeasonLvl(), cur = xp % STEP_XP;
    document.getElementById('bp-lvl').innerText = 'УР. ' + lvl;
    document.getElementById('bp-fill').style.width = (lvl === 40 ? 100 : Math.round((cur / STEP_XP) * 100)) + '%';
    document.getElementById('bp-xp').innerText = lvl === 40 ? 'MAX' : (cur + ' / ' + STEP_XP + ' XP');

    const cA = JSON.parse(localStorage.getItem('claimedAch') || '[]');
    document.getElementById('ach-dot').classList.toggle('show', ACHS.some(a => a.ok() && !cA.includes(a.id)));
    const cB = JSON.parse(localStorage.getItem('claimedBP') || '[]'), { claimedQ, list } = getTodayQuests();
    document.getElementById('bp-dot').classList.toggle('show', BP.some(r => lvl >= r.l && !cB.includes(r.l)) || list.some(q => q.cur >= q.req && !claimedQ.includes(q.id)));
  };

  window.openBP = function() {
    const bpHead = document.querySelector('#m-bp h2');
    if (bpHead) bpHead.innerHTML = '🎟️ ' + CUR_SEASON.name + ' <span style="font-size:11px;opacity:0.8;">(' + daysLeft + ' дн.)</span>';
    const l = document.getElementById('l-bp'), lvl = getSeasonLvl(), cl = JSON.parse(localStorage.getItem('claimedBP') || '[]'), { todayKey, claimedQ, list } = getTodayQuests();
    l.innerHTML = '';

    list.forEach(q => {
      const done = claimedQ.includes(q.id), ready = q.cur >= q.req && !done;
      const row = document.createElement('div'); row.className = 'item'; row.style.borderLeft = '3px solid #10ac84';
      row.innerHTML = '<div><div class="i-t">' + q.t + ' (' + q.cur + '/' + q.req + ')</div><div class="i-d">' + q.d + ' • +' + q.xp + ' XP, +' + q.c + ' 🪙</div></div>';
      const b = document.createElement('button'); b.className = 'act-btn' + (done ? ' eq' : '');
      b.innerText = done ? 'Выполнено ✓' : (ready ? 'Забрать!' : q.cur + '/' + q.req); b.disabled = !ready;
      b.onclick = () => { if (b.disabled) return; b.disabled = true; claimedQ.push(q.id); localStorage.setItem('claimedDaily_' + todayKey, JSON.stringify(claimedQ)); localStorage.setItem('portalBonusXP', String((parseInt(localStorage.getItem('portalBonusXP')) || 0) + q.xp)); addC(q.c); updateUI(); openBP(); };
      row.appendChild(b); l.appendChild(row);
    });

    BP.forEach(r => {
      const canClaim = (lvl >= r.l) && !cl.includes(r.l), done = cl.includes(r.l);
      const row = document.createElement('div'); row.className = 'item';
      row.innerHTML = '<div><div class="i-t">Ур. ' + r.l + ' • ' + r.t + '</div><div class="i-d">' + r.d + '</div></div>';
      const b = document.createElement('button'); b.className = 'act-btn' + (done ? ' eq' : '');
      b.innerText = done ? 'Получено ✓' : (canClaim ? 'Забрать' : 'Ур. ' + r.l); b.disabled = !canClaim;
      b.onclick = () => { if (b.disabled) return; b.disabled = true; cl.push(r.l); localStorage.setItem('claimedBP', JSON.stringify(cl)); if (r.c) addC(r.c); if (r.badge) localStorage.setItem('portalTitle', r.badge); if (r.avatar) localStorage.setItem('portalAvatar', r.avatar); if (r.frame) localStorage.setItem('portalFrame', r.frame); syncRewards(); updateUI(); openBP(); };
      row.appendChild(b); l.appendChild(row);
    });
    document.getElementById('m-bp').classList.add('open');
  };

  window.openAch = function() {
    const l = document.getElementById('l-ach'), cl = JSON.parse(localStorage.getItem('claimedAch') || '[]');
    l.innerHTML = '';
    const readyCnt = ACHS.filter(a => a.ok() && !cl.includes(a.id)).length;
    const tabs = document.createElement('div'); tabs.style.cssText = 'display:flex;gap:6px;margin-bottom:6px;';
    [['all', 'Все (' + ACHS.length + ')'], ['ready', 'Забрать (' + readyCnt + ')'], ['active', 'В пути'], ['done', 'Получено']].forEach(([fid, label]) => {
      const tb = document.createElement('button'); tb.className = 'act-btn' + (achTab === fid ? '' : ' eq'); tb.style.cssText = 'flex:1;padding:6px 4px;font-size:11px;' + (achTab === fid ? 'opacity:1;' : 'opacity:0.7;');
      tb.innerText = label; tb.onclick = () => { achTab = fid; openAch(); }; tabs.appendChild(tb);
    });
    l.appendChild(tabs);

    ACHS.filter(a => { const done = cl.includes(a.id), ready = a.ok() && !done; return achTab === 'ready' ? ready : (achTab === 'active' ? (!a.ok() && !done) : (achTab === 'done' ? done : true)); }).forEach(a => {
      const canClaim = a.ok() && !cl.includes(a.id), done = cl.includes(a.id);
      const row = document.createElement('div'); row.className = 'item';
      row.innerHTML = '<div><div class="i-t">' + a.t + '</div><div class="i-d">' + a.d + ' (+' + a.c + ' 🪙, +' + a.x + ' XP)</div></div>';
      const b = document.createElement('button'); b.className = 'act-btn' + (done ? ' eq' : '');
      b.innerText = done ? 'Получено ✓' : (canClaim ? 'Забрать!' : 'В пути'); b.disabled = !canClaim;
      b.onclick = () => { if (b.disabled) return; b.disabled = true; cl.push(a.id); localStorage.setItem('claimedAch', JSON.stringify(cl)); localStorage.setItem('portalBonusXP', String((parseInt(localStorage.getItem('portalBonusXP')) || 0) + a.x)); addC(a.c); openAch(); };
      row.appendChild(b); l.appendChild(row);
    });
    document.getElementById('m-ach').classList.add('open');
  };
  function makeModal(id, title) {
    const m = document.createElement('div'); m.className = 'modal-bg'; m.id = id;
    m.innerHTML = '<div class="modal"><div class="modal-head"><h2>' + title + '</h2><button class="close-x" onclick="closeM()">✕</button></div><div class="modal-body" id="l-' + id.slice(2) + '"></div></div>';
    m.onclick = e => { if (e.target === m) closeM(); }; document.body.appendChild(m);
  }
  makeModal('m-prof', '👤 Профиль игрока'); makeModal('m-daily', '🔥 Ежедневный вход'); makeModal('m-chest', '🎁 Сундук удачи');

  function openProfile() {
    const { ua, uf, ut, os } = syncRewards(), l = document.getElementById('l-prof');
    const ava = localStorage.getItem('portalAvatar') || '🎮', frameId = localStorage.getItem('portalFrame') || 'f0', frameObj = FRAMES.find(f => f.id === frameId) || FRAMES[0];
    const nick = localStorage.getItem('portalNick') || 'Игрок', curTitle = localStorage.getItem('portalTitle') || 'Новичок';
    const playStats = JSON.parse(localStorage.getItem('portalPlayCounts') || '{}'), totalGames = Object.values(playStats).reduce((a, b) => a + b, 0);
    let favName = 'Пока нет', maxPlays = 0; GAMES.forEach(g => { if ((playStats[g.f] || 0) > maxPlays) { maxPlays = playStats[g.f]; favName = g.n; } });

    l.innerHTML = [
      '<div class="prof-head"><div class="prof-ava" style="border:' + frameObj.css + '">' + ava + '</div><div style="flex:1;"><div style="font-size:11px;opacity:0.75;margin-bottom:3px;">Никнейм игрока</div><input class="nick-inp" id="p-nick" maxlength="16" value="' + nick + '"></div></div>',
      '<div><div class="i-t">🖼️ Аватар</div><div class="chips" id="p-avas"></div></div>',
      '<div><div class="i-t">✨ Рамка профиля</div><div class="chips" id="p-frames"></div></div>',
      '<div><div class="i-t">👑 Гардероб титулов</div><div class="chips" id="p-titles"></div></div>',
      '<div class="stat-grid"><div class="stat-box"><b>' + totalGames + '</b><div style="font-size:10px;opacity:0.75;">Сыграно партий</div></div><div class="stat-box"><b>' + favName + '</b><div style="font-size:10px;opacity:0.75;">Любимая игра</div></div><div class="stat-box"><b>' + ACHS.filter(a => a.ok()).length + ' / ' + ACHS.length + '</b><div style="font-size:10px;opacity:0.75;">Ачивок открыто</div></div><div class="stat-box"><b>' + os.length + '</b><div style="font-size:10px;opacity:0.75;">Стилей собрано</div></div></div>',
      '<div><textarea class="save-box" id="save-code" placeholder="Код переноса сохранений..."></textarea><div style="display:flex;gap:6px;margin-top:6px;"><button class="act-btn" style="flex:1;" id="btn-exp">📤 Экспорт</button><button class="act-btn buy" style="flex:1;" id="btn-imp">📥 Импорт</button></div></div>'
    ].join('');

    document.getElementById('p-nick').onchange = e => { localStorage.setItem('portalNick', e.target.value.trim() || 'Игрок'); updateUI(); };
    ua.forEach(em => { const c = document.createElement('div'); c.className = 'chip' + (em === ava ? ' active' : ''); c.innerText = em; c.onclick = () => { localStorage.setItem('portalAvatar', em); updateUI(); openProfile(); }; document.getElementById('p-avas').appendChild(c); });
    FRAMES.forEach(fr => { const ok = uf.includes(fr.id), c = document.createElement('div'); c.className = 'chip' + (fr.id === frameId ? ' active' : ''); c.innerText = ok ? fr.name : '🔒 ' + fr.name; if (ok) c.onclick = () => { localStorage.setItem('portalFrame', fr.id); openProfile(); }; document.getElementById('p-frames').appendChild(c); });
    ut.forEach(tt => { const c = document.createElement('div'); c.className = 'chip' + (tt === curTitle ? ' active' : ''); c.innerText = tt; c.onclick = () => { localStorage.setItem('portalTitle', tt); updateUI(); openProfile(); }; document.getElementById('p-titles').appendChild(c); });

    document.getElementById('btn-exp').onclick = () => { document.getElementById('save-code').value = btoa(unescape(encodeURIComponent(JSON.stringify(localStorage)))); alert('Код скопирован!'); };
    document.getElementById('btn-imp').onclick = () => { try { const data = JSON.parse(decodeURIComponent(escape(atob(document.getElementById('save-code').value.trim())))); Object.keys(data).forEach(k => localStorage.setItem(k, data[k])); location.reload(); } catch (e) { alert('Неверный код!'); } };
    document.getElementById('m-prof').classList.add('open');
  }

  const DAILY_REW = [
    { day: 1, c: 100, xp: 50, ico: '🪙', label: '+100 🪙 • +50 XP' },
    { day: 2, c: 150, xp: 80, ico: '💰', label: '+150 🪙 • +80 XP' },
    { day: 3, c: 220, xp: 120, ico: '⚡', label: '+220 🪙 • +120 XP' },
    { day: 4, c: 300, xp: 160, ico: '💎', label: '+300 🪙 • +160 XP' },
    { day: 5, c: 400, xp: 210, ico: '🎁', label: '+400 🪙 • +210 XP' },
    { day: 6, c: 550, xp: 280, ico: '👑', label: '+550 🪙 • +280 XP' },
    { day: 7, c: 1000, xp: 500, ico: '🔥', label: '+1000 🪙 • +500 XP + 🔥', ava: '🔥' }
  ];

  function getStreak() {
    const today = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
    let last = parseInt(localStorage.getItem('dailyLastClaimDay')) || 0, st = parseInt(localStorage.getItem('dailyStreakCount')) || 0;
    if (last > 0 && (today - last) > 1) { st = 0; localStorage.setItem('dailyStreakCount', '0'); }
    const claimed = (last === today), step = claimed ? ((st - 1) % 7) + 1 : (st % 7) + 1;
    return { today, st, claimed, step };
  }

  function openDaily() {
    const { today, st, claimed, step } = getStreak(), l = document.getElementById('l-daily');
    l.innerHTML = '<div style="font-size:12px;text-align:center;margin-bottom:8px;">Серия: <b>' + st + ' дн.</b> (пропуск 1 дня сбрасывает серию)</div><div class="d-grid" id="d-grid"></div>';
    DAILY_REW.forEach(it => {
      const done = claimed ? (it.day <= step) : (it.day < step), active = (!claimed && it.day === step);
      const c = document.createElement('div'); c.className = 'd-card' + (it.day === 7 ? ' day7' : '') + (done ? ' done' : '') + (active ? ' active' : '');
      c.innerHTML = '<div style="font-size:10px;">День ' + it.day + '</div><div style="font-size:20px;">' + it.ico + '</div><div style="font-size:10px;font-weight:800;">' + it.label + '</div>';
      document.getElementById('d-grid').appendChild(c);
    });
    const b = document.createElement('button'); b.className = 'act-btn' + (claimed ? ' eq' : ''); b.style.cssText = 'width:100%;margin-top:8px;padding:10px;';
    b.innerText = claimed ? 'Награда получена ✓' : ('Забрать День ' + step + '!'); b.disabled = claimed;
    b.onclick = () => {
      if (b.disabled) return; b.disabled = true;
      const r = DAILY_REW[step - 1];
      localStorage.setItem('dailyLastClaimDay', String(today)); localStorage.setItem('dailyStreakCount', String(st + 1));
      localStorage.setItem('portalBonusXP', String((parseInt(localStorage.getItem('portalBonusXP')) || 0) + r.xp));
      if (r.ava) { const ua = JSON.parse(localStorage.getItem('unlockedAvatars') || '[]'); if (!ua.includes(r.ava)) { ua.push(r.ava); localStorage.setItem('unlockedAvatars', JSON.stringify(ua)); } }
      addC(r.c); refreshChips(); updateUI(); openDaily();
    };
    l.appendChild(b); document.getElementById('m-daily').classList.add('open');
  }
  function openChest() {
    const l = document.getElementById('l-chest'), bEnd = parseInt(localStorage.getItem('portalBoostUntil')) || 0;
    l.innerHTML = '<div style="text-align:center;padding:14px;background:rgba(128,128,128,0.12);border-radius:14px;"><div id="ch-i" style="font-size:52px;">🎁</div><div id="ch-t" style="font-weight:900;margin-top:6px;">Открой сундук удачи!</div>' + (bEnd > Date.now() ? '<div style="font-size:11px;color:#10ac84;">⚡ Бустер ×2 XP активен</div>' : '') + '</div><button class="act-btn buy" id="ch-go" style="width:100%;margin-top:8px;padding:10px;">Открыть за 500 🪙</button>';
    document.getElementById('ch-go').onclick = function() {
      if (getC() < 500) { alert('Нужно 500 🪙!'); return; }
      this.disabled = true; addC(-500);
      const ico = document.getElementById('ch-i'), txt = document.getElementById('ch-t');
      ico.className = 'chest-shake';
      setTimeout(() => {
        ico.className = '';
        const pool = [
          { t: 'ava', v: '🦄', n: 'Аватар Единорог 🦄' }, { t: 'ava', v: '🐲', n: 'Аватар Дракон 🐲' },
          { t: 'ava', v: '🥷', n: 'Аватар Ниндзя 🥷' }, { t: 'ava', v: '🧛', n: 'Аватар Вампир 🧛' },
          { t: 'frame', v: 'f5', n: 'Рамка Рубин ♦️' }, { t: 'boost', v: 3600000, n: 'Бустер ⚡ ×2 XP на 1 час!' },
          { t: 'xp', v: 350, n: '+350 XP ⭐' }, { t: 'coins', v: 1200, n: 'Джекпот +1200 🪙!' }
        ];
        const p = pool[Math.floor(Math.random() * pool.length)];
        if (p.t === 'ava') { const ua = JSON.parse(localStorage.getItem('unlockedAvatars') || '[]'); if (!ua.includes(p.v)) { ua.push(p.v); localStorage.setItem('unlockedAvatars', JSON.stringify(ua)); localStorage.setItem('portalAvatar', p.v); } else addC(350); ico.innerText = p.v; }
        else if (p.t === 'frame') { const uf = JSON.parse(localStorage.getItem('unlockedFrames') || '[]'); if (!uf.includes('f5')) { uf.push('f5'); localStorage.setItem('unlockedFrames', JSON.stringify(uf)); localStorage.setItem('portalFrame', 'f5'); } else addC(400); ico.innerText = '♦️'; }
        else if (p.t === 'boost') { localStorage.setItem('portalBoostUntil', String(Math.max(Date.now(), bEnd) + p.v)); ico.innerText = '⚡'; }
        else if (p.t === 'xp') { localStorage.setItem('portalBonusXP', String((parseInt(localStorage.getItem('portalBonusXP')) || 0) + p.v)); ico.innerText = '⭐'; }
        else { addC(p.v); ico.innerText = '💰'; }
        txt.innerText = 'Выпало: ' + p.n; updateUI(); this.disabled = false;
      }, 600);
    };
    document.getElementById('m-chest').classList.add('open');
  }

  const topBar = document.querySelector('.top-bar') || document.querySelector('.pill')?.parentElement;
  const stBtn = document.createElement('button'); stBtn.className = 'top-chip'; stBtn.innerHTML = '🔥 <span id="st-c">0</span><span class="top-dot" id="st-d"></span>'; stBtn.onclick = openDaily;
  const chBtn = document.createElement('button'); chBtn.className = 'top-chip'; chBtn.innerHTML = '🎁 Сундук'; chBtn.onclick = openChest;
  if (topBar) { topBar.appendChild(stBtn); topBar.appendChild(chBtn); }

  const shopBtn = document.getElementById('shop-btn');
  if (shopBtn && shopBtn.parentElement) {
    const rnd = document.createElement('button'); rnd.className = shopBtn.className; rnd.innerHTML = '🎲 Случайная';
    rnd.onclick = () => { const g = GAMES[Math.floor(Math.random() * GAMES.length)]; if (g) location.href = g.f; };
    shopBtn.parentElement.appendChild(rnd);
  }

  function refreshChips() {
    const s = getStreak();
    document.getElementById('st-c').innerText = s.st + ' дн.';
    document.getElementById('st-d').classList.toggle('show', !s.claimed);
  }

  const origShop = window.openShop;
  window.openShop = function() {
    const { os } = syncRewards();
    MONTHLY_PACKS.forEach(mp => { if (os.includes(mp.skin) && !SKINS.some(x => x.id === mp.skin)) SKINS.push({ id: mp.skin, n: mp.skinName + ' (Сезон)', p: 0, bg: '', c: '', a: '', tx: '', b: '', ic: ['❄️','✨','👑','🏆'] }); });
    origShop();
  };

  document.addEventListener('pointerdown', e => { if (e.target.closest('.pill')) { e.preventDefault(); e.stopImmediatePropagation(); openProfile(); } }, true);
  const sub = document.querySelector('.sub'); if (sub) sub.innerText = '20 офлайн-игр в твоём кармане • Работает без интернета';
  const achH2 = document.querySelector('#m-ach h2'); if (achH2) achH2.innerText = '🏆 Достижения (' + ACHS.length + ')';

  document.getElementById('bp-btn').onclick = window.openBP;
  document.getElementById('bp-bar').onclick = window.openBP;
  document.getElementById('ach-btn').onclick = window.openAch;

  syncRewards(); renderCatBar(); refreshChips(); window.renderGrid(); updateUI();
  if (!getStreak().claimed) setTimeout(openDaily, 600);
})();
(function() {
  const cleanCss = document.createElement('style');
  cleanCss.innerHTML = [
    '.top-bar { display: flex !important; flex-wrap: wrap !important; align-items: center !important; justify-content: center !important; gap: 8px !important; width: 100% !important; max-width: 820px !important; margin: 0 auto 12px !important; }',
    '.top-bar .fav-star, .top-bar .g-medal, button .fav-star, button .g-medal { display: none !important; }',
    '.top-bar > div { display: flex !important; flex-wrap: wrap !important; align-items: center !important; justify-content: center !important; gap: 6px !important; }',
    '.top-chip { padding: 6px 11px !important; font-size: 12px !important; white-space: nowrap !important; }',
    '.g-card { padding-top: 26px !important; }'
  ].join('\n');
  document.head.appendChild(cleanCss);

  document.querySelectorAll('.top-bar .fav-star, .top-bar .g-medal, button .fav-star, button .g-medal').forEach(el => el.remove());
})();
(function() {
  const prevRender = window.renderGrid;
  window.renderGrid = function() {
    prevRender();
    const grid = document.getElementById('games-grid') || document.querySelector('.games-grid, .grid');
    if (!grid) return;

    const favs = JSON.parse(localStorage.getItem('portalFavGames') || '[]');
    const favTab = Array.from(document.querySelectorAll('.cat-btn')).find(b => b.innerText.includes('Избранное'));
    if (favTab) favTab.innerText = '⭐ Избранное (' + favs.length + ')';

    const oldEmpty = grid.querySelector('.fav-empty');
    if (oldEmpty) oldEmpty.remove();

    let visibleCount = 0;
    Array.from(grid.children).forEach(card => {
      if (card.style.display !== 'none') visibleCount++;
      card.querySelectorAll('.fav-star, .g-medal, .fav-btn').forEach(el => el.remove());

      const link = card.getAttribute('href') || card.querySelector('a')?.getAttribute('href') || '';
      const file = link.split('/').pop();
      const g = GAMES.find(item => item.f === file);
      if (!g) return;

      const isFav = favs.includes(g.f);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'fav-btn' + (isFav ? ' on' : '');
      btn.innerText = isFav ? '⭐ В избранном' : '☆ В избранное';
      btn.onclick = e => {
        e.preventDefault();
        e.stopPropagation();
        const cur = JSON.parse(localStorage.getItem('portalFavGames') || '[]');
        const pos = cur.indexOf(g.f);
        if (pos === -1) cur.push(g.f); else cur.splice(pos, 1);
        localStorage.setItem('portalFavGames', JSON.stringify(cur));
        window.renderGrid();
      };
      card.appendChild(btn);
    });

    if (visibleCount === 0) {
      const msg = document.createElement('div');
      msg.className = 'fav-empty';
      msg.innerText = 'Пока нет избранных игр. Нажми «☆ В избранное» на любой карточке, чтобы закрепить её здесь!';
      grid.appendChild(msg);
    }
  };

  window.renderGrid();
})();
(function() {
  const s = document.createElement('style');
  s.innerHTML = [
    '.fav-btn { margin-top: 8px !important; padding: 5px 10px !important; border-radius: 9px !important; border: 1px solid rgba(255,255,255,0.22) !important; background: rgba(255,255,255,0.08) !important; color: inherit !important; font-size: 11px !important; font-weight: 800 !important; cursor: pointer !important; width: 88% !important; transition: 0.15s !important; box-shadow: none !important; }',
    '.fav-btn:hover { background: rgba(255,255,255,0.16) !important; }',
    '.fav-btn.on { background: rgba(255,215,0,0.22) !important; border-color: #ffd700 !important; color: #ffd700 !important; box-shadow: 0 0 10px rgba(255,215,0,0.25) !important; }'
  ].join('\n');
  document.head.appendChild(s);
})();
(function() {
  const profModal = document.getElementById('m-prof');
  if (!profModal) return;
  new MutationObserver(() => {
    profModal.querySelectorAll('#p-frames .chip').forEach(chip => {
      if (chip.innerText.includes('🔒')) chip.remove();
    });
  }).observe(profModal, { childList: true, subtree: true });
})();
