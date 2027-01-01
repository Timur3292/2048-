(function() {
  const MONTHS_RU = ['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];
  const now = new Date();
  const curMonth = now.getMonth();
  const seasonKey = now.getFullYear() + '-' + curMonth;
  const daysInMonth = new Date(now.getFullYear(), curMonth + 1, 0).getDate();
  const daysLeft = Math.max(1, daysInMonth - now.getDate() + 1);

  const MONTHLY_PACKS = [
    { name: 'Январь • Ледяной Трон 🧊', short: 'Янв', t1: 'Снежный Странник ❄️', t2: 'Ледяной Страж 🧊', t3: 'Повелитель Вьюги 🌨️', t4: 'Император Льда 👑', a1: '🐧', a2: '🐻‍❄️', a3: '🧊', a4: '☃️', f1: 'f1', f2: 'f3', f3: 'f4', skin: 'theme-m0', skinName: 'Январский Ледник 🧊' },
    { name: 'Февраль • Кибер-Шторм ⚡', short: 'Фев', t1: 'Искатель Искр ⚡', t2: 'Хакер Сети 💻', t3: 'Властелин Молний 🌩️', t4: 'Кибер-Титан 🦾', a1: '🤖', a2: '👾', a3: '🛸', a4: '⚡', f1: 'f3', f2: 'f2', f3: 'f4', skin: 'theme-m1', skinName: 'Февральский Шторм ⚡' },
    { name: 'Март • Пробуждение 🌷', short: 'Мар', t1: 'Весенний Гость 🌱', t2: 'Хранитель Рощи 🌿', t3: 'Повелитель Ветра 🦋', t4: 'Дух Природы 🌷', a1: '🦊', a2: '🦋', a3: '🐝', a4: '🌷', f1: 'f1', f2: 'f2', f3: 'f4', skin: 'theme-m2', skinName: 'Мартовский Первоцвет 🌷' },
    { name: 'Апрель • Звёздный Путь 🚀', short: 'Апр', t1: 'Кадет Орбиты 🛰️', t2: 'Пилот Звездолёта 🚀', t3: 'Звёздный Навигатор 🪐', t4: 'Покоритель Галактик 🌌', a1: '👽', a2: '🚀', a3: '🪐', a4: '☄️', f1: 'f3', f2: 'f2', f3: 'f4', skin: 'theme-m3', skinName: 'Апрельская Орбита 🪐' },
    { name: 'Май • Изумрудный Пик 🌿', short: 'Май', t1: 'Следопыт 🍀', t2: 'Мастер Клинка ⚔️', t3: 'Изумрудный Рыцарь 🛡️', t4: 'Легенда Майского Пика 💎', a1: '🐉', a2: '🦚', a3: '🐢', a4: '💎', f1: 'f1', f2: 'f2', f3: 'f4', skin: 'theme-m4', skinName: 'Майский Изумруд 🌿' },
    { name: 'Июнь • Солнечный Удар 🌅', short: 'Июн', t1: 'Ловец Волн 🌊', t2: 'Огненный Танцор 🔥', t3: 'Хранитель Солнца ☀️', t4: 'Владыка Рассвета 🌅', a1: '🦩', a2: '🦁', a3: '☀️', a4: '🔥', f1: 'f2', f2: 'f3', f3: 'f4', skin: 'theme-m5', skinName: 'Июньский Рассвет 🌅' },
    { name: 'Июль • Глубина Океана 🌊', short: 'Июл', t1: 'Ныряльщик 🫧', t2: 'Капитан Рифа ⚓', t3: 'Повелитель Приливов 🐬', t4: 'Тритон Океана 🔱', a1: '🐙', a2: '🦈', a3: '🐬', a4: '🐳', f1: 'f3', f2: 'f1', f3: 'f4', skin: 'theme-season-summer', skinName: 'Солнечный Сезон ☀️' },
    { name: 'Август • Золотой Век 👑', short: 'Авг', t1: 'Охотник за Золотом 🪙', t2: 'Барон Казны 💰', t3: 'Золотой Магнат 🏆', t4: 'Абсолютный Монарх 👑', a1: '🐯', a2: '🦅', a3: '👑', a4: '🏆', f1: 'f2', f2: 'f3', f3: 'f4', skin: 'theme-gold', skinName: 'Золотой люкс 👑' },
    { name: 'Сентябрь • Аметист 🔮', short: 'Сен', t1: 'Ученик Магии ✨', t2: 'Алхимик ⚗️', t3: 'Архимаг Теней 🧙', t4: 'Властелин Аметиста 🔮', a1: '🧙', a2: '🦄', a3: '🔮', a4: '💜', f1: 'f3', f2: 'f2', f3: 'f4', skin: 'theme-amethyst', skinName: 'Королевский аметист 💎' },
    { name: 'Октябрь • Ночь Теней 🎃', short: 'Окт', t1: 'Ночной Путник 🕯️', t2: 'Охотник на Призраков 👻', t3: 'Повелитель Тыкв 🎃', t4: 'Князь Тьмы 🦇', a1: '👻', a2: '🎃', a3: '🦇', a4: '💀', f1: 'f2', f2: 'f4', f3: 'f3', skin: 'theme-halloween', skinName: 'Хэллоуин 🎃' },
    { name: 'Ноябрь • Неон-Сити 🌃', short: 'Ноя', t1: 'Неоновый Бегун 👟', t2: 'Кибер-Самурай 🗡️', t3: 'Призрак Мегаполиса 🕶️', t4: 'Босс Ночного Города 💎', a1: '🐺', a2: '🤖', a3: '👾', a4: '💎', f1: 'f3', f2: 'f2', f3: 'f4', skin: 'theme-neon', skinName: 'Кибер-Неон ⚡' },
    { name: 'Декабрь • Новогодний 🎄', short: 'Дек', t1: 'Помощник Санты 🎁', t2: 'Хранитель Ёлки 🎄', t3: 'Зимний Чародей ✨', t4: 'Легенда Нового Года 🎅', a1: '🦌', a2: '⛄', a3: '🎅', a4: '🎄', f1: 'f1', f2: 'f2', f3: 'f4', skin: 'theme-xmas', skinName: 'Новый год 🎄' }
  ];
  const CUR_SEASON = MONTHLY_PACKS[curMonth];

  const DEFAULT_AVAS = ['🎮','🦊','🦁','🐱'];
  const FRAMES = [
    { id: 'f0', name: 'Базовая', css: '2px solid rgba(255,255,255,0.4)' },
    { id: 'f1', name: 'Изумруд', css: '3px solid #10ac84; box-shadow: 0 0 10px #10ac84' },
    { id: 'f2', name: 'Золото', css: '3px solid #ffd700; box-shadow: 0 0 12px #ffd700' },
    { id: 'f3', name: 'Неон', css: '3px solid #00f3ff; box-shadow: 0 0 14px #00f3ff' },
    { id: 'f4', name: 'Сезонная', css: '3px solid #ff4757; box-shadow: 0 0 16px #ff4757, 0 0 6px #ffd700' }
  ];

  function calcHardXPGlobal() {
    let xp = parseInt(localStorage.getItem('portalBonusXP')) || 0;
    GAMES.forEach((g, idx) => {
      let v = g.v();
      if (v !== 0) xp += (idx === 1 || idx === 3) ? 110 : (30 + Math.min(240, Math.floor(v / 12)));
    });
    return xp;
  }

  // Смена сезона при наступлении нового месяца (сохраняя все выбитые ранее трофеи)
  const savedSeason = localStorage.getItem('portalSeasonKey');
  if (savedSeason && savedSeason !== seasonKey) {
    localStorage.setItem('claimedBP', '[]');
    localStorage.setItem('seasonBaseXP', String(calcHardXPGlobal()));
  }
  localStorage.setItem('portalSeasonKey', seasonKey);

  function getSeasonXP() {
    const base = parseInt(localStorage.getItem('seasonBaseXP')) || 0;
    return Math.max(0, calcHardXPGlobal() - base);
  }

  BP.length = 0;
  const LEVEL_REWARDS = {
    2:  { t: 'Титул: ' + CUR_SEASON.t1, d: 'Сезонный титул (' + CUR_SEASON.short + ')', badge: CUR_SEASON.t1 },
    4:  { t: 'Аватар: ' + CUR_SEASON.a1, d: 'Сезонный аватар (' + CUR_SEASON.short + ')', avatar: CUR_SEASON.a1 },
    6:  { t: 'Рамка профиля (Ур. 1)', d: 'Свечение аватарки', frame: CUR_SEASON.f1 },
    10: { t: 'Титул: ' + CUR_SEASON.t2, d: 'Редкий титул (' + CUR_SEASON.short + ')', badge: CUR_SEASON.t2 },
    14: { t: 'Аватар: ' + CUR_SEASON.a2, d: 'Редкий аватар (' + CUR_SEASON.short + ')', avatar: CUR_SEASON.a2 },
    18: { t: 'Рамка профиля (Ур. 2)', d: 'Элитное свечение', frame: CUR_SEASON.f2 },
    22: { t: 'Титул: ' + CUR_SEASON.t3, d: 'Эпический титул (' + CUR_SEASON.short + ')', badge: CUR_SEASON.t3 },
    26: { t: 'Аватар: ' + CUR_SEASON.a3, d: 'Эпический аватар (' + CUR_SEASON.short + ')', avatar: CUR_SEASON.a3 },
    30: { t: 'Рамка профиля (Ур. 3)', d: 'Легендарная рамка', frame: CUR_SEASON.f3 },
    34: { t: 'Аватар: ' + CUR_SEASON.a4, d: 'Мифический аватар (' + CUR_SEASON.short + ')', avatar: CUR_SEASON.a4 },
    37: { t: 'Главный титул: ' + CUR_SEASON.t4, d: 'Высший титул месяца!', badge: CUR_SEASON.t4 },
    40: { t: 'Стиль: ' + CUR_SEASON.skinName, d: 'Эксклюзивная тема месяца!', skin: CUR_SEASON.skin }
  };

  for (let i = 1; i !== 41; i++) {
    if (LEVEL_REWARDS[i]) {
      BP.push(Object.assign({ l: i }, LEVEL_REWARDS[i]));
    } else {
      const coins = 120 + Math.floor(i / 5) * 60;
      BP.push({ l: i, t: 'Казна уровня ' + i, d: '+' + coins + ' 🪙', c: coins });
    }
  }
  const sub = document.querySelector('.sub');
  if (sub) sub.innerText = '20 офлайн-игр в твоём кармане • Работает без интернета';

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
  if (absAch) { absAch.d = 'Рекорды во всех 20 играх!'; absAch.c = 1500; absAch.x = 1000; }

  const EXTRA_RULES = [
    [16, 'Шашки', Array.of(3, 10, 20, 35), 'побед'],
    [17, 'Прыгун по стенам', Array.of(40, 100, 200, 350), 'м'],
    [18, 'Птичий полёт', Array.of(10, 25, 50, 100), 'труб'],
    [19, 'Уголки', Array.of(3, 10, 20, 35), 'побед']
  ];
  EXTRA_RULES.forEach(([gi, nm, arr, unit]) => arr.forEach((val, idx) => {
    const aid = 'hr20_' + gi + '_' + idx;
    if (!ACHS.some(a => a.id === aid)) {
      ACHS.push({
        id: aid, t: nm + ' • Ранг ' + (idx + 1), d: 'Набери ' + val + ' ' + unit,
        c: 130 + idx * 95, x: 95 + idx * 65,
        ok: () => { let cur = GAMES[gi].v(); return cur !== 0 && Math.max(cur, val) === cur; }
      });
    }
  }));

  const STEP_XP = 220;
  const getSeasonLvl = () => Math.min(40, Math.floor(getSeasonXP() / STEP_XP) + 1);

  // Очищаем из claimedBP уровни выше текущего (защита после ребаланса XP)
  const lvlNow = getSeasonLvl();
  const clInit = JSON.parse(localStorage.getItem('claimedBP') || '[]');
  const validCl = clInit.filter(l => l <= lvlNow);
  if (validCl.length !== clInit.length) localStorage.setItem('claimedBP', JSON.stringify(validCl));

  // Синхронизируем награды: добавляем забранные в текущем месяце, сохраняя все прошлые трофеи!
  function syncAllRewards() {
    const cl = JSON.parse(localStorage.getItem('claimedBP') || '[]');
    const ua = JSON.parse(localStorage.getItem('unlockedAvatars') || JSON.stringify(DEFAULT_AVAS));
    const uf = JSON.parse(localStorage.getItem('unlockedFrames') || '["f0"]');
    const ut = JSON.parse(localStorage.getItem('unlockedTitles') || '["Новичок"]');
    const os = JSON.parse(localStorage.getItem('ownedSkins') || '["","theme-sakura"]');

    const curAva = localStorage.getItem('portalAvatar') || '🎮';
    const curTitle = localStorage.getItem('portalTitle') || 'Новичок';
    if (!ua.includes(curAva)) ua.push(curAva);
    if (!ut.includes('Новичок')) ut.push('Новичок');
    if (!ut.includes(curTitle)) ut.push(curTitle);

    BP.forEach(r => {
      if (cl.includes(r.l)) {
        if (r.avatar && !ua.includes(r.avatar)) ua.push(r.avatar);
        if (r.frame && !uf.includes(r.frame)) uf.push(r.frame);
        if (r.badge && !ut.includes(r.badge)) ut.push(r.badge);
        if (r.skin && !os.includes(r.skin)) os.push(r.skin);
      }
    });

    localStorage.setItem('unlockedAvatars', JSON.stringify(ua));
    localStorage.setItem('unlockedFrames', JSON.stringify(uf));
    localStorage.setItem('unlockedTitles', JSON.stringify(ut));
    localStorage.setItem('ownedSkins', JSON.stringify(os));
    return { ua, uf, ut, os };
  }
  const pCss = document.createElement('style');
  pCss.innerHTML = [
    '.pill { position: relative !important; z-index: 999 !important; pointer-events: auto !important; cursor: pointer !important; transition: transform 0.12s; }',
    '.pill:active { transform: scale(0.95); }',
    '.modal { max-height: 86vh !important; margin: auto !important; }',
    '.prof-head { display: flex; align-items: center; gap: 12px; background: rgba(128,128,128,0.12); padding: 12px; border-radius: 12px; }',
    '.prof-ava { width: 54px; height: 54px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 30px; background: var(--accent); flex-shrink: 0; }',
    '.nick-inp { width: 100%; padding: 6px 8px; border-radius: 8px; border: 1px solid var(--brd); background: var(--card); color: var(--txt); font-weight: 800; font-size: 14px; }',
    '.chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }',
    '.chip { padding: 5px 9px; border-radius: 8px; border: 1px solid var(--brd); background: rgba(128,128,128,0.14); font-size: 12px; font-weight: bold; cursor: pointer; }',
    '.chip.active { background: #10ac84; color: #fff; border-color: #10ac84; }',
    '.stat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }',
    '.stat-box { background: rgba(128,128,128,0.12); padding: 8px; border-radius: 9px; text-align: center; }',
    '.stat-v { font-size: 15px; font-weight: 900; }',
    '.stat-l { font-size: 10px; opacity: 0.75; }',
    '.save-box { width: 100%; height: 54px; font-size: 11px; border-radius: 8px; border: 1px solid var(--brd); background: rgba(0,0,0,0.08); color: inherit; padding: 6px; resize: none; }'
  ].join('\n');
  document.head.appendChild(pCss);

  const profModal = document.createElement('div');
  profModal.className = 'modal-bg';
  profModal.id = 'm-prof';
  profModal.innerHTML = '<div class="modal"><div class="modal-head"><h2>👤 Профиль игрока</h2><button class="close-x" onclick="closeM()">✕</button></div><div class="modal-body" id="l-prof"></div></div>';
  profModal.onclick = e => { if (e.target === profModal) closeM(); };
  document.body.appendChild(profModal);

  function updatePill() {
    const pill = document.querySelector('.pill');
    if (!pill) return;
    const ava = localStorage.getItem('portalAvatar') || '🎮';
    const nick = localStorage.getItem('portalNick') || 'Игрок';
    const title = localStorage.getItem('portalTitle') || 'Новичок';
    pill.innerHTML = '<span>' + ava + '</span> <b>' + nick + '</b> • 🪙 <span id="coins">' + getC() + '</span> | <span id="badge">' + title + '</span>';
  }

  window.updateUI = function() {
    updatePill();
    const xp = getSeasonXP(), lvl = getSeasonLvl(), cur = xp % STEP_XP;
    document.getElementById('bp-lvl').innerText = 'УР. ' + lvl;
    document.getElementById('bp-fill').style.width = (lvl === 40 ? 100 : Math.round((cur / STEP_XP) * 100)) + '%';
    document.getElementById('bp-xp').innerText = lvl === 40 ? 'MAX' : (cur + ' / ' + STEP_XP + ' XP');

    const cA = JSON.parse(localStorage.getItem('claimedAch') || '[]');
    document.getElementById('ach-dot').classList.toggle('show', ACHS.some(a => a.ok() && !cA.includes(a.id)));
    const cB = JSON.parse(localStorage.getItem('claimedBP') || '[]');
    document.getElementById('bp-dot').classList.toggle('show', BP.some(r => lvl >= r.l && !cB.includes(r.l)));
  };

  window.openBP = function() {
    const bpHead = document.querySelector('#m-bp h2');
    if (bpHead) bpHead.innerHTML = '🎟️ ' + CUR_SEASON.name + ' <span style="font-size:11px;opacity:0.8;">(' + daysLeft + ' дн.)</span>';

    const l = document.getElementById('l-bp'), lvl = getSeasonLvl(), cl = JSON.parse(localStorage.getItem('claimedBP') || '[]');
    l.innerHTML = '';

    BP.forEach(r => {
      const canClaim = (lvl >= r.l) && !cl.includes(r.l);
      const done = cl.includes(r.l);
      const row = document.createElement('div'); row.className = 'item';
      row.innerHTML = '<div><div class="i-t">Ур. ' + r.l + ' • ' + r.t + '</div><div class="i-d">' + r.d + '</div></div>';
      const b = document.createElement('button'); b.className = 'act-btn' + (done ? ' eq' : '');
      b.innerText = done ? 'Получено ✓' : (canClaim ? 'Забрать' : 'Ур. ' + r.l);
      b.disabled = !canClaim;
      b.onclick = () => {
        if (b.disabled) return;
        b.disabled = true;
        cl.push(r.l); localStorage.setItem('claimedBP', JSON.stringify(cl));
        if (r.c) addC(r.c);
        if (r.badge) localStorage.setItem('portalTitle', r.badge);
        if (r.avatar) localStorage.setItem('portalAvatar', r.avatar);
        if (r.frame) localStorage.setItem('portalFrame', r.frame);
        syncAllRewards();
        updateUI();
        openBP();
      };
      row.appendChild(b); l.appendChild(row);
    });
    document.getElementById('m-bp').classList.add('open');
  };
  function openProfile() {
    const { ua, uf, ut, os } = syncAllRewards();
    const l = document.getElementById('l-prof');
    const ava = localStorage.getItem('portalAvatar') || '🎮';
    const frameId = localStorage.getItem('portalFrame') || 'f0';
    const frameObj = FRAMES.find(f => f.id === frameId) || FRAMES[0];
    const nick = localStorage.getItem('portalNick') || 'Игрок';
    const curTitle = localStorage.getItem('portalTitle') || 'Новичок';

    const playStats = JSON.parse(localStorage.getItem('portalPlayCounts') || '{}');
    const totalGames = Object.values(playStats).reduce((a, b) => a + b, 0);
    let favName = 'Пока нет', maxPlays = 0;
    GAMES.forEach(g => {
      if ((playStats[g.f] || 0) > maxPlays) { maxPlays = playStats[g.f]; favName = g.n; }
    });
    const doneAch = ACHS.filter(a => a.ok()).length;

    l.innerHTML = [
      '<div class="prof-head">',
      '  <div class="prof-ava" style="border:' + frameObj.css + '">' + ava + '</div>',
      '  <div style="flex:1;">',
      '    <div style="font-size:11px;opacity:0.75;margin-bottom:3px;">Никнейм игрока</div>',
      '    <input class="nick-inp" id="p-nick" maxlength="16" value="' + nick + '">',
      '  </div>',
      '</div>',
      '<div><div class="i-t">🖼️ Аватар</div><div class="chips" id="p-avas"></div></div>',
      '<div><div class="i-t">✨ Рамка профиля</div><div class="chips" id="p-frames"></div></div>',
      '<div><div class="i-t">👑 Гардероб титулов</div><div class="chips" id="p-titles"></div></div>',
      '<div>',
      '  <div class="i-t" style="margin-bottom:6px;">📊 Сводная статистика</div>',
      '  <div class="stat-grid">',
      '    <div class="stat-box"><div class="stat-v">' + totalGames + '</div><div class="stat-l">Сыграно партий</div></div>',
      '    <div class="stat-box"><div class="stat-v" style="font-size:13px;">' + favName + '</div><div class="stat-l">Любимая игра</div></div>',
      '    <div class="stat-box"><div class="stat-v">' + doneAch + ' / ' + ACHS.length + '</div><div class="stat-l">Ачивок открыто</div></div>',
      '    <div class="stat-box"><div class="stat-v">' + os.length + '</div><div class="stat-l">Стилей собрано</div></div>',
      '  </div>',
      '</div>',
      '<div>',
      '  <div class="i-t" style="margin-bottom:4px;">💾 Перенос сохранений (без интернета)</div>',
      '  <textarea class="save-box" id="save-code" placeholder="Нажми «Экспорт», чтобы получить код, или вставь сюда код с другого устройства..."></textarea>',
      '  <div style="display:flex;gap:6px;margin-top:6px;">',
      '    <button class="act-btn" style="flex:1;" id="btn-exp">📤 Экспорт кода</button>',
      '    <button class="act-btn buy" style="flex:1;" id="btn-imp">📥 Импорт кода</button>',
      '  </div>',
      '</div>'
    ].join('');

    document.getElementById('p-nick').onchange = e => {
      const v = e.target.value.trim() || 'Игрок';
      localStorage.setItem('portalNick', v); updateUI();
    };

    const aBox = document.getElementById('p-avas');
    ua.forEach(em => {
      const c = document.createElement('div'); c.className = 'chip' + (em === ava ? ' active' : '');
      c.innerText = em;
      c.onclick = e => { e.stopPropagation(); localStorage.setItem('portalAvatar', em); updateUI(); openProfile(); };
      aBox.appendChild(c);
    });

    const fBox = document.getElementById('p-frames');
    FRAMES.forEach(fr => {
      const ok = uf.includes(fr.id);
      const c = document.createElement('div'); c.className = 'chip' + (fr.id === frameId ? ' active' : '');
      c.innerText = ok ? fr.name : '🔒 ' + fr.name;
      if (ok) c.onclick = e => { e.stopPropagation(); localStorage.setItem('portalFrame', fr.id); openProfile(); };
      fBox.appendChild(c);
    });

    const tBox = document.getElementById('p-titles');
    ut.forEach(tt => {
      const c = document.createElement('div'); c.className = 'chip' + (tt === curTitle ? ' active' : '');
      c.innerText = tt;
      c.onclick = e => { e.stopPropagation(); localStorage.setItem('portalTitle', tt); updateUI(); openProfile(); };
      tBox.appendChild(c);
    });

    document.getElementById('btn-exp').onclick = () => {
      const raw = JSON.stringify(localStorage);
      const code = btoa(unescape(encodeURIComponent(raw)));
      const box = document.getElementById('save-code');
      box.value = code; box.select();
      if (navigator.clipboard) navigator.clipboard.writeText(code).catch(() => {});
      alert('Код сохранения скопирован!');
    };

    document.getElementById('btn-imp').onclick = () => {
      try {
        const code = document.getElementById('save-code').value.trim();
        if (!code) return;
        const data = JSON.parse(decodeURIComponent(escape(atob(code))));
        Object.keys(data).forEach(k => localStorage.setItem(k, data[k]));
        alert('Прогресс перенесён! Страница обновится.');
        location.reload();
      } catch (e) {
        alert('Неверный код сохранения!');
      }
    };

    document.getElementById('m-prof').classList.add('open');
  }

  const origShop = window.openShop;
  window.openShop = function() {
    const { os } = syncAllRewards();
    MONTHLY_PACKS.forEach(mp => {
      if (os.includes(mp.skin) && !SKINS.some(x => x.id === mp.skin)) {
        SKINS.push({ id: mp.skin, n: mp.skinName + ' (Сезон)', p: 0, bg: '', c: '', a: '', tx: '', b: '', ic: ['❄️','✨','👑','🏆'] });
      }
    });
    origShop();
  };

  window.alert = function(msg) {
    let bg = document.getElementById('idx-alert-bg');
    if (!bg) {
      bg = document.createElement('div');
      bg.id = 'idx-alert-bg'; bg.className = 'modal-bg open'; bg.style.zIndex = '25000';
      bg.innerHTML = '<div class="modal" style="max-width:300px;"><div class="modal-head"><h2>💬 Уведомление</h2><button class="close-x" id="idx-al-x">✕</button></div><div class="modal-body"><div id="idx-al-txt" style="font-size:14px;line-height:1.4;"></div><button class="act-btn" style="width:100%;margin-top:8px;" id="idx-al-ok">Понятно 👍</button></div></div>';
      document.body.appendChild(bg);
      const close = () => bg.classList.remove('open');
      bg.querySelector('#idx-al-x').onclick = close; bg.querySelector('#idx-al-ok').onclick = close;
      bg.onclick = e => { if (e.target === bg) close(); };
    }
    document.getElementById('idx-al-txt').innerText = String(msg);
    bg.classList.add('open');
  };

  document.addEventListener('pointerdown', function(e) {
    if (e.target.closest('.pill')) {
      e.preventDefault();
      e.stopImmediatePropagation();
      openProfile();
    }
  }, true);

  const achH2 = document.querySelector('#m-ach h2');
  if (achH2) achH2.innerText = '🏆 Достижения (' + ACHS.length + ')';

  document.getElementById('bp-btn').onclick = window.openBP;
  document.getElementById('bp-bar').onclick = window.openBP;
  syncAllRewards();
  renderGrid();
  updateUI();
  setTimeout(checkToasts, 350);
})();
(function() {
  const MONTH_STEP_XP = 450; // 40 уровней = 17 550 XP (~585 XP в день на 30 дней)

  // Сброс счётчика сезонных партий при наступлении нового месяца
  const nowD = new Date();
  const mKey = nowD.getFullYear() + '-' + nowD.getMonth();
  if (localStorage.getItem('seasonPlaysMonth') !== mKey) {
    localStorage.setItem('seasonPlaysCount', '0');
    localStorage.setItem('seasonPlaysMonth', mKey);
  }

  // Оптимизируем опыт за 77 достижений: плавный рост от 40 XP на 1-м ранге до 260 XP на 4-м
  ACHS.forEach(a => {
    if (a.id.includes('_0')) a.x = 45;
    else if (a.id.includes('_1')) a.x = 90;
    else if (a.id.includes('_2')) a.x = 160;
    else if (a.id.includes('_3')) a.x = 260;
    else a.x = Math.min(250, Math.round(a.x * 0.45));
  });

  function calcMonthlyTotalXP() {
    let xp = parseInt(localStorage.getItem('portalBonusXP')) || 0;
    // +15 XP за каждую сыгранную партию в текущем сезоне
    xp += (parseInt(localStorage.getItem('seasonPlaysCount')) || 0) * 15;
    // Умеренный вклад от рекордов в играх
    GAMES.forEach((g, idx) => {
      let v = g.v();
      if (v !== 0) xp += (idx === 1 || idx === 3) ? 60 : (20 + Math.min(140, Math.floor(v / 25)));
    });
    return xp;
  }

  function getMonthlySeasonXP() {
    const base = parseInt(localStorage.getItem('seasonBaseXP')) || 0;
    return Math.max(0, calcMonthlyTotalXP() - base);
  }

  const getMonthLvl = () => Math.min(40, Math.floor(getMonthlySeasonXP() / MONTH_STEP_XP) + 1);

  // Генератор 3 ежедневных заданий (обновляется каждый день в 00:00)
  function getTodayQuests() {
    const todayKey = nowD.getFullYear() + '-' + (nowD.getMonth() + 1) + '-' + nowD.getDate();
    const daily = JSON.parse(localStorage.getItem('portalDaily_' + todayKey) || '{"total":0,"games":{}}');
    const claimedQ = JSON.parse(localStorage.getItem('claimedDaily_' + todayKey) || '[]');
    const daySeed = nowD.getDate() + nowD.getMonth() * 31;
    const gameOfDay = GAMES[daySeed % GAMES.length];

    const list = [
      { id: 'dq1', t: 'Разминка дня', d: 'Сыграй 3 партии в любые игры', cur: Math.min(3, daily.total || 0), req: 3, xp: 150, c: 80 },
      { id: 'dq2', t: 'Игра дня: ' + gameOfDay.n, d: 'Сыграй 2 партии в «' + gameOfDay.n + '»', cur: Math.min(2, (daily.games && daily.games[gameOfDay.f]) || 0), req: 2, xp: 200, c: 110 },
      { id: 'dq3', t: 'Марафонец портала', d: 'Сыграй 6 партий за сегодня', cur: Math.min(6, daily.total || 0), req: 6, xp: 220, c: 140 }
    ];
    return { todayKey, daily, claimedQ, list };
  }
  window.updateUI = function() {
    const pill = document.querySelector('.pill');
    if (pill) {
      const ava = localStorage.getItem('portalAvatar') || '🎮';
      const nick = localStorage.getItem('portalNick') || 'Игрок';
      const title = localStorage.getItem('portalTitle') || 'Новичок';
      pill.innerHTML = '<span>' + ava + '</span> <b>' + nick + '</b> • 🪙 <span id="coins">' + getC() + '</span> | <span id="badge">' + title + '</span>';
    }
    const xp = getMonthlySeasonXP(), lvl = getMonthLvl(), cur = xp % MONTH_STEP_XP;
    document.getElementById('bp-lvl').innerText = 'УР. ' + lvl;
    document.getElementById('bp-fill').style.width = (lvl === 40 ? 100 : Math.round((cur / MONTH_STEP_XP) * 100)) + '%';
    document.getElementById('bp-xp').innerText = lvl === 40 ? 'MAX' : (cur + ' / ' + MONTH_STEP_XP + ' XP');

    const cA = JSON.parse(localStorage.getItem('claimedAch') || '[]');
    document.getElementById('ach-dot').classList.toggle('show', ACHS.some(a => a.ok() && !cA.includes(a.id)));

    const cB = JSON.parse(localStorage.getItem('claimedBP') || '[]');
    const { claimedQ, list } = getTodayQuests();
    const hasBP = BP.some(r => lvl >= r.l && !cB.includes(r.l));
    const hasDQ = list.some(q => q.cur >= q.req && !claimedQ.includes(q.id));
    document.getElementById('bp-dot').classList.toggle('show', hasBP || hasDQ);
  };

  window.openBP = function() {
    const l = document.getElementById('l-bp'), lvl = getMonthLvl(), cl = JSON.parse(localStorage.getItem('claimedBP') || '[]');
    const { todayKey, claimedQ, list } = getTodayQuests();
    l.innerHTML = '';

    // Блок 3 Ежедневных заданий сверху пропуска
    const qHeader = document.createElement('div');
    qHeader.style.cssText = 'font-weight:900;font-size:13px;opacity:0.85;margin-bottom:2px;';
    qHeader.innerText = '📅 Задания дня (обновляются в 00:00)';
    l.appendChild(qHeader);

    list.forEach(q => {
      const done = claimedQ.includes(q.id), ready = q.cur >= q.req && !done;
      const row = document.createElement('div'); row.className = 'item';
      row.style.borderLeft = '3px solid #10ac84';
      row.innerHTML = '<div><div class="i-t">' + q.t + ' (' + q.cur + '/' + q.req + ')</div><div class="i-d">' + q.d + ' • +' + q.xp + ' XP, +' + q.c + ' 🪙</div></div>';
      const b = document.createElement('button'); b.className = 'act-btn' + (done ? ' eq' : '');
      b.innerText = done ? 'Выполнено ✓' : (ready ? 'Забрать!' : q.cur + '/' + q.req);
      b.disabled = !ready;
      b.onclick = () => {
        if (b.disabled) return; b.disabled = true;
        claimedQ.push(q.id); localStorage.setItem('claimedDaily_' + todayKey, JSON.stringify(claimedQ));
        localStorage.setItem('portalBonusXP', (parseInt(localStorage.getItem('portalBonusXP')) || 0) + q.xp);
        addC(q.c); updateUI(); openBP();
      };
      row.appendChild(b); l.appendChild(row);
    });

    const bpSep = document.createElement('div');
    bpSep.style.cssText = 'font-weight:900;font-size:13px;opacity:0.85;margin:8px 0 2px;';
    bpSep.innerText = '🏆 Награды сезона (40 уровней)';
    l.appendChild(bpSep);

    BP.forEach(r => {
      const canClaim = (lvl >= r.l) && !cl.includes(r.l), done = cl.includes(r.l);
      const row = document.createElement('div'); row.className = 'item';
      row.innerHTML = '<div><div class="i-t">Ур. ' + r.l + ' • ' + r.t + '</div><div class="i-d">' + r.d + '</div></div>';
      const b = document.createElement('button'); b.className = 'act-btn' + (done ? ' eq' : '');
      b.innerText = done ? 'Получено ✓' : (canClaim ? 'Забрать' : 'Ур. ' + r.l);
      b.disabled = !canClaim;
      b.onclick = () => {
        if (b.disabled) return; b.disabled = true;
        cl.push(r.l); localStorage.setItem('claimedBP', JSON.stringify(cl));
        if (r.c) addC(r.c);
        if (r.badge) localStorage.setItem('portalTitle', r.badge);
        if (r.avatar) localStorage.setItem('portalAvatar', r.avatar);
        if (r.frame) localStorage.setItem('portalFrame', r.frame);
        updateUI(); openBP();
      };
      row.appendChild(b); l.appendChild(row);
    });
    document.getElementById('m-bp').classList.add('open');
  };

  // Оптимизированное окно 77 достижений с вкладками-фильтрами
  let achFilter = 'all';
  window.openAch = function() {
    const l = document.getElementById('l-ach'), cl = JSON.parse(localStorage.getItem('claimedAch') || '[]');
    l.innerHTML = '';

    const tabs = document.createElement('div');
    tabs.style.cssText = 'display:flex;gap:6px;margin-bottom:6px;';
    [['all', 'Все (' + ACHS.length + ')'], ['ready', 'Готово!'], ['active', 'В пути'], ['done', 'Получено']].forEach(([fid, label]) => {
      const tb = document.createElement('button');
      tb.className = 'act-btn' + (achFilter === fid ? '' : ' eq');
      tb.style.cssText = 'flex:1;padding:6px 4px;font-size:11px;' + (achFilter === fid ? 'opacity:1;' : 'opacity:0.7;');
      tb.innerText = label;
      tb.onclick = () => { achFilter = fid; openAch(); };
      tabs.appendChild(tb);
    });
    l.appendChild(tabs);

    const filtered = ACHS.filter(a => {
      const done = cl.includes(a.id), ready = a.ok() && !done;
      if (achFilter === 'ready') return ready;
      if (achFilter === 'active') return !a.ok() && !done;
      if (achFilter === 'done') return done;
      return true;
    });

    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.style.cssText = 'text-align:center;padding:20px;opacity:0.7;font-size:13px;';
      empty.innerText = 'В этой вкладке пока пусто!';
      l.appendChild(empty);
    }

    filtered.forEach(a => {
      const canClaim = a.ok() && !cl.includes(a.id), done = cl.includes(a.id);
      const row = document.createElement('div'); row.className = 'item';
      row.innerHTML = '<div><div class="i-t">' + a.t + '</div><div class="i-d">' + a.d + ' (+' + a.c + ' 🪙, +' + a.x + ' XP)</div></div>';
      const b = document.createElement('button'); b.className = 'act-btn' + (done ? ' eq' : '');
      b.innerText = done ? 'Готово ✓' : (canClaim ? 'Забрать!' : 'В пути');
      b.disabled = !canClaim;
      b.onclick = () => {
        if (b.disabled) return; b.disabled = true;
        cl.push(a.id); localStorage.setItem('claimedAch', JSON.stringify(cl));
        localStorage.setItem('portalBonusXP', (parseInt(localStorage.getItem('portalBonusXP')) || 0) + a.x);
        addC(a.c); openAch();
      };
      row.appendChild(b); l.appendChild(row);
    });
    document.getElementById('m-ach').classList.add('open');
  };

  document.getElementById('bp-btn').onclick = window.openBP;
  document.getElementById('bp-bar').onclick = window.openBP;
  document.getElementById('ach-btn').onclick = window.openAch;
  updateUI();
})();
(function() {
  // 1. Убираем случайные дубликаты достижений по названию (остаётся ровно 77 штук)
  const seen = new Set();
  for (let i = ACHS.length - 1; i >= 0; i--) {
    if (seen.has(ACHS[i].t)) ACHS.splice(i, 1);
    else seen.add(ACHS[i].t);
  }

  // 2. Правильно выставляем опыт по рангам (endsWith вместо includes, чтобы '20' не путалось с '_0')
  ACHS.forEach(a => {
    if (a.id.endsWith('_0')) a.x = 45;
    else if (a.id.endsWith('_1')) a.x = 95;
    else if (a.id.endsWith('_2')) a.x = 165;
    else if (a.id.endsWith('_3')) a.x = 260;
  });

  // 3. Обновляем заголовок и названия вкладок, чтобы не путать «Забрать!» и «Получено ✓»
  const achH2 = document.querySelector('#m-ach h2');
  if (achH2) achH2.innerText = '🏆 Достижения (' + ACHS.length + ')';

  let tabMode = 'all';
  window.openAch = function() {
    const l = document.getElementById('l-ach');
    const cl = JSON.parse(localStorage.getItem('claimedAch') || '[]');
    l.innerHTML = '';

    const readyCnt = ACHS.filter(a => a.ok() && !cl.includes(a.id)).length;
    const tabs = document.createElement('div');
    tabs.style.cssText = 'display:flex;gap:6px;margin-bottom:6px;';

    [
      ['all', 'Все (' + ACHS.length + ')'],
      ['ready', 'Забрать (' + readyCnt + ')'],
      ['active', 'В пути'],
      ['done', 'Получено']
    ].forEach(([fid, label]) => {
      const tb = document.createElement('button');
      tb.className = 'act-btn' + (tabMode === fid ? '' : ' eq');
      tb.style.cssText = 'flex:1;padding:6px 4px;font-size:11px;' + (tabMode === fid ? 'opacity:1;' : 'opacity:0.7;');
      tb.innerText = label;
      tb.onclick = () => { tabMode = fid; openAch(); };
      tabs.appendChild(tb);
    });
    l.appendChild(tabs);

    const filtered = ACHS.filter(a => {
      const done = cl.includes(a.id), ready = a.ok() && !done;
      if (tabMode === 'ready') return ready;
      if (tabMode === 'active') return !a.ok() && !done;
      if (tabMode === 'done') return done;
      return true;
    });

    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.style.cssText = 'text-align:center;padding:24px 10px;opacity:0.75;font-size:13px;';
      empty.innerText = tabMode === 'ready' ? 'Все выполненные награды уже забраны! 🎉' : 'В этой вкладке пока пусто';
      l.appendChild(empty);
    }

    filtered.forEach(a => {
      const canClaim = a.ok() && !cl.includes(a.id), done = cl.includes(a.id);
      const row = document.createElement('div'); row.className = 'item';
      row.innerHTML = '<div><div class="i-t">' + a.t + '</div><div class="i-d">' + a.d + ' (+' + a.c + ' 🪙, +' + a.x + ' XP)</div></div>';
      const b = document.createElement('button'); b.className = 'act-btn' + (done ? ' eq' : '');
      b.innerText = done ? 'Получено ✓' : (canClaim ? 'Забрать!' : 'В пути');
      b.disabled = !canClaim;
      b.onclick = () => {
        if (b.disabled) return; b.disabled = true;
        cl.push(a.id); localStorage.setItem('claimedAch', JSON.stringify(cl));
        localStorage.setItem('portalBonusXP', (parseInt(localStorage.getItem('portalBonusXP')) || 0) + a.x);
        addC(a.c); openAch();
      };
      row.appendChild(b); l.appendChild(row);
    });
    document.getElementById('m-ach').classList.add('open');
  };

  document.getElementById('ach-btn').onclick = window.openAch;
})();
(function() {
  const DAILY_REWARDS = [
    { day: 1, c: 100,  xp: 50,  ico: '🪙', label: '+100 🪙 • +50 XP' },
    { day: 2, c: 150,  xp: 80,  ico: '💰', label: '+150 🪙 • +80 XP' },
    { day: 3, c: 220,  xp: 120, ico: '⚡', label: '+220 🪙 • +120 XP' },
    { day: 4, c: 300,  xp: 160, ico: '💎', label: '+300 🪙 • +160 XP' },
    { day: 5, c: 400,  xp: 210, ico: '🎁', label: '+400 🪙 • +210 XP' },
    { day: 6, c: 550,  xp: 280, ico: '👑', label: '+550 🪙 • +280 XP' },
    { day: 7, c: 1000, xp: 500, ico: '🔥', label: '+1000 🪙 • +500 XP + Аватар 🔥', ava: '🔥' }
  ];

  // Получаем номер календарного дня (UTC-полночь локальной даты) для точного подсчёта разницы в днях
  function getTodayDayNum() {
    const d = new Date();
    return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  }

  function getStreakState() {
    const today = getTodayDayNum();
    let lastClaimDay = parseInt(localStorage.getItem('dailyLastClaimDay')) || 0;
    let streak = parseInt(localStorage.getItem('dailyStreakCount')) || 0;

    // Если между последним получением награды и сегодня прошло 2 или более дней — серия сгорает!
    if (lastClaimDay > 0 && (today - lastClaimDay) > 1) {
      streak = 0;
      localStorage.setItem('dailyStreakCount', '0');
    }

    const claimedToday = (lastClaimDay === today);
    const currentStep = claimedToday ? ((streak - 1) % 7) + 1 : (streak % 7) + 1;
    return { today, streak, claimedToday, currentStep };
  }

  // Стили для 7-дневной сетки наград и кнопки серии
  const dCss = document.createElement('style');
  dCss.innerHTML = [
    '.streak-pill { display: inline-flex; align-items: center; gap: 4px; background: rgba(255, 159, 28, 0.2); border: 1.5px solid #ff9f1c; color: inherit; padding: 4px 9px; border-radius: 12px; font-size: 12px; font-weight: 900; cursor: pointer; position: relative; }',
    '.streak-dot { position: absolute; top: -3px; right: -3px; width: 9px; height: 9px; border-radius: 50%; background: #ff4757; border: 1.5px solid #fff; display: none; }',
    '.streak-dot.show { display: block; }',
    '.d-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; }',
    '.d-card { background: rgba(128,128,128,0.12); border: 1.5px solid rgba(128,128,128,0.25); border-radius: 11px; padding: 8px 6px; text-align: center; transition: 0.15s; }',
    '.d-card.day7 { grid-column: span 3; background: linear-gradient(135deg, rgba(255,215,0,0.18), rgba(255,71,87,0.18)); border-color: #ffd700; }',
    '.d-card.done { opacity: 0.55; border-color: #10ac84; }',
    '.d-card.active { border-color: #ff9f1c; box-shadow: 0 0 12px rgba(255,159,28,0.45); transform: scale(1.03); }',
    '.d-day { font-size: 10px; font-weight: 800; opacity: 0.75; }',
    '.d-ico { font-size: 22px; margin: 3px 0; }',
    '.d-rew { font-size: 10px; font-weight: 800; line-height: 1.25; }'
  ].join('\n');
  document.head.appendChild(dCss);
  const dModal = document.createElement('div');
  dModal.className = 'modal-bg';
  dModal.id = 'm-daily';
  dModal.innerHTML = '<div class="modal"><div class="modal-head"><h2>🔥 Ежедневный вход</h2><button class="close-x" onclick="closeM()">✕</button></div><div class="modal-body" id="l-daily"></div></div>';
  dModal.onclick = e => { if (e.target === dModal) closeM(); };
  document.body.appendChild(dModal);

  // Добавляем кнопку серии в верхнюю панель рядом с бейджем профиля
  const topBar = document.querySelector('.top-bar') || document.querySelector('.pill')?.parentElement;
  const sBtn = document.createElement('button');
  sBtn.type = 'button';
  sBtn.className = 'streak-pill';
  sBtn.innerHTML = '🔥 <span id="st-cnt">0</span><span class="streak-dot" id="st-dot"></span>';
  sBtn.onclick = openDailyModal;
  if (topBar) topBar.appendChild(sBtn);

  function refreshStreakBadge() {
    const st = getStreakState();
    const cntEl = document.getElementById('st-cnt');
    const dotEl = document.getElementById('st-dot');
    if (cntEl) cntEl.innerText = st.streak + ' дн.';
    if (dotEl) dotEl.classList.toggle('show', !st.claimedToday);
  }

  function openDailyModal() {
    const st = getStreakState();
    const l = document.getElementById('l-daily');
    l.innerHTML = '';

    const info = document.createElement('div');
    info.style.cssText = 'font-size:12px;text-align:center;opacity:0.85;margin-bottom:8px;';
    info.innerHTML = st.streak > 0
      ? 'Текущая серия: <b>' + st.streak + ' дн. подряд</b>! Не пропускай завтра, иначе сбросится.'
      : 'Заходи каждый день подряд! <b>Пропустишь 1 день — серия начнётся заново.</b>';
    l.appendChild(info);

    const grid = document.createElement('div');
    grid.className = 'd-grid';

    DAILY_REWARDS.forEach(item => {
      const isDone = st.claimedToday ? (item.day <= st.currentStep) : (item.day < st.currentStep);
      const isNow = (!st.claimedToday && item.day === st.currentStep);

      const card = document.createElement('div');
      card.className = 'd-card' + (item.day === 7 ? ' day7' : '') + (isDone ? ' done' : '') + (isNow ? ' active' : '');
      card.innerHTML = '<div class="d-day">День ' + item.day + (isDone ? ' ✓' : '') + '</div>' +
                       '<div class="d-ico">' + item.ico + '</div>' +
                       '<div class="d-rew">' + item.label + '</div>';
      grid.appendChild(card);
    });
    l.appendChild(grid);

    const claimBtn = document.createElement('button');
    claimBtn.className = 'act-btn' + (st.claimedToday ? ' eq' : '');
    claimBtn.style.cssText = 'width:100%;margin-top:10px;padding:10px;font-size:14px;';
    claimBtn.innerText = st.claimedToday ? 'Сегодняшняя награда получена ✓' : ('Забрать награду за День ' + st.currentStep + '!');
    claimBtn.disabled = st.claimedToday;

    claimBtn.onclick = () => {
      if (claimBtn.disabled) return;
      claimBtn.disabled = true;

      const rew = DAILY_REWARDS[st.currentStep - 1];
      const newStreak = st.streak + 1;
      localStorage.setItem('dailyLastClaimDay', String(st.today));
      localStorage.setItem('dailyStreakCount', String(newStreak));
      localStorage.setItem('portalBonusXP', String((parseInt(localStorage.getItem('portalBonusXP')) || 0) + rew.xp));

      if (rew.ava) {
        const ua = JSON.parse(localStorage.getItem('unlockedAvatars') || '["🎮","🦊","🦁","🐱"]');
        if (!ua.includes(rew.ava)) {
          ua.push(rew.ava);
          localStorage.setItem('unlockedAvatars', JSON.stringify(ua));
        }
      }

      addC(rew.c);
      refreshStreakBadge();
      if (typeof updateUI === 'function') updateUI();
      openDailyModal();
    };
    l.appendChild(claimBtn);

    document.getElementById('m-daily').classList.add('open');
  }

  refreshStreakBadge();
  // Если сегодняшняя награда ещё не забрана — автоматически показываем окно при входе в портал
  if (!getStreakState().claimedToday) {
    setTimeout(openDailyModal, 650);
  }
})();
(function() {
  const ref = document.getElementById('shop-btn');
  const bar = ref?.parentElement;
  if (!ref || !bar) return;

  const rndBtn = document.createElement('button');
  rndBtn.type = 'button';
  rndBtn.className = ref.className;
  rndBtn.innerHTML = '🎲 Случайная';
  rndBtn.onclick = () => {
    const g = GAMES[Math.floor(Math.random() * GAMES.length)];
    if (!g) return;
    document.body.style.transition = '0.2s';
    document.body.style.opacity = '0';
    setTimeout(() => { location.href = g.f; }, 160);
  };
  bar.appendChild(rndBtn);
})();

