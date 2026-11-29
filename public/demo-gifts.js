/*
 * demo-gifts.js — ДЕМО коллекционные подарки для форка Telegram Web K (tweb).
 * Только визуализация. Настоящими подарками Telegram не являются.
 *
 * Как работает:
 *  1) Кнопка 🎁 открывает каталог.
 *  2) При отправке в чат уходит обычный текст:  "🎁 Подарок: Aurora Fox #1234 · демо"
 *     (у собеседника без форка он так и останется текстом).
 *  3) В форке такие сообщения автоматически превращаются в карточку подарка.
 */
(function () {
  'use strict';
  if (window.__demoGifts) return;
  window.__demoGifts = true;
 
  var GIFTS = [
    { id: 'aurora-fox',   name: 'Aurora Fox',   emoji: '🦊', c1: '#ff9a56', c2: '#c2306b', sym: ['✦', '❄', '✧'],  price: 2500 },
    { id: 'neon-orchid',  name: 'Neon Orchid',  emoji: '🌸', c1: '#b24bf3', c2: '#3a1c8c', sym: ['✿', '❀', '✦'],  price: 1800 },
    { id: 'cosmic-jelly', name: 'Cosmic Jelly', emoji: '🪼', c1: '#38d4ff', c2: '#2a3cc9', sym: ['○', '✦', '◌'],  price: 3200 },
    { id: 'frost-crown',  name: 'Frost Crown',  emoji: '👑', c1: '#9be7ff', c2: '#4a74c9', sym: ['❄', '❅', '✧'],  price: 5000 },
    { id: 'lava-dragon',  name: 'Lava Dragon',  emoji: '🐉', c1: '#ff5f3d', c2: '#7a0f1f', sym: ['🔥', '✦', '▲'], price: 7500 },
    { id: 'pixel-ghost',  name: 'Pixel Ghost',  emoji: '👻', c1: '#7affc3', c2: '#117a63', sym: ['■', '□', '✦'],  price: 1200 },
    { id: 'golden-koi',   name: 'Golden Koi',   emoji: '🐟', c1: '#ffd54a', c2: '#c46a00', sym: ['◆', '✦', '❖'],  price: 4200 },
    { id: 'moon-cat',     name: 'Moon Cat',     emoji: '🐱', c1: '#8a9bff', c2: '#1d1f5c', sym: ['☾', '✦', '★'],  price: 2100 },
    { id: 'crystal-heart',name: 'Crystal Heart',emoji: '💎', c1: '#ff7ac6', c2: '#6a1fb0', sym: ['♥', '◆', '✧'],  price: 9000 },
    { id: 'retro-rocket', name: 'Retro Rocket', emoji: '🚀', c1: '#5ee0a0', c2: '#0b4f6c', sym: ['★', '✦', '•'],  price: 3600 }
  ];
 
  var RE = /🎁\s*Подарок:\s*(.+?)\s*#(\d{1,6})\s*·\s*демо/i;
 
  function byName(n) {
    n = n.toLowerCase();
    for (var i = 0; i < GIFTS.length; i++) {
      if (GIFTS[i].name.toLowerCase() === n) return GIFTS[i];
    }
    return null;
  }
 
  /* ---------- стили ---------- */
  var css = '' +
    '.dg-card{position:relative;width:220px;height:260px;border-radius:18px;overflow:hidden;color:#fff;' +
    'background:linear-gradient(160deg,var(--c1),var(--c2));user-select:none;-webkit-user-select:none;' +
    'transition:transform .15s ease;box-shadow:0 6px 18px rgba(0,0,0,.25);touch-action:pan-y}' +
    '.dg-pat{position:absolute;left:0;top:0;width:100%;height:100%;fill:#fff;pointer-events:none}' +
    '.dg-emoji{position:absolute;left:0;right:0;top:44px;text-align:center;font-size:92px;line-height:1;' +
    'animation:dg-float 3.2s ease-in-out infinite;filter:drop-shadow(0 8px 12px rgba(0,0,0,.35));pointer-events:none}' +
    '.dg-name{position:absolute;left:0;right:0;bottom:44px;text-align:center;font-weight:700;font-size:17px;' +
    'text-shadow:0 1px 4px rgba(0,0,0,.35);pointer-events:none}' +
    '.dg-num{position:absolute;left:0;right:0;bottom:22px;text-align:center;font-size:13px;opacity:.85;pointer-events:none}' +
    '.dg-demo{position:absolute;top:10px;left:10px;font-size:10px;font-weight:700;letter-spacing:.08em;' +
    'padding:3px 7px;border-radius:8px;background:rgba(0,0,0,.35);pointer-events:none}' +
    '.dg-shine{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;' +
    'background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.38) 50%,transparent 65%);' +
    'background-size:260% 100%;background-position:var(--sx,130%) 0;animation:dg-shine 4.5s ease-in-out infinite}' +
    '.dg-card.dg-touch .dg-shine{animation:none}' +
    '@keyframes dg-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}' +
    '@keyframes dg-shine{0%,60%{background-position:130% 0}100%{background-position:-30% 0}}' +
    '.dg-card-wrap{margin:2px 0 6px}' +
    /* кнопка */
    '#dg-fab{position:fixed;right:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 92px);z-index:9998;' +
    'width:46px;height:46px;border-radius:50%;border:0;font-size:22px;cursor:pointer;color:#fff;' +
    'background:linear-gradient(135deg,#6c7bff,#c24bf3);box-shadow:0 4px 14px rgba(0,0,0,.35)}' +
    /* окно */
    '.dg-ov{position:fixed;left:0;top:0;right:0;bottom:0;z-index:9999;background:rgba(0,0,0,.55);' +
    'display:flex;align-items:flex-end;justify-content:center}' +
    '.dg-sheet{width:100%;max-width:520px;max-height:88%;overflow:auto;background:var(--surface-color,#fff);' +
    'color:var(--primary-text-color,#000);border-radius:18px 18px 0 0;padding:14px 14px calc(env(safe-area-inset-bottom,0px) + 14px)}' +
    '.dg-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;font-weight:700;font-size:17px}' +
    '.dg-x{border:0;background:transparent;font-size:22px;cursor:pointer;color:inherit}' +
    '.dg-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}' +
    '.dg-grid .dg-card{width:100%;height:190px;cursor:pointer}' +
    '.dg-grid .dg-emoji{top:30px;font-size:64px}' +
    '.dg-grid .dg-name{bottom:34px;font-size:14px}' +
    '.dg-grid .dg-num{bottom:14px;font-size:12px}' +
    '.dg-prev{display:flex;flex-direction:column;align-items:center;gap:12px}' +
    '.dg-btn{width:100%;max-width:260px;border:0;border-radius:12px;padding:12px;font-size:15px;font-weight:600;cursor:pointer;' +
    'background:#3390ec;color:#fff}' +
    '.dg-btn.dg-sec{background:transparent;color:#3390ec}' +
    '.dg-note{font-size:12px;opacity:.65;text-align:center}' +
    '.dg-toast{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 150px);transform:translateX(-50%);' +
    'z-index:10000;background:rgba(0,0,0,.8);color:#fff;padding:9px 14px;border-radius:12px;font-size:14px}';
 
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
 
  /* ---------- карточка ---------- */
  function pattern(g) {
    var s = '', r, c;
    for (r = 0; r < 7; r++) {
      for (c = 0; c < 5; c++) {
        var x = (c + (r % 2 ? 0.5 : 0)) * 44 + 10;
        var y = r * 40 + 24;
        var size = 14 + ((r + c) % 3) * 3;
        var op = (0.12 + ((r * c) % 3) * 0.05).toFixed(2);
        s += '<text x="' + x + '" y="' + y + '" font-size="' + size + '" opacity="' + op + '">' +
          g.sym[(r + c) % g.sym.length] + '</text>';
      }
    }
    return '<svg class="dg-pat" viewBox="0 0 220 280" preserveAspectRatio="xMidYMid slice" ' +
      'xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
  }
 
  function cardHTML(g, num) {
    return '<div class="dg-card" style="--c1:' + g.c1 + ';--c2:' + g.c2 + '">' +
      pattern(g) +
      '<div class="dg-shine"></div>' +
      '<div class="dg-demo">ДЕМО</div>' +
      '<div class="dg-emoji">' + g.emoji + '</div>' +
      '<div class="dg-name">' + g.name + '</div>' +
      '<div class="dg-num">#' + num + '</div>' +
      '</div>';
  }
 
  function attachTilt(card) {
    function move(e) {
      var p = e.touches ? e.touches[0] : e;
      var rect = card.getBoundingClientRect();
      var rx = (p.clientX - rect.left) / rect.width;
      var ry = (p.clientY - rect.top) / rect.height;
      card.classList.add('dg-touch');
      card.style.setProperty('--sx', (130 - rx * 160) + '%');
      card.style.transform = 'perspective(600px) rotateY(' + ((rx - 0.5) * 16) + 'deg) rotateX(' + ((0.5 - ry) * 16) + 'deg)';
    }
    function leave() {
      card.style.transform = '';
    }
    card.addEventListener('pointermove', move);
    card.addEventListener('pointerleave', leave);
    card.addEventListener('pointerup', leave);
  }
 
  /* ---------- превращаем сообщения в карточки ---------- */
  function processMessage(el) {
    if (el.getAttribute('data-dg-done')) return;
    var txt = '', i, n;
    for (i = 0; i < el.childNodes.length; i++) {
      n = el.childNodes[i];
      if (n.nodeType === 1 && n.classList && (n.classList.contains('time') || n.classList.contains('dg-card-wrap'))) continue;
      txt += n.textContent;
    }
    var m = RE.exec(txt);
    if (!m) return;
    var g = byName(m[1].trim());
    if (!g) return;
 
    el.setAttribute('data-dg-done', '1');
    var nodes = Array.prototype.slice.call(el.childNodes);
    nodes.forEach(function (node) {
      if (node.nodeType === 3) {
        node.parentNode.removeChild(node);
      } else if (node.nodeType === 1 && !(node.classList && node.classList.contains('time'))) {
        node.style.display = 'none';
      }
    });
    var wrap = document.createElement('div');
    wrap.className = 'dg-card-wrap';
    wrap.innerHTML = cardHTML(g, m[2]);
    el.insertBefore(wrap, el.firstChild);
    attachTilt(wrap.firstChild);
  }
 
  var scanTimer = null;
  function scan() {
    scanTimer = null;
    var list = document.querySelectorAll('.bubble .message:not([data-dg-done])');
    for (var i = 0; i < list.length; i++) processMessage(list[i]);
  }
  function scheduleScan() {
    if (scanTimer) return;
    scanTimer = setTimeout(scan, 150);
  }
 
  new MutationObserver(scheduleScan).observe(document.body, { childList: true, subtree: true });
  scheduleScan();
 
  /* ---------- отправка ---------- */
  function toast(t) {
    var d = document.createElement('div');
    d.className = 'dg-toast';
    d.textContent = t;
    document.body.appendChild(d);
    setTimeout(function () { d.parentNode && d.parentNode.removeChild(d); }, 2200);
  }
 
  function visible(e) {
    return e.offsetParent !== null;
  }
 
  function sendGift(g, num) {
    var text = '🎁 Подарок: ' + g.name + ' #' + num + ' · демо';
    var inputs = Array.prototype.slice.call(document.querySelectorAll('.input-message-input')).filter(visible);
    var inp = inputs[0];
    if (!inp) {
      toast('Сначала открой чат');
      return;
    }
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
 
  /* ---------- окно каталога ---------- */
  var overlay = null;
 
  function closeSheet() {
    if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
    overlay = null;
  }
 
  function showCatalog() {
    var sheet = overlay.firstChild;
    var html = '<div class="dg-head"><span>🎁 Подарки · ДЕМО</span><button class="dg-x">✕</button></div>' +
      '<div class="dg-grid">';
    GIFTS.forEach(function (g, i) {
      var price = '★ ' + g.price;
      html += '<div data-i="' + i + '">' + cardHTML(g, price).replace('<div class="dg-num">#', '<div class="dg-num">') + '</div>';
    });
    html += '</div>';
    sheet.innerHTML = html;
    sheet.querySelector('.dg-x').onclick = closeSheet;
    Array.prototype.forEach.call(sheet.querySelectorAll('.dg-grid > div'), function (cell) {
      cell.onclick = function () { showPreview(GIFTS[+cell.getAttribute('data-i')]); };
    });
  }
 
  function showPreview(g) {
    var num = Math.floor(Math.random() * 9999) + 1;
    var sheet = overlay.firstChild;
    sheet.innerHTML = '<div class="dg-head"><span>' + g.name + '</span><button class="dg-x">✕</button></div>' +
      '<div class="dg-prev">' + cardHTML(g, num) +
      '<div class="dg-note">Демо-подарок: это только визуализация, не настоящий подарок Telegram.</div>' +
      '<button class="dg-btn">Отправить в чат</button>' +
      '<button class="dg-btn dg-sec">Назад</button></div>';
    sheet.querySelector('.dg-x').onclick = closeSheet;
    attachTilt(sheet.querySelector('.dg-card'));
    sheet.querySelector('.dg-btn').onclick = function () {
      closeSheet();
      sendGift(g, num);
    };
    sheet.querySelector('.dg-sec').onclick = showCatalog;
  }
 
  function openSheet() {
    if (overlay) return;
    overlay = document.createElement('div');
    overlay.className = 'dg-ov';
    overlay.innerHTML = '<div class="dg-sheet"></div>';
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeSheet();
    });
    document.body.appendChild(overlay);
    showCatalog();
  }
 
  /* ---------- кнопка ---------- */
  function addFab() {
    if (document.getElementById('dg-fab')) return;
    var b = document.createElement('button');
    b.id = 'dg-fab';
    b.type = 'button';
    b.title = 'Подарки (демо)';
    b.textContent = '🎁';
    b.addEventListener('click', openSheet);
    document.body.appendChild(b);
  }
 
  if (document.body) addFab();
  else document.addEventListener('DOMContentLoaded', addFab);
})();
