(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ==========================================================================
     DATA MODELS
     ========================================================================== */

  const TIMELINE_DATA = {
    madeira: {
      year: "1985 — 1997",
      location: "FUNCHAL, MADEIRA",
      heading: "A Dream Built on Island Concrete",
      desc: "Born in Santo António, Madeira, Ronaldo spent every spare hour playing for Andorinha and Nacional before leaving home at twelve to chase football in Lisbon.",
      chapter: "CHAPTER 01 · ORIGIN",
      route: "MADEIRA → WORLD",
      mantra: "NEVER\nSETTLE.",
      coords: "32.6669° N, 16.9241° W\nDream bigger. Work harder."
    },
    lisbon: {
      year: "1997 — 2003",
      location: "ALCOCHETE & LISBON, PORTUGAL",
      heading: "Forged in Sporting's Academy",
      desc: "Homesick but unbreakable, he trained late into the night in Lisbon, rising from youth prodigy to senior debutant at 17 and catching the eye of Europe in a single unforgettable friendly.",
      chapter: "CHAPTER 02 · BREAKTHROUGH",
      route: "MADEIRA → LISBON",
      mantra: "OUTWORK\nEVERYONE.",
      coords: "38.7612° N, 9.1608° W\nFirst to arrive. Last to leave."
    },
    manchester: {
      year: "2003 — 2009",
      location: "OLD TRAFFORD, MANCHESTER",
      heading: "Earning the Iconic Number 7",
      desc: "Handed Manchester United's sacred #7 shirt at 18, Ronaldo transformed from dazzling showman into a ruthless complete forward — claiming three straight league titles, the Champions League, and his first Ballon d'Or.",
      chapter: "CHAPTER 03 · THE RISE",
      route: "LISBON → MANCHESTER",
      mantra: "OWN THE\nPRESSURE.",
      coords: "53.4631° N, 2.2913° W\nHeavy is the shirt. He made it immortal."
    },
    madrid: {
      year: "2009 — 2018",
      location: "SANTIAGO BERNABÉU, MADRID",
      heading: "Nine Seasons of Unrivalled Dominance",
      desc: "450 goals in 438 matches. Four Champions League trophies in five years. Four more Ballons d'Or. In Madrid, Ronaldo shattered scoring records once thought untouchable.",
      chapter: "CHAPTER 04 · THE DYNASTY",
      route: "MANCHESTER → MADRID",
      mantra: "REWRITE\nHISTORY.",
      coords: "40.4531° N, 3.6883° W\nMore goals than games played."
    },
    paris: {
      year: "JULY 10, 2016",
      location: "STADE DE FRANCE, PARIS",
      heading: "Captain of a Nation's First Crown",
      desc: "After guiding Portugal through knockout drama and fighting back tears from an early final injury, Ronaldo rallied his teammates from the touchline to capture UEFA Euro 2016.",
      chapter: "CHAPTER 05 · IMMORTALITY",
      route: "PORTUGAL → EUROPE",
      mantra: "FOR THE\nBADGE.",
      coords: "48.9244° N, 2.3601° E\nA promise kept to an entire country."
    },
    turin: {
      year: "2018 — 2021",
      location: "TURIN, ITALY",
      heading: "Conquering a Third Major League",
      desc: "At 33, Ronaldo embraced a new tactical league in Serie A, scoring 101 goals in 134 matches, lifting two Scudetti, and finishing as Capocannoniere.",
      chapter: "CHAPTER 06 · EVOLUTION",
      route: "MADRID → TURIN",
      mantra: "ADAPT &\nCONQUER.",
      coords: "45.1096° N, 7.6413° E\nEngland. Spain. Italy. Conquered."
    },
    beyond: {
      year: "2023 — PRESENT",
      location: "RIYADH & WORLDWIDE",
      heading: "900+ Goals and the Relentless Standard",
      desc: "Breaking past 900 official senior goals and leading Portugal past 200 international caps, Ronaldo continues to redefine what longevity looks like in modern sport.",
      chapter: "CHAPTER 07 · THE STANDARD",
      route: "GLOBAL ICON",
      mantra: "STILL\nHUNGRY.",
      coords: "24.7136° N, 46.6753° E\nAge is a number. Discipline is forever."
    }
  };

  const ERA_DATA = {
    all: {
      period: "2002 — PRESENT",
      title: "COMPLETE SENIOR CAREER",
      summary: "From a dazzling teenage winger in Lisbon to the most prolific goalscorer in official football history — conquering England, Spain, Italy, and international tournaments with Portugal.",
      honors: ["5× Ballon d'Or", "5× UEFA Champions League", "UEFA Euro 2016", "4× European Golden Shoe", "33+ Major Trophies"],
      goals: "900+",
      apps: "1,250+",
      ratio: "0.74",
      trophies: "33+",
      bars: { goals: 100, apps: 100, ratio: 74, trophies: 100 }
    },
    manchester: {
      period: "2003–2009 & 2021–2022",
      title: "MANCHESTER UNITED",
      summary: "Where raw flair met ruthless end-product. Across two spells at Old Trafford, Ronaldo lifted three Premier League crowns, the 2008 Champions League, and his first Ballon d'Or.",
      honors: ["3× Premier League", "1× Champions League", "2008 Ballon d'Or", "Premier League Golden Boot"],
      goals: "145",
      apps: "346",
      ratio: "0.42",
      trophies: "9",
      bars: { goals: 32, apps: 48, ratio: 42, trophies: 38 }
    },
    madrid: {
      period: "2009 — 2018",
      title: "REAL MADRID",
      summary: "Football's most astonishing nine-year goalscoring run. All-time club top scorer averaging more than a goal every single game while leading Madrid to four Champions League titles.",
      honors: ["4× Champions League", "4× Ballon d'Or", "2× La Liga", "3× Pichichi Trophy", "All-Time Top Scorer"],
      goals: "450",
      apps: "438",
      ratio: "1.03",
      trophies: "15",
      bars: { goals: 94, apps: 64, ratio: 100, trophies: 78 }
    },
    juventus: {
      period: "2018 — 2021",
      title: "JUVENTUS",
      summary: "Fastest player in Juventus history to reach 100 goals in all competitions, winning back-to-back Serie A titles and becoming the first player to finish top scorer in England, Spain, and Italy.",
      honors: ["2× Serie A", "2× Serie A Footballer of the Year", "Capocannoniere 2020–21", "Coppa Italia"],
      goals: "101",
      apps: "134",
      ratio: "0.75",
      trophies: "5",
      bars: { goals: 26, apps: 24, ratio: 75, trophies: 26 }
    },
    portugal: {
      period: "2003 — PRESENT",
      title: "PORTUGAL NATIONAL TEAM",
      summary: "All-time men's international goalscorer and appearance leader. Captained Portugal to their first two major international trophies — UEFA Euro 2016 and the 2019 UEFA Nations League.",
      honors: ["UEFA Euro 2016", "UEFA Nations League", "All-Time Int'l Top Scorer", "200+ Senior Caps"],
      goals: "130+",
      apps: "215+",
      ratio: "0.62",
      trophies: "2",
      bars: { goals: 35, apps: 36, ratio: 62, trophies: 22 }
    },
    alnassr: {
      period: "2023 — PRESENT",
      title: "AL-NASSR & GLOBAL CHAPTER",
      summary: "Arriving in Riyadh as captain, Ronaldo shattered the Saudi Pro League single-season scoring record with 35 goals and propelled his career total past the historic 900-goal milestone.",
      honors: ["Arab Club Champions Cup", "SPL Record 35 Goals (2023–24)", "SPL Golden Boot", "900+ Career Milestone"],
      goals: "80+",
      apps: "90+",
      ratio: "0.88",
      trophies: "1",
      bars: { goals: 24, apps: 18, ratio: 88, trophies: 14 }
    }
  };

  const MINDSET_DATA = {
    discipline: {
      stamp: "THE\nMENTALITY",
      quote: "Talent without working hard is nothing. Every day is a chance to outwork yesterday's version of yourself.",
      tag: "01 · DISCIPLINE PROTOCOL",
      ritual: "First on the training pitch. Last to leave."
    },
    resilience: {
      stamp: "PRESSURE\nINTO FUEL",
      quote: "Your love makes me strong. Your doubt makes me unstoppable. Adversity is where legends separate from the rest.",
      tag: "02 · RESILIENCE CODE",
      ritual: "Answer noise with preparation, poise, and decisive nights."
    },
    ambition: {
      stamp: "RAISE THE\nCEILING",
      quote: "Records do not happen by accident — you chase them, break them, and immediately look for the next mountain.",
      tag: "03 · AMBITION STANDARD",
      ritual: "Never let yesterday's trophy soften tomorrow's hunger."
    },
    longevity: {
      stamp: "BUILT TO\nOUTLAST",
      quote: "The match is ninety minutes, but preparation is twenty-four hours. Sleep, nutrition, and recovery are non-negotiable.",
      tag: "04 · LONGEVITY SYSTEM",
      ritual: "Precision recovery, ice baths, mobility, and relentless consistency."
    }
  };

  const MOMENTS_DATA = [
    {
      id: "madeira",
      kicker: "01 / THE BEGINNING",
      location: "FUNCHAL, MADEIRA · 1985–2002",
      title: "MADEIRA ROOTS",
      story: "Before global stadiums and floodlit European nights, there were steep cobblestone streets in Santo António and a dirt pitch at CF Andorinha. Leaving his family in Madeira at just 12 years old to join Sporting CP in Lisbon tested everything inside him — forging the iron resolve that defined the next two decades.",
      stats: [
        { value: "AGE 12", label: "Left Home for Lisbon" },
        { value: "17 YRS", label: "Senior Sporting Debut" },
        { value: "100%", label: "Self-Made Belief" }
      ],
      quote: "I started with a dream on a small island. I never let anyone tell me how big that dream was allowed to be."
    },
    {
      id: "number7",
      kicker: "02 / THE RISE",
      location: "OLD TRAFFORD, MANCHESTER · 2003–2009",
      title: "THE NUMBER 7",
      story: "He asked for #28 — Sir Alex Ferguson handed him #7, worn before him by Best, Cantona, and Beckham. Over six electric seasons in England, Ronaldo evolved from audacious winger into a ferocious goal machine, capping 2007–08 with 42 goals, Champions League glory in Moscow, and his maiden Ballon d'Or.",
      stats: [
        { value: "42", label: "Goals in 2007–08" },
        { value: "3×", label: "Consecutive PL Titles" },
        { value: "2008", label: "First Ballon d'Or" }
      ],
      quote: "When you wear the number seven shirt, you either hide from history or you add your own chapter to it."
    },
    {
      id: "portugal",
      kicker: "03 / THE NATION",
      location: "STADE DE FRANCE, PARIS · JULY 2016",
      title: "PORTUGAL PRIDE",
      story: "Twelve years after the heartbreak of Euro 2004 on home soil, Ronaldo led Portugal back to the European Championship final. Forced off injured in the first half, he refused to disappear — limping along the touchline, coaching and inspiring every sprint until Éder struck in extra time to deliver Portugal's first major international title.",
      stats: [
        { value: "2016", label: "European Champions" },
        { value: "130+", label: "International Goals" },
        { value: "200+", label: "Senior Caps" }
      ],
      quote: "This was the trophy I dreamed of since I was a child. Winning with Portugal is unlike anything else in football."
    },
    {
      id: "madrid",
      kicker: "04 / THE DYNASTY",
      location: "SANTIAGO BERNABÉU, MADRID · 2009–2018",
      title: "MADRID REIGN",
      story: "Unveiled before 80,000 fans in Madrid, Ronaldo delivered a statistical masterpiece unmatched in modern football: 450 goals in 438 matches, six consecutive 50+ goal seasons, and four Champions League crowns — including a historic three-peat powered by decisive knockout hat-tricks.",
      stats: [
        { value: "450", label: "Goals in 438 Games" },
        { value: "4×", label: "UCL Titles in 5 Years" },
        { value: "17", label: "Record UCL Goals (13–14)" }
      ],
      quote: "The biggest nights demand the calmest nerves. When the anthem plays, you step forward."
    },
    {
      id: "turin",
      kicker: "05 / THE FLIGHT",
      location: "ALLIANZ STADIUM, TURIN · APRIL 3, 2018",
      title: "THE TURIN BICYCLE",
      story: "Suspended 2.38 metres above the turf in a Champions League quarter-final, Ronaldo met Dani Carvajal's cross with a breathtaking overhead kick past Gianluigi Buffon. Even the stunned Juventus home crowd rose to their feet in applause — a rare moment of pure footballing respect that later inspired his move to Turin.",
      stats: [
        { value: "2.38m", label: "Contact Height" },
        { value: "64'", label: "Minute of the Strike" },
        { value: "100%", label: "Stadium Standing Ovation" }
      ],
      quote: "That applause from the rival stadium stayed in my heart forever. Moments like that are why we play."
    },
    {
      id: "ninehundred",
      kicker: "06 / THE STANDARD",
      location: "ESTÁDIO DA LUZ, LISBON · SEPTEMBER 2024+",
      title: "900 & COUNTING",
      story: "In Lisbon, right where his senior journey began more than twenty years earlier, Ronaldo timed a signature back-post volley against Croatia to become the first player in history to reach 900 official career goals — collapsing to the turf in emotion as a testament to two decades of unmatched obsession.",
      stats: [
        { value: "900+", label: "Official Senior Goals" },
        { value: "22+", label: "Professional Seasons" },
        { value: "#1", label: "All-Time Official Scorer" }
      ],
      quote: "Only I, and the people around me, know how hard it is to work every single day to stay ready for 900 goals."
    }
  ];

  const INITIAL_TRIBUTES = [
    {
      id: "seed-1",
      name: "Diogo F.",
      city: "Funchal, PT",
      era: "Euro 2016 Captain",
      note: "Watching him lift Euro 2016 after years of chasing it made the whole island cry. Pure heart and leadership.",
      date: "Featured",
      isUser: false
    },
    {
      id: "seed-2",
      name: "Marcus K.",
      city: "Manchester, UK",
      era: "Manchester #7",
      note: "The 2008 free-kick vs Portsmouth is still burned into my memory. He taught me to never shy away from big moments.",
      date: "Featured",
      isUser: false
    },
    {
      id: "seed-3",
      name: "Elena R.",
      city: "Madrid, ES",
      era: "Madrid Dynasty",
      note: "450 goals in 438 matches doesn't even sound real. Whenever I want to skip a morning workout, I remember the standard.",
      date: "Featured",
      isUser: false
    },
    {
      id: "seed-4",
      name: "Tariq A.",
      city: "Riyadh, SA",
      era: "Relentless 900+",
      note: "Past 39 and still hungry for every single goal. Longevity like this only comes from extreme discipline.",
      date: "Featured",
      isUser: false
    },
    {
      id: "seed-5",
      name: "Lucas S.",
      city: "São Paulo, BR",
      era: "Madrid Dynasty",
      note: "The Turin bicycle kick made rival fans stand up and clap. Greatest big-game mentality in football.",
      date: "Featured",
      isUser: false
    }
  ];

  const ERAS_LIST = ["Manchester #7", "Madrid Dynasty", "Euro 2016 Captain", "Relentless 900+"];
  const STORAGE_TRIBUTES_KEY = "cr7_tributes_v1";
  const STORAGE_CHEERS_KEY = "cr7_cheers_v1";

  /* ==========================================================================
     UTILITIES
     ========================================================================== */

  let toastTimer = null;
  const toastEl = document.getElementById("toast");

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3000);
  }

  function safeReadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function safeWriteStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota or private mode errors gracefully
    }
  }

  /* ==========================================================================
     1. NAVIGATION, MOBILE DRAWER & SCROLL TRACKING
     ========================================================================== */

  const topbar = document.getElementById("topbar");
  const progressBar = document.getElementById("scroll-progress-bar");
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("primary-nav");
  const navLinks = document.querySelectorAll(".nav a[data-section]");
  const railDots = document.querySelectorAll(".rail-dot");
  const railCount = document.getElementById("rail-count");
  const heroIndexLabel = document.getElementById("hero-index-label");
  const trackedSections = document.querySelectorAll("section[data-index]");

  function setMenuOpen(isOpen) {
    if (!nav || !toggle) return;
    nav.classList.toggle("open", isOpen);
    document.body.classList.toggle("nav-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    const icon = toggle.querySelector(".menu-icon");
    if (icon) icon.textContent = isOpen ? "✕" : "☰";
  }

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      setMenuOpen(!nav.classList.contains("open"));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("click", (event) => {
      if (nav.classList.contains("open") && !nav.contains(event.target) && !toggle.contains(event.target)) {
        setMenuOpen(false);
      }
    });
  }

  function updateScrollUI() {
    const scrollY = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollY / maxScroll) * 100)) : 0;

    if (topbar) topbar.classList.toggle("is-scrolled", scrollY > 36);
    if (progressBar) progressBar.style.width = `${pct.toFixed(2)}%`;
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  if ("IntersectionObserver" in window && trackedSections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          const idx = entry.target.dataset.index || "01";
          const label = `${idx} / 06`;

          if (railCount) railCount.textContent = label;
          if (heroIndexLabel && id === "home") heroIndexLabel.textContent = "01 / 06";

          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.dataset.section === id);
          });

          railDots.forEach((dot) => {
            dot.classList.toggle("is-active", dot.dataset.rail === id);
          });
        });
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0.01 }
    );

    trackedSections.forEach((sec) => sectionObserver.observe(sec));
  }

  /* ==========================================================================
     2. HERO PARALLAX & INTERACTIVE SIUUU CHEER COUNTER
     ========================================================================== */

  const heroSection = document.getElementById("home");
  const heroVisual = document.getElementById("hero-visual");
  const siuuuBtn = document.getElementById("siuuu-btn");
  const siuuuCountEl = document.getElementById("siuuu-count");

  if (!prefersReducedMotion && heroSection && heroVisual) {
    heroSection.addEventListener("mousemove", (event) => {
      const rect = heroSection.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      heroVisual.style.transform = `translate3d(${(x * -18).toFixed(1)}px, ${(y * -14).toFixed(1)}px, 0)`;
    });

    heroSection.addEventListener("mouseleave", () => {
      heroVisual.style.transform = "translate3d(0, 0, 0)";
    });
  }

  let cheersCount = Number(safeReadStorage(STORAGE_CHEERS_KEY, 7007)) || 7007;

  function renderCheers() {
    if (siuuuCountEl) {
      siuuuCountEl.textContent = `${cheersCount.toLocaleString()} CHEERS`;
    }
  }

  renderCheers();

  if (siuuuBtn) {
    siuuuBtn.addEventListener("click", () => {
      cheersCount += 1;
      safeWriteStorage(STORAGE_CHEERS_KEY, cheersCount);
      renderCheers();
      siuuuBtn.classList.remove("is-popping");
      void siuuuBtn.offsetWidth;
      siuuuBtn.classList.add("is-popping");
      showToast(`SIUUU! Fan cheer #${cheersCount.toLocaleString()} logged.`);
    });
  }

  /* ==========================================================================
     3. INTERACTIVE JOURNEY TIMELINE
     ========================================================================== */

  const timelinePills = document.querySelectorAll(".timeline-pill");
  const tlYear = document.getElementById("tl-year");
  const tlLocation = document.getElementById("tl-location");
  const tlHeading = document.getElementById("tl-heading");
  const tlDesc = document.getElementById("tl-desc");
  const cardChapter = document.getElementById("card-chapter-label");
  const cardRoute = document.getElementById("card-route");
  const cardMantra = document.getElementById("card-mantra");
  const cardCoords = document.getElementById("card-coords");

  function setMultilineText(el, text) {
    if (!el) return;
    el.textContent = "";
    text.split("\n").forEach((line, i) => {
      if (i > 0) el.appendChild(document.createElement("br"));
      el.appendChild(document.createTextNode(line));
    });
  }

  function selectTimelineStep(key) {
    const step = TIMELINE_DATA[key];
    if (!step) return;

    timelinePills.forEach((btn) => {
      const active = btn.dataset.step === key;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    if (tlYear) tlYear.textContent = step.year;
    if (tlLocation) tlLocation.textContent = step.location;
    if (tlHeading) tlHeading.textContent = step.heading;
    if (tlDesc) tlDesc.textContent = step.desc;
    if (cardChapter) cardChapter.textContent = step.chapter;
    if (cardRoute) cardRoute.textContent = step.route;
    setMultilineText(cardMantra, step.mantra);
    setMultilineText(cardCoords, step.coords);
  }

  timelinePills.forEach((btn) => {
    btn.addEventListener("click", () => selectTimelineStep(btn.dataset.step));
  });

  /* ==========================================================================
     4. ANIMATED LEGACY COUNTERS & CAREER ERA EXPLORER
     ========================================================================== */

  const counterEls = document.querySelectorAll(".counter");

  function animateCounter(el) {
    const target = Number(el.dataset.target);
    const suffix = el.dataset.suffix || "";
    if (!Number.isFinite(target)) return;

    if (prefersReducedMotion) {
      el.innerHTML = `${target}<span>${suffix}</span>`;
      return;
    }

    const duration = 1100;
    const startTime = performance.now();

    function frame(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.max(1, Math.round(target * eased));
      el.innerHTML = `${current}<span>${suffix}</span>`;
      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        el.innerHTML = `${target}<span>${suffix}</span>`;
      }
    }

    requestAnimationFrame(frame);
  }

  if ("IntersectionObserver" in window && counterEls.length) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    counterEls.forEach((el) => counterObserver.observe(el));
  }

  const eraTabs = document.querySelectorAll(".era-tab");
  const eraPeriod = document.getElementById("era-period");
  const eraTitle = document.getElementById("era-title");
  const eraSummary = document.getElementById("era-summary");
  const eraHonors = document.getElementById("era-honors");
  const eraGoals = document.getElementById("era-goals");
  const eraApps = document.getElementById("era-apps");
  const eraRatio = document.getElementById("era-ratio");
  const eraTrophies = document.getElementById("era-trophies");
  const barGoals = document.getElementById("bar-goals");
  const barApps = document.getElementById("bar-apps");
  const barRatio = document.getElementById("bar-ratio");
  const barTrophies = document.getElementById("bar-trophies");

  function selectEra(key) {
    const era = ERA_DATA[key];
    if (!era) return;

    eraTabs.forEach((tab) => {
      const active = tab.dataset.era === key;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    if (eraPeriod) eraPeriod.textContent = era.period;
    if (eraTitle) eraTitle.textContent = era.title;
    if (eraSummary) eraSummary.textContent = era.summary;

    if (eraHonors) {
      eraHonors.textContent = "";
      era.honors.forEach((item) => {
        const span = document.createElement("span");
        span.textContent = item;
        eraHonors.appendChild(span);
      });
    }

    if (eraGoals) eraGoals.textContent = era.goals;
    if (eraApps) eraApps.textContent = era.apps;
    if (eraRatio) eraRatio.textContent = era.ratio;
    if (eraTrophies) eraTrophies.textContent = era.trophies;

    if (barGoals) barGoals.style.width = `${era.bars.goals}%`;
    if (barApps) barApps.style.width = `${era.bars.apps}%`;
    if (barRatio) barRatio.style.width = `${era.bars.ratio}%`;
    if (barTrophies) barTrophies.style.width = `${era.bars.trophies}%`;
  }

  eraTabs.forEach((tab) => {
    tab.addEventListener("click", () => selectEra(tab.dataset.era));
  });

  /* ==========================================================================
     5. INTERACTIVE MINDSET PILLARS
     ========================================================================== */

  const principleBtns = document.querySelectorAll(".principle-btn");
  const mindsetStamp = document.getElementById("mindset-stamp");
  const mindsetQuote = document.getElementById("mindset-quote");
  const mindsetTag = document.getElementById("mindset-tag");
  const mindsetRitual = document.getElementById("mindset-ritual");

  function selectPillar(key) {
    const pillar = MINDSET_DATA[key];
    if (!pillar) return;

    principleBtns.forEach((btn) => {
      const active = btn.dataset.pillar === key;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    setMultilineText(mindsetStamp, pillar.stamp);
    if (mindsetQuote) mindsetQuote.textContent = pillar.quote;
    if (mindsetTag) mindsetTag.textContent = pillar.tag;
    if (mindsetRitual) mindsetRitual.textContent = pillar.ritual;
  }

  principleBtns.forEach((btn) => {
    btn.addEventListener("click", () => selectPillar(btn.dataset.pillar));
  });

  /* ==========================================================================
     6. MOMENTS FILTERING & ACCESSIBLE DOSSIER MODAL
     ========================================================================== */

  const filterChips = document.querySelectorAll(".filter-chip");
  const momentCards = document.querySelectorAll(".moment[data-moment]");
  const modal = document.getElementById("moment-modal");
  const modalClose = document.getElementById("modal-close");
  const modalKicker = document.getElementById("modal-kicker");
  const modalLocation = document.getElementById("modal-location");
  const modalTitle = document.getElementById("modal-title");
  const modalStory = document.getElementById("modal-story");
  const modalStats = document.getElementById("modal-stats");
  const modalQuote = document.getElementById("modal-quote");
  const modalPrev = document.getElementById("modal-prev");
  const modalNext = document.getElementById("modal-next");

  let activeMomentIdx = 0;
  let lastFocusedTrigger = null;

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const filter = chip.dataset.filter;
      filterChips.forEach((c) => c.classList.toggle("is-active", c === chip));

      momentCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.hidden = !match;
      });
    });
  });

  function renderMomentModal(index) {
    const total = MOMENTS_DATA.length;
    activeMomentIdx = ((index % total) + total) % total;
    const data = MOMENTS_DATA[activeMomentIdx];

    if (modalKicker) modalKicker.textContent = data.kicker;
    if (modalLocation) modalLocation.textContent = data.location;
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalStory) modalStory.textContent = data.story;
    if (modalQuote) modalQuote.textContent = `“${data.quote}”`;

    if (modalStats) {
      modalStats.textContent = "";
      data.stats.forEach((item) => {
        const box = document.createElement("div");
        box.className = "modal-stat-item";
        const val = document.createElement("strong");
        val.textContent = item.value;
        const lbl = document.createElement("span");
        lbl.textContent = item.label;
        box.append(val, lbl);
        modalStats.appendChild(box);
      });
    }
  }

  function openMomentModal(momentId, triggerEl) {
    const idx = MOMENTS_DATA.findIndex((m) => m.id === momentId);
    if (idx === -1 || !modal) return;
    lastFocusedTrigger = triggerEl || document.activeElement;
    renderMomentModal(idx);
    modal.hidden = false;
    document.body.classList.add("modal-open");
    if (modalClose) modalClose.focus();
  }

  function closeMomentModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  momentCards.forEach((card) => {
    card.addEventListener("click", () => openMomentModal(card.dataset.moment, card));
  });

  if (modalClose) modalClose.addEventListener("click", closeMomentModal);
  if (modalPrev) modalPrev.addEventListener("click", () => renderMomentModal(activeMomentIdx - 1));
  if (modalNext) modalNext.addEventListener("click", () => renderMomentModal(activeMomentIdx + 1));

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeMomentModal();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (modal && !modal.hidden) closeMomentModal();
      if (nav && nav.classList.contains("open")) setMenuOpen(false);
    }

    if (modal && !modal.hidden) {
      if (event.key === "ArrowLeft") renderMomentModal(activeMomentIdx - 1);
      if (event.key === "ArrowRight") renderMomentModal(activeMomentIdx + 1);
    }
  });

  /* ==========================================================================
     7. INTERACTIVE FAN TRIBUTE WALL & ERA POLL (LOCALSTORAGE)
     ========================================================================== */

  const tributeForm = document.getElementById("tribute-form");
  const fanNameInput = document.getElementById("fan-name");
  const fanCityInput = document.getElementById("fan-city");
  const fanNoteInput = document.getElementById("fan-note");
  const charCounter = document.getElementById("char-counter");
  const formError = document.getElementById("form-error");
  const pollBarsEl = document.getElementById("poll-bars");
  const totalVotesLabel = document.getElementById("total-votes-label");
  const tributeFeedEl = document.getElementById("tribute-feed");
  const filterMineBtn = document.getElementById("filter-mine-btn");

  let showMineOnly = false;
  let userTributes = safeReadStorage(STORAGE_TRIBUTES_KEY, []);
  if (!Array.isArray(userTributes)) userTributes = [];

  function getAllTributes() {
    return [...userTributes, ...INITIAL_TRIBUTES];
  }

  function renderPoll() {
    if (!pollBarsEl || !totalVotesLabel) return;
    const all = getAllTributes();
    const total = all.length;
    totalVotesLabel.textContent = `${total} ${total === 1 ? "TRIBUTE" : "TRIBUTES"}`;

    const counts = {};
    ERAS_LIST.forEach((era) => {
      counts[era] = 0;
    });
    all.forEach((item) => {
      if (counts[item.era] !== undefined) counts[item.era] += 1;
    });

    pollBarsEl.textContent = "";
    ERAS_LIST.forEach((era) => {
      const pct = total > 0 ? Math.round((counts[era] / total) * 100) : 0;

      const wrap = document.createElement("div");
      const head = document.createElement("div");
      head.className = "poll-item-head";

      const nameSpan = document.createElement("span");
      nameSpan.textContent = era;
      const pctStrong = document.createElement("strong");
      pctStrong.textContent = `${pct}%`;
      head.append(nameSpan, pctStrong);

      const track = document.createElement("div");
      track.className = "poll-track";
      const fill = document.createElement("div");
      fill.className = "poll-fill";
      fill.style.width = `${pct}%`;
      track.appendChild(fill);

      wrap.append(head, track);
      pollBarsEl.appendChild(wrap);
    });
  }

  function renderTributeFeed() {
    if (!tributeFeedEl) return;
    const items = showMineOnly ? userTributes : getAllTributes();
    tributeFeedEl.textContent = "";

    if (items.length === 0) {
      const empty = document.createElement("div");
      empty.className = "tribute-card";
      const p = document.createElement("p");
      p.className = "tribute-note";
      p.textContent = "You haven't signed the wall yet. Add your CR7 standard on the left!";
      empty.appendChild(p);
      tributeFeedEl.appendChild(empty);
      return;
    }

    items.forEach((entry) => {
      const card = document.createElement("article");
      card.className = `tribute-card${entry.isUser ? " is-user" : ""}`;

      const top = document.createElement("div");
      top.className = "tribute-card-top";

      const author = document.createElement("div");
      author.className = "tribute-author";
      author.textContent = entry.name;
      if (entry.city) {
        const citySpan = document.createElement("span");
        citySpan.textContent = `· ${entry.city}`;
        author.appendChild(citySpan);
      }

      const badge = document.createElement("span");
      badge.className = "tribute-badge";
      badge.textContent = entry.era;
      top.append(author, badge);

      const note = document.createElement("p");
      note.className = "tribute-note";
      note.textContent = entry.note;

      const foot = document.createElement("div");
      foot.className = "tribute-card-foot";

      const dateSpan = document.createElement("span");
      dateSpan.textContent = entry.isUser ? `Your Entry · ${entry.date}` : entry.date;
      foot.appendChild(dateSpan);

      if (entry.isUser) {
        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "tribute-delete";
        delBtn.textContent = "Remove";
        delBtn.addEventListener("click", () => {
          userTributes = userTributes.filter((t) => t.id !== entry.id);
          safeWriteStorage(STORAGE_TRIBUTES_KEY, userTributes);
          renderPoll();
          renderTributeFeed();
          showToast("Tribute removed from your local wall.");
        });
        foot.appendChild(delBtn);
      }

      card.append(top, note, foot);
      tributeFeedEl.appendChild(card);
    });
  }

  if (fanNoteInput && charCounter) {
    fanNoteInput.addEventListener("input", () => {
      charCounter.textContent = `${fanNoteInput.value.length} / 140`;
      if (formError && fanNoteInput.value.trim().length >= 6) {
        formError.textContent = "";
      }
    });
  }

  if (filterMineBtn) {
    filterMineBtn.addEventListener("click", () => {
      showMineOnly = !showMineOnly;
      filterMineBtn.textContent = showMineOnly ? "MY TRIBUTES ONLY" : "SHOW ALL";
      renderTributeFeed();
    });
  }

  if (tributeForm) {
    tributeForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const noteText = (fanNoteInput?.value || "").trim();

      if (noteText.length < 6) {
        if (formError) formError.textContent = "Please write at least 6 characters for your tribute.";
        if (fanNoteInput) fanNoteInput.focus();
        return;
      }

      const selectedEra = tributeForm.querySelector('input[name="era"]:checked')?.value || ERAS_LIST[0];
      const nameVal = (fanNameInput?.value || "").trim() || "CR7 Fan";
      const cityVal = (fanCityInput?.value || "").trim();

      const newEntry = {
        id: `user-${Date.now()}`,
        name: nameVal,
        city: cityVal,
        era: selectedEra,
        note: noteText,
        date: new Date().toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }),
        isUser: true
      };

      userTributes.unshift(newEntry);
      safeWriteStorage(STORAGE_TRIBUTES_KEY, userTributes);

      if (formError) formError.textContent = "";
      tributeForm.reset();
      if (charCounter) charCounter.textContent = "0 / 140";

      showMineOnly = false;
      if (filterMineBtn) filterMineBtn.textContent = "SHOW ALL";

      renderPoll();
      renderTributeFeed();
      showToast("Your CR7 tribute has been added to the wall!");
    });
  }

  renderPoll();
  renderTributeFeed();

  /* ==========================================================================
     8. SCROLL REVEAL OBSERVER
     ========================================================================== */

  const revealTargets = document.querySelectorAll(
    ".story-copy, .story-card, .stat, .era-explorer, .mindset-image, .mindset-copy, .moment, .tribute-compose, .tribute-board"
  );

  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    revealTargets.forEach((item) => {
      item.classList.add("reveal");
      revealObserver.observe(item);
    });
  }
})();
