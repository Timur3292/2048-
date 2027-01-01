(function() {
  const ALL_THEMES = {
    '': { name: 'Классика', bg: 'linear-gradient(135deg,#faf8ef,#f3e9d2)', panel: '#bbada0', btn: '#8f7a66', txt: '#776e65', brd: 'transparent', icons: ['🎮','🏆','🎲','⭐'], food: '🍎', s1: '#10ac84', s2: '#0e8c6b', head: '#0a6b52', p1Col: '#ff4757', p2Col: '#feca57', tileBg: '#edc22e', tileTxt: '#fff', deck: ['🍎','🍌','🍇','🍓','🍒','🍍','🥝','🍉','🥑','🍑'], d1: '1', d2: '2' },
    'theme-sakura': { name: 'Сакура 🌸', bg: 'radial-gradient(circle at top,#3d1226,#1a0610)', panel: '#2b0b19', btn: '#4a152c', txt: '#ffb7c5', brd: '#ffb7c5', icons: ['🌸','⛩️','🏮','🍡'], fall: '🌸', food: '🍡', s1: '#ff758f', s2: '#ff4d6d', head: '#fff0f3', p1Col: '#ff4d6d', p2Col: '#ffd1dc', tileBg: 'linear-gradient(135deg,#ff758f,#c9184a)', tileTxt: '#fff', deck: ['🌸','⛩️','🏮','🍡','🎐','🌺','💮','🎎','🦊','🍵'], d1: '🌸', d2: '🏮' },
    'theme-forest': { name: 'Изумрудный лес 🌲', bg: 'radial-gradient(circle at top,#134e32,#072115)', panel: '#0b2e1d', btn: '#196f3d', txt: '#2ecc71', brd: '#2ecc71', icons: ['🌲','🍃','🦌','🍄'], fall: '🍃', food: '🍄', s1: '#2ecc71', s2: '#27ae60', head: '#a9dfbf', p1Col: '#2ecc71', p2Col: '#e67e22', tileBg: 'linear-gradient(135deg,#27ae60,#145a32)', tileTxt: '#fff', deck: ['🌲','🍄','🦌','🦊','🦉','🌿','🌰','🍓','🐝','🦋'], d1: '🌲', d2: '🍄' },
    'theme-xmas': { name: 'Новый год 🎄', bg: 'radial-gradient(circle at top,#0f3d2e,#061c15)', panel: '#0b2e22', btn: '#14533e', txt: '#ffd700', brd: '#ffd700', icons: ['🎄','🎁','⛄','❄️'], fall: '❄️', food: '🎁', s1: '#e74c3c', s2: '#2ecc71', head: '#ffd700', p1Col: '#e74c3c', p2Col: '#ffd700', tileBg: 'linear-gradient(135deg,#c0392b,#1e8449)', tileTxt: '#fff', deck: ['🎄','🎁','⛄','❄️','🎅','🦌','🔔','🍪','🕯️','⭐'], d1: '🎄', d2: '🎁' },
    'theme-lava': { name: 'Лава и магма 🌋', bg: 'radial-gradient(circle at top,#4a0e0e,#1a0303)', panel: '#2b0606', btn: '#781818', txt: '#ff6b35', brd: '#ff6b35', icons: ['🌋','🔥','☄️','💥'], fall: '🔥', food: '🔥', s1: '#ff5722', s2: '#ff9800', head: '#fff3e0', p1Col: '#ff3838', p2Col: '#ff9f1a', tileBg: 'linear-gradient(135deg,#ff5722,#b33939)', tileTxt: '#fff', deck: ['🌋','🔥','☄️','💥','🐉','🧨','⚡','☀️','🌶️','🪨'], d1: '🌋', d2: '🔥' },
    'theme-neon': { name: 'Кибер-Неон ⚡', bg: 'radial-gradient(circle at top,#1a0b2e,#090414)', panel: '#120924', btn: '#1e1238', txt: '#00f3ff', brd: '#00f3ff', icons: ['⚡','💎','🔮','🕹️'], food: '💎', s1: '#00f3ff', s2: '#ff007f', head: '#ffffff', p1Col: '#00f3ff', p2Col: '#ff007f', tileBg: 'linear-gradient(135deg,#00f3ff,#7b2cbf)', tileTxt: '#fff', deck: ['⚡','💎','🔮','🕹️','👾','🎧','🔥','🚀','🛸','💿'], d1: '⚡', d2: '💎' },
    'theme-ocean': { name: 'Океанская глубина 🌊', bg: 'radial-gradient(circle at top,#0a3d62,#041829)', panel: '#06243b', btn: '#135c8a', txt: '#48dbfb', brd: '#48dbfb', icons: ['🌊','🐠','🐬','🐚'], food: '🐠', s1: '#00a8ff', s2: '#0097e6', head: '#dff9fb', p1Col: '#00d2d3', p2Col: '#ff6b6b', tileBg: 'linear-gradient(135deg,#0abde3,#2e86de)', tileTxt: '#fff', deck: ['🌊','🐠','🐬','🐚','🐙','🦈','🦀','🐳','🪸','⚓'], d1: '🐬', d2: '🐠' },
    'theme-space': { name: 'Глубокий Космос 🚀', bg: 'radial-gradient(circle at bottom,#1b2735,#090a0f)', panel: '#16202c', btn: '#263547', txt: '#dbeafe', brd: '#60a5fa', icons: ['🪐','🚀','⭐','🛸'], food: '⭐', s1: '#60a5fa', s2: '#3b82f6', head: '#f8fafc', p1Col: '#60a5fa', p2Col: '#f59e0b', tileBg: 'linear-gradient(135deg,#3b82f6,#1d4ed8)', tileTxt: '#fff', deck: ['🪐','🚀','🛸','☄️','⭐','🌙','👽','🌞','🔭','🛰️'], d1: '🚀', d2: '🪐' },
    'theme-gold': { name: 'Золотой люкс 👑', bg: 'radial-gradient(circle at top,#4d3b0b,#1c1502)', panel: '#2b2004', btn: '#6e560d', txt: '#ffd700', brd: '#ffd700', icons: ['👑','💰','🪙','🏆'], fall: '🪙', food: '💰', s1: '#ffd700', s2: '#f39c12', head: '#ffffff', p1Col: '#ffd700', p2Col: '#2f3542', tileBg: 'linear-gradient(135deg,#f1c40f,#b7950b)', tileTxt: '#1e272e', deck: ['👑','💰','🪙','🏆','💎','🥂','🏎️','⌚','💍','🔑'], d1: '👑', d2: '💰' },
    'theme-sunset': { name: 'Ретро-закат 🌴', bg: 'linear-gradient(180deg,#120428,#3b0d54 45%,#b82958 78%,#ff7b00)', panel: '#1f0836', btn: '#4a126b', txt: '#ffe600', brd: '#ff9e00', icons: ['🌴','🌅','🍒','🕶️'], food: '🍒', s1: '#ff9e00', s2: '#ff007f', head: '#ffe600', p1Col: '#ff9e00', p2Col: '#ff007f', tileBg: 'linear-gradient(135deg,#ff7b00,#b82958)', tileTxt: '#fff', deck: ['🌴','🌅','🍒','🕶️','🍹','🦩','🍍','🌊','🎸','🏄'], d1: '🌴', d2: '🍒' },
    'theme-cyber': { name: 'Киберпанк 2077 🦾', bg: 'radial-gradient(circle at top,#3d2c00,#0d0d12)', panel: '#18181f', btn: '#3b2e05', txt: '#facc15', brd: '#facc15', icons: ['🦾','⚡','🔋','📡'], food: '🔋', s1: '#facc15', s2: '#00f3ff', head: '#ffffff', p1Col: '#facc15', p2Col: '#00f3ff', tileBg: 'linear-gradient(135deg,#eab308,#ca8a04)', tileTxt: '#09090b', deck: ['🦾','⚡','🔋','📡','🤖','🧬','🔫','🕶️','🏍️','💾'], d1: '🦾', d2: '🔋' },
    'theme-halloween': { name: 'Хэллоуин 🎃', bg: 'radial-gradient(circle at top,#3b1747,#14051a)', panel: '#220a2b', btn: '#4e1d5e', txt: '#ff9f1c', brd: '#ff9f1c', icons: ['🎃','👻','🦇','🕷️'], fall: '🎃', food: '🍬', s1: '#ff9f1c', s2: '#9b59b6', head: '#fff', p1Col: '#ff9f1c', p2Col: '#9b59b6', tileBg: 'linear-gradient(135deg,#ff9f1c,#6c3483)', tileTxt: '#fff', deck: ['🎃','👻','🦇','🕷️','🍬','🧙','💀','🕯️','🦉','🕸️'], d1: '🎃', d2: '👻' },
    'theme-candy': { name: 'Сладости 🍩', bg: 'linear-gradient(135deg,#ff9ff3,#feca57)', panel: '#ff6b81', btn: '#ff4757', txt: '#ffffff', brd: '#ffffff', icons: ['🍩','🍭','🧁','🍬'], fall: '🍬', food: '🍩', s1: '#ff6b81', s2: '#54a0ff', head: '#fff', p1Col: '#ff6b81', p2Col: '#54a0ff', tileBg: 'linear-gradient(135deg,#ff9ff3,#ff6b81)', tileTxt: '#fff', deck: ['🍩','🍭','🧁','🍬','🍰','🍦','🍪','🍫','🍓','🍒'], d1: '🍩', d2: '🧁' },
    'theme-matrix': { name: 'Матрица 💻', bg: '#000a00', panel: '#001a00', btn: '#003300', txt: '#00ff41', brd: '#00ff41', icons: ['💻','0','1','📟'], fall: '1', food: '💊', s1: '#00ff41', s2: '#008f11', head: '#ccffda', p1Col: '#00ff41', p2Col: '#005f15', tileBg: 'linear-gradient(135deg,#008f11,#003b00)', tileTxt: '#00ff41', deck: ['💻','📟','🔋','💾','🔌','📡','🧬','🤖','🔐','🕶️'], d1: '1', d2: '0' },
    'theme-aurora': { name: 'Северное сияние 🌌', bg: 'linear-gradient(180deg,#091526,#0f3847 50%,#165b4a)', panel: '#0b2936', btn: '#145a53', txt: '#64dfdf', brd: '#64dfdf', icons: ['🌌','❄️','✨','🏔️'], fall: '✨', food: '✨', s1: '#64dfdf', s2: '#80ffdb', head: '#ffffff', p1Col: '#64dfdf', p2Col: '#a29bfe', tileBg: 'linear-gradient(135deg,#00b4d8,#2ec4b6)', tileTxt: '#091526', deck: ['🌌','❄️','✨','🏔️','🦌','🐺','🦉','🌲','🌙','☄️'], d1: '🌌', d2: '✨' },
    'theme-amethyst': { name: 'Королевский аметист 💎', bg: 'radial-gradient(circle at top,#3c1361,#160426)', panel: '#260a40', btn: '#4c197a', txt: '#d8b4fe', brd: '#d8b4fe', icons: ['💎','🔮','✨','👑'], food: '💎', s1: '#c084fc', s2: '#9333ea', head: '#ffffff', p1Col: '#d8b4fe', p2Col: '#f472b6', tileBg: 'linear-gradient(135deg,#9333ea,#581c87)', tileTxt: '#fff', deck: ['💎','🔮','✨','👑','🦄','🍇','🪻','🪄','🌙','💜'], d1: '💎', d2: '🔮' },
    'theme-mell': { name: 'Меллстрой 👑 (VIP)', bg: 'linear-gradient(rgba(5,20,12,0.82),rgba(5,20,12,0.9)),url(mell_bg.jpg) center/cover', panel: '#072414', btn: '#0f4729', txt: '#ffd700', brd: '#ffd700', icons: ['💸','👑','💎','🪙'], food: '🐣', s1: '#ffd700', s2: '#2ed573', head: '#ffffff', p1Col: '#ffd700', p2Col: '#2ed573', tileBg: 'linear-gradient(135deg,#ffd700,#10ac84)', tileTxt: '#05140c', deck: ['💸','👑','💎','🪙','🥂','🏎️','🎰','💵','🔥','🏆'], d1: '👑', d2: '💸' },
    'theme-m0': { name: 'Январский Ледник 🧊', bg: 'radial-gradient(circle at top,#0c4a6e,#020617)', panel: '#082f49', btn: '#0369a1', txt: '#38bdf8', brd: '#7dd3fc', icons: ['🧊','❄️','🐧','🏔️'], fall: '❄️', food: '🧊', s1: '#38bdf8', s2: '#0284c7', head: '#fff', p1Col: '#38bdf8', p2Col: '#f43f5e', tileBg: 'linear-gradient(135deg,#0284c7,#0369a1)', tileTxt: '#fff', deck: ['🧊','❄️','🐧','🏔️','🎿','🧣','💎','🌨️','🐻‍❄️','✨'], d1: '🧊', d2: '🐧' },
    'theme-m1': { name: 'Февральский Шторм ⚡', bg: 'radial-gradient(circle at top,#311042,#090314)', panel: '#1e092b', btn: '#581c87', txt: '#e879f9', brd: '#d946ef', icons: ['⚡','🌩️','🔮','🛸'], fall: '⚡', food: '⚡', s1: '#e879f9', s2: '#8b5cf6', head: '#fff', p1Col: '#e879f9', p2Col: '#22d3ee', tileBg: 'linear-gradient(135deg,#c026d3,#7e22ce)', tileTxt: '#fff', deck: ['⚡','🌩️','🔮','🛸','🤖','👾','💎','🚀','🔋','💿'], d1: '⚡', d2: '🔮' },
    'theme-m2': { name: 'Мартовский Первоцвет 🌷', bg: 'radial-gradient(circle at top,#14532d,#052e16)', panel: '#0f3d22', btn: '#15803d', txt: '#86efac', brd: '#4ade80', icons: ['🌷','🌱','🦋','☀️'], fall: '🌷', food: '🍓', s1: '#4ade80', s2: '#16a34a', head: '#fef08a', p1Col: '#fb7185', p2Col: '#4ade80', tileBg: 'linear-gradient(135deg,#16a34a,#15803d)', tileTxt: '#fff', deck: ['🌷','🌱','🦋','☀️','🍓','🐝','🌸','🍀','🌈','🐦'], d1: '🌷', d2: '🦋' },
    'theme-m3': { name: 'Апрельская Орбита 🪐', bg: 'radial-gradient(circle at top,#1e1b4b,#09071a)', panel: '#17143b', btn: '#3730a3', txt: '#a5b4fc', brd: '#818cf8', icons: ['🪐','🚀','☄️','🌌'], fall: '✨', food: '⭐', s1: '#818cf8', s2: '#4f46e5', head: '#fff', p1Col: '#818cf8', p2Col: '#fbbf24', tileBg: 'linear-gradient(135deg,#4f46e5,#312e81)', tileTxt: '#fff', deck: ['🪐','🚀','☄️','🌌','🛸','🌙','👽','🌞','🔭','🛰️'], d1: '🚀', d2: '🪐' },
    'theme-m4': { name: 'Майский Изумруд 🌿', bg: 'radial-gradient(circle at top,#064e3b,#022c22)', panel: '#043b2d', btn: '#047857', txt: '#6ee7b7', brd: '#34d399', icons: ['🌿','🍀','🦚','💎'], fall: '🍀', food: '🍏', s1: '#34d399', s2: '#059669', head: '#fff', p1Col: '#34d399', p2Col: '#f59e0b', tileBg: 'linear-gradient(135deg,#059669,#065f46)', tileTxt: '#fff', deck: ['🌿','🍀','🦚','💎','🍏','🐢','🌳','🦎','🥝','✨'], d1: '🍀', d2: '💎' },
    'theme-m5': { name: 'Июньский Рассвет 🌅', bg: 'linear-gradient(135deg,#be185d,#ea580c)', panel: '#500724', btn: '#9d174d', txt: '#fbcfe8', brd: '#f472b6', icons: ['🌅','🦩','🍑','🌺'], fall: '🌺', food: '🍑', s1: '#f472b6', s2: '#fb923c', head: '#fff', p1Col: '#f472b6', p2Col: '#fde047', tileBg: 'linear-gradient(135deg,#db2777,#ea580c)', tileTxt: '#fff', deck: ['🌅','🦩','🍑','🌺','🍹','🌴','🍍','☀️','🦋','🍓'], d1: '🦩', d2: '🌺' },
    'theme-season-summer': { name: 'Солнечный Сезон ☀️', bg: 'linear-gradient(135deg,#f59e0b,#ea580c)', panel: '#7c2d12', btn: '#c2410c', txt: '#fef08a', brd: '#fde047', icons: ['☀️','🏖️','🍉','🌴'], fall: '☀️', food: '🍉', s1: '#fde047', s2: '#fb923c', head: '#fff', p1Col: '#fde047', p2Col: '#38bdf8', tileBg: 'linear-gradient(135deg,#f59e0b,#d97706)', tileTxt: '#fff', deck: ['☀️','🏖️','🍉','🌴','🍹','🦀','🏄','🐚','🍍','🕶️'], d1: '☀️', d2: '🍉' }
  };
  let vp = document.querySelector('meta[name="viewport"]');
  if (vp && !vp.content.includes('viewport-fit=cover')) vp.content += ', viewport-fit=cover';

  const styleTag = document.createElement('style');
  styleTag.innerHTML = [
    'html { min-height: 100dvh; height: -webkit-fill-available; }',
    'body { min-height: 100dvh !important; background-attachment: fixed !important; background-size: cover !important; padding-top: max(12px, env(safe-area-inset-top)) !important; padding-bottom: max(12px, env(safe-area-inset-bottom)) !important; padding-left: max(8px, env(safe-area-inset-left)) !important; padding-right: max(8px, env(safe-area-inset-right)) !important; }',
    '#floats, #scene, .bg-floats, .scene { pointer-events: none !important; z-index: 1 !important; position: fixed !important; top: calc(-1 * env(safe-area-inset-top, 0px)) !important; bottom: calc(-1 * env(safe-area-inset-bottom, 0px)) !important; left: 0 !important; right: 0 !important; }',
    '.header, .controls, .turn-banner, .status, .next-bar, .turn-pill, .combo-bar, .prep-bar { position: relative !important; z-index: 50 !important; pointer-events: auto !important; }',
    'button, .opt-btn { border-radius: 10px !important; box-shadow: 0 4px 0 rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.28) !important; transition: transform 0.08s ease, box-shadow 0.08s ease !important; pointer-events: auto !important; cursor: pointer !important; }',
    'button:active, .opt-btn:active { transform: translateY(3px) !important; box-shadow: 0 1px 0 rgba(0,0,0,0.28) !important; }',
    '.score-box { border-radius: 10px !important; box-shadow: inset 0 1px 0 rgba(255,255,255,0.22), 0 4px 10px rgba(0,0,0,0.18) !important; }',
    '.grid, .big-grid, .board, .pad-grid, .maze-wrap, .board-wrap { border-radius: 16px !important; box-shadow: 0 14px 32px rgba(0,0,0,0.32), inset 0 2px 6px rgba(0,0,0,0.35) !important; }',
    '.tile, .block, .cell.filled { border-radius: 9px !important; box-shadow: inset 0 2px 0 rgba(255,255,255,0.38), inset 0 -3px 0 rgba(0,0,0,0.25), 0 3px 6px rgba(0,0,0,0.2) !important; }',
    '.disc, .piece { box-shadow: inset 0 3px 5px rgba(255,255,255,0.45), inset 0 -3px 5px rgba(0,0,0,0.35), 0 3px 6px rgba(0,0,0,0.3) !important; }',
    '.tube { border-radius: 0 0 18px 18px !important; box-shadow: inset 4px 0 8px rgba(255,255,255,0.22), inset -3px 0 6px rgba(0,0,0,0.25), 0 6px 14px rgba(0,0,0,0.25) !important; }',
    '.pad { border-radius: 16px !important; box-shadow: inset 0 3px 0 rgba(255,255,255,0.35), inset 0 -5px 0 rgba(0,0,0,0.3), 0 6px 12px rgba(0,0,0,0.25) !important; }',
    '.modal-bg, .end-bg, .c-pop-bg, .pass-screen { z-index: 9999 !important; padding-top: max(14px, env(safe-area-inset-top)) !important; padding-bottom: max(14px, env(safe-area-inset-bottom)) !important; }',
    '.modal, .end-card { border-radius: 18px !important; box-shadow: 0 20px 50px rgba(0,0,0,0.55) !important; pointer-events: auto !important; }',
    'body.custom-theme h1, body.custom-theme .turn-banner, body.custom-theme .status, body.custom-theme .next-bar, body.custom-theme .combo-bar, body.custom-theme .hint { color: var(--t-txt) !important; }',
    'body.custom-theme .score-box, body.custom-theme button, body.custom-theme .modal select { background: var(--t-btn) !important; border: 1px solid var(--t-brd) !important; color: #fff !important; }',
    'body.custom-theme .grid, body.custom-theme .big-grid, body.custom-theme .board, body.custom-theme .pad-grid, body.custom-theme .maze-wrap, body.custom-theme .board-wrap { background: var(--t-panel) !important; border: 2px solid var(--t-brd) !important; }',
    'body.custom-theme .modal, body.custom-theme .end-card { background: var(--t-panel) !important; color: #fff !important; border: 2px solid var(--t-brd) !important; }',
    'body.custom-theme .disc.p1, body.custom-theme .piece.black { background: var(--t-p1) !important; border: 2px solid #fff !important; }',
    'body.custom-theme .disc.p2, body.custom-theme .piece.white { background: var(--t-p2) !important; border: 2px solid #fff !important; }',
    'body.custom-theme .cell.filled, body.custom-theme .tile-2, body.custom-theme .tile-4, body.custom-theme .tile-8 { background: var(--t-tile) !important; color: var(--t-tile-txt) !important; border: 1px solid var(--t-brd) !important; }',
    'body.custom-theme .sub-cell { color: var(--t-txt) !important; }',
    'body.theme-mell .card:not(.open):not(.matched) { background: linear-gradient(135deg,#0f4729,#061f11) !important; border: 2px solid #ffd700 !important; color: #ffd700 !important; }',
    '.c-sel-btn { display: inline-flex; align-items: center; justify-content: space-between; gap: 8px; min-width: 126px; max-width: 175px; background: var(--t-btn, #8f7a66) !important; color: #fff !important; border: 1.5px solid var(--t-brd, rgba(255,255,255,0.3)) !important; border-radius: 10px !important; padding: 7px 10px !important; font-size: 13px !important; font-weight: 800 !important; cursor: pointer !important; }',
    '.c-sel-lbl { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }',
    '.c-pop-bg { position: fixed; inset: 0; background: rgba(0,0,0,0.68); display: none; align-items: center; justify-content: center; z-index: 25000 !important; padding: 16px; }',
    '.c-pop-bg.open { display: flex; }',
    '.c-pop-box { background: var(--t-panel, #faf8ef); color: var(--t-txt, #776e65); border: 2px solid var(--t-brd, #bbada0); border-radius: 18px; width: 100%; max-width: 310px; max-height: 75vh; display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 20px 50px rgba(0,0,0,0.6); }',
    '.c-pop-head { padding: 12px 15px; font-size: 16px; font-weight: 900; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(128,128,128,0.25); }',
    '.c-pop-list { padding: 10px; overflow-y: auto; display: flex; flex-direction: column; gap: 7px; }',
    '.c-opt { width: 100%; text-align: left; padding: 10px 12px !important; border-radius: 11px !important; background: rgba(128,128,128,0.14) !important; color: inherit !important; border: 1px solid rgba(128,128,128,0.25) !important; font-size: 14px !important; font-weight: 700 !important; display: flex; justify-content: space-between; align-items: center; box-shadow: none !important; }',
    '.c-opt.active { background: #10ac84 !important; color: #fff !important; border-color: #10ac84 !important; }',
    'body.custom-theme .c-pop-box { background: var(--t-panel) !important; color: #fff !important; border-color: var(--t-brd) !important; }'
  ].join('\n');
  document.head.appendChild(styleTag);
  const imgHead = new Image(); imgHead.src = 'mell_head.png';
  const imgFood = new Image(); imgFood.src = 'mell_food.png';

  function makeMemeImg(src, cls, fallback) {
    const img = document.createElement('img');
    img.src = src; img.className = cls;
    img.onerror = function() { const sp = document.createElement('span'); sp.innerText = fallback; this.replaceWith(sp); };
    return img;
  }

  function syncGameTheme(id) {
    const t = ALL_THEMES[id] || ALL_THEMES[''];
    localStorage.setItem('globalSkin', id || '');
    document.body.className = id || '';
    if (id) {
      document.body.classList.add('custom-theme');
      document.body.style.background = t.bg;
      document.body.style.setProperty('--t-panel', t.panel);
      document.body.style.setProperty('--t-btn', t.btn);
      document.body.style.setProperty('--t-txt', t.txt);
      document.body.style.setProperty('--t-brd', t.brd);
      document.body.style.setProperty('--t-p1', t.p1Col);
      document.body.style.setProperty('--t-p2', t.p2Col);
      document.body.style.setProperty('--t-tile', t.tileBg);
      document.body.style.setProperty('--t-tile-txt', t.tileTxt);
    } else {
      document.body.style.background = '';
    }
    const fl = document.getElementById('floats'), sc = document.getElementById('scene');
    if (fl) {
      fl.innerHTML = '';
      for (let i = 0; i !== 10; i++) {
        let d = document.createElement('div'); d.className = 'bg-float'; d.innerText = t.icons[i % 4];
        d.style.cssText = 'left:'+(i*9+4)+'%;font-size:24px;animation-delay:'+(-i*2)+'s;';
        fl.appendChild(d);
      }
    }
    if (sc) {
      sc.innerHTML = '';
      if (id === 'theme-mell') {
        const c1 = makeMemeImg('mell_head.png', 'mell-corner', '👑');
        c1.style.cssText = 'position:fixed;bottom:6px;left:8px;width:54px;height:54px;border-radius:50%;border:2px solid #ffd700;object-fit:cover;';
        const c2 = makeMemeImg('mell_win.png', 'mell-corner', '💸');
        c2.style.cssText = 'position:fixed;bottom:6px;right:8px;width:54px;height:54px;border-radius:12px;border:2px solid #ffd700;object-fit:cover;';
        sc.appendChild(c1); sc.appendChild(c2);
        const pics = ['mell_head.png', 'mell_food.png'];
        for (let i = 0; i !== 16; i++) {
          let im = document.createElement('img'); im.src = pics[i % 2]; im.onerror = () => im.style.display = 'none';
          im.style.cssText = 'position:absolute;top:-45px;left:'+(Math.random()*94)+'%;width:32px;height:32px;border-radius:50%;object-fit:cover;animation:fall '+(5+Math.random()*5)+'s linear infinite;animation-delay:'+(-Math.random()*8)+'s;';
          sc.appendChild(im);
        }
      } else if (t.fall) {
        for (let i = 0; i !== 24; i++) {
          let f = document.createElement('div'); f.innerText = t.fall;
          f.style.cssText = 'position:absolute;top:-25px;left:'+(Math.random()*100)+'%;font-size:14px;animation:fall '+(6+Math.random()*6)+'s linear infinite;animation-delay:'+(-Math.random()*8)+'s;';
          sc.appendChild(f);
        }
      }
    }
    if (typeof SNAKE_THEMES !== 'undefined') {
      SNAKE_THEMES[id] = { bg1: t.panel, bg2: t.btn, body1: t.s1, body2: t.s2, head: t.head, foodEmoji: t.food, glow: t.brd };
      if (typeof renderFrame === 'function') renderFrame(1);
    }
    if (typeof THEMES !== 'undefined') {
      THEMES[id] = { badge: t.icons[0], deck: t.deck, icons: t.icons, p1: t.d1, p2: t.d2, symbols: t.deck, corner: '' };
      if (typeof init === 'function' && location.pathname.includes('memory')) init();
      if (typeof render === 'function' && location.pathname.includes('dots')) render();
    }
    patchMellOnly();
  }

  let busy = false;
  function patchMellOnly() {
    if (busy || (localStorage.getItem('globalSkin') || '') !== 'theme-mell') return;
    busy = true;
    document.querySelectorAll('.disc.p1, .piece.black').forEach(el => {
      if (!el.dataset.m) { el.dataset.m = '1'; el.innerHTML = ''; const im = makeMemeImg('mell_head.png', '', '👑'); im.style.cssText = 'width:80%;height:80%;border-radius:50%;object-fit:cover;border:1.5px solid #ffd700;display:block;margin:auto;'; el.appendChild(im); }
    });
    document.querySelectorAll('.disc.p2, .piece.white').forEach(el => {
      if (!el.dataset.m) { el.dataset.m = '1'; el.innerHTML = ''; const im = makeMemeImg('mell_food.png', '', '💸'); im.style.cssText = 'width:80%;height:80%;border-radius:50%;object-fit:cover;border:1.5px solid #ffd700;display:block;margin:auto;'; el.appendChild(im); }
    });
    const endCard = document.querySelector('.end-card');
    if (endCard && !endCard.querySelector('.mell-win')) {
      const im = makeMemeImg('mell_win.png', 'mell-win', '👑');
      im.style.cssText = 'width:70px;height:70px;border-radius:50%;object-fit:cover;border:3px solid #ffd700;margin:0 auto 8px;display:block;';
      endCard.prepend(im);
    }
    setTimeout(() => { busy = false; }, 80);
  }
  const sel = document.getElementById('skin-sel');
  if (sel) {
    const owned = JSON.parse(localStorage.getItem('ownedSkins') || '["","theme-sakura"]');
    if (localStorage.getItem('mellUnlocked') === '1') owned.push('theme-mell');
    sel.innerHTML = '';
    Object.keys(ALL_THEMES).forEach(k => {
      if (owned.includes(k) || k === 'theme-sakura' || k === '') {
        const opt = document.createElement('option'); opt.value = k; opt.innerText = ALL_THEMES[k].name;
        sel.appendChild(opt);
      }
    });
    sel.value = localStorage.getItem('globalSkin') || '';
    sel.onchange = () => syncGameTheme(sel.value);
  }

  if (typeof renderFrame === 'function') {
    const origRF = window.renderFrame;
    window.renderFrame = function(t) {
      origRF(t);
      if ((localStorage.getItem('globalSkin') || '') !== 'theme-mell') return;
      if (imgFood.complete && imgFood.naturalWidth !== 0) {
        const fx = food.x * CELL + CELL / 2, fy = food.y * CELL + CELL / 2;
        ctx.save(); ctx.beginPath(); ctx.arc(fx, fy, 11, 0, Math.PI * 2); ctx.clip();
        ctx.drawImage(imgFood, fx - 11, fy - 11, 22, 22); ctx.restore();
      }
      if (imgHead.complete && imgHead.naturalWidth !== 0 && snake.length !== 0) {
        let cur = snake[0], prv = prevSnake[0] || cur;
        let hx = (prv.x + (cur.x - prv.x) * t) * CELL + CELL / 2, hy = (prv.y + (cur.y - prv.y) * t) * CELL + CELL / 2;
        ctx.save(); ctx.translate(hx, hy); ctx.beginPath(); ctx.arc(0, 0, 13, 0, Math.PI * 2);
        ctx.lineWidth = 2; ctx.strokeStyle = '#ffd700'; ctx.stroke(); ctx.clip();
        ctx.drawImage(imgHead, -13, -13, 26, 26); ctx.restore();
      }
    };
  }

  const pageFile = location.pathname.split('/').pop();
  if (pageFile && pageFile.endsWith('.html') && pageFile !== 'index.html') {
    const stats = JSON.parse(localStorage.getItem('portalPlayCounts') || '{}');
    stats[pageFile] = (stats[pageFile] || 0) + 1;
    localStorage.setItem('portalPlayCounts', JSON.stringify(stats));
  }

  const RENAME = { 'Wall Kickers': 'Прыгун по стенам', 'Flappy Bird': 'Птичий полёт' };
  function applyRussianNames() {
    Object.keys(RENAME).forEach(eng => {
      const rus = RENAME[eng];
      if (document.title.includes(eng)) document.title = document.title.replace(eng, rus);
      document.querySelectorAll('h1, .g-name, .i-t, .stat-v').forEach(el => {
        if (el.innerText.includes(eng)) {
          el.innerText = el.innerText.replace(eng, rus);
          if (el.tagName === 'H1' && rus.length > 13) el.style.fontSize = '21px';
        }
      });
    });
  }
  applyRussianNames(); setTimeout(applyRussianNames, 250);

  const popBg = document.createElement('div');
  popBg.className = 'c-pop-bg';
  popBg.innerHTML = '<div class="c-pop-box"><div class="c-pop-head"><span id="c-pop-title">Выбор</span><button class="c-opt" style="width:auto;padding:4px 9px !important;" id="c-pop-x">✕</button></div><div class="c-pop-list" id="c-pop-list"></div></div>';
  popBg.onclick = e => { if (e.target === popBg) popBg.classList.remove('open'); };
  popBg.querySelector('#c-pop-x').onclick = () => popBg.classList.remove('open');
  document.body.appendChild(popBg);

  function openCustomSelect(selEl, titleText) {
    document.getElementById('c-pop-title').innerText = titleText || 'Выбери вариант';
    const list = document.getElementById('c-pop-list'); list.innerHTML = '';
    Array.from(selEl.options).forEach(opt => {
      const btn = document.createElement('button'); btn.type = 'button';
      btn.className = 'c-opt' + (opt.value === selEl.value ? ' active' : '');
      btn.innerHTML = '<span>' + opt.text + '</span><span>' + (opt.value === selEl.value ? '✓' : '') + '</span>';
      btn.onclick = () => { selEl.value = opt.value; popBg.classList.remove('open'); selEl.dispatchEvent(new Event('change', { bubbles: true })); syncSelectButton(selEl); };
      list.appendChild(btn);
    });
    popBg.classList.add('open');
  }

  function syncSelectButton(selEl) {
    const btn = selEl.nextElementSibling;
    if (!btn || !btn.classList.contains('c-sel-btn')) return;
    const activeOpt = selEl.options[selEl.selectedIndex];
    btn.querySelector('.c-sel-lbl').innerText = activeOpt ? activeOpt.text : '';
  }

  function upgradeAllSelects() {
    document.querySelectorAll('select').forEach(selEl => {
      if (selEl.dataset.upgraded) { syncSelectButton(selEl); return; }
      selEl.dataset.upgraded = '1'; selEl.style.display = 'none';
      const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'c-sel-btn';
      btn.innerHTML = '<span class="c-sel-lbl"></span><span style="font-size:10px;opacity:0.85;">▼</span>';
      const row = selEl.closest('.opt-row');
      btn.onclick = e => { e.preventDefault(); e.stopPropagation(); openCustomSelect(selEl, row ? row.querySelector('span')?.innerText : 'Выбери вариант'); };
      selEl.after(btn); syncSelectButton(selEl);
      new MutationObserver(() => syncSelectButton(selEl)).observe(selEl, { childList: true, attributes: true });
    });
  }

  window.alert = function(msg) {
    document.getElementById('c-pop-title').innerText = 'Сообщение';
    const list = document.getElementById('c-pop-list');
    list.innerHTML = '<div style="padding:6px 2px 12px;font-size:14px;line-height:1.4;">' + String(msg) + '</div>';
    const ok = document.createElement('button'); ok.type = 'button'; ok.className = 'c-opt active'; ok.style.justifyContent = 'center'; ok.innerText = 'Понятно 👍';
    ok.onclick = () => popBg.classList.remove('open');
    list.appendChild(ok); popBg.classList.add('open');
  };

  document.addEventListener('click', function(e) {
    const dangerBtn = e.target.closest('button.danger');
    if (!dangerBtn || dangerBtn.dataset.confirmed === '1') { if (dangerBtn) delete dangerBtn.dataset.confirmed; return; }
    e.preventDefault(); e.stopImmediatePropagation();
    document.getElementById('c-pop-title').innerText = 'Подтверждение';
    const list = document.getElementById('c-pop-list');
    list.innerHTML = '<div style="padding:4px 2px 10px;font-size:14px;">Точно сбросить этот прогресс?</div>';
    const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:8px;';
    const cancel = document.createElement('button'); cancel.type = 'button'; cancel.className = 'c-opt'; cancel.style.justifyContent = 'center'; cancel.innerText = 'Отмена';
    cancel.onclick = () => popBg.classList.remove('open');
    const yes = document.createElement('button'); yes.type = 'button'; yes.className = 'c-opt';
    yes.style.cssText += 'justify-content:center;background:#d9534f !important;color:#fff !important;border-color:#d9534f !important;';
    yes.innerText = 'Да, сбросить';
    yes.onclick = () => { popBg.classList.remove('open'); const origC = window.confirm; window.confirm = () => true; dangerBtn.dataset.confirmed = '1'; dangerBtn.click(); window.confirm = origC; };
    row.appendChild(cancel); row.appendChild(yes); list.appendChild(row); popBg.classList.add('open');
  }, true);

  function forceModalButtons() {
    const endHome = document.getElementById('end-home');
    if (endHome) endHome.onclick = e => { e.preventDefault(); location.href = 'index.html'; };
    const homeBtn = document.getElementById('home-btn');
    if (homeBtn && !homeBtn.onclick) homeBtn.onclick = e => { e.preventDefault(); location.href = 'index.html'; };
    const endAgain = document.getElementById('end-again');
    if (endAgain && !endAgain.dataset.fixed) {
      endAgain.dataset.fixed = '1';
      const origOnclick = endAgain.onclick;
      endAgain.onclick = e => { e.preventDefault(); document.getElementById('end-modal')?.classList.remove('open'); if (typeof origOnclick === 'function') origOnclick.call(endAgain, e); else if (typeof init === 'function') init(); };
    }
  }

  function fitMobileScreen() {
    const w = window.innerWidth;
    document.body.style.zoom = (w < 365) ? (w / 368).toFixed(3) : '';
  }
  window.addEventListener('resize', fitMobileScreen); fitMobileScreen();
  window.addEventListener('pageshow', () => {
    const sBtn = document.getElementById('sound-btn'), on = localStorage.getItem('globalSound') !== '0';
    if (sBtn) sBtn.innerText = on ? '🔊' : '🔇';
    if (typeof soundOn !== 'undefined') window.soundOn = on;
  });

  const boardEl = document.querySelector('.grid, .big-grid, .board, .pad-grid, .maze-wrap');
  if (boardEl) new MutationObserver(patchMellOnly).observe(boardEl, { childList: true, subtree: true });
  syncGameTheme(localStorage.getItem('globalSkin') || '');
  upgradeAllSelects(); forceModalButtons();
  setInterval(upgradeAllSelects, 500); setTimeout(forceModalButtons, 400);
})();
(function() {
  const pf = location.pathname.split('/').pop();
  if (!pf || !pf.endsWith('.html') || pf === 'index.html') return;

  function recordGameSession() {
    const d = new Date();
    const today = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
    const daily = JSON.parse(localStorage.getItem('portalDaily_' + today) || '{"total":0,"games":{}}');
    daily.total = (daily.total || 0) + 1;
    daily.games[pf] = (daily.games[pf] || 0) + 1;
    localStorage.setItem('portalDaily_' + today, JSON.stringify(daily));

    const seasonPlays = (parseInt(localStorage.getItem('seasonPlaysCount')) || 0) + 1;
    localStorage.setItem('seasonPlaysCount', String(seasonPlays));
  }

  // Считаем и вход в игру, и каждый рестарт партии внутри игры
  recordGameSession();
  document.addEventListener('click', function(e) {
    const b = e.target.closest('button');
    if (b && (b.id === 'restart-btn' || b.id === 'end-again')) recordGameSession();
  }, true);
})();
(function() {
  if ((parseInt(localStorage.getItem('portalBoostUntil')) || 0) > Date.now()) {
    const pf = location.pathname.split('/').pop();
    if (pf && pf.endsWith('.html') && pf !== 'index.html') {
      localStorage.setItem('seasonPlaysCount', String((parseInt(localStorage.getItem('seasonPlaysCount')) || 0) + 1));
    }
  }
})();
(function() {
  const tapFix = document.createElement('style');
  tapFix.innerHTML = '* { -webkit-tap-highlight-color: transparent !important; touch-action: manipulation; } canvas, .grid, .board { touch-action: none !important; }';
  document.head.appendChild(tapFix);
})();
(function() {
  const btnsBar = document.querySelector('.controls .btns');
  if (!btnsBar) return;

  let paused = false;
  const origRAF = window.requestAnimationFrame;
  const origSetInt = window.setInterval;
  const pausedCallbacks = [];

  window.requestAnimationFrame = function(cb) {
    if (paused) {
      pausedCallbacks.push(cb);
      return 0;
    }
    return origRAF.call(window, cb);
  };

  window.setInterval = function(fn, ms) {
    return origSetInt.call(window, function() {
      if (!paused) fn.apply(this, arguments);
    }, ms);
  };

  const pauseBtn = document.createElement('button');
  pauseBtn.type = 'button';
  pauseBtn.id = 'pause-btn';
  pauseBtn.innerText = '⏸️';
  btnsBar.appendChild(pauseBtn);

  const pModal = document.createElement('div');
  pModal.className = 'modal-bg';
  pModal.id = 'pause-modal';
  pModal.style.zIndex = '15000';
  pModal.innerHTML = [
    '<div class="modal" style="text-align:center;width:260px;">',
    '  <div style="font-size:40px;margin-bottom:6px;">⏸️</div>',
    '  <h2 style="justify-content:center;margin:0 0 14px;">Пауза</h2>',
    '  <div style="display:flex;flex-direction:column;gap:8px;">',
    '    <button type="button" id="p-resume" style="padding:10px;font-size:15px;">▶️ Продолжить</button>',
    '    <button type="button" id="p-restart" style="padding:10px;font-size:14px;">🔄 Заново</button>',
    '    <button type="button" id="p-home" style="padding:10px;font-size:14px;opacity:0.85;">🏠 В главное меню</button>',
    '  </div>',
    '</div>'
  ].join('');
  document.body.appendChild(pModal);

  function setPause(state) {
    const endOpen = document.getElementById('end-modal')?.classList.contains('open');
    if (state && endOpen) return;
    paused = state;
    pModal.classList.toggle('open', paused);
    pauseBtn.innerText = paused ? '▶️' : '⏸️';
    if (!paused) {
      if (typeof lastTime !== 'undefined') window.lastTime = 0;
      while (pausedCallbacks.length) {
        const cb = pausedCallbacks.shift();
        origRAF.call(window, cb);
      }
    }
  }

  pauseBtn.onclick = e => { e.stopPropagation(); setPause(!paused); };
  document.getElementById('p-resume').onclick = () => setPause(false);
  document.getElementById('p-restart').onclick = () => {
    setPause(false);
    const rb = document.getElementById('restart-btn');
    if (rb) rb.click(); else if (typeof init === 'function') init();
  };
  document.getElementById('p-home').onclick = () => { location.href = 'index.html'; };

  window.addEventListener('keydown', e => {
    if (e.code === 'Escape' || e.code === 'KeyP') setPause(!paused);
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && !paused) setPause(true);
  });
})();



