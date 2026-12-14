(function () {
  'use strict';
  const D = window.DASH;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // Content strings from the build are trusted HTML written by the instructor.
  const html = (s) => (s == null ? '' : String(s));

  // ── storage (per-browser; never leaves this device) ─────────────────────
  const store = {
    get(k, d) { try { const v = localStorage.getItem('csc3453:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('csc3453:' + k, JSON.stringify(v)); } catch (e) { /* private mode */ } },
  };

  // ── dates ────────────────────────────────────────────────────────────────
  const todayISO = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago' }).format(new Date());
  const fmtDue = (s) => {
    if (!s) return '';
    const [d, t] = s.split('T'); const [y, m, dd] = d.split('-').map(Number);
    const dt = new Date(y, m - 1, dd);
    const day = dt.toLocaleDateString('en-US', { weekday: 'short', month: 'numeric', day: 'numeric' });
    let [hh, mm] = t.split(':').map(Number); const ap = hh >= 12 ? 'PM' : 'AM'; hh = hh % 12 || 12;
    return `${day} ${hh}:${String(mm).padStart(2, '0')} ${ap}`;
  };
  const daysUntil = (iso) => Math.round((new Date(iso.slice(0, 10)) - new Date(todayISO)) / 86400000);

  const days = D.days;
  const todayDay = days.find((d) => d.iso === todayISO);
  const nextDay = days.find((d) => d.iso >= todayISO) || days[days.length - 1];
  const defaultDay = (todayDay || nextDay).n;

  // ── header / footer ──────────────────────────────────────────────────────
  $('course-name').textContent = D.course.name;
  $('course-sub').textContent = `${D.course.term} · ${D.course.meets}`;
  $('private-badge').hidden = !D.private;
  $('foot').innerHTML = `Built ${esc(D.built)} from Canvas. Published/unpublished status is a snapshot from that time; rebuild to refresh. Checkboxes and notes are saved only in this browser.`;

  const done = days.filter((d) => d.iso < todayISO).length;
  $('progress-bar').style.width = `${Math.round((done / days.length) * 100)}%`;
  $('progress-label').textContent = `${done} of ${days.length} class days done` + (todayDay ? ` · today is Day ${todayDay.n}` : ` · next class: Day ${nextDay.n}`);

  // ── sidebar ──────────────────────────────────────────────────────────────
  function tagsFor(d, mini) {
    const t = [];
    if (/exam/i.test(d.topic)) t.push('<span class="tag exam">Exam</span>');
    if (d.check) t.push(`<span class="tag check">Check${mini ? '' : ' · ' + d.check.questions + ' Q'}</span>`);
    if (d.lab_page || d.activity) t.push(`<span class="tag lab">${d.lab_page ? 'Lab' : 'Activity'}</span>`);
    if ((d.due || []).length) t.push(`<span class="tag due">Due${mini ? '' : ': ' + esc(d.due.join(', '))}</span>`);
    if (!mini && (d.assigned || []).length) t.push(`<span class="tag">Assigned: ${esc(d.assigned.join(', '))}</span>`);
    return t.join(' ');
  }
  const list = $('day-list');
  days.forEach((d) => {
    const li = document.createElement('li');
    const past = d.iso < todayISO;
    li.innerHTML = `<button class="day-item${past ? ' past' : ''}" data-n="${d.n}">
        <span class="num">D${d.n}</span>
        <span><span class="when">${esc(d.date)}</span>${d.n === (todayDay && todayDay.n) ? '<span class="today-dot">TODAY</span>' : ''}
          <div class="what">${html(d.headline)}</div><div class="mini-tags">${tagsFor(d, true)}</div></span></button>`;
    list.appendChild(li);
    const br = D.breaks.find((b) => b.after === d.n);
    if (br) { const b = document.createElement('li'); b.className = 'break'; b.innerHTML = html(br.label); list.appendChild(b); }
  });
  list.addEventListener('click', (e) => {
    const b = e.target.closest('.day-item'); if (!b) return;
    show(+b.dataset.n); $('sidebar').classList.remove('open');
  });

  // ── right rail ───────────────────────────────────────────────────────────
  function rail() {
    const upcoming = D.deadlines.filter((x) => x.due.slice(0, 10) >= todayISO).slice(0, 7);
    const dl = upcoming.map((x) => {
      const soon = daysUntil(x.due) <= 2;
      return `<div class="deadline${soon ? ' soon' : ''}"><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.name)}</a>
        <span class="d">${esc(fmtDue(x.due))}${x.published ? '' : ' · unpub'}</span></div>`;
    }).join('') || '<div class="muted small">Nothing upcoming.</div>';
    const w = D.grading.map((g) => `<tr><td>${esc(g.name)}</td><td>${g.weight}%</td></tr>`).join('');
    $('rail').innerHTML = `
      <section class="card"><h2>Upcoming deadlines</h2>${dl}</section>
      <section class="card"><h2>Grading</h2><table class="weights">${w}</table></section>
      <section class="card"><h2>Class format</h2><ul class="small">${D.format.map((f) => `<li>${esc(f)}</li>`).join('')}</ul></section>
      <section class="card warnbox"><h2>Open items</h2><ul class="small">${D.open_items.map((f) => `<li>${esc(f)}</li>`).join('')}</ul></section>
      <section class="card"><h2>Links</h2><ul class="small">${D.links.map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a></li>`).join('')}</ul>
        <p class="small muted">${esc(D.course.office)}</p></section>`;
  }

  // ── day view ─────────────────────────────────────────────────────────────
  function statusPill(ref) {
    if (!ref) return '<span class="pill na">not created</span>';
    return ref.published ? '<span class="pill ok">published</span>' : '<span class="pill no">unpublished</span>';
  }
  function checklistItems(d) {
    const items = [];
    if (d.reading && d.reading.page) items.push(['Reading page', d.reading.page, d.reading.page.title]);
    if (d.check) items.push(['Reading check', d.check, `${d.check.name} · ${d.check.questions} Q · ${d.check.minutes} min`]);
    if (d.lab_page) items.push(['Lab handout', d.lab_page, d.lab_page.title]);
    if (d.lab_assignment) items.push(['Lab assignment', d.lab_assignment, d.lab_assignment.name]);
    return items;
  }
  function defaultTimeline(d) {
    if (d.timeline) return d.timeline;
    const t = [];
    const m = d.check ? d.check.minutes : 0;
    if (d.check) t.push(['2:00', `Reading check (${m} min, ${d.check.questions} questions)`]);
    else t.push(['2:00', 'No reading check']);
    t.push([`2:${String(m || 5).padStart(2, '0')}`, 'Clear up what students missed (talking points below)']);
    if (d.activity || d.lab_page) t.push(['2:15', (d.activity && d.activity.name) || 'Lab']);
    t.push(['3:10', 'Wrap-up: reminders and exit ticket']);
    return t;
  }

  let current = defaultDay;
  function show(n) {
    current = Math.min(Math.max(n, 1), days.length);
    const d = days[current - 1];
    history.replaceState(null, '', `#day-${current}`);
    document.querySelectorAll('.day-item').forEach((b) => b.classList.toggle('active', +b.dataset.n === current));
    const active = document.querySelector('.day-item.active'), sb = $('sidebar');
    if (active && sb.offsetParent !== null) {           // scroll only the day list, never the page
      const top = active.offsetTop - sb.offsetTop;
      if (top < sb.scrollTop || top > sb.scrollTop + sb.clientHeight - 60) sb.scrollTop = top - sb.clientHeight / 2;
    }
    window.scrollTo(0, 0);
    $('prev-btn').disabled = current === 1; $('next-btn').disabled = current === days.length;

    const rel = d.iso === todayISO ? 'Today' : d.iso < todayISO ? 'Past' : `In ${daysUntil(d.iso)} day${daysUntil(d.iso) === 1 ? '' : 's'}`;
    $('day-eyebrow').textContent = `Day ${d.n} · ${d.date} · ${rel}`;
    $('day-title').innerHTML = html(d.headline);
    $('day-tags').innerHTML = tagsFor(d, false);

    const cards = [];

    // Before class checklist
    const items = checklistItems(d);
    if (items.length) {
      const saved = store.get(`check:${d.n}`, {});
      cards.push(`<section class="card highlight"><h2>Before class <span class="count">publish &amp; prep</span></h2>
        <ul class="checklist">${items.map(([label, ref, text], i) => `
          <li><input type="checkbox" data-k="${i}" ${saved[i] ? 'checked' : ''} aria-label="${esc(label)} done">
            <div class="grow"><div class="small muted">${esc(label)}</div>
              <a href="${esc(ref.url)}" target="_blank" rel="noopener">${esc(text)}</a></div>${statusPill(ref)}</li>`).join('')}
        </ul>${d.check && d.check.opens ? `<p class="small muted">Check opens ${esc(fmtDue(d.check.opens))} and closes ${esc(fmtDue(d.check.due))}.</p>` : ''}</section>`);
    }

    // Plan
    cards.push(`<section class="card"><h2>Plan <span class="count">75 min</span></h2>
      <ol class="timeline">${defaultTimeline(d).map(([t, x]) => `<li><span class="t">${esc(t)}</span><span>${html(x)}</span></li>`).join('')}</ol></section>`);

    // Talking points + debrief
    if (d.points || d.debrief) {
      cards.push(`<section class="card wide"><h2>Discussion</h2>
        ${d.points ? `<ul>${d.points.map((p) => `<li>${html(p)}</li>`).join('')}</ul>` : ''}
        ${d.debrief ? `<h2 style="margin-top:14px">From the last lab</h2><ul>${d.debrief.map((p) => `<li>${html(p)}</li>`).join('')}</ul>` : ''}</section>`);
    }

    // Practice questions
    if (d.practice) {
      cards.push(`<section class="card wide practice"><h2>Practice questions <span class="count">${d.practice.length} · tap an answer, or</span>
        <button class="mini-btn" id="toggle-answers">Show all answers</button></h2>
        <ol>${d.practice.map((p) => `<li><div>${html(p.q)}</div><details><summary>Answer</summary><div class="ans">${html(p.a)}</div></details></li>`).join('')}</ol></section>`);
    }

    // Reading
    if (d.reading) {
      const r = d.reading;
      cards.push(`<section class="card"><h2>Reading <span class="count">~${r.minutes} min</span></h2>
        ${r.page ? `<p class="small"><a href="${esc(r.page.url)}" target="_blank" rel="noopener">${esc(r.page.title)}</a></p>` : ''}
        <ul class="small">${r.sections.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
        <details><summary>Read-for questions (${r.focus.length})</summary><ul class="small">${r.focus.map((q) => `<li>${html(q)}</li>`).join('')}</ul></details></section>`);
    }

    // Lab / activity
    if (d.activity || d.lab_page) {
      const a = d.activity || {};
      cards.push(`<section class="card"><h2>${d.lab_page ? 'Lab' : 'Activity'}</h2>
        <p><strong>${html(a.name || (d.lab_page && d.lab_page.title))}</strong></p>
        ${a.summary ? `<p class="small">${html(a.summary)}</p>` : ''}
        ${a.parts ? `<ul class="small">${a.parts.map((p) => `<li>${html(p)}</li>`).join('')}</ul>` : ''}
        ${a.handout === false && !d.lab_page ? '<p class="small"><span class="pill no">handout not written</span></p>' : ''}
        ${d.lab_assignment ? `<p class="small">Submissions: <a href="${esc(d.lab_assignment.url)}" target="_blank" rel="noopener">${esc(d.lab_assignment.name)}</a> · due ${esc(fmtDue(d.lab_assignment.due))}</p>` : ''}</section>`);
    }

    // Important
    const imp = [...(d.notes || [])];
    (d.assigned || []).forEach((x) => imp.push(`Assigned: ${esc(x)}`));
    (d.due || []).forEach((x) => imp.push(`Due today: ${esc(x)}`));
    if (imp.length) cards.push(`<section class="card warnbox"><h2>Important</h2><ul>${imp.map((x) => `<li>${html(x)}</li>`).join('')}</ul></section>`);

    // Keys (private build only)
    if (d.keys) cards.push(`<section class="card keybox wide"><details><summary>Answer key</summary><ul class="small">${d.keys.map((k) => `<li>${html(k)}</li>`).join('')}</ul></details></section>`);

    // Notes
    cards.push(`<section class="card wide notes-card"><h2>My notes for Day ${d.n} <span class="saved" id="saved"></span></h2>
      <textarea id="notes" placeholder="What happened, what to fix next time, who to follow up with (stays on this device)…">${esc(store.get(`notes:${d.n}`, ''))}</textarea></section>`);

    $('day-body').innerHTML = cards.join('');

    const ta_btn = $('toggle-answers');
    if (ta_btn) ta_btn.onclick = () => {
      const all = document.querySelectorAll('.practice details'); const open = ![...all].every((x) => x.open);
      all.forEach((x) => { x.open = open; }); ta_btn.textContent = open ? 'Hide all answers' : 'Show all answers';
    };
    document.querySelectorAll('.checklist input').forEach((cb) => cb.addEventListener('change', () => {
      const s = store.get(`check:${d.n}`, {}); s[cb.dataset.k] = cb.checked; store.set(`check:${d.n}`, s);
    }));
    const ta = $('notes'); let timer;
    ta.addEventListener('input', () => {
      clearTimeout(timer); timer = setTimeout(() => { store.set(`notes:${d.n}`, ta.value); $('saved').textContent = 'saved'; }, 400);
    });
  }

  $('prev-btn').onclick = () => show(current - 1);
  $('next-btn').onclick = () => show(current + 1);
  $('today-btn').onclick = () => show(defaultDay);
  $('menu-btn').onclick = () => $('sidebar').classList.toggle('open');
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') return;
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });

  rail();
  const m = location.hash.match(/^#day-(\d+)$/);
  show(m ? +m[1] : defaultDay);
})();
