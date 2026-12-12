/* 2026 교육정책 국제세미나 — draft interactions (no dependencies) */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- DATA (브로슈어 원고 기준) ---------------- */
  const SPK = {
    yeom: { ko: '염재호', en: 'Jaeho Yeom', img: 'yeom',
      affKo: '태재대학교 총장', affEn: 'President, Taejae University',
      roleKo: '기조발표 1', roleEn: 'Keynote 1',
      tKo: 'AI 시대의 미래교육:<br>태재대학교 사례를 중심으로', tEn: 'Future Education in the AI Era: Taejae University Model' },
    sahlberg: { ko: '파시 살베리', en: 'Pasi Sahlberg', img: 'sahlberg',
      affKo: '호주 멜버른대학교 교육 리더십 교수', affEn: 'Professor in Educational Leadership, University of Melbourne',
      roleKo: '기조발표 2', roleEn: 'Keynote 2',
      tKo: '학교 개혁을 넘어:<br>성과에서 교육의 본질로', tEn: 'Beyond School Reform: From Performance to Purpose' },
    bae: { ko: '배상훈', en: 'Sang Hoon Bae', img: 'bae',
      affKo: '성균관대학교 교육학과 교수', affEn: 'Professor, Department of Education, Sungkyunkwan University',
      roleKo: '좌장', roleEn: 'Moderator' },
    mo: { ko: '모영민', en: 'Youngmin Mo', img: 'mo',
      affKo: '한국교육개발원 연구위원', affEn: 'Research Fellow, Korean Educational Development Institute',
      roleKo: '패널 1', roleEn: 'Panelist 1',
      tKo: '학교 변화를 위한 공동의 비전 수립:<br>한국 교육개혁의 재구상', tEn: 'Building a Shared Vision for School Change: Reimagining Education Reform in Korea' },
    sim: { ko: '자스민 심', en: 'Jasmine B.-Y. Sim', img: 'sim',
      affKo: '싱가포르 난양공과대학교 국립교육원<br>정책·커리큘럼·리더십 부서장', affEn: 'Head, Policy, Curriculum & Leadership, National Institute of Education, Nanyang Technological University, Singapore',
      roleKo: '패널 2', roleEn: 'Panelist 2',
      tKo: '교육취약계층 학생 지원을 위한 학교 역량 강화:<br>싱가포르의 정책과 실천', tEn: "Building School Capacity for Disadvantaged Students: Singapore's Policy and Practice" },
    hsieh: { ko: '세찬충', en: 'Chuan-Chung Hsieh', img: 'hsieh',
      affKo: '대만 국립칭화대학교 교육학습기술학과 교수', affEn: 'Professor, Department of Education and Learning Technology, National Tsing Hua University, Taiwan',
      roleKo: '패널 3', roleEn: 'Panelist 3',
      tKo: '정책 혁신을 통한 대만의 교사 협력과<br>전문성 개발 체제 전환', tEn: 'Beyond Collaboration: Transforming Teacher Professional Development in Taiwan through Policy Innovation' },
    kreitsmann: { ko: '타비 크라이츠만', en: 'Taavi Kreitsmann', img: 'kreitsmann',
      affKo: '에스토니아 교육연구부 정책자문관', affEn: 'Chief Expert, Department of Teacher and School Management Policy, Ministry of Education and Research, Estonia',
      roleKo: '패널 4', roleEn: 'Panelist 4',
      tKo: '정책 실행을 촉진하는 자율성', tEn: 'Autonomy as a Catalyst for Policy Implementation' },
  };

  const PROGRAM = [
    { tKo: '개회식', tEn: 'Opening', time: '09:30–09:40', rows: [
      { rKo: '개회사', rEn: 'Opening Remarks', nKo: '차정인', nEn: 'Jeong-in Cha', aKo: '국가교육위원회 위원장', aEn: 'Chairperson, National Education Commission' },
      { rKo: '환영사', rEn: 'Welcoming Remarks', nKo: '고영선', nEn: 'Youngsun Koh', aKo: '한국교육개발원 원장', aEn: 'President, Korean Educational Development Institute' } ] },
    { tKo: '기조세션', tEn: 'Keynote Session', time: '09:40–11:00',
      hKo: '교육의 목적과 역할에 대한 재탐색', hEn: 'Revisiting the Purpose and Role of Education',
      rows: [ { id: 'yeom' }, { id: 'sahlberg' } ] },
    { tKo: '', tEn: '', time: '11:00–11:20', plainKo: '휴식', plainEn: 'Break' },
    { tKo: '패널세션', tEn: 'Panel Session', time: '11:20–13:00',
      hKo: '학교 현장에서의 교육개혁 실현', hEn: 'Making Reform Work in Schools', mod: 'bae',
      rows: [ { id: 'mo' }, { id: 'sim' }, { id: 'hsieh' }, { id: 'kreitsmann' } ], qa: true },
    { tKo: '폐회', tEn: 'Closing', time: '13:00–14:30', plainKo: '오찬 및 폐회', plainEn: 'Luncheon and Closing' },
  ];

  const RES = [
    { ko: '프로그램북 (국문/영문)', en: 'Program Book (KR/EN)', sub: 'PDF · A4 20p', act: 'pdf' },
    { ko: '기조세션 발표자료', en: 'Keynote Session Slides', sub: 'PDF · 2건', subEn: 'PDF · 2 files', act: 'pdf' },
    { ko: '패널세션 발표자료', en: 'Panel Session Slides', sub: 'PDF · 4건', subEn: 'PDF · 4 files', act: 'pdf' },
    { ko: '세션 영상 다시보기', en: 'Session Recordings', sub: 'VIDEO', act: 'play' },
  ];

  const I18N = {
    brandKo: ['2026 교육정책 국제세미나', 'Dec 9, 2026 · The Shilla Seoul'],
    ctaProgram: ['프로그램 보기', 'View Program'],
    nav1: ['행사 개요', 'Overview'], nav2: ['프로그램', 'Program'], nav3: ['연사 소개', 'Speakers'],
    nav4: ['발표자료', 'Resources'], nav5: ['오시는 길', 'Venue'],
    venueShort: ['서울신라호텔 에메랄드홀', 'Emerald Hall, The Shilla Seoul'],
    ovLead: ['행사 개요', 'About the seminar'],
    fDate: ['일시', 'Date'], fDateV: ['2026년 12월 9일 (수)', 'Wednesday, December 9, 2026'],
    fVenue: ['장소', 'Venue'], fHost: ['기관', 'Hosts'],
    hostV: ['국가교육위원회 · 한국교육개발원', 'National Education Commission · Korean Educational Development Institute'],
    fForm: ['구성', 'Format'], formV: ['기조세션 · 패널세션', 'Keynote · Panel Session'],
    formSub: ['연사 7인 · 한국 · 호주 · 싱가포르 · 대만 · 에스토니아', '7 speakers · Korea, Australia, Singapore, Taiwan, Estonia'],
    s1: ['교육의 목적과 역할에 대한 재탐색', 'Revisiting the Purpose and Role of Education'],
    s2: ['학교 현장에서의 교육개혁 실현', 'Making Reform Work in Schools'],
    s1d: ['기조발표 2건 · 염재호, 파시 살베리', 'Two keynotes · Jaeho Yeom, Pasi Sahlberg'],
    s2d: ['좌장 배상훈 · 패널 4인', 'Moderator Sang Hoon Bae · 4 panelists'],
    s3: ['토론 및 질의응답', 'Discussion and Q&A'],
    s3d: ['한국 · 싱가포르 · 대만 · 에스토니아의 경험 공유', 'Experiences from Korea, Singapore, Taiwan and Estonia'],
    progLead: ['2026. 12. 9. WED · 09:30–14:30', 'Wednesday, December 9, 2026 · 09:30–14:30'],
    spkLead: ['연사 소개 · 카드를 누르면 상세 정보를 볼 수 있습니다', 'Tap a card for details'],
    resLead: ['발표자료 · 자료집', 'Slides & proceedings'],
    venLead: ['오시는 길', 'How to get here'],
    vAddr: ['주소', 'Address'], vAddrV: ['서울특별시 중구 동호로 249', '249 Dongho-ro, Jung-gu, Seoul'],
    vSub: ['지하철', 'Subway'], vSubV: ['3호선 동대입구역 5번 출구', 'Line 3, Dongguk Univ. Stn. Exit 5'],
    vMap: ['지도 앱에서 열기', 'Open in Maps'],
    mapStn: ['동대입구역 5번 출구', 'Dongguk Univ. Exit 5'],
  };

  let lang = 'ko';
  const L = (o, k) => o[k + (lang === 'ko' ? 'Ko' : 'En')];

  /* ---------------- RENDER ---------------- */
  const photo = id => (window.PHOTOS && window.PHOTOS[id]) || `assets/speakers/${id}.jpg`;
  const mins = t => { const [a, b] = t.split('–').map(x => { const [h, m] = x.split(':'); return +h * 60 + +m; }); return b - a; };
  const chev = '<svg class="cue__chev" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m6 3.5 4.5 4.5L6 12.5"/></svg>';

  function renderProgram() {
    const ko = lang === 'ko';
    $('#prog').innerHTML = `<ol class="cue">${PROGRAM.map(b => {
      const [t0, t1] = b.time.split('–');
      const dur = mins(b.time);
      const isBreak = b.plainKo && !b.tKo;
      const time = `<div class="cue__time"><span class="cue__dot"></span><span class="cue__clock"><b>${t0}</b><i>–</i><b>${t1}</b></span>${isBreak ? `<span class="cue__break">${L(b, 'plain')}</span>` : ''}<span class="cue__dur">${dur}${ko ? '분' : ' min'}</span></div>`;
      if (isBreak) return `<li class="cue__item cue__item--break rv">${time}</li>`;
      let body = `<div class="cue__head${b.hKo ? ' has-theme' : ''}">
        <div class="cue__label"><span class="cue__tag">${L(b, 't')}</span>${ko ? `<em>${b.tEn.toUpperCase()}</em>` : ''}</div>
        ${b.hKo ? `<h3 class="cue__theme">${L(b, 'h')}</h3>` : ''}
      </div>`;
      if (b.plainKo) body += `<p class="cue__plain">${L(b, 'plain')}</p>`;
      const row = (role, name, aff, id) => id
        ? `<li><button type="button" class="cue__row" data-spk="${id}"><span class="cue__role">${role}</span><span class="cue__who"><strong>${name}</strong><small>${aff}</small></span>${chev}</button></li>`
        : `<li><div class="cue__row"><span class="cue__role">${role}</span><span class="cue__who"><strong>${name}</strong><small>${aff}</small></span></div></li>`;
      const rows = [];
      if (b.mod) { const m = SPK[b.mod]; rows.push(row(L(m, 'role'), ko ? m.ko : m.en, L(m, 'aff'), b.mod)); }
      (b.rows || []).forEach(r => {
        if (r.id) { const sp = SPK[r.id]; rows.push(row(L(sp, 'role'), ko ? sp.ko : sp.en, L(sp, 'aff'), r.id)); }
        else rows.push(row(L(r, 'r'), L(r, 'n'), L(r, 'a')));
      });
      if (b.qa) rows.push(`<li><div class="cue__row cue__row--qa"><span class="cue__role">Q&amp;A</span><span class="cue__who"><strong>${ko ? '토론 및 질의응답' : 'Discussion and Q&A'}</strong></span></div></li>`);
      if (rows.length) body += `<ul class="cue__rows">${rows.join('')}</ul>`;
      return `<li class="cue__item rv">${time}<div class="cue__card">${body}</div></li>`;
    }).join('')}</ol>`;
  }

  function renderSpeakers() {
    const groups = [
      { ko: '기조세션', en: 'Keynote Session', time: '09:40–11:00', ids: ['yeom', 'sahlberg'] },
      { ko: '패널세션', en: 'Panel Session', time: '11:20–13:00', ids: ['bae', 'mo', 'sim', 'hsieh', 'kreitsmann'] },
    ];
    $('#spk').innerHTML = groups.map(g => `
      <div class="spk-group">
        <div class="spk-group__label rv"><b>${lang === 'ko' ? g.ko : g.en}</b><span>${g.time}</span></div>
        <div class="spk-list">${g.ids.map(id => {
          const s = SPK[id];
          return `<button type="button" class="spk rv" data-spk="${id}">
            <span class="spk__ph"><img src="${photo(s.img)}" alt="" draggable="false"></span>
            <span class="spk__body"><span class="badge">${s.roleEn}</span>
              <span class="spk__name">${lang === 'ko' ? s.ko : s.en}</span>
              <span class="spk__aff">${L(s, 'aff')}</span>
              ${s.tKo ? `<span class="spk__talk">${L(s, 't')}</span>` : ''}</span>
            ${chev.replace('cue__chev', 'spk__chev')}
          </button>`;
        }).join('')}</div>
      </div>`).join('');
  }

  function renderRes() {
    const ico = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 14l3 3 3-3M12 10v7"/></svg>';
    $('#res').innerHTML = RES.map(r => `
      <div class="res__item rv"><span class="res__ico">${ico}</span>
        <span><b>${lang === 'ko' ? r.ko : r.en}</b><small>${lang === 'ko' ? r.sub : (r.subEn || r.sub)}</small></span>
        <button type="button" class="res__go">${r.act === 'play' ? (lang === 'ko' ? '재생' : 'Play') : (lang === 'ko' ? '다운로드' : 'Download')}</button></div>`).join('');
  }

  function applyI18n() {
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach(el => { const v = I18N[el.dataset.i18n]; if (v) el.textContent = v[lang === 'ko' ? 0 : 1]; });
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    renderProgram(); renderSpeakers(); renderRes(); fitSpkCards();
    observeReveals(true);
  }

  /* ---------------- REVEAL ---------------- */
  const io = 'IntersectionObserver' in window && !reduce
    ? new IntersectionObserver(es => es.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target;
        // stagger siblings that enter together
        const sibs = [...el.parentElement.children].filter(c => c.classList.contains('rv') && !c.classList.contains('in'));
        if (el.classList.contains('rv')) el.style.setProperty('--d', Math.max(0, Math.min(sibs.indexOf(el), 5)) * 90 + 'ms');
        el.classList.add('in'); io.unobserve(el);
      }), { rootMargin: '0px 0px -6% 0px', threshold: 0.08 })
    : null;
  function observeReveals(instantIfVisible) {
    const still = [];
    $$('.rv:not(.in), .rv-line:not(.in)').forEach(el => {
      if (!io) { el.classList.add('in'); return; }
      // after a language switch: what is on screen or already passed stays put, no second entrance
      if (instantIfVisible && el.getBoundingClientRect().top < innerHeight * 0.95) { still.push(el); return; }
      io.observe(el);
    });
    if (!still.length) return;
    still.forEach(el => { el.style.transition = 'none'; el.classList.add('in', 'still'); });
    document.body.offsetWidth;      // settle in the final place without a transition, then give transitions back
    still.forEach(el => { el.style.transition = ''; });
  }

  /* ---------------- SCROLL (parallax · header · progress · flow) ---------------- */
  const header = $('#header'), progress = $('#progress'), heroInner = $('#heroInner');
  const hero = $('.hero'), layers = $$('.kv [data-depth]');
  const flow = $('#flow'), flowFill = $('.flow__fill'), flowSteps = $$('.flow__step');
  const wide = matchMedia('(min-width: 1024px)');      // PC layout (same breakpoint as the stylesheet)
  const gnb = $$('.gnb a'), secs = $$('main .section');
  let curSec = null;
  // release the KV layers while the hero is off screen (fast-scroll black flashes)
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => hero.classList.toggle('kv-off', !e.isIntersecting), { rootMargin: '200px 0px' }).observe(hero);
  }
  // where the header turns solid. PC: as soon as its lower edge meets the paper wave at the foot of the hero
  // (the wave is 10.4% of the hero's height), so the white links never sit on white.
  const solidAt = () => wide.matches ? hero.offsetHeight * 0.89 - header.offsetHeight : hero.offsetHeight - 80;
  let ticking = false;
  function onScroll() {
    const y = scrollY, vh = innerHeight, hh = hero.offsetHeight;
    header.classList.toggle('is-solid', y > solidAt());
    const max = document.documentElement.scrollHeight - vh;
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;

    if (!reduce && y < hh) {
      layers.forEach(l => { l.style.transform = `translate3d(0, ${(y * parseFloat(l.dataset.depth)).toFixed(1)}px, 0)`; });
      const k = Math.min(y / (hh * 0.7), 1);
      heroInner.style.transform = `translate3d(0, ${(y * 0.18).toFixed(1)}px, 0)`;
      heroInner.style.opacity = (1 - k * 0.9).toFixed(3);
    }

    // PC header: mark the section being read
    const mark = header.offsetHeight + vh * 0.3;
    let now = null;
    secs.forEach(s => { if (s.getBoundingClientRect().top <= mark) now = s.id; });
    if (now !== curSec) {
      curSec = now;
      gnb.forEach(a => { if (a.hash === '#' + now) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    }

    // flow line fills as section passes center
    const r = flow.getBoundingClientRect();
    if (wide.matches) {      // PC: the steps sit side by side, so the line fills left to right while the row rises
      const p = reduce ? 1 : Math.max(0, Math.min(1, (vh * 0.86 - r.top) / (vh * 0.34)));
      flowFill.style.setProperty('--p', p.toFixed(3));
      flowSteps.forEach(s => s.classList.toggle('on', p > 0 && s.offsetLeft <= p * flow.clientWidth));
    } else {
      const p = Math.max(0, Math.min(1, (vh * 0.62 - r.top) / r.height));
      flowFill.style.setProperty('--p', reduce ? 1 : p.toFixed(3));
      flowSteps.forEach(s => s.classList.toggle('on', s.getBoundingClientRect().top < vh * 0.62));
    }
    // program cue rail fills the same way (and empties again when scrolling back up)
    const cue = $('.cue');
    if (cue) {
      const c = cue.getBoundingClientRect();
      const cp = Math.max(0, Math.min(1, (vh * 0.62 - c.top) / c.height));
      cue.style.setProperty('--p', reduce ? 1 : cp.toFixed(4));
      $$('.cue__dot', cue).forEach(d => d.closest('.cue__item').classList.toggle('on', d.getBoundingClientRect().top < vh * 0.62));
    }
    ticking = false;
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);

  /* every speaker card takes the height of the tallest one, so the space around each photo
     is the same on all cards (in either language, at any width) */
  function fitSpkCards() {
    const box = $('#spk');
    if (!box) return;
    box.style.removeProperty('--spk-h');
    const h = Math.max(0, ...$$('.spk', box).map(c => c.getBoundingClientRect().height));
    if (h) box.style.setProperty('--spk-h', Math.ceil(h) + 'px');
  }
  let fitT; addEventListener('resize', () => { clearTimeout(fitT); fitT = setTimeout(fitSpkCards, 120); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitSpkCards);

  /* ---------------- MENU ---------------- */
  const menuBtn = $('.menu-btn');
  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    header.classList.toggle('is-solid', open || scrollY > solidAt());
    document.body.style.overflow = open ? 'hidden' : '';
  }
  menuBtn.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  // crossing into or out of the PC layout: the overlay menu does not exist there, and every measure changes
  const onWide = () => { if (wide.matches) setMenu(false); fitSpkCards(); onScroll(); };
  if (wide.addEventListener) wide.addEventListener('change', onWide); else if (wide.addListener) wide.addListener(onWide);
  $$('.menu a').forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* ---------------- LANG ---------------- */
  /* The switch dissolves: the browser cross-fades the old view into the new one (View Transitions);
     where that is not available the changing text dips out and back in. */
  const BLOCKS = '.sec-head, .fact, .theme-card, .flow__step, .cue__item, .spk-group__label, .spk, .res__item, .venue-card, .venue-map, .footer';
  let switching = false;
  function switchLang(next) {
    if (next === lang || switching) return;
    // layout position in the page; unlike a client rect it ignores an entrance animation in flight
    const pageTop = el => { let y = 0; for (let e = el; e; e = e.offsetParent) y += e.offsetTop; return y; };
    // a pinned section title (PC) stays at the top whatever the page does, so it cannot be the reference
    const blocks = () => $$(BLOCKS).filter(el => getComputedStyle(el).position !== 'sticky');
    const swap = () => {
      // keep the block at the top of the screen where it is: the two languages differ in length
      const line = header.offsetHeight + 8;
      const i = blocks().findIndex(el => el.getBoundingClientRect().bottom > line);
      const off = i < 0 ? 0 : pageTop(blocks()[i]) - scrollY;
      lang = next; applyI18n();
      const el = i < 0 ? null : blocks()[i];
      if (el && Math.abs(pageTop(el) - off - scrollY) > 1) scrollTo({ top: pageTop(el) - off, behavior: 'instant' });
      onScroll();
    };
    if (reduce) { swap(); return; }
    switching = true;
    const done = () => { switching = false; };
    if (document.startViewTransition) { document.startViewTransition(swap).finished.then(done, done); return; }
    const parts = [...$$('[data-i18n]'), $('#prog'), $('#spk'), $('#res')].filter(el => el && el.animate);
    Promise.all(parts.map(el => el.animate({ opacity: 0 }, { duration: 170, easing: 'ease-out', fill: 'forwards' }).finished)).then(out => {
      swap();
      out.forEach(a => a.cancel());
      parts.forEach(el => el.animate([{ opacity: 0, offset: 0 }], { duration: 300, easing: 'ease-out' }));
    }).then(done, done);
  }
  $$('.lang button').forEach(b => b.addEventListener('click', () => switchLang(b.dataset.lang)));

  function sessionOf(id) {
    const b = PROGRAM.find(x => x.mod === id || (x.rows || []).some(r => r.id === id));
    if (!b) return '';
    return `<div><dt>${L(b, 't')}</dt><dd>${b.time}</dd></div><div><dt>${lang === 'ko' ? '주제' : 'Theme'}</dt><dd>${L(b, 'h')}</dd></div>`;
  }

  /* ---------------- SPEAKER SHEET ---------------- */
  const sheet = $('#sheet'), sheetBody = $('#sheetBody');
  let lastFocus = null;
  function openSheet(id) {
    const s = SPK[id]; if (!s) return;
    const main = lang === 'ko' ? s.ko : s.en, alt = lang === 'ko' ? s.en : s.ko;
    sheetBody.innerHTML = `
      <div class="sheet__top"><img src="${photo(s.img)}" alt="" draggable="false">
        <div><span class="badge">${s.roleEn}</span><h3 id="sheetName">${main}</h3><div class="alt">${alt}</div></div></div>
      <p class="sheet__aff">${L(s, 'aff')}</p>
      ${s.tKo ? `<div class="sheet__h">${lang === 'ko' ? '발표 제목' : 'Presentation'}</div>
        <p class="sheet__title">${L(s, 't')}</p><p class="sheet__title">${lang === 'ko' ? s.tEn : s.tKo}</p>` : ''}
      <div class="sheet__h">${lang === 'ko' ? '세션' : 'Session'}</div>
      <dl class="sheet__meta">${sessionOf(id)}</dl>
      ${s.tKo ? `<button type="button" class="btn btn--green sheet__dl">${lang === 'ko' ? '발표자료 다운로드' : 'Download Slides'}<span>PDF</span></button>` : ''}`;
    lastFocus = document.activeElement;
    sheet.classList.add('open'); sheet.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => $('.sheet__close', sheet).focus({ preventScroll: true, focusVisible: false }), 50);
  }
  function closeSheet() {
    sheet.classList.remove('open'); sheet.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lastFocus && lastFocus.focus();
  }
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-spk]'); if (t) openSheet(t.dataset.spk);
    if (e.target.closest('[data-close]')) closeSheet();
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeSheet(); setMenu(false); } });
  // swipe-down to close
  let y0 = null; const panel = $('.sheet__panel');
  panel.addEventListener('touchstart', e => { if (panel.scrollTop <= 0) y0 = e.touches[0].clientY; }, { passive: true });
  panel.addEventListener('touchmove', e => { if (y0 === null) return; const d = e.touches[0].clientY - y0; if (d > 0) panel.style.transform = `translateY(${d}px)`; }, { passive: true });
  panel.addEventListener('touchend', e => { if (y0 === null) return; const d = e.changedTouches[0].clientY - y0; panel.style.transform = ''; y0 = null; if (d > 90) closeSheet(); });


  // no text drag / image drag (portfolio)
  document.addEventListener('dragstart', e => e.preventDefault());

  /* ---------------- INIT ---------------- */
  applyI18n();
  observeReveals(false);
  onScroll();
  requestAnimationFrame(() => document.body.classList.add('is-loaded'));
})();
