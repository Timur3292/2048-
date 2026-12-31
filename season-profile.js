(function() {
  const MONTHS_RU = ['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];
  const now = new Date();
  const curMonth = now.getMonth();
  const seasonKey = now.getFullYear() + '-' + curMonth;
  const daysInMonth = new Date(now.getFullYear(), curMonth + 1, 0).getDate();
  const daysLeft = Math.max(1, daysInMonth - now.getDate() + 1);

  const SEASON_META = [
    { name: 'Зимний Сезон ❄️', title: 'Снежный Король ❄️', skin: 'theme-season-winter', skinName: 'Ледяной Сезон ❄️' },
    { name: 'Весенний Сезон 🌷', title: 'Хранитель Весны 🌷', skin: 'theme-season-spring', skinName: 'Весенний Сезон 🌷' },
    { name: 'Летний Сезон ☀️', title: 'Повелитель Солнца ☀️', skin: 'theme-season-summer', skinName: 'Солнечный Сезон ☀️' },
    { name: 'Осенний Сезон 🍁', title: 'Листопадный Мастер 🍁', skin: 'theme-season-autumn', skinName: 'Золотая Осень 🍁' }
  ];
  const sIdx = (curMonth === 11 || curMonth === 0 || curMonth === 1) ? 0 : (curMonth < 5 ? 1 : (curMonth < 8 ? 2 : 3));
  const CUR_SEASON = SEASON_META[sIdx];

  const DEFAULT_AVAS = ['🎮','🦊','🦁','🐱'];
  const AVATARS = ['🎮','🦊','🦁','🐱','🤖','🐉','👾','🧙','👑','🚀','⚡','🔥'];
  const FRAMES = [
    { id: 'f0', name: 'Базовая', css: '2px solid rgba(255,255,255,0.4)' },
    { id: 'f1', name: 'Изумруд', css: '3px solid #10ac84; box-shadow: 0 0 10px #10ac84' },
    { id: 'f2', name: 'Золото', css: '3px solid #ffd700; box-shadow: 0 0 12px #ffd700' },
    { id: 'f3', name: 'Неон', css: '3px solid #00f3ff; box-shadow: 0 0 14px #00f3ff' },
    { id: 'f4', name: 'Сезонная', css: '3px solid #ff4757; box-shadow: 0 0 16px #ff4757, 0 0 6px #ffd700' }
  ];

  const savedSeason = localStorage.getItem('portalSeasonKey');
  if (savedSeason && savedSeason !== seasonKey) {
    localStorage.setItem('claimedBP', '[]');
    localStorage.setItem('seasonBaseXP', String(calcHardXPGlobal()));
  }
  localStorage.setItem('portalSeasonKey', seasonKey);

  function calcHardXPGlobal() {
    let xp = parseInt(localStorage.getItem('portalBonusXP')) || 0;
    GAMES.forEach((g, idx) => {
      let v = g.v();
      if (v !== 0) xp += (idx === 1 || idx === 3) ? 110 : (30 + Math.min(240, Math.floor(v / 12)));
    });
    return xp;
  }

  function getSeasonXP() {
    const base = parseInt(localStorage.getItem('seasonBaseXP')) || 0;
    return Math.max(0, calcHardXPGlobal() - base);
  }

  BP.length = 0;
  const LEVEL_REWARDS = {
    2:  { t: 'Титул: Любитель 🎮', d: 'Новый титул в гардероб', badge: 'Любитель 🎮' },
    4:  { t: 'Аватар: Робот 🤖', d: 'Новый аватар профиля', avatar: '🤖' },
    6:  { t: 'Рамка: Изумруд', d: 'Зелёное свечение профиля', frame: 'f1' },
    10: { t: 'Титул: Стратег 🧠', d: 'Новый титул в гардероб', badge: 'Стратег 🧠' },
    12: { t: 'Аватар: Дракон 🐉', d: 'Новый аватар профиля', avatar: '🐉' },
    15: { t: 'Титул: Мастер 🏆', d: 'Новый титул в гардероб', badge: 'Мастер 🏆' },
    18: { t: 'Рамка: Золото', d: 'Золотая рамка профиля', frame: 'f2' },
    20: { t: 'Аватар: Кибер-череп 👾', d: 'Редкий аватар профиля', avatar: '👾' },
    25: { t: 'Титул: Гроссмейстер 👑', d: 'Элитный титул в гардероб', badge: 'Гроссмейстер 👑' },
    28: { t: 'Рамка: Неон', d: 'Кибер-рамка профиля', frame: 'f3' },
    30: { t: 'Аватар: Маг 🧙', d: 'Мифический аватар', avatar: '🧙' },
    35: { t: 'Сезонный титул: ' + CUR_SEASON.title, d: 'Эксклюзив ' + MONTHS_RU[curMonth], badge: CUR_SEASON.title },
    38: { t: 'Рамка: Легенда Сезона', d: 'Огненно-золотая рамка', frame: 'f4' },
    40: { t: 'Стиль: ' + CUR_SEASON.skinName, d: 'Эксклюзивная тема оформления!', skin: CUR_SEASON.skin }
  };

  for (let i = 1; i !== 41; i++) {
    if (LEVEL_REWARDS[i]) {
      BP.push(Object.assign({ l: i }, LEVEL_REWARDS[i]));
    } else {
      const coins = 120 + Math.floor(i / 5) * 60;
      BP.push({ l: i, t: 'Казна уровня ' + i, d: '+' + coins + ' 🪙', c: coins });
    }
  }
  const STEP_XP = 220;
  const getSeasonLvl = () => Math.min(40, Math.floor(getSeasonXP() / STEP_XP) + 1);

  // Синхронизирует ВСЕ награды (аватары, рамки, титулы, стили) с уже забранными уровнями пропуска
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
      '    <div class="stat-box"><div class="stat-v">' + os.length + ' / 17</div><div class="stat-l">Стилей собрано</div></div>',
      '  </div>',
      '</div>',
      '<div>',
      '  <div class="i-t" style="margin-bottom:4px;">💾 Перенос сохранений (без интернета)</div>',
      '  <textarea class="save-box" id="save-code" placeholder="Нажми «Экспорт», чтобы получить код, или вставь код с другого устройства..."></textarea>',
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
    AVATARS.forEach(em => {
      const ok = ua.includes(em);
      const c = document.createElement('div'); c.className = 'chip' + (em === ava ? ' active' : '');
      c.innerText = ok ? em : '🔒';
      if (ok) c.onclick = e => { e.stopPropagation(); localStorage.setItem('portalAvatar', em); updateUI(); openProfile(); };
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
    SEASON_META.forEach(sm => {
      if (os.includes(sm.skin) && !SKINS.some(x => x.id === sm.skin)) {
        SKINS.push({ id: sm.skin, n: sm.skinName + ' (Сезон)', p: 0, bg: '', c: '', a: '', tx: '', b: '', ic: ['❄️','✨','👑','🏆'] });
      }
    });
    origShop();
  };

  document.addEventListener('pointerdown', function(e) {
    if (e.target.closest('.pill')) {
      e.preventDefault();
      e.stopImmediatePropagation();
      openProfile();
    }
  }, true);

  document.getElementById('bp-btn').onclick = window.openBP;
  document.getElementById('bp-bar').onclick = window.openBP;
  syncAllRewards();
  updateUI();
})();
(function() {
  // 1. Убираем из "Получено" уровни, которые выше текущего уровня (после ребаланса XP)
  const lvlNow = Math.min(40, Math.floor(Math.max(0, (function() {
    let xp = parseInt(localStorage.getItem('portalBonusXP')) || 0;
    GAMES.forEach((g, i) => { let v = g.v(); if (v !== 0) xp += (i === 1 || i === 3) ? 110 : (30 + Math.min(240, Math.floor(v / 12))); });
    return xp - (parseInt(localStorage.getItem('seasonBaseXP')) || 0);
  })()) / 220) + 1);

  const cl = JSON.parse(localStorage.getItem('claimedBP') || '[]');
  const validCl = cl.filter(l => l <= lvlNow);
  if (validCl.length !== cl.length) {
    localStorage.setItem('claimedBP', JSON.stringify(validCl));
    if (typeof updateUI === 'function') updateUI();
  }

  // 2. Поправляем высоту модального окна на широких экранах, чтобы шапка не обрезалась
  const fixModalH = document.createElement('style');
  fixModalH.innerHTML = '.modal { max-height: 86vh !important; margin: auto !important; }';
  document.head.appendChild(fixModalH);
})();
(function() {
  if (localStorage.getItem('portalStatsMigrated') === '1') return;

  const stats = JSON.parse(localStorage.getItem('portalPlayCounts') || '{}');

  GAMES.forEach((g, idx) => {
    const val = g.v();
    if (val === 0) return;

    let est = 1;
    // Для игр на победы или уровни берём точное число побед/уровней
    if (idx === 4 || idx === 5 || idx === 7 || idx === 8 || idx === 9 || idx === 12 || idx === 14) {
      est = val;
    } else if (idx === 1 || idx === 3) {
      // Для Сапёра и Найди пару (где рекорд — время или ходы) ставим минимум 4 партии
      est = 4;
    } else {
      // Для игр на очки оцениваем примерное число партий по рекорду
      est = Math.max(2, Math.min(25, Math.round(val / 250) + 2));
    }

    stats[g.f] = Math.max(stats[g.f] || 0, est);
  });

  localStorage.setItem('portalPlayCounts', JSON.stringify(stats));
  localStorage.setItem('portalStatsMigrated', '1');
})();
window.alert = function(msg) {
  let bg = document.getElementById('idx-alert-bg');
  if (!bg) {
    bg = document.createElement('div');
    bg.id = 'idx-alert-bg';
    bg.className = 'modal-bg open';
    bg.style.zIndex = '25000';
    bg.innerHTML = '<div class="modal" style="max-width:300px;"><div class="modal-head"><h2>💬 Уведомление</h2><button class="close-x" id="idx-al-x">✕</button></div><div class="modal-body"><div id="idx-al-txt" style="font-size:14px;line-height:1.4;"></div><button class="act-btn" style="width:100%;margin-top:8px;" id="idx-al-ok">Понятно 👍</button></div></div>';
    document.body.appendChild(bg);
    const close = () => bg.classList.remove('open');
    bg.querySelector('#idx-al-x').onclick = close;
    bg.querySelector('#idx-al-ok').onclick = close;
    bg.onclick = e => { if (e.target === bg) close(); };
  }
  document.getElementById('idx-al-txt').innerText = String(msg);
  bg.classList.add('open');
};
(function() {
  let vp = document.querySelector('meta[name="viewport"]');
  if (vp && !vp.content.includes('viewport-fit=cover')) {
    vp.content += ', viewport-fit=cover';
  }
  const safeMain = document.createElement('style');
  safeMain.innerHTML = [
    'html { min-height: 100dvh; }',
    'body {',
    '  min-height: 100dvh !important;',
    '  background-attachment: fixed !important;',
    '  padding-top: calc(14px + env(safe-area-inset-top, 0px)) !important;',
    '  padding-bottom: calc(24px + env(safe-area-inset-bottom, 0px)) !important;',
    '  padding-left: calc(12px + env(safe-area-inset-left, 0px)) !important;',
    '  padding-right: calc(12px + env(safe-area-inset-right, 0px)) !important;',
    '}',
    '.modal-bg {',
    '  padding-top: calc(14px + env(safe-area-inset-top, 0px)) !important;',
    '  padding-bottom: calc(14px + env(safe-area-inset-bottom, 0px)) !important;',
    '}'
  ].join('\n');
  document.head.appendChild(safeMain);
})();
(function() {
  // 1. Обновляем подзаголовок портала на 20 игр
  const sub = document.querySelector('.sub');
  if (sub) sub.innerText = '20 офлайн-игр в твоём кармане • Работает без интернета';

  // 2. Добавляем 4 детализированные SVG-иконки для юбилейной четвёрки
  ICONS['checkers.html'] = `<svg class="svg-ico" viewBox="0 0 64 64">
    <rect width="64" height="64" rx="15" fill="#5d4037"/>
    <rect x="10" y="10" width="22" height="22" fill="#f0d9b5"/><rect x="32" y="10" width="22" height="22" fill="#b58863"/>
    <rect x="10" y="32" width="22" height="22" fill="#b58863"/><rect x="32" y="32" width="22" height="22" fill="#f0d9b5"/>
    <circle cx="21" cy="43" r="8" fill="#fff" stroke="#7f8fa6" stroke-width="2"/>
    <circle cx="43" cy="21" r="8" fill="#1e272e" stroke="#ffd700" stroke-width="2"/>
    <text x="43" y="24" text-anchor="middle" font-size="9" fill="#ffd700">👑</text>
  </svg>`;

  ICONS['wallkickers.html'] = `<svg class="svg-ico" viewBox="0 0 64 64">
    <rect width="64" height="64" rx="15" fill="#18202c"/>
    <rect x="6" y="6" width="8" height="52" rx="2" fill="#4b5563"/><rect x="50" y="6" width="8" height="52" rx="2" fill="#4b5563"/>
    <line x1="14" y1="6" x2="14" y2="58" stroke="#00f3ff" stroke-width="2"/><line x1="50" y1="6" x2="50" y2="58" stroke="#00f3ff" stroke-width="2"/>
    <polygon points="50,18 42,22 50,26" fill="#ff4757"/><polygon points="50,26 42,30 50,34" fill="#ff4757"/>
    <rect x="24" y="26" width="16" height="16" rx="4" transform="rotate(-18 32 34)" fill="#2ed573" stroke="#fff" stroke-width="2"/>
  </svg>`;

  ICONS['flappy.html'] = `<svg class="svg-ico" viewBox="0 0 64 64">
    <rect width="64" height="64" rx="15" fill="#38bdf8"/>
    <rect x="38" y="6" width="14" height="18" fill="#22c55e" stroke="#15803d" stroke-width="2"/>
    <rect x="38" y="40" width="14" height="18" fill="#22c55e" stroke="#15803d" stroke-width="2"/>
    <ellipse cx="24" cy="31" rx="11" ry="9" fill="#facc15" stroke="#1e293b" stroke-width="2"/>
    <circle cx="28" cy="28" r="3" fill="#fff"/><circle cx="29" cy="28" r="1.5" fill="#000"/>
    <polygon points="34,30 42,32 34,35" fill="#f97316"/>
  </svg>`;

  ICONS['corners.html'] = `<svg class="svg-ico" viewBox="0 0 64 64">
    <rect width="64" height="64" rx="15" fill="#b58863"/>
    <circle cx="19" cy="45" r="7" fill="#10ac84" stroke="#fff" stroke-width="1.8"/>
    <circle cx="33" cy="45" r="7" fill="#10ac84" stroke="#fff" stroke-width="1.8"/>
    <circle cx="19" cy="31" r="7" fill="#10ac84" stroke="#fff" stroke-width="1.8"/>
    <circle cx="45" cy="19" r="7" fill="#ff4757" stroke="#fff" stroke-width="1.8"/>
    <path d="M26 38 L38 26 M32 26 L38 26 L38 32" stroke="#ffd700" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  </svg>`;

  // 3. Добавляем 4 новые игры в общий список (становится ровно 20 игр!)
  if (GAMES.length === 16) {
    GAMES.push(
      { f: 'checkers.html', n: 'Шашки', v: () => gMax(['winsCheckers']), t: v => v !== 0 ? 'Побед: ' + v : 'Бот и на двоих' },
      { f: 'wallkickers.html', n: 'Wall Kickers', v: () => gMax(['bestWall']), t: v => v !== 0 ? 'Рекорд: ' + v + ' м' : 'Прыжки по стенам' },
      { f: 'flappy.html', n: 'Flappy Bird', v: () => gMax(['bestFlappy']), t: v => v !== 0 ? 'Рекорд: ' + v : 'Полёт между труб' },
      { f: 'corners.html', n: 'Уголки', v: () => gMax(['winsCorners']), t: v => v !== 0 ? 'Побед: ' + v : 'Займи угол врага' }
    );
  }

  // 4. Обновляем ачивку "Абсолют портала" на все 20 игр и добавляем 16 новых испытаний (всего 77 ачивок!)
  const absAch = ACHS.find(a => a.id === 'g5');
  if (absAch) {
    absAch.d = 'Рекорды во всех 20 играх!';
    absAch.c = 1500;
    absAch.x = 1000;
  }

  const EXTRA_RULES = [
    [16, 'Шашки', Array.of(3, 10, 20, 35), 'побед'],
    [17, 'Wall Kickers', Array.of(40, 100, 200, 350), 'м'],
    [18, 'Flappy Bird', Array.of(10, 25, 50, 100), 'труб'],
    [19, 'Уголки', Array.of(3, 10, 20, 35), 'побед']
  ];
  EXTRA_RULES.forEach(([gi, nm, arr, unit]) => arr.forEach((val, idx) => {
    const aid = 'hr20_' + gi + '_' + idx;
    if (!ACHS.some(a => a.id === aid)) {
      ACHS.push({
        id: aid,
        t: nm + ' • Ранг ' + (idx + 1),
        d: 'Набери ' + val + ' ' + unit,
        c: 130 + idx * 95,
        x: 95 + idx * 65,
        ok: () => { let cur = GAMES[gi].v(); return cur !== 0 && Math.max(cur, val) === cur; }
      });
    }
  }));

  const achH2 = document.querySelector('#m-ach h2');
  if (achH2) achH2.innerText = '🏆 Достижения (' + ACHS.length + ')';

  renderGrid();
  updateUI();
  setTimeout(checkToasts, 350);
})();
(function() {
  const MAP = { 'Wall Kickers': 'Прыгун по стенам', 'Flappy Bird': 'Птичий полёт' };
  GAMES.forEach(g => { if (MAP[g.n]) g.n = MAP[g.n]; });
  ACHS.forEach(a => Object.keys(MAP).forEach(k => { if (a.t.includes(k)) a.t = a.t.replace(k, MAP[k]); }));
  if (typeof renderGrid === 'function') renderGrid();
})();
