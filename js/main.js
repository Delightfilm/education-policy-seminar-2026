/* 2026 교육정책 국제세미나 — mobile archive (no dependencies) */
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

  // Short editorial summaries based on the bilingual program book.
  const READINGS = {
    yeom: {
      ko: '태재대학교는 실시간 온라인 토론과 해외 체류 수업을 결합합니다. 학생들은 AI로 학습 피드백을 받으며, 서로 다른 문화권의 동료와 문제를 정의하고 해결책을 찾습니다.',
      en: 'Taejae University combines live online discussions with study abroad. Students use AI feedback as they work with peers across cultures to define and solve problems.'
    },
    sahlberg: {
      ko: '교육 투자가 늘어도 학습 성과와 교육 격차가 좀처럼 개선되지 않는 이유를 묻습니다. AI 시대에 학교가 인간과 지구의 공동 번영을 목표로 삼으려면 교사를 신뢰하고 학교 스스로 변화할 여건을 마련해야 한다고 봅니다.',
      en: 'Why have larger investments in schooling left persistent gaps in learning? Sahlberg argues that schools need trust in teachers and room to adapt as they pursue the well-being of people and the planet in the age of AI.'
    },
    bae: {
      ko: '교육정책과 교육행정을 연구하며 대학생의 학습 경험과 대학 혁신을 조사해 왔습니다. 패널세션에서는 네 나라의 학교 개혁 사례를 놓고 토론을 진행합니다.',
      en: 'Bae studies education policy, university reform and student learning experiences. He moderates the panel on how schools in four countries put reforms into practice.'
    },
    mo: {
      ko: '인구 감소와 지역 격차 속에서 학교가 나아갈 방향을 누가, 어떻게 정할 수 있을까요? 국가교육발전계획 수립 과정을 통해 교사와 지역사회가 장기적인 교육 목표에 합의하고 이를 수업에 반영하는 방법을 살펴봅니다.',
      en: 'Who should shape the future of schools as populations shrink and regional gaps widen? Mo draws on Korea’s national education planning process to explore how educators and communities can agree on long-term goals and put them into practice.'
    },
    sim: {
      ko: '싱가포르의 두 학교가 학습과 출결에 어려움을 겪는 학생을 어떻게 일찍 발견했는지 살펴봅니다. 방과 후 돌봄부터 장기 결석 학생의 학습 복귀까지, 학교와 가정, 지역기관이 지원을 이어 가는 과정을 소개합니다.',
      en: 'Two Singapore schools show how staff spot early signs of learning and attendance difficulties. Examples range from after-school care to helping students return after long absences, with support from families and community partners.'
    },
    hsieh: {
      ko: '교사들이 함께 수업을 계획하고 결과까지 돌아보려면 어떤 지원이 필요할까요? 대만의 연구 사례를 바탕으로 공동 수업 준비 시간, 교사의 의사결정 참여, 동료 피드백이 수업 개선으로 이어지는 과정을 설명합니다.',
      en: 'How can teachers move from meeting regularly to improving lessons together? Research from Taiwan highlights shared planning time, a voice in school decisions and peer feedback on teaching.'
    },
    kreitsmann: {
      ko: '에스토니아의 미래학교와 AI 도약 정책을 통해 학교가 변화의 방향을 직접 정할 때 어떤 차이가 생기는지 살펴봅니다. 학교가 자율성을 발휘하려면 현장 전문가의 참여와 실행을 뒷받침할 지원이 함께 필요합니다.',
      en: 'Estonia’s Future School and AI Leap initiatives illustrate how schools can shape the way they adopt a reform. Kreitsmann examines the expertise and support schools need to make use of that autonomy.'
    }
  };

  const I18N = {
    ended: ['행사 종료', 'Event ended'],
    event: ['2026 교육정책 국제세미나', '2026 EDUCATION POLICY SEMINAR'],
    heroDate: ['2026년 12월 9일 (수) · 09:30–14:30', 'Dec 9, 2026 · 09:30–14:30 KST'],
    ctaRead: ['발표 요약 보기', 'Read summaries'],
    short1: ['개요', 'Overview'], short3: ['연사', 'Speakers'], short4: ['자료집', 'Resources'],
    book: ['프로그램북', 'Program book'],
    bookInfo: ['국문·영문 PDF · 26.8 MB', 'KO / EN PDF · 26.8 MB'],
    bookOpen: ['Google Drive에서 열기 ↗', 'Open in Google Drive ↗'],
    brandKo: ['2026 교육정책 국제세미나', 'Dec 9, 2026 · The Shilla Seoul'],
    ctaProgram: ['프로그램', 'Program'],
    nav1: ['행사 개요', 'Overview'], nav2: ['프로그램', 'Program'], nav3: ['연사 소개', 'Speakers'],
    nav4: ['자료집', 'Resources'], nav5: ['행사장', 'Venue'],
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
    resLead: ['프로그램북과 발표 요약', 'Program book and talk summaries'],
    venLead: ['오시는 길', 'Getting here'],
    vPlace: ['서울신라호텔 영빈관 2층', 'The Shilla Seoul · Yeong Bin Gwan, 2F'],
    vHall: ['에메랄드홀', 'Emerald Hall'],
    vAddrV: ['서울특별시 중구 동호로 249', '249 Dongho-ro, Jung-gu, Seoul'],
    vCopy: ['복사', 'Copy'],
    vSubV: ['동대입구역 5번 출구', 'Dongguk Univ. Station · Exit 5'],
    vMap: ['네이버 지도', 'Google Maps'], vKakao: ['카카오맵', 'Kakao Map'],
  };

  let lang = 'ko';
  try { if (localStorage.getItem('eps26-lang') === 'en') lang = 'en'; } catch {}
  const koMap = $('#mapLink').href;
  const L = (o, k) => o[k + (lang === 'ko' ? 'Ko' : 'En')];

  /* ---------------- RENDER ---------------- */
  const photo = id => `assets/speakers/${id}.jpg`;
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
    const groups = PROGRAM.filter(b => b.hKo).map(b => ({
      title: L(b, 't'), time: b.time, ids: [b.mod, ...b.rows.map(r => r.id)].filter(Boolean)
    }));
    $('#spk').innerHTML = groups.map(g => `
      <div class="spk-group">
        <div class="spk-group__label rv"><b>${g.title}</b><span>${g.time}</span></div>
        <div class="spk-list">${g.ids.map(id => {
          const s = SPK[id];
          return `<button type="button" class="spk rv" data-spk="${id}">
            <span class="spk__ph"><img loading="lazy" decoding="async" src="${photo(s.img)}" alt="" draggable="false"></span>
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
    const ko = lang === 'ko';
    $('#talks').innerHTML = PROGRAM.filter(b => b.hKo).map(b => `
      <h3 class="talks__head">${L(b, 't')} <span>${String(b.rows.length).padStart(2, '0')}</span></h3>
      ${b.rows.map(({id}, i) => {
        const sp = SPK[id];
        return `<button type="button" class="res__item" data-spk="${id}">
          <span class="talk-index" aria-hidden="true">0${i + 1}</span>
          <span><small>${ko ? sp.ko : sp.en}</small><b>${L(sp, 't').replace('<br>', ' ')}</b></span>${chev}
        </button>`;
      }).join('')}`).join('');
    $$('[data-spk]').forEach(el => el.setAttribute('aria-haspopup', 'dialog'));
  }

  function applyI18n() {
    clearCopyNotice();
    document.documentElement.lang = lang;
    const ko = lang === 'ko';
    document.title = ko ? '2026 교육정책 국제세미나 | 프로그램과 발표 요약' : '2026 Education Policy Seminar | Program and summaries';
    $('#mapLink').href = ko ? koMap : 'https://maps.app.goo.gl/bLyo8iPUgm4688o49';
    for (const [sel, label] of [
      ['.header__brand', ko ? '맨 위로' : 'Back to top'], ['.hero', ko ? '메인' : 'Introduction'],
      ['.gnb', ko ? '주요 메뉴' : 'Main navigation'], ['#menu', ko ? '사이트 메뉴' : 'Site menu'],
      ['#venue .mini-map', ko ? '동대입구역 5번 출구, 호텔 정문, 장충체육관과 영빈관 위치를 표시한 약도' : 'Map showing Dongguk Univ. Station Exit 5, the hotel gate, Jangchung Arena and Yeong Bin Gwan'],
      ['#venue .copy', ko ? '주소 복사' : 'Copy address'],
      ['#venue .line3', ko ? '지하철 3호선' : 'Subway Line 3'],
      ['.dock', ko ? '바로가기' : 'Quick links'], ['.sheet__close', ko ? '닫기' : 'Close']
    ]) $(sel).setAttribute('aria-label', label);
    updateMenuLabel();
    $$('.hero__logos, .footer__logos').forEach(el => el.alt = ko ? '대통령 소속 국가교육위원회 · 한국교육개발원' : I18N.hostV[1]);
    if (io) io.disconnect();
    $$('[data-i18n]').forEach(el => { const v = I18N[el.dataset.i18n]; if (v) el.textContent = v[lang === 'ko' ? 0 : 1]; });
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    renderProgram(); renderSpeakers(); renderRes(); fitSpkCards();
    observeReveals(true);
  }

  /* ---------------- VENUE ---------------- */
  const address = $('#venue [data-i18n="vAddrV"]');
  const notice = $('#venue .toast');
  let noticeTimer;
  function clearCopyNotice() {
    clearTimeout(noticeTimer);
    notice.textContent = '';
  }
  $('#venue .copy').addEventListener('click', async () => {
    clearCopyNotice();
    const value = address.textContent;
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Some in-app browsers deny Clipboard access. Try selection-based copy, then manual copy.
      const selection = window.getSelection();
      selection.selectAllChildren(address);
      let copied = false;
      try { copied = document.execCommand('copy'); } catch {}
      if (!copied) {
        window.prompt(lang === 'ko' ? '주소를 복사해 주세요.' : 'Copy the address below.', value);
        return;
      }
      selection.removeAllRanges();
    }
    if (value !== address.textContent) return;
    notice.textContent = lang === 'ko' ? '주소를 복사했습니다.' : 'Address copied.';
    noticeTimer = setTimeout(clearCopyNotice, 1800);
  });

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
  const hero = $('.hero');
  const flow = $('#flow'), flowFill = $('.flow__fill'), flowSteps = $$('.flow__step');
  const wide = matchMedia('(min-width: 1024px)');      // PC layout (same breakpoint as the stylesheet)
  // In-app browsers may resize even 100svh while moving their toolbars.
  // Sample it once per layout, keeping the artwork, spacing and CTA in sync.
  const touchLayout = matchMedia('(pointer: coarse)');
  let heroWidth, heroHeight;
  function sizeHero() {
    const width = document.documentElement.clientWidth;
    if (wide.matches || !touchLayout.matches) {
      if (heroWidth != null) {
        hero.style.removeProperty('--hero-height');
        hero.classList.remove('stable', 'compact', 'short', 'tiny');
        heroWidth = null;
      }
      return;
    }
    // A width change (rotation) or a substantial window resize starts a new layout.
    if (width === heroWidth && Math.abs(innerHeight - heroHeight) < 180) return;
    heroWidth = width;
    heroHeight = innerHeight;
    hero.style.removeProperty('--hero-height');
    const h = parseFloat(getComputedStyle(hero).minHeight) || heroHeight;
    hero.style.setProperty('--hero-height', h + 'px');
    hero.classList.add('stable');
    hero.classList.toggle('compact', h <= 680 && width < 768);
    hero.classList.toggle('short', h <= 500);
    hero.classList.toggle('tiny', h <= 600 && width < 380);
  }
  sizeHero();
  addEventListener('resize', sizeHero);
  // Touch scrolling runs independently of JS. Keep the artwork, text and links
  // on the same scrolling surface, including on large touch screens.
  const parallax = matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const dock = $('.dock');
  const gnb = $$('.gnb a, .dock a'), secs = $$('main .section');
  let curSec = null;
  // Pause the hero arrow when off screen.
  if ('IntersectionObserver' in window) {
    const away = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('is-away', !e.isIntersecting)));
    away.observe(hero);
  }

  /* ---------------- HERO ARTWORK (one canvas) ----------------
     The key visual is ten see-through layers. As ten page elements, each was a texture as big as the
     screen (or wider) for the browser to keep and move; phone in-app browsers ran out of room and
     dropped pieces of the page while scrolling. Painted into one canvas they are a single texture,
     with the same parallax as before: each layer shifts by scroll × depth.
     Boxes are in the 1536 × 896 artboard; assets/kv/<name>.png is cropped to exactly its box. */
  const KV_W = 1536, KV_H = 896;
  const KV = [   // name, x, y, w, h, depth, extra drop (share of the height), opacity
    ['bg',      0,   0, 1536, 896,  0,    0,    1],
    ['grid',    0,   0, 1536, 496, -0.04, 0,    0.9],
    ['glow',  171,   0, 1365, 289,  0,    0,    1],
    ['line3',   0, 486, 1536, 111,  0.04, 0.07, 1],     // the three lines sit a little lower than in the KV, clear of the title
    ['line2',   0, 458, 1536, 112,  0.06, 0.07, 1],
    ['line1',   0, 430, 1536, 111,  0.08, 0.07, 1],
    ['wave1',   0, 528, 1536, 368,  0.10, 0,    1],
    ['wave2',   0, 617, 1536, 279,  0.14, 0,    1],
    ['wave3',   0, 714, 1536, 182,  0.18, 0,    1],
    ['wave4',   0, 801, 1536,  95,  0.22, 0,    1]
  ].map(([name, x, y, w, h, depth, drop, alpha]) => ({ name, x, y, w, h, depth, drop, alpha, img: null }));
  const kv = $('#kv'), kvCtx = kv && kv.getContext && kv.getContext('2d', { alpha: false });
  const kvBase = getComputedStyle(hero).backgroundColor;
  let kvScale = Math.min(window.devicePixelRatio || 1, 2);      // canvas pixels per CSS pixel
  let kvCW = 0, kvCH = 0, kvY = null, kvOn = false, kvRuns = 0, kvSlow = 0;
  function sizeKV() {
    kvCW = hero.clientWidth; kvCH = hero.clientHeight;
    if (!kvCW || !kvCH) return;
    const k = Math.min(kvScale, Math.sqrt(4.5e6 / (kvCW * kvCH)));      // 4.5 megapixels at most (large or dense screens)
    const w = Math.round(kvCW * k), h = Math.round(kvCH * k);
    if (kv.width !== w || kv.height !== h) { kv.width = w; kv.height = h; kvY = null; }      // resizing empties a canvas
    kvCtx.imageSmoothingQuality = 'medium';
  }
  function drawKV(y) {
    if (!kvOn || !kvCW) return;
    if (!parallax.matches) y = 0;
    if (y === kvY) return;
    kvY = y;
    const t0 = performance.now();
    const kx = kv.width / kvCW, ky = kv.height / kvCH;
    // the artboard covers the hero: full height, centred, never narrower than the screen
    const sw = Math.max(kvCH * KV_W / KV_H, kvCW), sx = (kvCW - sw) / 2;
    kvCtx.globalAlpha = 1;
    kvCtx.fillStyle = kvBase;
    kvCtx.fillRect(0, 0, kv.width, kv.height);
    for (const L of KV) {
      if (!L.img) continue;
      kvCtx.globalAlpha = L.alpha;
      kvCtx.drawImage(L.img,
        (sx + L.x / KV_W * sw) * kx, ((L.y / KV_H + L.drop) * kvCH + y * L.depth) * ky,
        L.w / KV_W * sw * kx, L.h / KV_H * kvCH * ky);
    }
    // a browser that paints canvases without the GPU can be slow at full sharpness:
    // if the first scroll frames keep taking long, halve the pixel count once
    if (y && kvRuns < 10) {
      kvRuns++;
      if (performance.now() - t0 > 12) kvSlow++;
      if (kvRuns === 10 && kvSlow >= 7 && kvScale > 1) { kvScale = Math.max(1, kvScale * 0.7); sizeKV(); drawKV(y); }
    }
  }
  if (kvCtx) {
    let left = KV.length;
    const settle = () => {
      if (--left) return;
      kvOn = true; sizeKV(); drawKV(scrollY);
      kv.classList.add('on');
    };
    KV.forEach(L => {
      const im = new Image();
      im.onload = () => { L.img = im; (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(settle); };
      im.onerror = settle;      // one missing layer: paint the rest
      im.src = 'assets/kv/' + L.name + '.png';
    });
    const fit = () => { if (kvOn) { sizeKV(); drawKV(scrollY); } };
    if ('ResizeObserver' in window) new ResizeObserver(fit).observe(hero); else addEventListener('resize', fit);
  }
  function resetParallax() {
    heroInner.style.removeProperty('transform');
    heroInner.style.removeProperty('opacity');
    drawKV(scrollY);
    onScroll();
  }
  if (parallax.addEventListener) parallax.addEventListener('change', resetParallax);
  else parallax.addListener(resetParallax);

  let ticking = false, solid = false, pastHero = false;
  function onScroll() {
    const y = Math.max(0, scrollY), vh = innerHeight, hh = hero.offsetHeight;
    const headerHeight = header.offsetHeight;
    // The header meets the white wave first. Wait for the article to reach
    // the header before revealing navigation. Ignore small reversals at either edge.
    solid = y >= hh * 0.89 - headerHeight - (solid ? 24 : 0);
    pastHero = y >= hh - headerHeight - 9 - (pastHero ? 48 : 0);
    header.classList.toggle('is-solid', menuOpen || solid);
    header.classList.toggle('over-art', !wide.matches && y > 2 && !solid);
    const showDock = pastHero && !wide.matches && !menuOpen && !sheet.classList.contains('open');
    if (dock.classList.contains('visible') !== showDock) {
      dock.inert = !showDock;
      dock.classList.toggle('visible', showDock);
    }
    const max = document.documentElement.scrollHeight - vh;
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;

    if (parallax.matches && y < hh) {
      drawKV(y);
      const k = Math.min(y / (hh * 0.7), 1);
      heroInner.style.transform = `translate3d(0, ${(y * 0.18).toFixed(1)}px, 0)`;
      heroInner.style.opacity = (1 - k * 0.9).toFixed(3);
    }

    // PC header: mark the section being read
    const mark = headerHeight + vh * 0.3;
    let now = null;
    secs.forEach(s => { if (s.getBoundingClientRect().top <= mark) now = s.id; });
    if (!now && solid) now = 'overview';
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
  // The mobile address bar changes viewport height during a drag, not card width.
  let fitT, layoutWidth = innerWidth;
  addEventListener('resize', () => {
    if (layoutWidth === innerWidth) return;
    layoutWidth = innerWidth;
    clearTimeout(fitT);
    fitT = setTimeout(fitSpkCards, 120);
  });


  /* ---------------- MENU ---------------- */
  const menuBtn = $('.menu-btn'), menu = $('#menu');
  let menuOpen = false;
  function updateMenuLabel() {
    const labels = lang === 'ko' ? ['메뉴 열기', '메뉴 닫기'] : ['Open menu', 'Close menu'];
    menuBtn.setAttribute('aria-label', labels[Number(menuOpen)]);
  }
  function syncLayers() {
    const modal = sheet.classList.contains('open');
    header.inert = modal;
    menu.inert = !menuOpen || modal;
    $('main').inert = $('.footer').inert = menuOpen || modal;
    document.body.style.overflow = menuOpen || modal ? 'hidden' : '';
    onScroll();
  }
  function setMenu(open) {
    menuOpen = open;
    document.body.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    updateMenuLabel();
    if (open) menu.scrollTop = 0;
    syncLayers();
  }
  menuBtn.addEventListener('click', () => setMenu(!menuOpen));
  const onWide = () => { if (wide.matches) setMenu(false); fitSpkCards(); onScroll(); };
  if (wide.addEventListener) wide.addEventListener('change', onWide); else wide.addListener(onWide);
  $$('.menu a, .header__brand').forEach(a => a.addEventListener('click', () => {
    if (menuOpen) setMenu(false);
  }));

  /* ---------------- LANG ---------------- */
  /* The switch dissolves: the browser cross-fades the old view into the new one (View Transitions);
     where that is not available the changing text dips out and back in. */
  const BLOCKS = '.sec-head, .fact, .theme-card, .flow__step, .cue__item, .spk-group__label, .spk, .book, .res__item, #venue, .footer';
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
      const i = scrollY < hero.offsetHeight - line ? -1 : blocks().findIndex(el => el.getBoundingClientRect().bottom > line);
      const off = i < 0 ? 0 : pageTop(blocks()[i]) - scrollY;
      lang = next;
      try { localStorage.setItem('eps26-lang', lang); } catch {}
      applyI18n();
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
  function openSheet(id, trigger) {
    if (!Object.prototype.hasOwnProperty.call(SPK, id)) return;
    const s = SPK[id];
    const main = lang === 'ko' ? s.ko : s.en, alt = lang === 'ko' ? s.en : s.ko;
    sheetBody.innerHTML = `
      <div class="sheet__top"><img src="${photo(s.img)}" alt="" draggable="false">
        <div><span class="badge">${s.roleEn}</span><h3 id="sheetName">${main}</h3><div class="alt">${alt}</div></div></div>
      <p class="sheet__aff">${L(s, 'aff')}</p>
      ${s.tKo ? `<div class="sheet__h">${lang === 'ko' ? '발표 제목' : 'Presentation'}</div>
        <p class="sheet__title">${L(s, 't')}</p><p class="sheet__title">${lang === 'ko' ? s.tEn : s.tKo}</p>` : ''}
      <div class="sheet__h">${s.tKo ? (lang === 'ko' ? '발표 요약' : 'Talk summary') : (lang === 'ko' ? '좌장 소개' : 'About the moderator')}</div>
      <p class="abstract">${READINGS[id][lang]}</p>
      <div class="sheet__h">${lang === 'ko' ? '세션' : 'Session'}</div>
      <dl class="sheet__meta">${sessionOf(id)}</dl>
      <a class="btn btn--green sheet__dl" href="${$('#bookLink').href}" target="_blank" rel="noopener noreferrer">${lang === 'ko' ? '프로그램북 열기' : 'Open program book'}<span>PDF ↗</span></a>`;
    lastFocus = trigger || $('.spk[data-spk="' + id + '"]');
    sheet.inert = false;
    panel.scrollTop = 0;
    sheet.classList.add('open');
    sheet.setAttribute('aria-hidden', 'false');
    $('.sheet__close', sheet).focus({ preventScroll: true });
    syncLayers();
  }

  function hideSheet() {
    if (!sheet.classList.contains('open')) return;
    sheet.classList.remove('open');
    resetSwipe();
    syncLayers();
    lastFocus?.focus({ preventScroll: true });
    sheet.inert = true;
    sheet.setAttribute('aria-hidden', 'true');
  }

  // A tapped profile adds one entry. Shared profile URLs have no local entry to pop.
  function syncHistory() {
    if (menuOpen) setMenu(false);
    const id = location.hash.slice('#speaker-'.length);
    if (location.hash.startsWith('#speaker-') && Object.prototype.hasOwnProperty.call(SPK, id)) openSheet(id);
    else hideSheet();
  }
  function closeSheet() {
    if (history.state?.epsProfile) { history.back(); return; }
    hideSheet();
    if (location.hash.startsWith('#speaker-')) {
      history.replaceState(null, '', '#speakers');
      lastFocus?.scrollIntoView({block: 'center', behavior: 'instant'});
    }
  }
  addEventListener('hashchange', syncHistory);
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-spk]');
    if (t) {
      // Some file previews and embedded browsers disallow changing history.
      try { history.pushState({epsProfile: true}, '', '#speaker-' + t.dataset.spk); } catch {}
      openSheet(t.dataset.spk, t);
    }
    if (e.target.closest('[data-close]')) closeSheet();
  });
  addEventListener('keydown', e => {
    const modal = sheet.classList.contains('open');
    if (e.key === 'Escape') {
      if (modal) closeSheet();
      else if (menuOpen) { setMenu(false); menuBtn.focus(); }
    }
    if (modal && e.key === 'Tab') {
      const first = $('.sheet__close'), last = $('.sheet__dl');
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  let y0 = null;
  const panel = $('.sheet__panel');
  function resetSwipe() { y0 = null; panel.style.transform = ''; }
  panel.addEventListener('touchstart', e => {
    resetSwipe();
    if (!wide.matches && panel.scrollTop <= 0 && e.touches.length === 1) y0 = e.touches[0].clientY;
  }, {passive: true});
  panel.addEventListener('touchmove', e => {
    if (y0 === null) return;
    const d = e.touches[0].clientY - y0;
    if (d < 0 || panel.scrollTop > 0) return resetSwipe();
    if (!reduce) panel.style.transform = `translateY(${d}px)`;
  }, {passive: true});
  panel.addEventListener('touchend', e => {
    if (y0 === null) return;
    const d = e.changedTouches[0].clientY - y0;
    resetSwipe();
    if (d > 90) closeSheet();
  });
  panel.addEventListener('touchcancel', resetSwipe);

  // no text drag / image drag (portfolio)
  document.addEventListener('dragstart', e => e.preventDefault());

  /* ---------------- INIT ---------------- */
  applyI18n();
  document.body.classList.add('ready');
  syncHistory();
  addEventListener('load', fitSpkCards);
  document.fonts?.addEventListener('loadingdone', fitSpkCards);
  onScroll();
  requestAnimationFrame(() => document.body.classList.add('is-loaded'));
})();
