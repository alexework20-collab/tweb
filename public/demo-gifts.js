/*
 * demo-gifts.js v2 — ДЕМО коллекционные подарки для форка Telegram Web K (tweb).
 * Только визуализация, настоящими подарками Telegram не являются.
 *
 *  - пункт «Подарок (демо)» в меню скрепки (как в настоящем Telegram)
 *  - каталог, окно подарка с таблицей (модель, узор, фон, количество, ценность)
 *  - в чат уходит текст:  Подарок: Aurora Fox #1234 · демо
 *    а в форке он превращается в карточку подарка
 */
(function () {
  'use strict';
  if (window.__demoGifts) return;
  window.__demoGifts = true;

  /* ---------- данные ---------- */
  var BACKDROPS = [
    ['Navy Blue', '#6f93ee', '#2b3d99'], ['Emerald', '#52d6a4', '#0e6b55'],
    ['Cherry', '#ff7390', '#9a1c44'], ['Amber', '#ffbe55', '#b05309'],
    ['Violet', '#b794ff', '#4a2a9e'], ['Ocean', '#55d3e4', '#0c5c80'],
    ['Graphite', '#939aa3', '#2a2f35'], ['Rose', '#ffa3c8', '#ae2f6c'],
    ['Lime', '#bce24f', '#4a7813'], ['Sunset', '#ff9170', '#a52f48'],
    ['Ice', '#bde8fd', '#3a77b4'], ['Mocha', '#b78f6c', '#58381f']
  ];

  var GIFTS = [
    { id: 'aurora-fox', name: 'Aurora Fox', emoji: '🦊', price: 2500, supply: 12000,
      models: ['Arctic', 'Ember', 'Snowfall'], syms: [['✦', 'Starlight'], ['❄', 'Snowflake'], ['✧', 'Glint']] },
    { id: 'neon-orchid', name: 'Neon Orchid', emoji: '🌸', price: 1800, supply: 25000,
      models: ['Bloom', 'Twilight', 'Petal Rain'], syms: [['✿', 'Blossom'], ['❀', 'Flower'], ['✦', 'Spark']] },
    { id: 'cosmic-jelly', name: 'Cosmic Jelly', emoji: '🪼', price: 3200, supply: 9000,
      models: ['Nebula', 'Deep Sea', 'Glow'], syms: [['○', 'Bubble'], ['✦', 'Star'], ['◌', 'Ring']] },
    { id: 'frost-crown', name: 'Frost Crown', emoji: '👑', price: 5000, supply: 5000,
      models: ['Royal', 'Glacier', 'Diamond'], syms: [['❄', 'Snowflake'], ['❅', 'Crystal'], ['✧', 'Glint']] },
    { id: 'lava-dragon', name: 'Lava Dragon', emoji: '🐉', price: 7500, supply: 3500,
      models: ['Magma', 'Obsidian', 'Inferno'], syms: [['▲', 'Peak'], ['✦', 'Ember'], ['◆', 'Shard']] },
    { id: 'pixel-ghost', name: 'Pixel Ghost', emoji: '👻', price: 1200, supply: 40000,
      models: ['Classic', 'Glitch', 'Neon'], syms: [['■', 'Pixel'], ['□', 'Frame'], ['✦', 'Spark']] },
    { id: 'golden-koi', name: 'Golden Koi', emoji: '🐟', price: 4200, supply: 7000,
      models: ['Sunrise', 'Pond', 'Lantern'], syms: [['◆', 'Scale'], ['❖', 'Lotus'], ['✦', 'Glow']] },
    { id: 'moon-cat', name: 'Moon Cat', emoji: '🐱', price: 2100, supply: 18000,
      models: ['Crescent', 'Midnight', 'Dream'], syms: [['☾', 'Crescent'], ['★', 'Star'], ['✦', 'Twinkle']] },
    { id: 'crystal-heart', name: 'Crystal Heart', emoji: '💎', price: 9000, supply: 2500,
      models: ['Pink Quartz', 'Amethyst', 'Prism'], syms: [['♥', 'Heart'], ['◆', 'Gem'], ['✧', 'Glint']] },
    { id: 'retro-rocket', name: 'Retro Rocket', emoji: '🚀', price: 3600, supply: 11000,
      models: ['Apollo', 'Comet', 'Turbo'], syms: [['★', 'Star'], ['✦', 'Spark'], ['•', 'Dust']] }
  ];

  var RE = /Подарок:\s*(.+?)\s*#(\d{1,6})\s*·\s*демо/i;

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
  function fmt(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');
  }
  function pct(r) {
    return (Math.round((0.4 + r() * 5.5) * 10) / 10).toString().replace('.', ',') + '%';
  }
  function visible(e) { return e.offsetParent !== null; }

  /* у каждого номера — свой набор (фон, модель, узор), как у настоящих подарков */
  function variant(g, num) {
    var r = rng(hash(g.id) + num * 7919);
    var bd = BACKDROPS[Math.floor(r() * BACKDROPS.length)];
    var model = g.models[Math.floor(r() * g.models.length)];
    var sym = g.syms[Math.floor(r() * g.syms.length)];
    return {
      bd: bd, model: model, sym: sym,
      mp: pct(r), sp: pct(r), bp: pct(r),
      issued: Math.floor(g.supply * (0.82 + r() * 0.17))
    };
  }

  /* ---------- стили ---------- */
  var css = '' +
    /* арт: фон + кольца узора + модель */
    '.dg-art{position:relative;width:100%;height:100%;overflow:hidden}' +
    '.dg-pat{position:absolute;left:0;top:0;width:100%;height:100%;fill:#fff;pointer-events:none}' +
    '.dg-model{position:absolute;left:0;right:0;top:0;bottom:0;display:flex;align-items:center;justify-content:center;' +
    'font-size:var(--dg-m,86px);line-height:1;animation:dg-float 3.4s ease-in-out infinite;' +
    'filter:drop-shadow(0 10px 14px rgba(0,0,0,.35));pointer-events:none;padding-bottom:6px}' +
    '.dg-art:after{content:"";position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;' +
    'background:linear-gradient(115deg,transparent 38%,rgba(255,255,255,.28) 50%,transparent 62%);' +
    'background-size:260% 100%;background-position:130% 0;animation:dg-shine 5s ease-in-out infinite}' +
    '@keyframes dg-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}' +
    '@keyframes dg-shine{0%,55%{background-position:130% 0}100%{background-position:-30% 0}}' +

    /* карточка в чате */
    '.bubble.dg-bubble .bubble-content{background:transparent!important;box-shadow:none!important;padding:0!important;min-width:0!important}' +
    '.bubble.dg-bubble .bubble-content:before,.bubble.dg-bubble .bubble-content:after{display:none!important}' +
    '.bubble.dg-bubble .bubble-tail,.bubble.dg-bubble svg.bubble-tail{display:none!important}' +
    '.bubble.dg-bubble .message{padding:0!important;display:block!important;position:relative!important;min-width:0!important}' +
    '.bubble.dg-bubble .message .time{position:absolute!important;right:10px;bottom:8px;float:none!important;margin:0!important;' +
    'padding:1px 7px;border-radius:10px;background:rgba(0,0,0,.28);color:#fff!important}' +
    '.dg-chat{width:232px;max-width:100%;border-radius:16px;overflow:hidden;color:#fff;cursor:pointer;' +
    'user-select:none;-webkit-user-select:none;text-align:center;box-shadow:0 4px 14px rgba(0,0,0,.25)}' +
    '.dg-chat-art{height:168px;--dg-m:84px}' +
    '.dg-chat-body{padding:2px 12px 14px}' +
    '.dg-chat-kick{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.8}' +
    '.dg-chat-name{font-size:17px;font-weight:700;margin-top:3px;text-shadow:0 1px 3px rgba(0,0,0,.3)}' +
    '.dg-chat-num{font-size:13px;opacity:.85;margin-top:1px}' +
    '.dg-chat-btn{display:inline-block;margin-top:10px;padding:6px 18px;border-radius:14px;font-size:13px;font-weight:600;' +
    'background:rgba(255,255,255,.22)}' +

    /* окна */
    '.dg-ov{position:fixed;left:0;top:0;right:0;bottom:0;z-index:9999;background:rgba(0,0,0,.55);' +
    'display:flex;align-items:center;justify-content:center;padding:12px}' +
    '.dg-dlg{width:364px;max-width:100%;max-height:94%;overflow:auto;border-radius:14px;' +
    'background:var(--surface-color,#fff);color:var(--primary-text-color,#000)}' +
    '.dg-dlg.dg-wide{width:520px}' +
    '.dg-top{position:relative;height:212px;--dg-m:96px}' +
    '.dg-x{position:absolute;right:10px;top:10px;z-index:2;width:32px;height:32px;border:0;border-radius:50%;cursor:pointer;' +
    'background:rgba(0,0,0,.22);color:#fff;font-size:18px;line-height:32px;padding:0}' +
    '.dg-cap{position:absolute;left:0;right:0;bottom:12px;text-align:center;color:#fff;z-index:1}' +
    '.dg-cap b{font-size:18px;text-shadow:0 1px 3px rgba(0,0,0,.35)}' +
    '.dg-cap span{opacity:.8;margin-left:6px;font-size:14px}' +
    '.dg-pill{display:inline-block;margin-top:6px;padding:2px 10px;border-radius:12px;font-size:12px;font-weight:700;' +
    'background:rgba(0,0,0,.3);letter-spacing:.06em}' +
    '.dg-body{padding:16px}' +
    '.dg-tbl{width:100%;border-collapse:collapse;font-size:14px}' +
    '.dg-tbl td{padding:9px 12px;border:1px solid var(--border-color,rgba(128,128,128,.3))}' +
    '.dg-tbl td:first-child{width:34%;font-weight:700}' +
    '.dg-tag{display:inline-block;margin-left:6px;padding:0 6px;border-radius:8px;font-size:12px;' +
    'background:rgba(51,144,236,.15);color:var(--primary-color,#3390ec)}' +
    '.dg-note{font-size:12px;text-align:center;margin:12px 0;color:var(--secondary-text-color,#707579)}' +
    '.dg-btn{display:block;width:100%;border:0;border-radius:10px;padding:12px;font-size:15px;font-weight:600;cursor:pointer;' +
    'background:var(--primary-color,#3390ec);color:#fff;margin-top:8px}' +
    '.dg-btn.dg-sec{background:transparent;color:var(--primary-color,#3390ec)}' +

    /* каталог */
    '.dg-head{display:flex;align-items:center;justify-content:space-between;padding:14px 16px 6px;font-weight:700;font-size:17px}' +
    '.dg-hx{border:0;background:transparent;font-size:20px;cursor:pointer;color:inherit}' +
    '.dg-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:10px 16px 16px}' +
    '.dg-cell{cursor:pointer;text-align:center;border-radius:14px;padding:6px 6px 10px;' +
    'background:var(--secondary-color,rgba(128,128,128,.1))}' +
    '.dg-cell-art{height:118px;border-radius:10px;overflow:hidden;--dg-m:58px}' +
    '.dg-cell-name{font-size:13px;font-weight:600;margin-top:7px}' +
    '.dg-cell-price{display:inline-block;margin-top:5px;padding:2px 10px;border-radius:12px;font-size:13px;font-weight:700;' +
    'background:var(--primary-color,#3390ec);color:#fff}' +
    '@media(max-width:520px){.dg-grid{grid-template-columns:repeat(2,1fr)}}' +

    '.dg-toast{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 110px);transform:translateX(-50%);' +
    'z-index:10000;background:rgba(0,0,0,.8);color:#fff;padding:9px 14px;border-radius:12px;font-size:14px}' +
    '#dg-fab{position:fixed;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 80px);z-index:9998;border:0;' +
    'border-radius:12px;padding:8px 12px;font-size:13px;font-weight:600;cursor:pointer;color:#fff;background:rgba(0,0,0,.55)}';

  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  /* ---------- арт подарка ---------- */
  function ring(sym) {
    var rings = [[46, 6, 15, 0.34], [74, 10, 13, 0.22], [100, 14, 12, 0.13]];
    var out = '', ri, i;
    for (ri = 0; ri < rings.length; ri++) {
      var rg = rings[ri];
      for (i = 0; i < rg[1]; i++) {
        var a = (Math.PI * 2 * i) / rg[1] + ri * 0.4;
        var x = (100 + Math.cos(a) * rg[0]).toFixed(1);
        var y = (98 + Math.sin(a) * rg[0]).toFixed(1);
        out += '<text x="' + x + '" y="' + y + '" font-size="' + rg[2] + '" text-anchor="middle" ' +
          'dominant-baseline="central" opacity="' + rg[3] + '" transform="rotate(' +
          Math.round((a * 180) / Math.PI + 90) + ' ' + x + ' ' + y + ')">' + sym + '\uFE0E</text>';
      }
    }
    return '<svg class="dg-pat" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" ' +
      'xmlns="http://www.w3.org/2000/svg">' + out + '</svg>';
  }

  function artHTML(g, v) {
    var bg = 'radial-gradient(circle at 50% 42%,' + v.bd[1] + ' 0%,' + v.bd[2] + ' 100%)';
    return '<div class="dg-art" style="background:' + bg + '">' + ring(v.sym[0]) +
      '<div class="dg-model">' + g.emoji + '</div></div>';
  }

  function tilt(el) {
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.transform = 'perspective(700px) rotateY(' + ((x - 0.5) * 10) + 'deg) rotateX(' + ((0.5 - y) * 10) + 'deg)';
    });
    el.addEventListener('pointerleave', function () { el.style.transform = ''; });
  }

  /* ---------- карточка в чате ---------- */
  function chatCardHTML(g, num) {
    var v = variant(g, num);
    return '<div class="dg-chat" style="background:' + v.bd[2] + '">' +
      '<div class="dg-chat-art">' + artHTML(g, v) + '</div>' +
      '<div class="dg-chat-body">' +
      '<div class="dg-chat-kick">Подарок · ДЕМО</div>' +
      '<div class="dg-chat-name">' + g.name + '</div>' +
      '<div class="dg-chat-num">Коллекционный · #' + fmt(num) + '</div>' +
      '<div class="dg-chat-btn">Посмотреть</div>' +
      '</div></div>';
  }

  function textOf(n) {
    var s = '', i;
    if (n.nodeType === 3) return n.nodeValue;
    if (n.nodeType !== 1) return '';
    if (n.tagName === 'IMG') return n.getAttribute('alt') || '';
    if (n.classList && (n.classList.contains('time') || n.classList.contains('dg-chat'))) return '';
    for (i = 0; i < n.childNodes.length; i++) s += textOf(n.childNodes[i]);
    return s;
  }

  function processMessage(el) {
    if (el.getAttribute('data-dg-done')) return;
    var m = RE.exec(textOf(el));
    if (!m) return;
    var g = byName(m[1].trim());
    if (!g) return;
    var num = parseInt(m[2], 10);

    el.setAttribute('data-dg-done', '1');
    var b = el.closest ? el.closest('.bubble') : null;
    if (b) b.classList.add('dg-bubble');

    Array.prototype.slice.call(el.childNodes).forEach(function (node) {
      if (node.nodeType === 3) node.parentNode.removeChild(node);
      else if (node.nodeType === 1 && !(node.classList && node.classList.contains('time'))) node.style.display = 'none';
    });

    var wrap = document.createElement('div');
    wrap.innerHTML = chatCardHTML(g, num);
    var card = wrap.firstChild;
    card.addEventListener('click', function (e) {
      e.stopPropagation();
      showDetail(g, num, false);
    });
    tilt(card);
    el.insertBefore(card, el.firstChild);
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

  function recipientName() {
    var sel = ['.chat.active .chat-info .peer-title', '.chat-info .peer-title', '.topbar .peer-title'];
    for (var i = 0; i < sel.length; i++) {
      var list = document.querySelectorAll(sel[i]);
      for (var j = 0; j < list.length; j++) {
        if (visible(list[j]) && list[j].textContent.trim()) return list[j].textContent.trim();
      }
    }
    return '';
  }

  function showCatalog() {
    var dlg = openOverlay(true);
    var html = '<div class="dg-head"><span>Подарки · ДЕМО</span><button class="dg-hx">✕</button></div><div class="dg-grid">';
    GIFTS.forEach(function (g, i) {
      html += '<div class="dg-cell" data-i="' + i + '"><div class="dg-cell-art">' + artHTML(g, variant(g, 100 + i)) +
        '</div><div class="dg-cell-name">' + g.name + '</div><div class="dg-cell-price">★ ' + fmt(g.price) + '</div></div>';
    });
    dlg.innerHTML = html + '</div>';
    dlg.querySelector('.dg-hx').onclick = closeSheet;
    Array.prototype.forEach.call(dlg.querySelectorAll('.dg-cell'), function (c) {
      c.onclick = function () {
        var g = GIFTS[+c.getAttribute('data-i')];
        showDetail(g, Math.floor(Math.random() * 9999) + 1, true);
      };
    });
  }

  function showDetail(g, num, canSend) {
    var v = variant(g, num);
    var dlg = openOverlay(false);
    var rec = recipientName();
    var rows = '';
    if (rec) rows += '<tr><td>Получатель</td><td>' + rec.replace(/</g, '&lt;') + '</td></tr>';
    rows += '<tr><td>Модель</td><td>' + v.model + '<span class="dg-tag">' + v.mp + '</span></td></tr>' +
      '<tr><td>Узор</td><td>' + v.sym[1] + '<span class="dg-tag">' + v.sp + '</span></td></tr>' +
      '<tr><td>Фон</td><td>' + v.bd[0] + '<span class="dg-tag">' + v.bp + '</span></td></tr>' +
      '<tr><td>Количество</td><td>' + fmt(v.issued) + ' из ' + fmt(g.supply) + ' выпущено</td></tr>' +
      '<tr><td>Ценность</td><td>≈ ★ ' + fmt(g.price) + '</td></tr>';

    dlg.innerHTML = '<div class="dg-top">' + artHTML(g, v) +
      '<button class="dg-x">✕</button>' +
      '<div class="dg-cap"><b>' + g.name + '</b><span>#' + fmt(num) + '</span><br><span class="dg-pill">ДЕМО</span></div></div>' +
      '<div class="dg-body"><table class="dg-tbl">' + rows + '</table>' +
      '<div class="dg-note">Это демо-подарок: только визуализация, он не существует в блокчейне.</div>' +
      (canSend ? '<button class="dg-btn dg-send">Отправить в чат</button><button class="dg-btn dg-sec dg-back">Назад</button>'
               : '<button class="dg-btn dg-ok">OK</button>') +
      '</div>';

    dlg.querySelector('.dg-x').onclick = closeSheet;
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
    var text = 'Подарок: ' + g.name + ' #' + num + ' · демо';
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

  /* ---------- пункт в меню скрепки ---------- */
  var menuOk = false;

  function injectMenu() {
    var menus = document.querySelectorAll('.btn-menu'), i, j;
    for (i = 0; i < menus.length; i++) {
      var menu = menus[i];
      if (menu.querySelector('.dg-menu-item')) { menuOk = true; continue; }
      var items = menu.querySelectorAll('.btn-menu-item');
      var hasPoll = false;
      for (j = 0; j < items.length; j++) if (/опрос|poll/i.test(items[j].textContent)) hasPoll = true;
      if (!hasPoll) continue;

      var it = items[0].cloneNode(true);
      it.className = it.className.replace(/tgico-\S+/g, '') + ' dg-menu-item tgico-gift';
      Array.prototype.forEach.call(it.querySelectorAll('input'), function (x) { x.parentNode.removeChild(x); });
      var t = it.querySelector('.btn-menu-item-text') || it.querySelector('span');
      if (t) t.textContent = 'Подарок (демо)';
      it.addEventListener('click', function (e) {
        e.stopPropagation();
        document.body.click();
        setTimeout(showCatalog, 60);
      });
      menu.appendChild(it);
      menuOk = true;
      var fab = document.getElementById('dg-fab');
      if (fab) fab.parentNode.removeChild(fab);
    }
  }

  /* запасная кнопка: только если пункт меню так и не появился */
  setTimeout(function () {
    if (menuOk || document.getElementById('dg-fab')) return;
    var b = document.createElement('button');
    b.id = 'dg-fab';
    b.type = 'button';
    b.textContent = '🎁 Подарок';
    b.addEventListener('click', showCatalog);
    document.body.appendChild(b);
  }, 8000);

  /* ---------- наблюдатель ---------- */
  var scanTimer = null;
  function scan() {
    scanTimer = null;
    var list = document.querySelectorAll('.bubble .message:not([data-dg-done])');
    for (var i = 0; i < list.length; i++) processMessage(list[i]);
    injectMenu();
  }
  function scheduleScan() {
    if (scanTimer) return;
    scanTimer = setTimeout(scan, 150);
  }
  new MutationObserver(scheduleScan).observe(document.body, { childList: true, subtree: true });
  scheduleScan();

  window.demoGifts = { open: showCatalog };
})();
