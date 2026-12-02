/*
 * demo-gifts.js v3 — визуальные коллекционные подарки для форка Telegram Web K (tweb).
 * Только визуализация: настоящими подарками Telegram они не являются.
 *
 *  - пункт «Подарить подарок» в профиле (и «Подарок» в меню скрепки)
 *  - каталог, окно подарка (модель, узор, фон, количество)
 *  - 7 анимированных подарков из TGS-файлов (lottie), остальные нарисованы
 *  - в чат уходит текст:  Подарок: Plush Frog #324 · демо
 *    а в форке он показывается карточкой подарка, как в Telegram
 */
(function () {
  'use strict';
  if (window.__demoGifts) return;
  window.__demoGifts = true;

  /* ---------- рисунки моделей (SVG 100x100) ---------- */
  var DRAW = {
    frog: function (F, a, b) {
      return `<ellipse cx="34" cy="86" rx="13" ry="8" fill="${F}" transform="rotate(-18 34 86)"/>
<ellipse cx="68" cy="85" rx="13" ry="8" fill="${F}" transform="rotate(18 68 85)"/>
<ellipse cx="50" cy="66" rx="25" ry="22" fill="${F}"/>
<ellipse cx="50" cy="70" rx="15" ry="13" fill="#fff" opacity=".28"/>
<path d="M30 58 Q38 74 52 72" stroke="${F}" stroke-width="8" stroke-linecap="round" fill="none"/>
<path d="M72 58 Q64 74 50 72" stroke="${F}" stroke-width="8" stroke-linecap="round" fill="none"/>
<path d="M50 83 C30 69 38 55 50 62 C62 55 70 69 50 83Z" fill="#ff5fa2"/>
<path d="M42 62 Q44 58 48 61" stroke="#fff" stroke-opacity=".7" stroke-width="2" fill="none" stroke-linecap="round"/>
<ellipse cx="50" cy="36" rx="28" ry="21" fill="${F}"/>
<circle cx="37" cy="27" r="9" fill="#fff"/><circle cx="63" cy="27" r="9" fill="#fff"/>
<circle cx="38" cy="28" r="4.6" fill="#241238"/><circle cx="62" cy="28" r="4.6" fill="#241238"/>
<circle cx="39.6" cy="26.2" r="1.6" fill="#fff"/><circle cx="63.6" cy="26.2" r="1.6" fill="#fff"/>
<path d="M35 44 Q50 53 65 44" stroke="#2a0f35" stroke-width="2.6" fill="none" stroke-linecap="round"/>
<ellipse cx="40" cy="17" rx="11" ry="4" fill="#fff" opacity=".28"/>`;
    },
    cap: function (F, a, b) {
      return `<path d="M16 64 C16 32 42 20 62 28 C80 35 86 52 86 64Z" fill="${F}"/>
<path d="M58 62 C74 56 96 58 98 69 C82 72 66 70 56 67Z" fill="${b}"/>
<path d="M16 64 H86 V70 H16Z" fill="${b}" opacity=".45"/>
<circle cx="52" cy="24" r="3.4" fill="${b}"/>
<path d="M40 28 C38 40 38 52 40 64" stroke="#fff" stroke-opacity=".3" stroke-width="1.6" fill="none"/>
<path d="M66 32 C68 42 68 54 66 64" stroke="#fff" stroke-opacity=".3" stroke-width="1.6" fill="none"/>
<ellipse cx="32" cy="42" rx="9" ry="5" fill="#fff" opacity=".28" transform="rotate(-30 32 42)"/>
<path d="M52 40 L54 45.5 L60 46 L55.4 49.8 L57 55.5 L52 52.4 L47 55.5 L48.6 49.8 L44 46 L50 45.5Z" fill="#fff" opacity=".92"/>`;
    },
    locket: function (F, a, b) {
      return `<path d="M43 22 Q50 6 57 22" stroke="#f3e2a9" stroke-width="3.2" fill="none" stroke-linecap="round"/>
<path d="M50 92 C10 63 14 24 40 26 C46 27 49 31 50 34 C51 31 54 27 60 26 C86 24 90 63 50 92Z" fill="${F}"/>
<path d="M50 82 C22 60 25 34 41 36 C46 37 49 40 50 43 C51 40 54 37 59 36 C75 34 78 60 50 82Z" fill="#fff" opacity=".35"/>
<path d="M50 76 C31 60 34 44 44 45 C48 46 50 49 50 51 C50 49 52 46 56 45 C66 44 69 60 50 76Z" fill="${b}"/>
<path d="M50 56 L52 61 L57 62 L53 65 L54 70 L50 67 L46 70 L47 65 L43 62 L48 61Z" fill="#fff" opacity=".85"/>
<ellipse cx="32" cy="40" rx="6" ry="12" fill="#fff" opacity=".35" transform="rotate(25 32 40)"/>`;
    },
    ring: function (F, a, b) {
      return `<ellipse cx="50" cy="68" rx="29" ry="24" fill="none" stroke="${F}" stroke-width="11"/>
<ellipse cx="50" cy="66" rx="29" ry="24" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="2.5"/>
<rect x="28" y="16" width="44" height="32" rx="7" fill="${F}"/>
<rect x="33" y="21" width="34" height="22" rx="4" fill="${b}" opacity=".55"/>
<path d="M40 34 L60 34 L50 26Z" fill="#fff" opacity=".88"/>
<rect x="31" y="19" width="14" height="4" rx="2" fill="#fff" opacity=".4"/>`;
    },
    cigar: function (F, a, b) {
      return `<g transform="rotate(28 50 52)">
<rect x="10" y="42" width="82" height="20" rx="10" fill="${F}"/>
<rect x="62" y="42" width="12" height="20" fill="#e9c65b"/>
<rect x="62" y="48" width="12" height="2" fill="#fff" opacity=".45"/>
<ellipse cx="14" cy="52" rx="4.5" ry="9" fill="#d9d5cf"/>
<rect x="18" y="44" width="40" height="4" rx="2" fill="#fff" opacity=".2"/>
</g>
<path d="M20 30 C12 22 27 16 18 6" stroke="#fff" stroke-opacity=".55" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    },
    plum: function (F, a, b) {
      return `<circle cx="50" cy="58" r="31" fill="${F}"/>
<path d="M50 28 C42 52 44 70 50 88" stroke="${b}" stroke-opacity=".5" stroke-width="2.4" fill="none"/>
<path d="M52 28 C58 14 74 12 80 18 C74 30 62 32 52 28Z" fill="#5cc26e"/>
<path d="M50 30 L48 19" stroke="#6b4a2b" stroke-width="3" stroke-linecap="round"/>
<ellipse cx="36" cy="46" rx="8" ry="13" fill="#fff" opacity=".35" transform="rotate(20 36 46)"/>`;
    },
    globe: function (F, a, b) {
      return `<circle cx="50" cy="46" r="32" fill="#bfe3ff" fill-opacity=".38" stroke="#fff" stroke-opacity=".75" stroke-width="2"/>
<path d="M50 22 L38 50 H62Z" fill="#2fa862"/><path d="M50 34 L34 62 H66Z" fill="#27944f"/>
<rect x="47" y="62" width="6" height="9" fill="#6b4a2b"/>
<ellipse cx="50" cy="73" rx="26" ry="5" fill="#fff"/>
<circle cx="30" cy="34" r="1.8" fill="#fff"/><circle cx="68" cy="40" r="1.8" fill="#fff"/><circle cx="60" cy="24" r="1.5" fill="#fff"/><circle cx="38" cy="58" r="1.5" fill="#fff"/>
<path d="M22 92 L28 76 H72 L78 92Z" fill="${F}"/>
<path d="M30 30 Q36 20 48 17" stroke="#fff" stroke-width="3" stroke-opacity=".75" fill="none" stroke-linecap="round"/>`;
    },
    perfume: function (F, a, b) {
      return `<rect x="40" y="8" width="20" height="16" rx="4" fill="#e8d28f"/>
<rect x="44" y="24" width="12" height="8" fill="#c9ced6"/>
<rect x="22" y="32" width="56" height="58" rx="9" fill="${F}"/>
<rect x="33" y="50" width="34" height="24" rx="3" fill="#fff" opacity=".88"/>
<rect x="38" y="56" width="24" height="3" rx="1.5" fill="${b}"/>
<rect x="42" y="63" width="16" height="2.5" rx="1.2" fill="${b}" opacity=".6"/>
<rect x="27" y="38" width="6" height="46" rx="3" fill="#fff" opacity=".3"/>`;
    },
    cake: function (F, a, b) {
      return `<ellipse cx="50" cy="86" rx="40" ry="7" fill="#eef2f7"/><ellipse cx="50" cy="84" rx="34" ry="5" fill="#fff"/>
<rect x="18" y="56" width="64" height="28" rx="7" fill="${F}"/>
<path d="M18 62 Q26 72 34 62 Q42 72 50 62 Q58 72 66 62 Q74 72 82 62 V58 H18Z" fill="#fff"/>
<rect x="30" y="38" width="40" height="20" rx="6" fill="${F}"/>
<path d="M30 43 Q37 51 44 43 Q51 51 58 43 Q65 51 70 43 V40 H30Z" fill="#fff"/>
<rect x="38" y="25" width="4" height="14" rx="1.5" fill="#ffd0e0"/><rect x="48" y="25" width="4" height="14" rx="1.5" fill="#ffd0e0"/><rect x="58" y="25" width="4" height="14" rx="1.5" fill="#ffd0e0"/>
<ellipse cx="40" cy="21" rx="3" ry="4.5" fill="#ffc83d"/><ellipse cx="50" cy="21" rx="3" ry="4.5" fill="#ffc83d"/><ellipse cx="60" cy="21" rx="3" ry="4.5" fill="#ffc83d"/>`;
    },
    crown: function (F, a, b) {
      return `<path d="M14 74 L18 32 L36 52 L50 24 L64 52 L82 32 L86 74Z" fill="${F}"/>
<rect x="14" y="72" width="72" height="12" rx="4" fill="${b}"/>
<circle cx="18" cy="30" r="5" fill="#fff"/><circle cx="50" cy="22" r="5.5" fill="#fff"/><circle cx="82" cy="30" r="5" fill="#fff"/>
<circle cx="32" cy="78" r="3" fill="#fff" opacity=".9"/><circle cx="50" cy="78" r="3" fill="#fff" opacity=".9"/><circle cx="68" cy="78" r="3" fill="#fff" opacity=".9"/>
<path d="M24 66 L27 42 L38 56" stroke="#fff" stroke-opacity=".38" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    }
  };

  /* ---------- каталог ---------- */
  var BACKDROPS = [
    ['Navy Blue', '#6f93ee', '#2b3d99'], ['Emerald', '#52d6a4', '#0e6b55'],
    ['Cherry', '#ff7390', '#9a1c44'], ['Amber', '#ffbe55', '#b05309'],
    ['Electric Purple', '#b794ff', '#4a2a9e'], ['Ocean', '#55d3e4', '#0c5c80'],
    ['Graphite', '#939aa3', '#2a2f35'], ['Rose', '#ffa3c8', '#ae2f6c'],
    ['Lime', '#bce24f', '#4a7813'], ['Sunset', '#ff9170', '#a52f48'],
    ['Ice', '#bde8fd', '#3a77b4'], ['Mocha', '#b78f6c', '#58381f'],
    ['Black', '#363738', '#000000'], ['Onyx Black', '#464849', '#0e0f10']
  ];

  /* анимированные подарки: файлы TGS берутся из репозитория ssamy2/TelegramGiftsAssests (tgs/by_name/<short>.tgs) */
  var TGS_SYMS = [['✦', 'Sparkle'], ['★', 'Star'], ['◆', 'Gem']];
  function tgsGift(id, name, file, dyn) {
    var h = hash(file);
    return { id: id, name: name, tgs: file, core: !dyn,
      price: dyn ? (1 + h % 18) * 500 : 5000, supply: dyn ? (1 + h % 40) * 1000 : 10000,
      models: [['Original', '', '']], syms: TGS_SYMS };
  }

  var GIFTS = [
    tgsGift('mood-pack', 'Mood Pack', 'mood_pack'),
    tgsGift('artisan-brick', 'Artisan Brick', 'artisan_brick'),
    tgsGift('scared-cat', 'Scared Cat', 'scared_cat'),
    tgsGift('durovs-glasses', 'Durov\u2019s Glasses', 'durovs_glasses'),
    tgsGift('heroic-helmet', 'Heroic Helmet', 'heroic_helmet'),
    tgsGift('durovs-cap', 'Durov\u2019s Cap', 'durovs_cap'),
    tgsGift('precious-peach', 'Precious Peach', 'precious_peach'),
    { id: 'frog', name: 'Plush Frog', price: 5000, supply: 3000,
      models: [['Cozy Galaxy', '#7d8bff', '#b43fd6'], ['Lime Pop', '#9be85a', '#2f9a3b'], ['Sunset', '#ffb15a', '#e2492f']],
      syms: [['♥', 'Heart'], ['✦', 'Sparkle'], ['☾', 'Moon']] },
    { id: 'cap', name: 'Street Cap', price: 900, supply: 30000,
      models: [['Forest', '#4fc38a', '#136c4a'], ['Violet', '#a07bff', '#4d2a9e'], ['Snow', '#f2f4f8', '#aeb6c4']],
      syms: [['★', 'Star'], ['✦', 'Sparkle'], ['◆', 'Gem']] },
    { id: 'locket', name: 'Heart Locket', price: 2200, supply: 12000,
      models: [['Ruby', '#ff6f8e', '#b0173f'], ['Gold Rose', '#ffd89a', '#c1853a'], ['Sapphire', '#6fa8ff', '#1e3f9e']],
      syms: [['♥', 'Heart'], ['✧', 'Glint'], ['✿', 'Blossom']] },
    { id: 'ring', name: 'Signet Ring', price: 3800, supply: 20000,
      models: [['Silver', '#f0f3f8', '#9aa5b6'], ['Gold', '#ffe28a', '#c98a12'], ['Azure', '#7ad0ff', '#2a6fb5']],
      syms: [['◆', 'Gem'], ['✦', 'Sparkle'], ['○', 'Ring']] },
    { id: 'cigar', name: 'Royal Cigar', price: 4500, supply: 50000,
      models: [['Havana', '#a8683a', '#5a3115'], ['Maduro', '#6e4328', '#2f1a0c'], ['Claro', '#d19a5d', '#8c5a24']],
      syms: [['•', 'Ash'], ['✦', 'Spark'], ['◌', 'Smoke']] },
    { id: 'plum', name: 'Golden Plum', price: 3100, supply: 5000,
      models: [['Amber', '#ffd45c', '#c9871b'], ['Royal', '#b16bff', '#5a1fa8'], ['Blush', '#ff9fb2', '#d1456a']],
      syms: [['❀', 'Flower'], ['✧', 'Glint'], ['•', 'Seed']] },
    { id: 'globe', name: 'Snow Globe', price: 2600, supply: 50000,
      models: [['Crimson', '#ff7b7b', '#a5222e'], ['Pine', '#4fbf84', '#17603c'], ['Midnight', '#7a8cff', '#2b3590']],
      syms: [['❄', 'Snowflake'], ['❅', 'Crystal'], ['✦', 'Star']] },
    { id: 'perfume', name: 'Noir Perfume', price: 3300, supply: 10000,
      models: [['Emerald', '#5fe0a6', '#12805a'], ['Amber', '#ffc46b', '#b86a12'], ['Rose', '#ff9ec0', '#b8316a']],
      syms: [['✿', 'Blossom'], ['◆', 'Gem'], ['✦', 'Sparkle']] },
    { id: 'cake', name: 'Birthday Cake', price: 1500, supply: 200000,
      models: [['Strawberry', '#ff8fb0', '#d94677'], ['Vanilla', '#ffe7b0', '#e0a84a'], ['Choco', '#a46a45', '#512f1a']],
      syms: [['★', 'Star'], ['♥', 'Heart'], ['•', 'Sprinkle']] },
    { id: 'crown', name: 'Ice Crown', price: 7500, supply: 8000,
      models: [['Diamond', '#bfeaff', '#5aa3de'], ['Gold', '#ffe07a', '#d0921a'], ['Amethyst', '#c9a4ff', '#6a3bc0']],
      syms: [['❄', 'Snowflake'], ['✧', 'Glint'], ['◆', 'Gem']] }
  ];

  var RE = /Подарок:\s*(.+?)\s*#(\d{1,6})((?:\s*·\s*[^·\n]+)*)/i;

  /* ---------- утилиты ---------- */
  function byName(n) {
    n = n.toLowerCase();
    for (var i = 0; i < GIFTS.length; i++) if (GIFTS[i].name.toLowerCase() === n) return GIFTS[i];
    return null;
  }
  function hash(s) {
    var h = 7, i;
    for (i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return h;
  }
  function rng(seed) {
    seed = seed >>> 0;
    return function () {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); }
  function short(n) {
    return n >= 1000 ? (Math.round(n / 100) / 10).toString().replace('.', ',') + 'K' : String(n);
  }
  function pct(r) {
    return (Math.round((0.4 + r() * 5.5) * 10) / 10).toString().replace('.', ',') + '%';
  }
  function visible(e) { return e.offsetParent !== null; }

  /* ---------- внешний вид: случайный, но запоминается ---------- */
  var LOOKS_KEY = 'dg-looks-v1';
  var looks = null;
  function loadLooks() {
    if (looks) return looks;
    try { looks = JSON.parse(localStorage.getItem(LOOKS_KEY) || '{}') || {}; } catch (e) { looks = {}; }
    return looks;
  }
  function saveLooks() {
    try {
      var keys = Object.keys(looks);
      if (keys.length > 600) keys.slice(0, keys.length - 600).forEach(function (k) { delete looks[k]; });
      localStorage.setItem(LOOKS_KEY, JSON.stringify(looks));
    } catch (e) { /* хранилище недоступно: просто не запоминаем */ }
  }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  /* все варианты фона без повторов; «Black» всегда среди них, наравне с остальными (по умолчанию не используется) */
  var bdCache = null, bdCacheSrc = null;
  function bdList() {
    var src = DISC.bds && DISC.bds.length >= 4 ? DISC.bds : BACKDROPS;
    if (bdCache && bdCacheSrc === src) return bdCache;
    var seen = {}, out = [];
    src.forEach(function (b) {
      var k = String(b[0]).toLowerCase();
      if (!seen[k]) { seen[k] = 1; out.push(b); }
    });
    if (!out.some(function (b) { return /black|onyx/i.test(b[0]); })) {
      BACKDROPS.forEach(function (b) { if (b[0] === 'Black') out.push(b); });
    }
    bdCacheSrc = src;
    bdCache = out;
    return out;
  }
  function modelNames(g) {
    return g.tgs ? (g.mods || []).map(function (m) { return m.name; }) : g.models.map(function (m) { return m[0]; });
  }
  function patNames(g) {
    return g.tgs && g.pats && g.pats.length ? g.pats.map(function (q) { return q.name; }) : g.syms.map(function (x) { return x[1]; });
  }

  /* look = { m: модель, b: фон, p: узор } (по названиям). Берётся из сообщения, из памяти, иначе выбирается случайно и запоминается */
  function lookFor(g, num, given) {
    var all = loadLooks(), key = g.id + '#' + num;
    var l = all[key] || {};
    var changed = !all[key];
    if (given) {
      ['m', 'b', 'p'].forEach(function (k) {
        if (given[k] && l[k] !== given[k]) { l[k] = given[k]; changed = true; }
      });
    }
    var ms = modelNames(g), bs = bdList().map(function (b) { return b[0]; }), ps = patNames(g);
    if (!l.m && ms.length) { l.m = pick(ms); changed = true; }
    if (!l.b) { l.b = pick(bs); changed = true; }
    if (!l.p && ps.length) { l.p = pick(ps); changed = true; }
    if (changed) { all[key] = l; saveLooks(); }
    return l;
  }

  function variant(g, num, given) {
    var l = lookFor(g, num, given);
    var r = rng(hash(g.id) + num * 7919);
    var bds = bdList(), i, bd = null, sy = null;
    for (i = 0; i < bds.length; i++) if (bds[i][0] === l.b) bd = bds[i];
    if (!bd) bd = bds[hash(String(l.b) + num) % bds.length];
    for (i = 0; i < g.syms.length; i++) if (g.syms[i][1] === l.p) sy = g.syms[i];
    if (!sy) sy = g.syms[hash(String(l.p) + num) % g.syms.length];
    var v = {
      bd: bd, sym: sy,
      mp: pct(r), sp: pct(r), bp: pct(r),
      issued: Math.floor(g.supply * (0.82 + r() * 0.17))
    };
    if (g.tgs) {
      var mods = g.mods || [], mod = null, pats = g.pats || [], pt = null;
      for (i = 0; i < mods.length; i++) if (mods[i].name === l.m) mod = mods[i];
      if (!mod && mods.length) mod = mods[hash(String(l.m) + num) % mods.length];
      for (i = 0; i < pats.length; i++) if (pats[i].name === l.p) pt = pats[i];
      if (!pt && pats.length) pt = pats[hash(String(l.p) + num) % pats.length];
      v.mod = mod;
      v.m = [mod ? mod.name : 'Original', '', ''];
      if (pt) { v.patImg = pt.url; v.sym = [sy[0], pt.name]; }
    } else {
      var m = null;
      for (i = 0; i < g.models.length; i++) if (g.models[i][0] === l.m) m = g.models[i];
      if (!m) m = g.models[hash(String(l.m) + num) % g.models.length];
      v.m = m;
    }
    return v;
  }

  /* ---------- стили ---------- */
  var css = '' +
    '.dg-art{position:relative;width:100%;height:100%;overflow:hidden}' +
    '.dg-art:before{content:"";position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;' +
    'background:radial-gradient(circle at 50% 42%,rgba(255,255,255,.22),transparent 62%)}' +
    '.dg-pat{position:absolute;left:0;top:0;width:100%;height:100%;fill:#fff;pointer-events:none}' +
    '.dg-mdl{position:absolute;left:50%;top:50%;animation:dg-float 3.4s ease-in-out infinite;' +
    'filter:drop-shadow(0 8px 10px rgba(0,0,0,.3));pointer-events:none}' +
    '.dg-mdl svg,.dg-gc-model svg{width:100%;height:100%;display:block}' +
    '@keyframes dg-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}' +
    '.dg-ribw{position:absolute;right:0;top:0;width:76px;height:76px;overflow:hidden;pointer-events:none}' +
    '.dg-rib{position:absolute;top:13px;right:-25px;width:100px;transform:rotate(45deg);text-align:center;' +
    'background:rgba(0,0,0,.28);color:#fff;font-size:11px;font-weight:600;padding:3px 0;white-space:nowrap}' +

    /* карточка подарка в чате */
    '.bubble.dg-bubble{display:flex!important;justify-content:center!important;width:100%!important;max-width:100%!important}' +
    '.bubble.dg-bubble .bubble-content-wrapper{margin:0 auto!important;max-width:none!important}' +
    '.bubble.dg-bubble .bubble-content{background:transparent!important;box-shadow:none!important;padding:0!important;min-width:0!important;margin:0 auto!important}' +
    '.bubble.dg-bubble .bubble-content:before,.bubble.dg-bubble .bubble-content:after{display:none!important}' +
    '.bubble.dg-bubble .bubble-tail,.bubble.dg-bubble svg.bubble-tail{display:none!important}' +
    '.bubble.dg-bubble .message{padding:0!important;display:block!important;position:relative!important;min-width:0!important}' +
    '.bubble.dg-bubble .message .time{display:none!important}' +
    /* всё, кроме нашей карточки, скрыто: даже если мессенджер перерисует текст сообщения, «код» не мелькнёт */
    '.dg-msg{font-size:0!important;line-height:0!important}' +
    '.dg-msg>*:not(.dg-gc):not(.dg-svc){display:none!important}' +
    '.dg-msg>.dg-gc,.dg-msg>.dg-svc{line-height:normal}' +
    '.dg-svc{display:block;margin:4px auto 8px;width:fit-content;max-width:92%;padding:3px 12px;border-radius:14px;' +
    'background:rgba(0,0,0,.3);color:#fff;font-size:14px;line-height:1.35;text-align:center;' +
    'backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}' +
    '.dg-gc{font-size:14px;position:relative;width:226px;max-width:100%;margin:0 auto;border-radius:22px;overflow:hidden;color:#fff;' +
    'text-align:center;padding:14px 12px 16px;cursor:pointer;user-select:none;-webkit-user-select:none;' +
    'box-shadow:0 0 0 4px rgba(255,255,255,.26);transition:transform .15s ease}' +
    '.dg-gc:before{content:"";position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;' +
    'background:radial-gradient(circle at 50% 22%,rgba(255,255,255,.24),transparent 55%)}' +
    '.dg-gc-model{position:relative;width:122px;height:122px;margin:0 auto;animation:dg-float 3.4s ease-in-out infinite;' +
    'filter:drop-shadow(0 8px 10px rgba(0,0,0,.3))}' +
    '.dg-gc-title{position:relative;font-weight:700;font-size:17px;margin-top:6px}' +
    '.dg-gc-sub{position:relative;font-size:14px;opacity:.72}' +
    '.dg-gc-rows{position:relative;margin-top:10px;font-size:14px;line-height:1.6}' +
    '.dg-gc-rows span{opacity:.7;margin-right:6px}.dg-gc-rows b{font-weight:700}' +
    '.dg-gc-btn{position:relative;display:inline-block;margin-top:12px;padding:8px 28px;border-radius:18px;' +
    'background:rgba(0,0,0,.24);font-weight:700;font-size:15px}' +

    /* окна */
    '.dg-ov{position:fixed;left:0;top:0;right:0;bottom:0;z-index:9999;background:rgba(0,0,0,.55);' +
    'display:flex;align-items:center;justify-content:center;padding:12px}' +
    '.dg-dlg{width:364px;max-width:100%;max-height:94%;overflow:auto;border-radius:14px;' +
    'background:var(--surface-color,#fff);color:var(--primary-text-color,#000)}' +
    '.dg-dlg.dg-wide{width:520px}' +
    '.dg-top{position:relative;height:212px}' +
    '.dg-x{position:absolute;right:10px;top:10px;z-index:3;width:32px;height:32px;border:0;border-radius:50%;cursor:pointer;' +
    'background:rgba(0,0,0,.22);color:#fff;font-size:18px;line-height:32px;padding:0}' +
    '.dg-cap{position:absolute;left:0;right:0;bottom:12px;text-align:center;color:#fff;z-index:2}' +
    '.dg-cap b{font-size:18px;text-shadow:0 1px 3px rgba(0,0,0,.35)}' +
    '.dg-cap span{opacity:.8;margin-left:6px;font-size:14px}' +
    '.dg-body{padding:16px}' +
    '.dg-tbl{width:100%;border-collapse:collapse;font-size:14px}' +
    '.dg-tbl td{padding:9px 12px;border:1px solid var(--border-color,rgba(128,128,128,.3))}' +
    '.dg-tbl td:first-child{width:34%;font-weight:700}' +
    '.dg-tag{display:inline-block;margin-left:6px;padding:0 6px;border-radius:8px;font-size:12px;' +
    'background:rgba(51,144,236,.15);color:var(--primary-color,#3390ec)}' +
    '.dg-note{font-size:11px;text-align:center;margin:10px 0 4px;color:var(--secondary-text-color,#707579)}' +
    '.dg-btn{display:block;width:100%;border:0;border-radius:10px;padding:12px;font-size:15px;font-weight:600;cursor:pointer;' +
    'background:var(--primary-color,#3390ec);color:#fff;margin-top:8px}' +
    '.dg-btn.dg-sec{background:transparent;color:var(--primary-color,#3390ec)}' +

    /* каталог */
    '.dg-head{display:flex;align-items:center;justify-content:space-between;padding:14px 16px 6px;font-weight:700;font-size:17px}' +
    '.dg-hx{border:0;background:transparent;font-size:20px;cursor:pointer;color:inherit}' +
    '.dg-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:10px 16px 16px}' +
    '.dg-cell{cursor:pointer;text-align:center}' +
    '.dg-cell-art{position:relative;height:140px;border-radius:12px;overflow:hidden}' +
    '.dg-cell-name{font-size:13px;font-weight:600;margin-top:7px}' +
    '.dg-cell-price{display:inline-block;margin-top:5px;padding:2px 12px;border-radius:12px;font-size:13px;font-weight:700;' +
    'background:var(--primary-color,#3390ec);color:#fff}' +
    '@media(max-width:520px){.dg-grid{grid-template-columns:repeat(2,1fr)}}' +

    '.dg-lottie{position:relative;width:100%;height:100%}' +
    '.dg-poster{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain;z-index:1;pointer-events:none}' +
    '.dg-pimg{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:hidden}' +
    '.dg-pimg img{position:absolute;filter:brightness(0) invert(1)}' +
    '.dg-miss{font-size:11px;text-align:center;color:#fff;opacity:.75;padding-top:42%}' +

    /* конфетти поверх интерфейса: не перехватывает нажатия и ничего не закрывает */
    '.dg-rcv{position:fixed;left:0;top:0;width:100%;height:100%;z-index:10001;pointer-events:none;background:none}' +
    '.dg-conf{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}' +

    /* пункт в профиле */
    '.dg-profile-btn{display:flex;align-items:center;gap:14px;width:100%;box-sizing:border-box;padding:12px 16px;border:0;' +
    'background:transparent;cursor:pointer;font-size:16px;color:var(--primary-text-color,inherit);text-align:left}' +
    '.dg-profile-btn:hover{background:rgba(128,128,128,.12)}' +
    '.dg-profile-btn svg{width:24px;height:24px;fill:var(--secondary-text-color,#707579);flex:none}' +

    '.dg-toast{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 110px);transform:translateX(-50%);' +
    'z-index:10000;background:rgba(0,0,0,.8);color:#fff;padding:9px 14px;border-radius:12px;font-size:14px}';

  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  /* ---------- источник: репозиторий с ассетами ---------- */
  var REPO = 'ssamy2/TelegramGiftsAssests', REF = 'main';
  var LOTTIE_URL = 'https://cdnjs.cloudflare.com/ajax/libs/bodymovin/5.12.2/lottie.min.js';
  var PAKO_URL = 'https://cdnjs.cloudflare.com/ajax/libs/pako/2.1.0/pako.min.js';
  var DISC_KEY = 'dg-disc-v2';
  var DISC = { t: 0, gifts: {}, bds: null, list: null };
  var PATLIST = null;
  var MODIDX = null;
  var MODPARTIAL = false;
  var basePromise = null;
  var baseReady = false;
  var tgsText = {};
  var scriptP = {};
  var checked = false;
  var saveTimer = null;

  (function () {
    try {
      var d = JSON.parse(localStorage.getItem(DISC_KEY) || 'null');
      if (d && d.t && Date.now() - d.t < 864e5) {
        DISC = { t: d.t, gifts: d.gifts || {}, bds: d.bds || null, list: d.list || null };
      }
    } catch (e) { /* нет кэша */ }
  })();

  function saveDisc() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      DISC.t = DISC.t || Date.now();
      try {
        localStorage.setItem(DISC_KEY, JSON.stringify({ t: DISC.t, gifts: DISC.gifts, bds: DISC.bds, list: DISC.list }));
      } catch (e) { /* не влезло в хранилище: останется в памяти */ }
    }, 400);
  }

  function cdn(path) {
    return 'https://cdn.jsdelivr.net/gh/' + REPO + '@' + REF + '/' + path.split('/').map(encodeURIComponent).join('/');
  }
  function rawOf(url) {
    return url.replace('https://cdn.jsdelivr.net/gh/' + REPO + '@' + REF + '/', 'https://raw.githubusercontent.com/' + REPO + '/' + REF + '/');
  }
  function apiJSON(url) {
    return fetch(url, { headers: { Accept: 'application/vnd.github+json' } }).then(function (r) {
      if (!r.ok) throw new Error('GitHub API ' + r.status);
      return r.json();
    });
  }
  function enc(path) { return path.split('/').map(encodeURIComponent).join('/'); }

  /* все файлы папки репозитория (с вложенными). arr.partial = список может быть неполным */
  function treeOf(dir) {
    return apiJSON('https://api.github.com/repos/' + REPO + '/git/trees/' + REF + ':' + enc(dir) + '?recursive=1')
      .then(function (d) {
        var arr = (d.tree || []).filter(function (e) { return e.type === 'blob'; }).map(function (e) { return dir + '/' + e.path; });
        arr.partial = !!d.truncated;
        return arr;
      })
      .catch(function () {
        return apiJSON('https://api.github.com/repos/' + REPO + '/contents/' + enc(dir) + '?ref=' + REF)
          .then(function (items) {
            var arr = items.filter(function (e) { return e.type === 'file'; }).map(function (e) { return e.path; });
            arr.partial = true;
            return arr;
          });
      });
  }

  var EXT = /\.(tgs|webp|png|jpe?g)$/i;
  var GENERIC = /^(model|sticker|animation|anim|preview|image|img|icon|default|original|\d+)$/i;
  function stemOf(f) { return f.replace(/\.[^.]+$/, ''); }
  function norm(x) { return x.toLowerCase().replace(/[^a-z0-9]/g, ''); }
  function pretty(x) {
    return x.replace(/[_\-]+/g, ' ').replace(/\s+/g, ' ').trim().replace(/\b([a-z])/g, function (c) { return c.toUpperCase(); });
  }

  /* файлы моделей -> [{name, tgs, webp, tp, wp}], одна запись на разновидность */
  function parseModels(paths, dir) {
    var map = {}, order = [];
    paths.forEach(function (pth) {
      if (!EXT.test(pth)) return;
      var parts = pth.slice(dir.length + 1).split('/');
      var file = parts[parts.length - 1], stem = stemOf(file);
      var key = GENERIC.test(stem) && parts.length > 1 ? parts[parts.length - 2] : stem;
      key = key.replace(/@\dx$/i, '');
      var kl = key.toLowerCase();
      if (!map[kl]) { map[kl] = { name: pretty(key) }; order.push(kl); }
      var ext = file.split('.').pop().toLowerCase();
      if (ext === 'tgs') { if (!map[kl].tgs) { map[kl].tgs = cdn(pth); map[kl].tp = pth; } }
      else if (!map[kl].webp) { map[kl].webp = cdn(pth); map[kl].wp = pth; }
    });
    return order.map(function (k) { return map[k]; });
  }

  function parsePatterns(g) {
    var key = norm(g.tgs), seen = {}, out = [];
    (PATLIST || []).forEach(function (pth) {
      if (norm(pth).indexOf(key) < 0) return;
      var parts = pth.split('/'), stem = stemOf(parts[parts.length - 1]);
      var nm = GENERIC.test(stem) && parts.length > 1 ? parts[parts.length - 2] : stem;
      if (seen[nm.toLowerCase()]) return;
      seen[nm.toLowerCase()] = 1;
      out.push({ name: pretty(nm), url: cdn(pth), path: pth });
    });
    return out;
  }

  /* фоны из папки backdrops (json с цветами центра и края) */
  function colorOf(x) {
    if (typeof x === 'number') return '#' + ('000000' + (x & 0xffffff).toString(16)).slice(-6);
    if (typeof x === 'string') {
      if (/^#?[0-9a-f]{6}$/i.test(x)) return x.charAt(0) === '#' ? x : '#' + x;
      if (/^(rgb|hsl)/i.test(x)) return x;
    }
    return null;
  }
  function walkColors(o, keyName, out) {
    if (Array.isArray(o)) { o.forEach(function (x) { walkColors(x, '', out); }); return; }
    if (!o || typeof o !== 'object') return;
    var c = null, e = null, n = null;
    Object.keys(o).forEach(function (k) {
      var kl = k.toLowerCase().replace(/[^a-z]/g, '');
      if (kl.indexOf('center') >= 0) c = colorOf(o[k]);
      else if (kl.indexOf('edge') >= 0) e = colorOf(o[k]);
      else if ((kl === 'name' || kl === 'title') && typeof o[k] === 'string') n = o[k];
    });
    if (c && e) { out.push([n || keyName || ('Backdrop ' + (out.length + 1)), c, e]); return; }
    Object.keys(o).forEach(function (k) { walkColors(o[k], k, out); });
  }
  function discoverBackdrops() {
    return treeOf('backdrops').then(function (paths) {
      var js = paths.filter(function (q) { return /\.json$/i.test(q); }).slice(0, 6);
      return Promise.all(js.map(function (q) {
        return fetch(cdn(q)).then(function (r) { return r.json(); }).catch(function () { return null; });
      }));
    }).then(function (docs) {
      var out = [], seen = {};
      docs.forEach(function (d) { if (d) walkColors(d, '', out); });
      return out.filter(function (b) {
        var k = b[0] + b[1] + b[2];
        if (seen[k]) return false;
        seen[k] = 1;
        return true;
      });
    });
  }

  /* список всех NFT-подарков из Gifts_Details.json: [[название, short_name], ...] */
  function walkList(o, out, seen) {
    if (Array.isArray(o)) { o.forEach(function (x) { walkList(x, out, seen); }); return; }
    if (!o || typeof o !== 'object') return;
    var sn = o.short_name || o.shortName || o.shortname;
    if (typeof sn === 'string' && sn) {
      if (!seen[sn]) { seen[sn] = 1; out.push([String(o.name || o.title || pretty(sn)), sn]); }
      return;
    }
    Object.keys(o).forEach(function (k) { walkList(o[k], out, seen); });
  }

  /* добавляет найденные подарки в каталог после основных семи; нарисованные дубликаты заменяются оригиналами */
  function addList(list) {
    var have = {}, names = {}, add = [];
    GIFTS.forEach(function (g) { if (g.tgs) have[g.tgs] = 1; });
    list.forEach(function (x) {
      if (have[x[1]]) return;
      have[x[1]] = 1;
      add.push(tgsGift('g-' + x[1], x[0], x[1], true));
    });
    add.sort(function (a, b) { return a.name < b.name ? -1 : a.name > b.name ? 1 : 0; });
    var at = 0;
    while (at < GIFTS.length && GIFTS[at].core) at++;
    Array.prototype.splice.apply(GIFTS, [at, 0].concat(add));
    GIFTS.forEach(function (g) { if (g.tgs) names[g.name.toLowerCase()] = 1; });
    for (var i = GIFTS.length - 1; i >= 0; i--) {
      if (!GIFTS[i].tgs && names[GIFTS[i].name.toLowerCase()]) GIFTS.splice(i, 1);
    }
  }

  function loadList() {
    if (DISC.list && DISC.list.length) { addList(DISC.list); return Promise.resolve(); }
    return fetch(cdn('Gifts_Details.json')).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (doc) {
      var out = [];
      walkList(doc, out, {});
      if (out.length) { DISC.list = out; saveDisc(); }
      addList(out);
    }).catch(function (e) {
      console.warn('[demo-gifts] список подарков не загрузился: ' + (e && e.message));
    });
  }

  function indexModels(paths) {
    var idx = {};
    paths.forEach(function (pth) {
      var short = pth.split('/')[1];
      if (!short) return;
      (idx[short] || (idx[short] = [])).push(pth);
    });
    return idx;
  }

  function ensureBase() {
    if (basePromise) return basePromise;
    basePromise = loadList().then(function () {
      var needB = !(DISC.bds && DISC.bds.length);
      var needG = GIFTS.some(function (g) { return g.tgs && !DISC.gifts[g.id]; });
      return Promise.all([
        needB ? discoverBackdrops().catch(function () { return []; }) : Promise.resolve(DISC.bds),
        needG ? treeOf('patterns').catch(function () { return []; }) : Promise.resolve([]),
        needG ? treeOf('models').catch(function () { return null; }) : Promise.resolve(null)
      ]);
    }).then(function (r) {
      if (!(DISC.bds && DISC.bds.length)) { DISC.bds = r[0]; if (r[0].length) saveDisc(); }
      PATLIST = r[1].filter(function (x) { return /\.(webp|png|svg|jpe?g)$/i.test(x); });
      if (r[2]) { MODIDX = indexModels(r[2]); MODPARTIAL = !!r[2].partial; }
      baseReady = true;
    });
    return basePromise;
  }

  function inflate(g, c) {
    g.mods = c.m.map(function (x) {
      return { name: x[0], tp: x[1] || undefined, wp: x[2] || undefined,
        tgs: x[1] ? cdn(x[1]) : undefined, webp: x[2] ? cdn(x[2]) : undefined };
    });
    g.pats = c.p.map(function (x) { return { name: x[0], path: x[1], url: cdn(x[1]) }; });
  }

  /* разбирает файлы моделей подарка и запоминает результат */
  function finishGift(g, paths, failed) {
    var dir = 'models/' + g.tgs, mods = parseModels(paths, dir);
    if (!mods.length) {
      var tp = 'tgs/by_name/' + g.tgs + '.tgs', wp = 'webp/by_name/' + g.tgs + '.webp';
      mods = [{ name: 'Original', tp: tp, wp: wp, tgs: cdn(tp), webp: cdn(wp) }];
    }
    g.mods = mods;
    g.pats = parsePatterns(g);
    g._ready = true;
    g._shallow = !!failed;
    if (!failed) {
      DISC.gifts[g.id] = {
        m: g.mods.map(function (x) { return [x.name, x.tp || 0, x.wp || 0]; }),
        p: g.pats.map(function (x) { return [x.name, x.path]; })
      };
      saveDisc();
    }
  }

  /* Синхронная подготовка: если всё нужное уже в памяти, подарок готов сразу, без ожидания и без сети.
     Возвращает false, если для этого подарка нужен сетевой запрос. deep: подробный поиск для одного подарка */
  function tryPrepare(g, deep) {
    if (!g.tgs) return true;
    if (g._ready && !(deep && g._shallow)) return true;
    if (!baseReady) return false;
    var c = DISC.gifts[g.id];
    if (c) { inflate(g, c); g._ready = true; g._shallow = false; return true; }
    var have = MODIDX && MODIDX[g.tgs];
    if (have && have.length) { finishGift(g, have, false); return true; }
    if (MODIDX && !MODPARTIAL) { finishGift(g, [], false); return true; }
    if (MODIDX && MODPARTIAL && !deep && !g.core) { finishGift(g, [], true); return true; }
    return false;
  }

  /* все доступные разновидности модели подарка и подходящие узоры */
  function ensureGift(g, deep) {
    if (!g.tgs) return Promise.resolve();
    if (g._p && !(deep && g._shallow)) return g._p;
    g._p = ensureBase().then(function () {
      if (tryPrepare(g, deep)) return;
      return treeOf('models/' + g.tgs).then(
        function (p) { finishGift(g, p, false); },
        function () { finishGift(g, [], true); }
      );
    });
    return g._p;
  }
  function ensureDeep(g) { return ensureGift(g, true); }

  /* ---------- TGS: загрузка и воспроизведение ---------- */
  function loadScript(url) {
    if (!scriptP[url]) {
      scriptP[url] = new Promise(function (res, rej) {
        var sc = document.createElement('script');
        sc.src = url;
        sc.onload = res;
        sc.onerror = function () { delete scriptP[url]; rej(new Error('не загрузился ' + url)); };
        document.head.appendChild(sc);
      });
    }
    return scriptP[url];
  }

  function gunzip(buf) {
    var u8 = new Uint8Array(buf);
    if (!(u8[0] === 0x1f && u8[1] === 0x8b)) return Promise.resolve(new TextDecoder().decode(u8));
    if (window.DecompressionStream) {
      var stream = new Blob([u8]).stream().pipeThrough(new DecompressionStream('gzip'));
      return new Response(stream).text();
    }
    return loadScript(PAKO_URL).then(function () { return window.pako.ungzip(u8, { to: 'string' }); });
  }

  function fetchTGS(url) {
    if (tgsText[url]) return tgsText[url];
    var urls = [url, rawOf(url)];
    tgsText[url] = (function tryNext(i) {
      if (i >= urls.length) return Promise.reject(new Error('нет файла ' + url));
      return fetch(urls[i]).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.arrayBuffer();
      }).then(gunzip).then(function (txt) {
        var d = JSON.parse(txt);
        if (!d || !d.layers) throw new Error('это не lottie');
        return txt;
      }).catch(function () { return tryNext(i + 1); });
    })(0);
    tgsText[url].catch(function () { delete tgsText[url]; });
    return tgsText[url];
  }

  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (ents) {
    ents.forEach(function (e) {
      var a = e.target.__dgAnim;
      if (!a) return;
      if (e.isIntersecting) a.play(); else a.pause();
    });
  }, { threshold: 0.05 }) : null;

  /* в каталоге анимация создаётся только когда карточка попала на экран */
  var lazyIO = ('IntersectionObserver' in window) ? new IntersectionObserver(function (ents) {
    ents.forEach(function (e) {
      if (!e.isIntersecting) return;
      lazyIO.unobserve(e.target);
      mountOne(e.target);
    });
  }, { rootMargin: '120px' }) : null;

  function mountOne(box) {
    var url = box.getAttribute('data-tgs');
    var poster = box.querySelector('.dg-poster');
    if (poster) poster.onerror = function () { if (poster.parentNode) poster.parentNode.removeChild(poster); };
    if (!url) {
      if (!poster) box.innerHTML = '<div class="dg-miss">нет анимации</div>';
      return;
    }
    Promise.all([loadScript(LOTTIE_URL), fetchTGS(url)]).then(function (r) {
      if (!box.isConnected) return;
      var anim = window.lottie.loadAnimation({
        container: box,
        renderer: 'canvas',
        loop: true,
        autoplay: !io,
        animationData: JSON.parse(r[1]),
        rendererSettings: {
          clearCanvas: true,
          preserveAspectRatio: 'xMidYMid meet',
          dpr: Math.min(window.devicePixelRatio || 1, 2)
        }
      });
      box.__dgAnim = anim;
      anim.addEventListener('DOMLoaded', function () {
        setTimeout(function () { if (poster && poster.parentNode) poster.parentNode.removeChild(poster); }, 120);
      });
      if (io) io.observe(box);
    }).catch(function (e) {
      if (!box.querySelector('.dg-poster')) box.innerHTML = '<div class="dg-miss">нет анимации</div>';
      console.warn('[demo-gifts] ' + url + ': ' + (e && e.message));
    });
  }

  function mountLotties(root) {
    var list = root.querySelectorAll('.dg-lottie:not([data-m])');
    Array.prototype.forEach.call(list, function (box) {
      box.setAttribute('data-m', '1');
      if (box.getAttribute('data-lazy') && lazyIO) lazyIO.observe(box);
      else mountOne(box);
    });
  }

  function destroyLotties(root) {
    Array.prototype.forEach.call(root.querySelectorAll('.dg-lottie'), function (box) {
      if (io) io.unobserve(box);
      if (box.__dgAnim) { try { box.__dgAnim.destroy(); } catch (e) { /* ok */ } box.__dgAnim = null; }
    });
  }

  /* самопроверка: что нашлось в репозитории для основных подарков */
  function checkAll(quiet) {
    var list = GIFTS.filter(function (g) { return g.core; });
    return ensureBase().then(function () {
      return Promise.all(list.map(function (g) {
        return ensureDeep(g).then(function () {
          var mods = g.mods || [];
          var withTgs = mods.filter(function (x) { return x.tgs; });
          var row = {
            gift: g.name, file: g.tgs, models: mods.length, tgs: withTgs.length,
            webp: mods.filter(function (x) { return x.webp; }).length, patterns: (g.pats || []).length, status: ''
          };
          if (!withTgs.length) { row.status = 'НЕТ TGS'; return row; }
          return fetchTGS(withTgs[0].tgs).then(
            function () { row.status = 'ok'; return row; },
            function () { row.status = 'НЕТ ФАЙЛА'; return row; }
          );
        });
      }));
    }).then(function (rows) {
      console.table(rows);
      console.log('[demo-gifts] подарков в каталоге: ' + GIFTS.length + ', фонов: ' + bdList().length +
        (DISC.bds && DISC.bds.length >= 4 ? ' (из репозитория)' : ' (встроенные)'));
      var bad = rows.filter(function (r) { return r.status !== 'ok'; }).map(function (r) { return r.gift; });
      if (!quiet && bad.length) toast('Нет анимации: ' + bad.join(', '));
      return rows;
    });
  }

  /* ---------- арт ---------- */
  var uid = 0;
  function modelSVG(g, v) {
    if (g.tgs) {
      var mod = v.mod || {};
      return '<div class="dg-lottie" data-tgs="' + (mod.tgs || '') + '" data-webp="' + (mod.webp || '') + '">' +
        (mod.webp ? '<img class="dg-poster" src="' + mod.webp + '" alt="" draggable="false" loading="lazy">' : '') + '</div>';
    }
    var u = 'dgm' + (++uid);
    return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><defs>' +
      '<linearGradient id="' + u + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + v.m[1] + '"/>' +
      '<stop offset="1" stop-color="' + v.m[2] + '"/></linearGradient></defs>' +
      '<ellipse cx="50" cy="94" rx="26" ry="3.5" fill="#000" opacity=".18"/>' +
      DRAW[g.id]('url(#' + u + ')', v.m[1], v.m[2]) + '</svg>';
  }

  function pat(sym, w, h) {
    var out = '', step = 34, row = 0, x, y;
    for (y = 12; y < h + step; y += step, row++) {
      for (x = (row % 2 ? step / 2 : 0) + 8; x < w + step; x += step) {
        var k = Math.floor(x * 7 + y * 13) % 5;
        out += '<text x="' + x + '" y="' + y + '" font-size="' + (12 + k * 1.5) + '" text-anchor="middle" ' +
          'dominant-baseline="central" opacity="' + (0.1 + k * 0.02).toFixed(2) + '" transform="rotate(' +
          ((k - 2) * 14) + ' ' + x + ' ' + y + ')">' + sym + '\uFE0E</text>';
      }
    }
    return '<svg class="dg-pat" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="xMidYMid slice" ' +
      'xmlns="http://www.w3.org/2000/svg">' + out + '</svg>';
  }

  /* узор из картинок репозитория (белые силуэты), если они найдены */
  function patImgHTML(url, w, h) {
    var out = '', step = 38, row = 0, x, y;
    for (y = 8; y < h + step; y += step, row++) {
      for (x = (row % 2 ? step / 2 : 0) + 6; x < w + step; x += step) {
        var k = Math.floor(x * 7 + y * 13) % 5, sz = 16 + k * 2;
        out += '<img src="' + url + '" alt="" draggable="false" style="left:' + (x / w * 100).toFixed(2) + '%;top:' +
          (y / h * 100).toFixed(2) + '%;width:' + sz + 'px;height:' + sz + 'px;opacity:' + (0.12 + k * 0.02).toFixed(2) +
          ';transform:translate(-50%,-50%) rotate(' + ((k - 2) * 14) + 'deg)">';
      }
    }
    return '<div class="dg-pimg">' + out + '</div>';
  }
  function patV(v, w, h) {
    return v.patImg ? patImgHTML(v.patImg, w, h) : pat(v.sym[0], w, h);
  }

  function bgOf(v) {
    return 'radial-gradient(circle at 50% 40%,' + v.bd[1] + ' 0%,' + v.bd[2] + ' 100%)';
  }

  function artHTML(g, v, w, h, ms) {
    return '<div class="dg-art" style="background:' + bgOf(v) + '">' + patV(v, w, h) +
      '<div class="dg-mdl" style="width:' + ms + 'px;height:' + ms + 'px;margin:-' + (ms / 2 + 4) + 'px 0 0 -' + (ms / 2) + 'px">' +
      modelSVG(g, v) + '</div></div>';
  }

  function tilt(el) {
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.transform = 'perspective(700px) rotateY(' + ((x - 0.5) * 9) + 'deg) rotateX(' + ((0.5 - y) * 9) + 'deg)';
    });
    el.addEventListener('pointerleave', function () { el.style.transform = ''; });
  }

  /* ---------- карточка подарка в чате ---------- */
  function peerName() {
    var sel = ['.chat.active .chat-info .peer-title', '.chat-info .peer-title', '.topbar .peer-title'];
    for (var i = 0; i < sel.length; i++) {
      var list = document.querySelectorAll(sel[i]);
      for (var j = 0; j < list.length; j++) {
        if (visible(list[j]) && list[j].textContent.trim()) return list[j].textContent.trim();
      }
    }
    return '';
  }

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  /* g = null: заготовка того же размера, пока данные подарка не загрузились (код сообщения при этом не виден) */
  function chatCardHTML(g, num, isOut, given, sender, skelName) {
    var v = g ? variant(g, num, given)
      : { bd: [(given && given.b) || '—', '#4a5568', '#1f2530'], m: [(given && given.m) || '—', '', ''], sym: ['✦', (given && given.p) || '—'] };
    var gname = g ? g.name : skelName;
    var peer = peerName();
    var title = isOut ? (peer ? 'Подарок для ' + esc(peer) : 'Ваш подарок') : (peer ? 'Подарок от ' + esc(peer) : 'Вам подарок');
    var svc = isOut ? 'Вы отправили подарок'
      : (sender ? esc(sender) + ' отправил вам уникальный коллекционный подарок' : 'Вам отправили уникальный коллекционный подарок');
    return '<div class="dg-svc">' + svc + '</div>' +
      '<div class="dg-gc' + (g ? '' : ' dg-skel') + '" style="background:' + bgOf(v) + '">' + patV(v, 226, 330) +
      '<div class="dg-ribw"><div class="dg-rib">подарок</div></div>' +
      '<div class="dg-gc-model">' + (g ? modelSVG(g, v) : '') + '</div>' +
      '<div class="dg-gc-title">' + title + '</div>' +
      '<div class="dg-gc-sub">' + esc(gname) + ' #' + num + '</div>' +
      '<div class="dg-gc-rows"><div><span>Модель</span><b>' + v.m[0] + '</b></div>' +
      '<div><span>Фон</span><b>' + v.bd[0] + '</b></div>' +
      '<div><span>Узор</span><b>' + v.sym[1] + '</b></div></div>' +
      '<div class="dg-gc-btn">Посмотреть</div></div>';
  }

  function textOf(n) {
    var s = '', i;
    if (n.nodeType === 3) return n.nodeValue;
    if (n.nodeType !== 1) return '';
    if (n.tagName === 'IMG') return n.getAttribute('alt') || '';
    if (n.classList && (n.classList.contains('time') || n.classList.contains('dg-gc'))) return '';
    for (i = 0; i < n.childNodes.length; i++) s += textOf(n.childNodes[i]);
    return s;
  }

  /* "Model: X · Backdrop: Y · Pattern: Z" из текста сообщения */
  function parseTail(tail) {
    var out = {}, map = { model: 'm', backdrop: 'b', pattern: 'p' };
    (tail || '').split('·').forEach(function (part) {
      var mm = /^\s*(Model|Backdrop|Pattern):\s*(.+?)\s*$/i.exec(part);
      if (mm) out[map[mm[1].toLowerCase()]] = mm[2];
    });
    return out;
  }

  /* ---------- получение подарка выполняется один раз ---------- */
  var PLAYED_KEY = 'dg-played-v1';
  var played = null;
  function loadPlayed() {
    if (played) return played;
    try { played = JSON.parse(localStorage.getItem(PLAYED_KEY) || '[]') || []; } catch (e) { played = []; }
    return played;
  }
  function wasPlayed(k) { return loadPlayed().indexOf(k) >= 0; }
  function markPlayed(k) {
    var a = loadPlayed();
    if (a.indexOf(k) >= 0) return;
    a.push(k);
    if (a.length > 500) a.splice(0, a.length - 500);
    try { localStorage.setItem(PLAYED_KEY, JSON.stringify(a)); } catch (e) { /* только в памяти */ }
  }

  /* событие настоящее, если: входящее сообщение, ещё не показывалось, свежее (по времени сообщения)
     или, если времени нет, появилось в открытом чате отдельно, а не при загрузке истории */
  function eligible(isIn, wasShown, ts, live, nowSec) {
    if (!isIn || wasShown) return false;
    if (isFinite(ts)) return (nowSec - ts) < 180;
    return !!live;
  }

  function peerKey() {
    var c = document.querySelector('.chat.active');
    var id = c && c.dataset && (c.dataset.peerId || c.dataset.peerid);
    return String(id || peerName() || 'chat');
  }

  function senderName(b) {
    var n = b && b.querySelector('.name .peer-title');
    if (n && n.textContent.trim()) return n.textContent.trim();
    return peerName();
  }

  /* ---------- плавная прокрутка при появлении карточки ---------- */
  var lastScroll = null;

  /* контейнер сообщений: ближайший родитель, который действительно прокручивается (не страница) */
  function scrollerOf(node) {
    var q = node && node.parentElement, fallback = null;
    while (q && q !== document.body && q !== document.documentElement) {
      var oy = window.getComputedStyle(q).overflowY;
      var styled = oy === 'auto' || oy === 'scroll' || oy === 'overlay' || /(^|\s)scrollable(\s|$)/.test(q.className || '');
      if (styled) {
        if (q.scrollHeight > q.clientHeight + 1) return q;
        if (!fallback) fallback = q;
      }
      q = q.parentElement;
    }
    return fallback;
  }

  var lastReceive = null;
  var follows = new WeakMap();
  var USER_EVENTS = ['wheel', 'touchstart', 'mousedown', 'keydown'];

  function lastBubbleOf(sc) {
    var l = sc.querySelectorAll('.bubble');
    return l.length ? l[l.length - 1] : null;
  }

  /* до чего докручивать: если сообщение последнее — до самого низа контейнера,
     иначе — до нижнего края сообщения; вверх никогда не прокручиваем */
  function followTarget(sc, node) {
    var max = Math.max(0, sc.scrollHeight - sc.clientHeight);
    var lb = lastBubbleOf(sc);
    if (!lb || lb === node || lb.contains(node) || node.contains(lb)) return max;
    var need = node.getBoundingClientRect().bottom - sc.getBoundingClientRect().bottom + 12;
    return Math.min(max, Math.max(sc.scrollTop, sc.scrollTop + need));
  }

  /* Единственная анимация прокрутки на контейнер. Каждый кадр пересчитывает цель по реальной высоте
     (картинки, шрифты, анимации могут менять её после появления) и плавно движется к ней двумя связанными
     пружинами (разгон и торможение без рывков). После достижения цели остаётся «на посту», пока в сообщении
     есть незагруженные картинки или высота менялась меньше 3 с назад, и дожимает вниз при каждом изменении.
     Любое действие пользователя (колесо, касание, мышь, клавиши) сразу отдаёт ему управление. */
  function startFollow(sc, node) {
    var cur = follows.get(sc);
    if (cur) { cur.node = node; cur.changed = performance.now(); return; }
    var c = { node: node, changed: performance.now() };
    var s1 = { x: sc.scrollTop, v: 0 }, s2 = { x: sc.scrollTop, v: 0 };
    var written = sc.scrollTop, quietUntil = 0;
    /* запись позиции без CSS-«сглаживания» браузера, только на момент записи (чужую прокрутку не меняем) */
    function write(y) {
      var pb = sc.style.scrollBehavior;
      sc.style.scrollBehavior = 'auto';
      sc.scrollTop = y;
      sc.style.scrollBehavior = pb;
      written = sc.scrollTop;
    }
    var W = 8, last = 0, t0 = performance.now(), lastH = sc.scrollHeight, stop = false;
    function onUser() { stop = true; }
    function bump() { c.changed = performance.now(); }
    function pendingImages() {
      var l = c.node.querySelectorAll('img'), k;
      for (k = 0; k < l.length; k++) if (!l[k].complete) return true;
      return false;
    }
    USER_EVENTS.forEach(function (ev) { sc.addEventListener(ev, onUser, { passive: true }); });
    node.addEventListener('load', bump, true);
    function finish() {
      node.removeEventListener('load', bump, true);
      USER_EVENTS.forEach(function (ev) { sc.removeEventListener(ev, onUser); });
      follows.delete(sc);
    }
    function spring(st, target, dt) {
      st.v += (W * W * (target - st.x) - 2 * W * st.v) * dt;
      st.x += st.v * dt;
    }
    function frame(ts) {
      var now = performance.now();
      if (stop || !c.node.isConnected || now - t0 > 15000) { finish(); return; }
      var dt = last ? Math.min(0.034, (ts - last) / 1000) : 0.016;
      last = ts;
      if (sc.scrollHeight !== lastH) { lastH = sc.scrollHeight; c.changed = now; }
      var target = followTarget(sc, c.node);
      /* если позицию двигает кто-то другой (например, собственная анимация мессенджера) — не вмешиваемся,
         пока он не закончит, и продолжаем с того места, где он остановился: две прокрутки не конфликтуют */
      if (Math.abs(sc.scrollTop - written) > 1.5) quietUntil = now + 220;
      if (now < quietUntil) {
        s1.x = s2.x = sc.scrollTop; s1.v = s2.v = 0; written = sc.scrollTop;
        requestAnimationFrame(frame);
        return;
      }
      spring(s1, target, dt);
      spring(s2, s1.x, dt);
      write(s2.x);
      if (Math.abs(target - s2.x) < 1 && Math.abs(s2.v) < 10 && Math.abs(s1.v) < 10) {
        if (Math.abs(sc.scrollTop - target) > 0.5) write(target);
        s1.x = s2.x = sc.scrollTop;
        s1.v = s2.v = 0;
        if (now - c.changed > 3000 && !pendingImages()) { finish(); return; }
      }
      requestAnimationFrame(frame);
    }
    follows.set(sc, c);
    requestAnimationFrame(function () { requestAnimationFrame(frame); });   // старт — после обновления DOM и раскладки
  }

  /* Новое сообщение уже имеет окончательную высоту, поэтому мессенджер обычно сам прокручивает до нужного места.
     Мы ждём, пока его прокрутка закончится (позиция неподвижна 0,2 с), и только если до конца всё ещё не хватает —
     плавно досматриваем. Так двух прокруток одновременно не бывает. */
  function settleFollow(sc, node) {
    var t0 = performance.now(), lastTop = sc.scrollTop, lastMove = t0, user = false;
    function onUser() { user = true; }
    USER_EVENTS.forEach(function (ev) { sc.addEventListener(ev, onUser, { passive: true }); });
    function end(check) {
      USER_EVENTS.forEach(function (ev) { sc.removeEventListener(ev, onUser); });
      if (check && !user && node.isConnected && followTarget(sc, node) - sc.scrollTop > 2) startFollow(sc, node);
    }
    (function tick() {
      var now = performance.now();
      if (user || !node.isConnected) { end(false); return; }
      if (sc.scrollTop !== lastTop) { lastTop = sc.scrollTop; lastMove = now; }
      if (now - t0 > 4000 || (now - lastMove > 200 && now - t0 > 250)) { end(true); return; }
      requestAnimationFrame(tick);
    })();
  }

  /* если высота сообщения выросла позже (поздно загрузилась картинка, сменился шрифт), а читатель всё ещё
     у последних сообщений — снова докручиваем. Следим 30 с после появления. */
  function watchLate(sc, node) {
    if (!window.ResizeObserver) return;
    var h = node.offsetHeight, until = Date.now() + 30000;
    var ro = new ResizeObserver(function () {
      if (Date.now() > until || !node.isConnected) { ro.disconnect(); return; }
      var nh = node.offsetHeight, d = nh - h;
      h = nh;
      if (d <= 0) return;
      var dist = sc.scrollHeight - sc.scrollTop - sc.clientHeight;
      if (dist - d <= 160) startFollow(sc, node);
    });
    ro.observe(node);
  }

  /* первый видимый пузырь (кроме node): по нему возвращаем позицию чтения, если высота изменилась выше экрана */
  function firstVisibleBubble(sc, node) {
    var top = sc.getBoundingClientRect().top, list = sc.querySelectorAll('.bubble'), i;
    for (i = 0; i < list.length; i++) {
      if (list[i] === node || node.contains(list[i])) continue;
      if (list[i].getBoundingClientRect().bottom > top + 1) return list[i];
    }
    return null;
  }

  /* mutate() меняет содержимое сообщения; после обновления DOM учитываем реальную высоту:
     внизу чата — плавно прокручиваем к сообщению, над экраном — удерживаем позицию, читаете выше — не трогаем */
  function keepScroll(node, mutate) {
    var sc = scrollerOf(node);
    if (!sc) { mutate(); lastScroll = { scroller: null, action: 'none' }; return; }
    var distBefore = sc.scrollHeight - sc.scrollTop - sc.clientHeight;
    var above = node.getBoundingClientRect().bottom <= sc.getBoundingClientRect().top + 1;
    var h0 = node.offsetHeight;
    var anchor = above ? firstVisibleBubble(sc, node) : null;
    var topBefore = anchor ? anchor.getBoundingClientRect().top : 0;
    mutate();
    var delta = node.offsetHeight - h0;
    var action = 'none';
    if (above) {
      if (anchor && anchor.isConnected) {
        var shift = anchor.getBoundingClientRect().top - topBefore;
        if (Math.abs(shift) > 1) { sc.scrollTop += shift; action = 'anchor'; }
      }
    } else if (distBefore <= 160 + h0) {
      settleFollow(sc, node);
      watchLate(sc, node);
      action = 'follow';
    }
    lastScroll = {
      scroller: sc.tagName.toLowerCase() + (sc.className ? '.' + String(sc.className).trim().split(/\s+/).join('.') : ''),
      distBefore: Math.round(distBefore), delta: delta, action: action
    };
  }

  /* ---------- конфетти ---------- */
  var CONFETTI_COLORS = ['#ff5a5f', '#ffb800', '#3ddc84', '#2f9bff', '#b86bff', '#ff7ac6', '#ffe14d', '#ffffff'];

  /* 80–110 частиц стартуют снизу области чата (из углов и по центру), разлетаются вверх, влево и вправо,
     вращаются, у каждой своя скорость и траектория; через 2–3 с все исчезают и удаляются */
  function startConfetti(canvas, colors, onDone, W, H) {
    var ctx = canvas.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var raf = 0, last = 0, stopped = false;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    var N = 80 + Math.floor(Math.random() * 31), grav = H * 1.45, parts = [], i;
    for (i = 0; i < N; i++) {
      var src = i % 3;
      var ox = src === 0 ? W * 0.04 : src === 1 ? W * 0.96 : W * (0.3 + Math.random() * 0.4);
      var dev = (src === 0 ? 0.55 : src === 1 ? -0.55 : 0) + (Math.random() - 0.5) * (src === 2 ? 1.5 : 0.9);
      var reach = H * (0.3 + Math.random() * 0.55);
      var vy = -Math.sqrt(2 * grav * reach) * 1.12;
      var sz = 4 + Math.random() * 6, kind = Math.random();
      parts.push({
        delay: Math.random() * 0.3, x: ox, y: H + 8, vy: vy, vx: -vy * Math.tan(dev) * (0.6 + Math.random() * 0.5),
        w: kind < 0.2 ? sz * 0.55 : sz, h: kind < 0.2 ? sz * 1.8 : sz * (0.5 + Math.random() * 0.6),
        rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 12, wob: Math.random() * 6.28, wv: 4 + Math.random() * 7,
        age: 0, life: 1.7 + Math.random() * 0.8, round: kind > 0.8,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
    function finish() {
      if (stopped) return;
      stopped = true;
      cancelAnimationFrame(raf);
      parts.length = 0;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (onDone) onDone();
    }
    function frame(ts) {
      if (stopped) return;
      var dt = last ? Math.min(0.034, (ts - last) / 1000) : 0.016;
      last = ts;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      var alive = 0;
      parts.forEach(function (q) {
        if (q.delay > 0) { q.delay -= dt; alive++; return; }
        q.age += dt;
        if (q.age >= q.life) return;
        alive++;
        q.vy += grav * dt;
        q.vx *= Math.pow(0.3, dt);
        q.vy *= Math.pow(0.88, dt);
        q.x += q.vx * dt;
        q.y += q.vy * dt;
        q.rot += q.vr * dt;
        q.wob += q.wv * dt;
        ctx.save();
        ctx.translate(q.x, q.y);
        ctx.rotate(q.rot);
        ctx.scale(1, Math.cos(q.wob));
        ctx.globalAlpha = Math.max(0, Math.min(1, (q.life - q.age) / 0.7));
        ctx.fillStyle = q.color;
        if (q.round) { ctx.beginPath(); ctx.arc(0, 0, q.w / 2, 0, 6.2832); ctx.fill(); }
        else ctx.fillRect(-q.w / 2, -q.h / 2, q.w, q.h);
        ctx.restore();
      });
      if (alive) raf = requestAnimationFrame(frame);
      else finish();
    }
    raf = requestAnimationFrame(frame);
    return { stop: finish, count: N };
  }

  /* ---------- получение подарка: только конфетти поверх области чата (сам подарок виден в сообщении) ---------- */
  var rcvQueue = [], rcvBusy = false;

  function queueReceive(it) {
    if (rcvQueue.length < 3) rcvQueue.push(it);
    if (!rcvBusy) nextReceive();
  }
  function nextReceive() {
    var it = rcvQueue.shift();
    if (!it) { rcvBusy = false; return; }
    rcvBusy = true;
    playReceive(it).then(function () { setTimeout(nextReceive, 200); }, function () { setTimeout(nextReceive, 0); });
  }

  /* если вкладка скрыта — ждём, пока её откроют (не дольше ms) */
  function whenVisible(ms) {
    return new Promise(function (res) {
      if (!document.hidden) { res(true); return; }
      var t = setTimeout(function () { document.removeEventListener('visibilitychange', f); res(false); }, ms);
      function f() {
        if (document.hidden) return;
        clearTimeout(t);
        document.removeEventListener('visibilitychange', f);
        res(true);
      }
      document.addEventListener('visibilitychange', f);
    });
  }

  /* Конфетти показываются всегда, в том числе при включённом в системе «уменьшить движение»:
     раньше из-за этой настройки эффект пропускался и пользователь его не видел. */
  function playReceive(it) {
    return whenVisible(20000).then(function (vis) {
      if (!vis) { if (lastReceive) lastReceive.result = 'вкладка скрыта'; return; }
      return new Promise(function (resolve) {
        var r = it.host && it.host.isConnected ? it.host.getBoundingClientRect() : null;
        if (!r || r.width < 120 || r.height < 120) r = { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };
        var ov = document.createElement('div');
        ov.className = 'dg-rcv';
        ov.style.left = r.left + 'px';
        ov.style.top = r.top + 'px';
        ov.style.width = r.width + 'px';
        ov.style.height = r.height + 'px';
        ov.innerHTML = '<canvas class="dg-conf"></canvas>';
        document.body.appendChild(ov);
        var t0 = performance.now(), ended = false, conf = null;
        function cleanup() {
          if (ended) return;
          ended = true;
          clearTimeout(guard);
          if (ov.parentNode) ov.parentNode.removeChild(ov);
          if (lastReceive) { lastReceive.result = 'показано'; lastReceive.ms = Math.round(performance.now() - t0); }
          resolve();
        }
        var guard = setTimeout(function () { if (conf) conf.stop(); cleanup(); }, 5000);
        conf = startConfetti(ov.querySelector('.dg-conf'), CONFETTI_COLORS.concat([it.v.bd[1]]), cleanup, r.width, r.height);
        if (lastReceive) lastReceive.particles = conf.count;
      });
    });
  }

  function noop() { /* ничего */ }

  function hasCard(el) {
    for (var i = 0; i < el.children.length; i++) if (el.children[i].classList.contains('dg-gc')) return true;
    return false;
  }
  function removeOurs(el) {
    Array.prototype.slice.call(el.children).forEach(function (c) {
      if (c.classList.contains('dg-svc') || c.classList.contains('dg-gc')) { destroyLotties(c); el.removeChild(c); }
    });
  }

  function buildHTML(ctx, g) {
    var sender = ctx.isIn ? senderName(ctx.b) : '';
    return chatCardHTML(g, ctx.num, ctx.isOut, ctx.given, sender, g ? null : ctx.name);
  }

  /* ставит карточку (или заготовку) на место текста сообщения. Всё, что читает раскладку, выполнено заранее
     (в buildHTML), внутри изменения DOM чтений нет — иначе браузер «срежет» прокрутку. */
  function placeCard(ctx, g, html, withScroll) {
    var el = ctx.el, b = ctx.b;
    function mutate() {
      if (b) b.classList.add('dg-bubble');
      el.classList.add('dg-msg');
      removeOurs(el);
      var wrap = document.createElement('div');
      wrap.innerHTML = html;
      var svc = wrap.firstChild, card = wrap.lastChild;
      if (g) {
        card.addEventListener('click', function (e) { e.stopPropagation(); showDetail(g, ctx.num, false, ctx.given); });
        tilt(card);
      }
      el.insertBefore(card, el.firstChild);
      el.insertBefore(svc, el.firstChild);
      mountLotties(el);
    }
    if (withScroll) keepScroll(b || el, mutate); else mutate();
  }

  /* сообщение оказалось не подарком из каталога — возвращаем обычный текст */
  function restore(ctx) {
    ctx.el.setAttribute('data-dg-done', 'skip');
    ctx.el.classList.remove('dg-msg');
    if (ctx.b) ctx.b.classList.remove('dg-bubble');
    removeOurs(ctx.el);
  }

  /* событие получения: один раз на подарок, только для настоящего нового входящего сообщения */
  function maybeReceive(ctx, g) {
    var key = peerKey() + ':' + (ctx.mid || (g.id + '#' + ctx.num));
    var already = wasPlayed(key);
    var go = eligible(ctx.isIn, already, ctx.ts, ctx.live, Date.now() / 1000);
    markPlayed(key);
    if (!(already && lastReceive && lastReceive.key === key)) {
      lastReceive = {
        key: key, isIn: ctx.isIn, ts: isFinite(ctx.ts) ? ctx.ts : null, age: isFinite(ctx.ts) ? Math.round(Date.now() / 1000 - ctx.ts) : null,
        live: !!ctx.live, already: already, eligible: go, result: go ? 'ожидает' : 'не запускалось',
        reducedMotion: !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      };
    }
    if (go) {
      var v = variant(g, ctx.num, ctx.given), host = scrollerOf(ctx.b || ctx.el);
      setTimeout(function () { queueReceive({ g: g, v: v, num: ctx.num, host: host }); }, 350);
    }
  }

  function processMessage(el, live) {
    var done = el.getAttribute('data-dg-done');
    if (done === 'skip') return;
    if (done === '1') {
      if (hasCard(el)) return;                 // уже оформлено
      el.removeAttribute('data-dg-done');      // мессенджер перерисовал сообщение и карточка пропала — строим заново
    }
    var m = RE.exec(textOf(el));
    if (!m) return;
    el.setAttribute('data-dg-done', '1');
    var b = el.closest ? el.closest('.bubble') : null;
    var ctx = {
      el: el, b: b, name: m[1].trim(), num: parseInt(m[2], 10), given: parseTail(m[3]), live: live,
      isOut: !!(b && b.classList.contains('is-out')), isIn: !!(b && b.classList.contains('is-in')),
      mid: b && b.dataset ? b.dataset.mid : '', ts: b && b.dataset ? parseInt(b.dataset.timestamp, 10) : NaN
    };

    /* всё готово — сразу показываем подарок */
    var g = byName(ctx.name);
    if (g && baseReady && tryPrepare(g)) {
      placeCard(ctx, g, buildHTML(ctx, g), true);
      maybeReceive(ctx, g);
      return;
    }

    /* данных ещё нет: код не показываем, сразу ставим заготовку того же размера (высота не меняется),
       затем заменяем её готовым подарком */
    placeCard(ctx, null, buildHTML(ctx, null), true);
    ensureBase().catch(noop).then(function () {
      var g2 = byName(ctx.name);
      if (!g2) { restore(ctx); return; }
      return ensureDeep(g2).catch(noop).then(function () {
        if (!el.isConnected) { el.removeAttribute('data-dg-done'); return; }
        placeCard(ctx, g2, buildHTML(ctx, g2), false);
        maybeReceive(ctx, g2);
      });
    });
  }

  /* ---------- окна ---------- */
  var overlay = null;

  function closeSheet() {
    if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
    overlay = null;
  }

  function openOverlay(wide) {
    closeSheet();
    overlay = document.createElement('div');
    overlay.className = 'dg-ov';
    overlay.innerHTML = '<div class="dg-dlg' + (wide ? ' dg-wide' : '') + '"></div>';
    overlay.addEventListener('click', function (e) { if (e.target === overlay) closeSheet(); });
    document.body.appendChild(overlay);
    return overlay.firstChild;
  }

  function showCatalog() {
    var dlg = openOverlay(true);
    var peer = peerName();
    var title = peer ? 'Подарок для ' + esc(peer) : 'Подарки';
    dlg.innerHTML = '<div class="dg-head"><span>' + title + '</span><button class="dg-hx">✕</button></div>' +
      '<div class="dg-note" style="padding:28px 16px">Загрузка…</div>';
    dlg.querySelector('.dg-hx').onclick = closeSheet;
    ensureBase().catch(function () { /* ok */ }).then(function () {
      return Promise.all(GIFTS.map(function (g) { return ensureGift(g); }));
    }).catch(function () { /* ok */ }).then(function () {
      if (!overlay || overlay.firstChild !== dlg) return;
      renderCatalog(dlg, title);
    });
  }

  function renderCatalog(dlg, title) {
    var html = '<div class="dg-head"><span>' + title + '</span><button class="dg-hx">✕</button></div><div class="dg-grid">';
    GIFTS.forEach(function (g, i) {
      var v = variant(g, 100 + i);
      html += '<div class="dg-cell" data-i="' + i + '"><div class="dg-cell-art">' + artHTML(g, v, 160, 140, 84) +
        '<div class="dg-ribw"><div class="dg-rib">1 из ' + short(g.supply) + '</div></div></div>' +
        '<div class="dg-cell-name">' + g.name + '</div><div class="dg-cell-price">★ ' + fmt(g.price) + '</div></div>';
    });
    dlg.innerHTML = html + '</div>';
    Array.prototype.forEach.call(dlg.querySelectorAll('.dg-lottie'), function (x) { x.setAttribute('data-lazy', '1'); });
    mountLotties(dlg);
    if (!checked) { checked = true; checkAll(); }
    dlg.querySelector('.dg-hx').onclick = closeSheet;
    Array.prototype.forEach.call(dlg.querySelectorAll('.dg-cell'), function (c) {
      c.onclick = function () {
        var gg = GIFTS[+c.getAttribute('data-i')];
        ensureDeep(gg).catch(function () { /* ok */ }).then(function () {
          showDetail(gg, Math.floor(Math.random() * 9999) + 1, true);
        });
      };
    });
  }

  function showDetail(g, num, canSend, given) {
    var v = variant(g, num, given);
    var dlg = openOverlay(false);
    var peer = peerName();
    var rows = '';
    if (peer) rows += '<tr><td>Получатель</td><td>' + esc(peer) + '</td></tr>';
    rows += '<tr><td>Модель</td><td>' + v.m[0] + '<span class="dg-tag">' + v.mp + '</span></td></tr>' +
      '<tr><td>Узор</td><td>' + v.sym[1] + '<span class="dg-tag">' + v.sp + '</span></td></tr>' +
      '<tr><td>Фон</td><td>' + v.bd[0] + '<span class="dg-tag">' + v.bp + '</span></td></tr>' +
      '<tr><td>Количество</td><td>' + fmt(v.issued) + ' из ' + fmt(g.supply) + ' выпущено</td></tr>' +
      '<tr><td>Ценность</td><td>≈ ★ ' + fmt(g.price) + '</td></tr>';

    dlg.innerHTML = '<div class="dg-top">' + artHTML(g, v, 364, 212, 128) +
      '<button class="dg-x">✕</button>' +
      '<div class="dg-cap"><b>' + g.name + '</b><span>#' + fmt(num) + '</span></div></div>' +
      '<div class="dg-body"><table class="dg-tbl">' + rows + '</table>' +
      '<div class="dg-note">Визуализация, не настоящий подарок Telegram.</div>' +
      (canSend ? '<button class="dg-btn dg-send">Подарить</button><button class="dg-btn dg-sec dg-back">Назад</button>'
               : '<button class="dg-btn dg-ok">OK</button>') + '</div>';

    dlg.querySelector('.dg-x').onclick = closeSheet;
    mountLotties(dlg);
    if (canSend) {
      dlg.querySelector('.dg-send').onclick = function () { closeSheet(); sendGift(g, num); };
      dlg.querySelector('.dg-back').onclick = showCatalog;
    } else {
      dlg.querySelector('.dg-ok').onclick = closeSheet;
    }
  }

  /* ---------- отправка ---------- */
  function toast(t) {
    var d = document.createElement('div');
    d.className = 'dg-toast';
    d.textContent = t;
    document.body.appendChild(d);
    setTimeout(function () { d.parentNode && d.parentNode.removeChild(d); }, 2200);
  }

  function sendGift(g, num) {
    var lk = lookFor(g, num);
    var text = 'Подарок: ' + g.name + ' #' + num + ' · демо · Model: ' + lk.m + ' · Backdrop: ' + lk.b +
      (lk.p ? ' · Pattern: ' + lk.p : '');
    var inp = Array.prototype.slice.call(document.querySelectorAll('.input-message-input')).filter(visible)[0];
    if (!inp) { toast('Сначала открой чат'); return; }
    inp.focus();
    var ok = false;
    try { ok = document.execCommand('insertText', false, text); } catch (e) { ok = false; }
    if (!ok) {
      inp.textContent = text;
      inp.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: text }));
    }
    setTimeout(function () {
      var btn = Array.prototype.slice.call(document.querySelectorAll('.btn-send')).filter(visible)[0];
      if (btn) btn.click();
      setTimeout(function () {
        if ((inp.textContent || '').indexOf('Подарок:') !== -1) {
          ['keydown', 'keypress', 'keyup'].forEach(function (type) {
            inp.dispatchEvent(new KeyboardEvent(type, {
              key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true, cancelable: true
            }));
          });
        }
      }, 500);
    }, 120);
  }

  /* ---------- точки входа ---------- */
  var GIFT_ICON = '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M20 7h-2.2A3 3 0 0 0 12 4.6 3 3 0 0 0 6.2 7H4a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1zm-5-1a1 1 0 1 1 0 2h-2V7a1 1 0 0 1 2-1zM9 6a1 1 0 0 1 1 1v1H8a1 1 0 0 1 1-2zm2 14H6v-8h5zm0-10H5V9h6zm2 10v-8h5v8zm6-10h-6V9h6z"/></svg>';

  /* пункт в профиле (правая колонка) */
  function injectProfile() {
    var roots = document.querySelectorAll('#column-right .profile-content, #column-right .profile-container');
    Array.prototype.forEach.call(roots, function (root) {
      if (!visible(root) || root.querySelector('.dg-profile-btn, .dg-profile-row')) return;
      var row = root.querySelector('.row');
      if (row) {
        var item = row.cloneNode(true);
        item.className = item.className.replace(/tgico-\S+/g, '') + ' dg-profile-row tgico-gift';
        item.removeAttribute('id');
        item.innerHTML = '<div class="row-title">Подарить подарок</div>' +
          '<div class="row-subtitle">Отправить коллекционный подарок</div>';
        item.addEventListener('click', function (e) { e.stopPropagation(); showCatalog(); });
        row.parentNode.insertBefore(item, row);
        return;
      }
      var name = root.querySelector('.profile-name');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dg-profile-btn';
      btn.innerHTML = GIFT_ICON + '<span>Подарить подарок</span>';
      btn.addEventListener('click', showCatalog);
      var anchor = name ? (name.parentNode || name) : root.firstChild;
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(btn, anchor.nextSibling);
      else root.appendChild(btn);
    });
  }

  /* пункт в меню скрепки */
  function injectMenu() {
    var menus = document.querySelectorAll('.btn-menu'), i, j;
    for (i = 0; i < menus.length; i++) {
      var menu = menus[i];
      if (menu.querySelector('.dg-menu-item')) continue;
      var items = menu.querySelectorAll('.btn-menu-item');
      var hasPoll = false;
      for (j = 0; j < items.length; j++) if (/опрос|poll/i.test(items[j].textContent)) hasPoll = true;
      if (!hasPoll) continue;
      var it = items[0].cloneNode(true);
      it.className = it.className.replace(/tgico-\S+/g, '') + ' dg-menu-item tgico-gift';
      Array.prototype.forEach.call(it.querySelectorAll('input'), function (x) { x.parentNode.removeChild(x); });
      var t = it.querySelector('.btn-menu-item-text') || it.querySelector('span');
      if (t) t.textContent = 'Подарок';
      it.addEventListener('click', function (e) {
        e.stopPropagation();
        document.body.click();
        setTimeout(showCatalog, 60);
      });
      menu.appendChild(it);
    }
  }

  /* ---------- наблюдатель ---------- */
  var scanTimer = null;
  var startedAt = Date.now(), lastBulk = Date.now();

  /* помечает новые пузыри; много сразу — загрузка истории, а не новое сообщение */
  function liveNow() {
    var fresh = document.querySelectorAll('.bubble:not([data-dg-seen])');
    for (var j = 0; j < fresh.length; j++) fresh[j].setAttribute('data-dg-seen', '1');
    if (fresh.length > 3) lastBulk = Date.now();
    return { n: fresh.length, live: fresh.length <= 3 && Date.now() - lastBulk > 1200 && Date.now() - startedAt > 2500 };
  }

  /* в списке чатов вместо служебного текста показываем «Подарок: Название» */
  var PREV_RE = /(Подарок:\s*.+?)\s*#\d{1,6}(?:\s*·\s*[^·\n]+)*/i;
  function cleanPreview(host) {
    var w = document.createTreeWalker(host, NodeFilter.SHOW_TEXT), n, list = [];
    while ((n = w.nextNode())) if (n.nodeValue.indexOf('Подарок:') >= 0) list.push(n);
    list.forEach(function (t) {
      var v = t.nodeValue.replace(PREV_RE, '$1');
      if (v !== t.nodeValue) t.nodeValue = v;
    });
  }

  /* Быстрый путь: срабатывает сразу после изменения DOM, до первой отрисовки. Сообщение-подарок заменяется
     карточкой раньше, чем пользователь успеет увидеть «код», и мессенджер измеряет уже окончательную высоту. */
  function fastScan(records) {
    var msgs = [], prevs = [], i, j, r, n, host;
    function add(list, el) { if (el && list.indexOf(el) < 0) list.push(el); }
    for (i = 0; i < records.length; i++) {
      r = records[i];
      if (r.type === 'characterData') {
        host = r.target.parentElement;
        if (host && r.target.nodeValue.indexOf('Подарок:') >= 0) {
          add(msgs, host.closest('.bubble .message'));
          add(prevs, host.closest('.chatlist-chat, .dialog-subtitle'));
        }
        continue;
      }
      for (j = 0; j < r.addedNodes.length; j++) {
        n = r.addedNodes[j];
        host = n.nodeType === 1 ? n : n.parentElement;
        if (!host) continue;
        var txt = n.nodeType === 3 ? n.nodeValue : (n.textContent || '');
        if (txt.indexOf('Подарок:') < 0) continue;
        add(msgs, host.closest('.bubble .message'));
        add(prevs, host.closest('.chatlist-chat, .dialog-subtitle'));
        if (n.nodeType === 1) {
          Array.prototype.forEach.call(n.querySelectorAll('.bubble .message'), function (x) { add(msgs, x); });
          Array.prototype.forEach.call(n.querySelectorAll('.chatlist-chat, .dialog-subtitle'), function (x) { add(prevs, x); });
        }
      }
    }
    if (msgs.length) {
      var st = liveNow();
      msgs.forEach(function (el) { processMessage(el, st.n > 0 && st.live); });
    }
    prevs.forEach(cleanPreview);
  }

  function scan() {
    scanTimer = null;
    var st = liveNow();
    var list = document.querySelectorAll('.bubble .message');
    for (var i = 0; i < list.length; i++) processMessage(list[i], st.n > 0 && st.live);
    injectMenu();
    injectProfile();
  }
  function scheduleScan() {
    if (scanTimer) return;
    scanTimer = setTimeout(scan, 150);
  }
  new MutationObserver(function (records) {
    try { fastScan(records); } catch (e) { console.warn('[demo-gifts] ' + (e && e.message)); }
    scheduleScan();
  }).observe(document.body, { childList: true, subtree: true, characterData: true });
  scan();   // сообщения, уже лежащие на странице, обрабатываем сразу, до первой отрисовки

  /* данные подарков загружаем заранее, чтобы к приходу сообщения всё уже было готово */
  ensureBase().then(function () {
    return Promise.all(GIFTS.filter(function (g) { return g.core; }).map(function (g) { return ensureGift(g); }));
  }).catch(noop);

  window.demoGifts = {
    open: showCatalog,
    check: checkAll,
    debug: function () { return Object.assign({}, lastScroll || {}, { receive: lastReceive }); },
    _t: { tryPrepare: tryPrepare, bdList: bdList, addList: addList, eligible: eligible, markPlayed: markPlayed, wasPlayed: wasPlayed, walkList: walkList, parseModels: parseModels, walkColors: walkColors, parseTail: parseTail, RE: RE, lookFor: lookFor, variant: variant, GIFTS: GIFTS }
  };
})();
