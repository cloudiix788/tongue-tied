/* =====================================================================
   Tongue Tied · 2050 — A Day with Jack — interaction engine
   ===================================================================== */
(() => {
  'use strict';

  /* ---------- mother-tongue + caption content ----------
     NOTE: phrases are simple/common but should be checked by a native
     speaker before the live presentation (esp. Tamil colloquial tone).
     See TRANSLATIONS.md. */
  const T = {
    zh: {
      // scene 1 breakfast
      b: ['早安，杰克！准备好上学了吗？',
          '早！我等不及了——今天我们要筹划工作坊。',
          '先吃早餐吧。你昨晚读完了吗？',
          '读完了，妈。我把整章都读完了。'],
      // scene 3 workshop artifacts
      art_a_mt: '谢谢你，现在我会用了！',
      art_b_mt: '这首歌我小时候常唱。',
      art_c_mt: '这是我母亲的食谱。',
      // scene 4 report
      report_kicker: '母语能力报告',
      report_stamp: '优秀',
      skill_read: '阅读', skill_write: '写作', skill_speak: '口语',
      teacher_mt: '杰克，做得非常好！',
      // scene 5 lunch
      l: ['你昨晚看了新一集吗？',
          '看了！那个结局我完全没想到。',
          '对吧？一播完我马上打电话给我妈聊。',
          '哈哈，我也是。去上课的路上再聊吧。'],
      show_badge: '本地剧集', show_title: '《回家的路》',
      // scene 6 books
      book0_title: '《乡村故事》', book1_title: '《太空人的日记》', book2_title: '《祖母的歌谣》',
      // scene 8 grandpa
      g: ['来，说说你今天过得怎么样。', '我真高兴，今天有了这一切。']
    },
    ms: {
      b: ['Selamat pagi, Jack! Sedia untuk ke sekolah?',
          'Pagi! Tak sabar rasanya — hari ini kami merancang bengkel itu.',
          'Makan sarapan dulu. Sudah habis membaca semalam?',
          'Sudah, Ma. Saya baca habis bab itu malam tadi.'],
      art_a_mt: 'Terima kasih — sekarang saya tahu cara gunanya!',
      art_b_mt: 'Lagu ini selalu saya nyanyikan semasa kecil.',
      art_c_mt: 'Ini resipi ibu saya.',
      report_kicker: 'Laporan Kecekapan Bahasa Ibunda',
      report_stamp: 'Cemerlang',
      skill_read: 'Membaca', skill_write: 'Penulisan', skill_speak: 'Pertuturan',
      teacher_mt: 'Syabas, Jack! Kerja yang sangat baik.',
      l: ['Awak tonton episod baru malam tadi?',
          'Ya! Pengakhirannya betul-betul tak dijangka.',
          'Kan? Sebaik habis, saya terus telefon mak saya.',
          'Haha, sama. Jom sambung borak sambil ke kelas.'],
      show_badge: 'Drama Tempatan', show_title: 'Jalan Pulang',
      book0_title: 'Cerita Kampung', book1_title: 'Diari Angkasawan', book2_title: 'Lagu-Lagu Nenek',
      g: ['Cerita kepada Atuk, macam mana hari kamu?', 'Atuk sangat gembira semua ini wujud hari ini.']
    },
    ta: {
      b: ['காலை வணக்கம், ஜாக்! பள்ளிக்குத் தயாரா?',
          'காலை வணக்கம்! ரொம்ப ஆவலா இருக்கேன் — இன்னைக்கு நாங்க பட்டறையைத் திட்டமிடப் போறோம்.',
          'முதல்ல காலை உணவைச் சாப்பிடு. நேத்து படிச்சு முடிச்சியா?',
          'முடிச்சிட்டேன், அம்மா. அந்த அத்தியாயத்தை முழுசா படிச்சேன்.'],
      art_a_mt: 'நன்றி — இப்போது எனக்குப் பயன்படுத்தத் தெரியும்!',
      art_b_mt: 'இந்தப் பாடலைச் சிறுவயதில் அடிக்கடி பாடுவேன்.',
      art_c_mt: 'இது என் அம்மாவின் சமையல் குறிப்பு.',
      report_kicker: 'தாய்மொழித் திறன் அறிக்கை',
      report_stamp: 'சிறப்பு',
      skill_read: 'வாசிப்பு', skill_write: 'எழுத்து', skill_speak: 'பேச்சு',
      teacher_mt: 'நன்று, ஜாக்! மிகச் சிறப்பான செயல்.',
      l: ['நேத்து புது எபிசோடு பார்த்தியா?',
          'ஆமா! அந்த முடிவை நான் எதிர்பார்க்கவே இல்ல.',
          'அதானே? முடிஞ்ச உடனே அம்மாகிட்ட போன் பண்ணி பேசினேன்.',
          'ஹஹ, எனக்கும்தான். கிளாஸ் போகும் வழியில மேலும் பேசலாம்.'],
      show_badge: 'உள்ளூர் நாடகம்', show_title: 'வீடு திரும்பும் பாதை',
      book0_title: 'கிராமத்துக் கதைகள்', book1_title: 'விண்வெளி வீரனின் நாட்குறிப்பு', book2_title: 'பாட்டியின் பாடல்கள்',
      g: ['உன் இன்றைய நாள் எப்படி இருந்தது சொல்லு.', 'இதெல்லாம் இன்று இருக்கிறதே, தாத்தாவுக்கு மிகவும் மகிழ்ச்சி.']
    }
  };

  // English captions (shown beneath the mother-tongue text everywhere)
  const EN_B = [
    'Good morning, Jack! Ready for school?',
    "Morning! I can't wait — we're planning the workshop today.",
    'Eat your breakfast first. Did you finish your reading last night?',
    'Yes Ma — I read the whole chapter.'
  ];
  const EN_L = [
    'Did you catch the new episode last night?',
    "Yes! I did not see that ending coming at all.",
    'Right? I called my mum about it the moment it finished.',
    "Haha, same. Let's talk more on the way to class."
  ];
  const EN_G = ['Come, tell me about your day.', "I'm so glad this exists today."];

  // The official Singapore National Pledge, per language (shown in the chosen
  // mother tongue with the English version as caption). `hl` = the word for
  // "language", highlighted on the line where it appears.
  const PLEDGE = {
    zh: { name: '信约', hl: '言语', lines: [
      '我们是新加坡公民，',
      '誓愿不分种族、言语、宗教，',
      '团结一致，建设公正平等的民主社会，',
      '并为实现国家之幸福、繁荣与进步，共同努力。'
    ] },
    ms: { name: 'Ikrar Kita', hl: 'bahasa', lines: [
      'Kami, warganegara Singapura,',
      'sebagai rakyat yang bersatu padu,',
      'tidak kira apa bangsa, bahasa, atau ugama,',
      'berikrar untuk membina suatu masyarakat yang demokratik,',
      'berdasarkan kepada keadilan dan persamaan untuk mencapai kebahagiaan,',
      'kemakmuran dan kemajuan bagi negara Kami.'
    ] },
    ta: { name: 'நமது உறுதிமொழி', hl: 'மொழி', lines: [
      'சிங்கப்பூர் குடிமக்களாகிய நாம், இனம், மொழி, மதம்',
      'ஆகிய வேற்றுமைகளை மறந்து ஒன்றுபட்டு, நம் நாடு',
      'மகிழ்ச்சி, வளம் முன்னேற்றம் ஆகியவற்றை அடையும் வண்ணம்',
      'சமத்துவத்தையும், நீதியையும் அடிப்படையாகக் கொண்ட',
      'ஜனநாயக சமுதாயத்தை உருவாக்குவதற்கு',
      'உறுதி மேற்கொள்வோமாக.'
    ] }
  };
  const PLEDGE_EN = [
    'We, the citizens of Singapore,',
    'pledge ourselves as one united people,',
    'regardless of race, language or religion,',
    'to build a democratic society',
    'based on justice and equality',
    'so as to achieve happiness, prosperity',
    'and progress for our nation.'
  ];

  // dialogue scene config
  const DIALOGUES = {
    breakfastDialogue: { key: 'b', en: EN_B, who: ['Dad', 'Jack', 'Mum', 'Jack'], side: ['left', 'right', 'left', 'right'] },
    lunchDialogue:     { key: 'l', en: EN_L, who: ['Jack', 'Sam', 'Jack', 'Sam'], side: ['right', 'left', 'right', 'left'] }
  };

  // mother-tongue keys (rendered in the chosen script font)
  const MT_KEYS = new Set([
    'report_kicker', 'teacher_mt', 'skill_read', 'skill_write', 'skill_speak',
    'art_a_mt', 'art_b_mt', 'art_c_mt',
    'show_badge', 'show_title', 'book0_title', 'book1_title', 'book2_title'
  ]);

  const BOOK_REACT = [
    'lost in tales his grandmother used to tell.',
    'racing through the stars, page after page.',
    'humming along to poems that sound like home.'
  ];

  /* ---------- journey scene map (all 8 built) ---------- */
  const SCENES = [
    { n: 1, time: '7:00',  title: 'Breakfast at Home' },
    { n: 2, time: '7:45',  title: 'Assembly & the Pledge' },
    { n: 3, time: '10:30', title: 'Classroom Reflection' },
    { n: 4, time: '11:30', title: 'Results Day' },
    { n: 5, time: '12:30', title: 'Lunch with a Friend' },
    { n: 6, time: '15:30', title: 'Language Learning Hub' },
    { n: 7, time: '17:00', title: 'Cultural Ambassador Meeting' },
    { n: 8, time: '20:30', title: 'Calling Grandpa' }
  ];

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let lang = root.dataset.lang || 'zh';
  let chosen = false;
  let pickedBook = null;
  let pledgePlayed = false;

  /* ===================== language handling ===================== */
  function applyLang(next) {
    lang = next;
    root.dataset.lang = next;
    renderDialogues();
    renderI18n();
    renderPledge();
    renderBookResult();
    $$('#langToggle [data-pick]').forEach(b => b.classList.toggle('is-active', b.dataset.pick === next));
    if (chosen) $$('.lang-card').forEach(b => b.classList.toggle('is-picked', b.dataset.pick === next));
  }

  function renderDialogues() {
    Object.entries(DIALOGUES).forEach(([id, cfg]) => {
      const wrap = document.getElementById(id);
      if (!wrap) return;
      const mt = T[lang][cfg.key];
      if (wrap.dataset.built !== '1') {
        wrap.innerHTML = mt.map((_, i) => `
          <div class="bubble ${cfg.side[i] === 'right' ? 'bubble--right' : ''}">
            <span class="bubble__who">${cfg.who[i]}</span>
            <span class="bubble__mt mt"></span>
            <span class="bubble__en"></span>
          </div>`).join('');
        wrap.dataset.built = '1';
      }
      $$('.bubble', wrap).forEach((b, i) => {
        $('.bubble__mt', b).textContent = mt[i];
        $('.bubble__en', b).textContent = cfg.en[i];
      });
    });
  }

  function renderI18n() {
    $$('[data-i18n]').forEach(el => {
      const v = T[lang][el.dataset.i18n];
      if (v != null) {
        el.textContent = v;
        if (MT_KEYS.has(el.dataset.i18n)) el.classList.add('mt');
      }
    });
  }

  function hlWrap(line, word) {
    if (!word) return line;
    const i = line.indexOf(word);
    return i < 0 ? line : line.slice(0, i) + '<span class="pledge__hl">' + word + '</span>' + line.slice(i + word.length);
  }
  function renderPledge() {
    const box = document.getElementById('pledgeText');
    if (!box) return;
    const p = PLEDGE[lang];
    document.getElementById('pledgeName').textContent = p.name;
    box.innerHTML = p.lines.map(l => '<span class="pledge__line">' + hlWrap(l, p.hl) + '</span>').join('');
    const en = document.getElementById('pledgeEn');
    en.innerHTML = PLEDGE_EN.map(l => '<span class="pledge__en-line">' + hlWrap(l, 'language') + '</span>').join('');
    if (pledgePlayed) {
      $$('#pledgeText .pledge__line').forEach(l => l.classList.add('lit'));
      en.classList.add('show');
    }
  }

  function renderBookResult() {
    if (pickedBook == null) return;
    const res = $('#bookResult');
    if (res) res.innerHTML = 'Jack curls up with <strong class="mt">' + T[lang]['book' + pickedBook + '_title'] + '</strong> — ' + BOOK_REACT[pickedBook];
  }

  /* ===================== scene animations ===================== */
  function playDialogue(id) {
    $$('#' + id + ' .bubble').forEach((b, i) =>
      reduce ? b.classList.add('show') : setTimeout(() => b.classList.add('show'), 350 + i * 750));
  }

  function playPledge() {
    pledgePlayed = true;
    const lines = $$('#pledgeText .pledge__line');
    lines.forEach((l, i) => reduce ? l.classList.add('lit') : setTimeout(() => l.classList.add('lit'), 150 + i * 450));
    const en = $('#pledgeEn');
    const t = reduce ? 0 : 150 + lines.length * 450 + 300;
    if (en) setTimeout(() => en.classList.add('show'), t);
  }

  function playRings() {
    const C = 2 * Math.PI * 52;
    const NS = 'http://www.w3.org/2000/svg';
    $$('#rings .ring').forEach(ring => {
      const level = +ring.dataset.level, max = +ring.dataset.max || 4;
      const svg = $('.ring__svg', ring);
      svg.innerHTML = '';
      const per = C / max, gap = 14, segLen = per - gap;
      const rot = i => i * (360 / max) - 90 + (gap / 2) / C * 360;
      const make = (cls, i) => {
        const c = document.createElementNS(NS, 'circle');
        c.setAttribute('cx', 60); c.setAttribute('cy', 60); c.setAttribute('r', 52);
        c.setAttribute('class', cls);
        c.style.strokeDasharray = segLen + ' ' + (C - segLen);
        c.setAttribute('transform', 'rotate(' + rot(i) + ' 60 60)');
        return c;
      };
      for (let i = 0; i < max; i++) svg.appendChild(make('seg seg--track', i));
      for (let i = 0; i < level; i++) {
        const f = make('seg seg--fill', i);
        f.style.opacity = '0';
        svg.appendChild(f);
        setTimeout(() => { f.style.opacity = '1'; }, reduce ? 0 : 220 + i * 240);
      }
      $('.ring__center', ring).textContent = ring.dataset.band;
    });
  }

  let callDone = false;
  function playCall() {
    if (callDone) return;
    callDone = true;
    const mtEl = $('#callMt'), enEl = $('#callEn');
    const lines = T[lang].g;
    let idx = 0;
    const next = () => {
      if (idx >= lines.length) { revealFinale(); return; }
      enEl.textContent = EN_G[idx];
      const full = lines[idx];
      if (reduce) { mtEl.textContent = full; idx++; setTimeout(next, 1600); return; }
      mtEl.textContent = '';
      let i = 0;
      const tick = () => {
        mtEl.textContent = full.slice(0, i);
        if (i++ <= full.length) setTimeout(tick, 60);
        else { idx++; setTimeout(next, 1700); }
      };
      tick();
    };
    setTimeout(next, reduce ? 0 : 600);
  }
  function revealFinale() {
    const f = $('#finale');
    if (f) { f.hidden = false; requestAnimationFrame(() => f.classList.add('show')); }
  }

  const PLAY = {
    1: () => playDialogue('breakfastDialogue'),
    2: playPledge,
    4: playRings,
    5: () => playDialogue('lunchDialogue'),
    8: playCall
  };

  /* ===================== one-time interactions ===================== */
  // scene 3 — expandable workshop artifacts
  $$('#artifacts .artifact').forEach(a =>
    a.addEventListener('click', () => a.classList.toggle('is-open')));

  // scene 6 — audience picks Jack's book
  $$('#books .book').forEach(b => b.addEventListener('click', () => {
    $$('#books .book').forEach(x => x.classList.toggle('is-picked', x === b));
    pickedBook = +b.dataset.book;
    const res = $('#bookResult');
    if (res) res.hidden = false;
    renderBookResult();
  }));

  // scene 7 — delegation prep board (tap to expand each item)
  $$('.agenda .agenda-item__face').forEach(btn =>
    btn.addEventListener('click', () => btn.closest('.agenda-item').classList.toggle('is-open')));

  // ambient drifting mother-tongue glyphs — quiet texture/movement behind each scene
  const GLYPHS = ['文', '语', '字', '你', '好', '心', 'அ', 'ம', 'கி', 'நா', 'ழ்', 'ka', 'ba', 'la', 'sa'];
  $$('.scene__bg').forEach((bg, s) => {
    const layer = document.createElement('div');
    layer.className = 'glyphs';
    for (let i = 0; i < 5; i++) {
      const g = document.createElement('span');
      g.textContent = GLYPHS[(s * 4 + i * 3) % GLYPHS.length];
      g.style.left = (6 + (i * 21 + s * 13) % 86) + '%';
      g.style.top = (10 + (i * 27 + s * 9) % 74) + '%';
      g.style.fontSize = (1.6 + ((i + s) % 3) * 1.1) + 'rem';
      g.style.animationDuration = (10 + (i % 4) * 3) + 's';
      g.style.animationDelay = (-i * 2.4) + 's';
      layer.appendChild(g);
    }
    bg.appendChild(layer);
  });

  // scene 8 — reflection prompt
  const finaleForm = $('#finaleForm');
  if (finaleForm) finaleForm.addEventListener('submit', e => {
    e.preventDefault();
    const val = $('#finaleInput').value.trim();
    if (!val) return;
    const thanks = $('#finaleThanks');
    thanks.hidden = false;
    thanks.textContent = '“' + val + '” — kept. Pass it on.';
    $('#finaleInput').value = '';
  });

  /* ===================== journey map ===================== */
  const dotsWrap = $('#journeyDots');
  const sun = $('#journeySun');
  const timeEl = $('#journeyTime');
  const titleEl = $('#journeyTitle');

  SCENES.forEach(s => {
    const b = document.createElement('button');
    b.dataset.tip = `${s.time} · ${s.title}`;
    b.dataset.scene = s.n;
    b.dataset.built = '1';
    b.addEventListener('click', () => {
      const target = document.getElementById('scene-' + s.n);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
    dotsWrap.appendChild(b);
  });

  function sunXY(t) {
    const x = (1 - t) ** 2 * 4 + 2 * (1 - t) * t * 150 + t * t * 296;
    const y = (1 - t) ** 2 * 54 + 2 * (1 - t) * t * -18 + t * t * 54;
    return [x / 300 * 100, y / 60 * 100];
  }

  function setActiveScene(n) {
    const meta = SCENES.find(s => s.n === n);
    if (!meta) return;
    timeEl.textContent = meta.time;
    titleEl.textContent = meta.title;
    const [x, y] = sunXY((n - 1) / (SCENES.length - 1));
    sun.style.left = x + '%';
    sun.style.top = y + '%';
    $$('#journeyDots button').forEach(b => b.classList.toggle('is-active', +b.dataset.scene === n));
  }

  /* ===================== chrome show/hide ===================== */
  const journey = $('#journey');
  const langToggle = $('#langToggle');
  function showChrome(on) {
    if (on && chosen) {
      journey.hidden = false;
      langToggle.hidden = false;
      requestAnimationFrame(() => { journey.classList.add('is-on'); langToggle.classList.add('is-on'); });
    } else {
      journey.classList.remove('is-on');
      langToggle.classList.remove('is-on');
    }
  }

  /* ===================== scroll observers ===================== */
  const played = {};
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      const el = e.target;
      if (el.id === 'intro') { showChrome(!e.isIntersecting); return; }
      if (el.classList.contains('scene') && e.isIntersecting && e.intersectionRatio > 0.45) {
        const n = +el.dataset.scene;
        setActiveScene(n);
        el.classList.add('is-visible');
        if (!played[n]) { played[n] = true; (PLAY[n] || (() => {}))(); }
      }
    });
  }, { threshold: [0, 0.45, 0.7] });

  $$('.scene').forEach(s => io.observe(s));
  io.observe($('#intro'));

  /* ===================== intro flow ===================== */
  const beginBtn = $('#beginBtn');
  const scrollHint = $('#scrollHint');

  $$('.lang-card').forEach(card => {
    card.addEventListener('click', () => {
      chosen = true;
      applyLang(card.dataset.pick);
      beginBtn.hidden = false;
      scrollHint.hidden = false;
    });
  });

  beginBtn.addEventListener('click', () => {
    if (!chosen) return;
    showChrome(true);
    document.getElementById('scene-1').scrollIntoView({ behavior: 'smooth' });
  });

  $$('#langToggle [data-pick]').forEach(b => b.addEventListener('click', () => applyLang(b.dataset.pick)));
  $('#journeyHome').addEventListener('click', () => $('#intro').scrollIntoView({ behavior: 'smooth' }));
  const restart = $('#restartBtn');
  if (restart) restart.addEventListener('click', () => $('#intro').scrollIntoView({ behavior: 'smooth' }));

  /* initial paint */
  applyLang(lang);
})();
