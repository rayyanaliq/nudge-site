// The phones on the page are a small working copy of Nudge, made from real app screens with sample data.
{
  const close = [346, 14, 44, 44, 'Close', 'close'];
  const rows = [[606, 'card', 'Harbor Bank card payment'], [704, 'sub', 'Streamwell renewal'], [802, 'pass', 'Northfield Outfitters return'], [900, 'loan', 'Summit Auto Finance payment']];
  // After something is paid it moves to the end of the list, as it does in the app.
  const list = paid => {
    const order = paid ? [...rows.filter(r => r[1] !== paid), rows.find(r => r[1] === paid)] : rows;
    const spots = order.map((r, i) => [18, rows[i][0], 366, 89, 'Open ' + r[2], r[1] === paid ? 'hint' : 'open:' + r[1], i === 0]);
    return [...spots, [30, 424, 342, 38, 'Open the next deadline', 'open:' + order[0][1]], [246, 220, 120, 32, 'See money saved', 'tab:done']];
  };
  // Spots are x, y, width, height in iPhone points, then what it does. true marks the suggested first tap.
  const tabs = {
    home: [1053.7, list()], 'paid-card': [1053.7, list('card')], 'paid-sub': [1053.7, list('sub')], 'paid-loan': [1053.7, list('loan')],
    done: [785, []],
    inbox: [785, [[18, 396, 366, 62, 'Open the return from this email', 'open:pass', true], [18, 460, 366, 62, 'Open the renewal from this email', 'open:sub'], [18, 541, 366, 50, 'How to set up store emails', 'tab:guide']]],
    ai: [785, [[19, 658, 162, 36, "Ask: What's due this week?", 'ask', true]]],
    ask: [785, [[32, 514, 308, 46, 'Open Harbor Bank', 'open:card', true]]],
    guide: [1551.3, []]
  };
  const sheets = {
    pass: [2113.7, [close, [20, 1950, 362, 52, 'I dropped it off', 'swap:dropped']]],
    dropped: [997.7, [close]],
    card: [812, [close, [20, 509, 362, 52, 'Mark paid', 'paid:card', true], [206, 576, 176, 42, 'Read it to me', 'call']]],
    sub: [812, [close, [20, 379, 362, 52, 'Mark paid', 'paid:sub', true]]],
    loan: [929.7, [close, [20, 684, 362, 52, 'Mark paid', 'paid:loan', true]]]
  };
  const calls = {
    call: [874, [[46, 700, 92, 112, 'Not now', 'endcall'], [264, 700, 92, 112, 'Listen, plays sound', 'listen', true]]],
    listen: [874, [[24, 612, 113, 66, 'Mark paid', 'paid:card'], [145, 612, 112, 66, 'Snooze 2 hours', 'snooze'], [265, 612, 113, 66, 'Repeat', 'listen'], [158, 718, 86, 108, 'Close', 'endcall']]]
  };
  const names = ['home', 'done', 'inbox', 'ai', 'guide'], tabNames = ['Home', 'Done', 'Inbox', 'Nudge AI', 'Guide'];
  const script = 'Hello there. This is your Nudge deadline alert regarding your payment for Card statement with Harbor Bank. You have $312.40 due in 1 day. Please sort this straightaway to avoid any late fees.';
  const src = n => 'img/demo/' + n + '.webp';
  const el = (tag, cls, parent) => { const e = document.createElement(tag); if (cls) e.className = cls; if (parent) parent.append(e); return e; };
  const img = (n, parent, cls) => { const i = el('img', cls, parent); i.alt = ''; i.draggable = false; i.src = src(n); return i; };
  const pt = (e, x, y, w, h) => { for (const [k, v] of [['left', x], ['top', y], ['width', w], ['height', h]]) e.style[k] = `calc(${v} * var(--u))`; };
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let warm = false;
  const warmUp = () => { if (warm) return; warm = true; for (const n of [...Object.keys(tabs), ...Object.keys(sheets), ...Object.keys(calls), ...names.map(n => 'tab-' + n), 'bar', 'bar-sheet']) new Image().src = src(n); };
  let speaker = null;

  window.nudgeDemo = (phone, start) => {
    const still = phone.querySelector('img'), note = phone.parentElement.querySelector('.try');
    const screen = el('div', 'screen'); screen.setAttribute('role', 'group'); screen.setAttribute('aria-label', 'Try the Nudge app');
    let tab, paid = '', timer, tick, touched = false;

    const layer = (cls, name, [h, spots]) => {
      const box = el('div', 'layer ' + cls), scroll = el('div', 'scroll', box), page = el('div', 'page', scroll);
      page.style.height = `calc(${h} * var(--u))`;
      img(name, page);
      for (const [x, y, w, hh, label, act, first] of spots) {
        const b = el('button', 'spot' + (first ? ' first' : ''), page); b.type = 'button'; b.setAttribute('aria-label', label); b.dataset.act = act; pt(b, x, y, w, hh);
      }
      box.dataset.name = name; return box;
    };
    const cover = () => { const all = [...screen.querySelectorAll('.layer:not(.leaving)')]; all.forEach((l, i) => { l.inert = i < all.length - 1; }); };
    const leave = l => { if (!l) return; l.classList.add('leaving'); l.inert = true; const done = () => l.remove(); calm ? done() : setTimeout(done, 420); };
    const quiet = () => { if (speaker === screen) { speechSynthesis.cancel(); speaker = null; } clearInterval(tick); };
    const setTab = n => {
      const old = screen.querySelector('.tab'); tab = n;
      const key = n === 'home' && paid ? 'paid-' + paid : n, bar = n === 'ask' ? 'ai' : n;
      const box = layer('tab', key, tabs[key]); img('bar', box, 'bar');
      const foot = el('div', 'tabs', box); img('tab-' + bar, foot);
      names.forEach((t, i) => { const b = el('button', 'spot', foot); b.type = 'button'; b.setAttribute('aria-label', tabNames[i]); if (t === bar) b.setAttribute('aria-current', 'page'); b.dataset.act = 'tab:' + t; pt(b, 8 + i * 77.2, 2, 77.2, 56); });
      old ? old.replaceWith(box) : screen.prepend(box); cover();
    };
    const closeSheet = () => { leave(screen.querySelector('.sheet:not(.leaving)')); cover(); };
    const endCall = () => { quiet(); leave(screen.querySelector('.call:not(.leaving)')); cover(); };
    const open = (n, swap) => {
      const old = screen.querySelector('.sheet:not(.leaving)'), box = layer('sheet' + (swap ? ' still' : ''), n, sheets[n]);
      img('bar-sheet', box, 'bar'); screen.append(box); swap ? old && old.remove() : leave(old); cover();
    };
    const call = n => {
      const old = screen.querySelector('.call:not(.leaving)'), box = layer('call' + (old ? ' still' : ''), n, calls[n]); screen.append(box); if (old) old.remove(); cover();
      if (n === 'listen') read(box);
    };
    const toast = t => { screen.querySelector('.toast')?.remove(); const d = el('div', 'toast', screen); d.setAttribute('role', 'status'); d.textContent = t; clearTimeout(timer); timer = setTimeout(() => d.remove(), 2200); };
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
    const show = s => {
      quiet(); const [kind, n] = s.split(':');
      if (kind === 'tab') { screen.querySelectorAll('.sheet,.call').forEach(leave); setTab(n); }
      else if (kind === 'sheet') { if (!tab) setTab('home'); open(n); }
      else { if (!tab) setTab('home'); call(n); }
    };
    const act = a => {
      const [k, n] = a.split(':');
      if (k === 'tab') setTab(n); else if (k === 'ask') setTab('ask'); else if (k === 'open') open(n); else if (k === 'swap') open(n, true);
      else if (k === 'close') closeSheet(); else if (k === 'call') call('call'); else if (k === 'listen') call('listen'); else if (k === 'endcall') endCall();
      else if (k === 'snooze') { endCall(); toast('Snoozed for 2 hours'); }
      else if (k === 'paid') { endCall(); closeSheet(); paid = n; setTab('home'); toast('Marked paid'); }
      else hint();
    };
    const hint = () => { screen.classList.remove('hint'); void screen.offsetWidth; screen.classList.add('hint'); };
    const reset = () => { quiet(); paid = ''; tab = ''; touched = false; screen.replaceChildren(); phone.classList.remove('live', 'used'); show(start); label(); };
    const label = () => { if (note) note.textContent = touched ? 'Start over' : 'Tap the phone to try it'; if (note) note.disabled = !touched; };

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
    return { show: s => { start = s; if (screen.isConnected || !tab) { touched = false; phone.classList.remove('used', 'live'); paid = ''; label(); show(s); if (s.startsWith('sheet')) { if (tab !== 'home') setTab('home'); } } } };
  };
  addEventListener('pagehide', () => window.speechSynthesis?.cancel());
}
