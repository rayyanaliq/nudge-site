// The phones on the page are a small working copy of Nudge, made from real app screens with sample data.
{
  // Amazon return, Northfield return, Streamwell renewal, Harbor Bank card. One digit each: 1 once refunded or paid.
  const items = [['Amazon', 127.47, 'return'], ['Northfield Outfitters', 89, 'return'], ['Streamwell', 0, 'bill'], ['Harbor Bank', 35, 'bill']];
  const heights = {'home0000': 1053.7, 'done0000': 785.0, 'home0001': 1053.7, 'done0001': 839.3, 'home0010': 1053.7, 'done0010': 839.3, 'home0011': 1053.7, 'done0011': 922.7, 'home0100': 955.7, 'done0100': 868.3, 'home0101': 955.7, 'done0101': 951.7, 'home0110': 955.7, 'done0110': 951.7, 'home0111': 955.7, 'done0111': 1035.0, 'home1000': 955.7, 'done1000': 839.3, 'home1001': 955.7, 'done1001': 922.7, 'home1010': 955.7, 'done1010': 922.7, 'home1011': 955.7, 'done1011': 1006.0, 'home1100': 857.7, 'done1100': 951.7, 'home1101': 857.7, 'done1101': 1035.0, 'home1110': 857.7, 'done1110': 1035.0, 'home1111': 857.7, 'done1111': 1118.3, 'inbox': 785.0, 'ai': 785.0, 'ask': 863.0, 'guide': 1551.3, 'mail1': 812.0, 'mail2': 812.0, 'mail3': 812.0, 'item1': 2097.7, 'item2': 1318.0, 'item3': 812.0, 'item4': 812.0, 'drop1': 981.3, 'drop2': 997.7, 'big1': 874.0, 'big2': 874.0, 'call': 874.0, 'listen': 874};
  const close = [346, 14, 44, 44, 'Close', 'close'];
  // Returns leave the list when refunded; monthly bills move to next month, at the end.
  const home = bits => {
    const left = [0, 1, 2, 3].filter(i => bits[i] === '0'), later = [2, 3].filter(i => bits[i] === '1'), order = [...left, ...later];
    const act = i => bits[i] === '1' ? 'hint' : 'item:' + i;
    return [...order.map((i, n) => [18, 606 + n * 98, 366, 89, 'Open ' + items[i][0] + ' ' + items[i][2], act(i), n === 0]), [30, 424, 342, 38, 'Open the next deadline', act(order[0])], [246, 220, 120, 32, 'See money saved', 'tab:done']];
  };
  // Spots are x, y, width, height in iPhone points, then what it does. true marks the suggested first tap.
  const spots = {
    inbox: [[18, 397, 366, 61, 'Open the Amazon return email', 'mail:0', true], [18, 459, 366, 61, 'Open the Northfield Outfitters return email', 'mail:1'], [18, 521, 366, 61, 'Open the Streamwell renewal email', 'mail:2'], [18, 601, 366, 52, 'How to set up store emails', 'tab:guide']],
    ai: [[185, 660, 217, 34, 'Ask: How do I return my Amazon order?', 'ask', true]],
    ask: [[32, 600, 306, 44, 'Open the return pass', 'item:0', true]],
    mail1: [close, [20, 681, 362, 52, 'Open in Nudge', 'item:0', true]],
    mail2: [close, [20, 531, 362, 52, 'Open in Nudge', 'item:1', true]],
    mail3: [close, [20, 409, 362, 52, 'Open in Nudge', 'item:2', true]],
    item1: [close, [100, 383, 202, 222, 'Enlarge the QR code for package 1, wireless earbuds', 'big:1', true], [100, 714, 202, 222, 'Enlarge the QR code for package 2, phone case', 'big:2'], [20, 1935, 362, 52, 'I dropped it off', 'drop:0'], [20, 2000, 362, 44, 'Mark completed, refund received', 'finish:0']],
    item2: [close, [230, 1097, 152, 42, 'Read it to me', 'hint'], [20, 1154, 362, 52, 'I dropped it off', 'drop:1', true], [20, 1221, 362, 44, 'Mark completed, refund received', 'finish:1']],
    item3: [close, [20, 379, 362, 52, 'Mark paid', 'finish:2', true]],
    item4: [close, [20, 509, 362, 52, 'Mark paid', 'finish:3', true]],
    drop1: [close, [20, 842, 362, 52, 'Refund received: mark completed', 'finish:0', true]],
    drop2: [close, [20, 859, 362, 52, 'Refund received: mark completed', 'finish:1', true]],
    big1: [[24, 766, 354, 54, 'Done', 'endcall', true]],
    big2: [[24, 766, 354, 54, 'Done', 'endcall', true]],
    call: [[46, 700, 92, 112, 'Not now', 'endcall'], [264, 700, 92, 112, 'Listen, plays sound', 'listen', true]],
    listen: [[24, 636, 113, 66, 'Dropped off', 'calldrop'], [145, 636, 112, 66, 'Snooze 2 hours', 'snooze'], [265, 636, 113, 66, 'Repeat', 'listen'], [158, 742, 86, 108, 'Close', 'endcall']]
  };
  const names = ['home', 'done', 'inbox', 'ai', 'guide'], tabNames = ['Home', 'Done', 'Inbox', 'Nudge AI', 'Guide'];
  const script = "Hello there. This is your Nudge deadline alert regarding your return for 3 items in 3 packages with Amazon. You have $127.47 to recover, and the return window closes in 2 days. Please drop it off straightaway so you don't lose your refund.";
  const src = n => 'img/demo/' + n + '.webp';
  const el = (tag, cls, parent) => { const e = document.createElement(tag); if (cls) e.className = cls; if (parent) parent.append(e); return e; };
  const img = (n, parent, cls) => { const i = el('img', cls, parent); i.alt = ''; i.draggable = false; i.src = src(n); return i; };
  const pt = (e, x, y, w, h) => { for (const [k, v] of [['left', x], ['top', y], ['width', w], ['height', h]]) e.style[k] = `calc(${v} * var(--u))`; };
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let warm = false;
  const load = list => list.forEach(n => { new Image().src = src(n); });
  const warmUp = () => { if (warm) return; warm = true; load([...Object.keys(spots), ...names.map(n => 'tab-' + n), 'bar', 'bar-sheet', 'guide', 'home0000', 'done0000', 'home1000', 'done1000']); };
  const money = n => '$' + n.toFixed(2);
  let speaker = null;

  window.nudgeDemo = (phone, start) => {
    const still = phone.querySelector('img'), note = phone.parentElement.querySelector('.try');
    const screen = el('div', 'screen'); screen.setAttribute('role', 'group'); screen.setAttribute('aria-label', 'Try the Nudge app');
    let tab, bits = '0000', dropped = [], timer, tick, touched = false;

    const layer = (cls, name) => {
      const h = heights[name], list = name.startsWith('home') ? home(bits) : spots[name] || [];
      const box = el('div', 'layer ' + cls), scroll = el('div', 'scroll', box), page = el('div', 'page', scroll);
      page.style.height = `calc(${h} * var(--u))`;
      img(name, page);
      for (const [x, y, w, hh, label, act, first] of list) {
        const b = el('button', 'spot' + (first ? ' first' : ''), page); b.type = 'button'; b.setAttribute('aria-label', label); b.dataset.act = act; pt(b, x, y, w, hh);
      }
      box.dataset.name = name; return box;
    };
    const cover = () => { const all = [...screen.querySelectorAll('.layer:not(.leaving)')]; all.forEach((l, i) => { l.inert = i < all.length - 1; }); };
    const leave = l => { if (!l) return; l.classList.add('leaving'); l.inert = true; const done = () => l.remove(); calm ? done() : setTimeout(done, 420); };
    const quiet = () => { if (speaker === screen) { speechSynthesis.cancel(); speaker = null; } clearInterval(tick); };
    const setTab = n => {
      const old = screen.querySelector('.tab'); tab = n;
      const key = n === 'home' || n === 'done' ? n + bits : n, bar = n === 'ask' ? 'ai' : n;
      const box = layer('tab', key); img('bar', box, 'bar');
      const foot = el('div', 'tabs', box); img('tab-' + bar, foot);
      names.forEach((t, i) => { const b = el('button', 'spot', foot); b.type = 'button'; b.setAttribute('aria-label', tabNames[i]); if (t === bar) b.setAttribute('aria-current', 'page'); b.dataset.act = 'tab:' + t; pt(b, 8 + i * 77.2, 2, 77.2, 56); });
      old ? old.replaceWith(box) : screen.prepend(box); cover();
    };
    const closeSheet = () => { leave(screen.querySelector('.sheet:not(.leaving)')); cover(); };
    const endCall = () => { quiet(); leave(screen.querySelector('.call:not(.leaving)')); cover(); };
    const open = (n, swap) => {
      const old = screen.querySelector('.sheet:not(.leaving)'), box = layer('sheet' + (swap ? ' still' : ''), n);
      img('bar-sheet', box, 'bar'); screen.append(box); swap ? old && old.remove() : leave(old); cover();
    };
    const call = n => {
      const old = screen.querySelector('.call:not(.leaving)'), box = layer('call' + (n.startsWith('big') ? ' paper' : '') + (old ? ' still' : ''), n); screen.append(box); if (old) old.remove(); cover();
      if (n === 'listen') read(box);
    };
    const toast = t => { screen.querySelector('.toast')?.remove(); const d = el('div', 'toast', screen); d.setAttribute('role', 'status'); d.textContent = t; clearTimeout(timer); timer = setTimeout(() => d.remove(), 3000); };
    const item = i => open((dropped[i] ? 'drop' : 'item') + (i + 1));
    // Refunded or paid: update the lists behind, then the same card the app shows.
    const finish = i => {
      const [name, amount, kind] = items[i];
      endCall(); closeSheet(); screen.querySelectorAll('.toast').forEach(t => t.remove()); bits = bits.slice(0, i) + '1' + bits.slice(i + 1); setTab(tab || 'home');
      load([...bits].flatMap((b, n) => { const next = b === '1' ? bits : bits.slice(0, n) + '1' + bits.slice(n + 1); return ['home' + next, 'done' + next]; }));
      if (!amount) return toast(name + ' marked paid.');
      const total = items.reduce((t, it, n) => t + (bits[n] === '1' ? it[1] : 0), 73);
      const box = el('div', 'layer cheer', screen), card = el('div', 'card', box); box.dataset.name = 'cheer'; card.setAttribute('role', 'status');
      el('small', '', card).textContent = kind === 'return' ? 'Refund secured' : 'Late fee avoided';
      el('strong', '', card).textContent = '+' + money(amount);
      const p = el('p', '', card); p.append('You saved '); el('b', '', p).textContent = money(amount); p.append('. Your total saved by Nudge is '); el('b', '', p).textContent = money(total); p.append('.');
      el('small', '', card).textContent = kind === 'return' ? 'That money is back where it belongs.' : 'Paid on time. Zero late fees today.';
      const b = el('button', 'spot nice', card); b.type = 'button'; b.textContent = 'Nice'; b.dataset.act = 'nice'; cover();
    };
    const read = box => {
      quiet();
      const page = box.querySelector('.page'), eq = el('div', 'eq', page), text = el('p', 'spoken', page), said = el('span', '', text), rest = document.createTextNode(''); text.append(rest);
      for (let i = 0; i < 7; i++) el('i', '', eq);
      let at = 0; const to = n => { at = Math.max(at, Math.min(script.length, n)); said.textContent = script.slice(0, at); rest.data = script.slice(at); if (at >= script.length) { clearInterval(tick); eq.classList.add('off'); } };
      to(0);
      const pace = () => { clearInterval(tick); tick = setInterval(() => to(at + 1), 62); };
      if (!('speechSynthesis' in window)) return pace();
      speechSynthesis.cancel(); speaker = screen;
      const u = new SpeechSynthesisUtterance(script); u.lang = 'en-US'; let marks = false;
      u.onstart = () => setTimeout(() => { if (!marks && box.isConnected && at === 0) pace(); }, 700);
      u.onboundary = e => { marks = true; clearInterval(tick); to(e.charIndex + (e.charLength || 5)); };
      u.onend = () => { if (box.isConnected && speaker === screen) { to(script.length); speaker = null; } };
      u.onerror = () => { if (box.isConnected && !box.classList.contains('leaving') && at === 0) pace(); };
      speechSynthesis.speak(u);
    };
    // "sheet:item1", "call:call" or "tab:done@1000", where the digits are what is already finished.
    const show = s => {
      quiet(); const [where, state] = s.split('@'), [kind, n] = where.split(':');
      const fresh = (state || '0000') !== bits; bits = state || '0000'; dropped = n === 'drop1' ? [true] : [];
      screen.querySelectorAll('.call,.cheer').forEach(leave);
      if (kind === 'tab') { screen.querySelectorAll('.sheet').forEach(leave); setTab(n); return; }
      const under = n.startsWith('mail') ? 'inbox' : 'home'; if (tab !== under || fresh) setTab(under);
      kind === 'sheet' ? open(n) : call(n);
    };
    const act = a => {
      const [k, n] = a.split(':');
      if (k === 'tab') setTab(n); else if (k === 'ask') bits[0] === '1' ? hint() : setTab('ask');
      else if (k === 'item') bits[n] === '1' ? hint() : item(+n); else if (k === 'mail') open('mail' + (+n + 1)); else if (k === 'big') call('big' + n);
      else if (k === 'drop') { dropped[n] = true; open('drop' + (+n + 1), true); toast(`Dropped off. Nudge is watching your inbox for ${items[n][0]} updates.`); }
      else if (k === 'calldrop') { dropped[0] = true; endCall(); toast('Dropped off. Nudge is watching your inbox for Amazon updates.'); }
      else if (k === 'finish') finish(+n); else if (k === 'nice') { leave(screen.querySelector('.cheer')); cover(); }
      else if (k === 'close') closeSheet(); else if (k === 'listen') call('listen'); else if (k === 'endcall') endCall();
      else if (k === 'snooze') { endCall(); toast('Snoozed. Nudge will remind you about Amazon in 2 hours.'); }
      else hint();
    };
    const hint = () => { screen.classList.remove('hint'); void screen.offsetWidth; screen.classList.add('hint'); };
    const reset = () => { quiet(); bits = '0000'; tab = ''; touched = false; screen.replaceChildren(); phone.classList.remove('live', 'used'); show(start); label(); };
    const label = () => { if (note) note.textContent = touched ? 'Start over' : phone.dataset.note || 'Tap the phone to try it'; if (note) note.disabled = !touched; };

    show(start); label();
    const first = [...screen.querySelectorAll('img')];
    Promise.all(first.map(i => i.decode().catch(() => {}))).then(() => { still.replaceWith(screen); });
    screen.addEventListener('click', e => {
      const b = e.target.closest('.spot'); phone.classList.add('live', 'used'); touched = true; label();
      const key = b && e.detail === 0; b ? act(b.dataset.act) : hint();
      if (key) { const l = [...screen.querySelectorAll('.layer:not(.leaving)')].pop(); l?.querySelector('.spot')?.focus({ preventScroll: true }); }
    });
    // The page keeps scrolling normally until someone taps the phone, and again once they leave it.
    document.addEventListener('pointerdown', e => { if (!phone.contains(e.target)) phone.classList.remove('live'); });
    note?.addEventListener('click', reset);
    new IntersectionObserver(([e]) => { if (e.isIntersecting) warmUp(); else { phone.classList.remove('live'); quiet(); } }, { rootMargin: '100px' }).observe(phone);
    return { show: s => { start = s; touched = false; phone.classList.remove('used', 'live'); label(); show(s); } };
  };
  addEventListener('pagehide', () => window.speechSynthesis?.cancel());
}
