/* ==========================================================================
   Saksham Portfolio — Interactive Lab, Previewers, Calculators & Recruiter UX
   ========================================================================== */

(function () {
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2400);
  }

  // 1. Scroll Reveal Animations
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length) {
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => revealObserver.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }
  }

  // 2. Hero Animated Counter (0 -> 12K)
  const countUpEls = document.querySelectorAll('[data-countup]');
  countUpEls.forEach((el) => {
    const target = Number(el.dataset.countup || 0);
    const suffix = el.dataset.suffix || '';
    if (!target) return;

    const duration = 900;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(target * eased);
      el.textContent = `${value}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }

    requestAnimationFrame(tick);
  });

  // 3. Copy-to-clipboard buttons
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      const label = btn.getAttribute('data-label') || 'Copied!';
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(label);
      } catch {
        showToast(value);
      }
    });
  });

  // 4. Interactive Hero Growth Curve Nodes
  const chartNodes = document.querySelectorAll('.chart-node');
  const stageMonth = document.getElementById('stageMonth');
  const stageStat = document.getElementById('stageStat');
  const stageDetail = document.getElementById('stageDetail');

  chartNodes.forEach((node) => {
    node.addEventListener('click', () => {
      chartNodes.forEach((n) => n.classList.remove('active'));
      node.classList.add('active');
      if (stageMonth) stageMonth.textContent = node.dataset.month || '';
      if (stageStat) stageStat.textContent = node.dataset.stat || '';
      if (stageDetail) stageDetail.textContent = node.dataset.detail || '';
    });
  });

  // 5. Marketing Workbench Tabs (with URL hash support)
  const tabs = document.querySelectorAll('.wb-tab');
  const panels = document.querySelectorAll('.wb-panel');

  function activateWorkbenchTab(target) {
    if (!target) return;
    const matchingTab = Array.from(tabs).find((t) => t.dataset.tab === target);
    if (!matchingTab) return;

    tabs.forEach((t) => {
      const isMatch = t.dataset.tab === target;
      t.classList.toggle('active', isMatch);
      t.setAttribute('aria-selected', String(isMatch));
    });

    panels.forEach((panel) => {
      const match = panel.id === `panel-${target}`;
      panel.hidden = !match;
      panel.classList.toggle('active', match);
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activateWorkbenchTab(tab.dataset.tab);
    });
  });

  if (tabs.length && window.location.hash) {
    const hashTarget = window.location.hash.replace('#', '');
    activateWorkbenchTab(hashTarget);
  }

  // 6. Paid Ads Funnel Stage Switcher
  const funnelData = {
    tof: {
      title: 'Top of Funnel (TOF) — Reach & Discovery',
      platform: 'Meta Business Suite · IG & FB',
      objective: 'Brand Visibility & Problem Awareness',
      creative: 'High-contrast Canva Carousels & Short Promo Visuals',
      opt: 'Creative hook testing, CTR monitoring, and audience signal building',
      summary:
        'Introduces the brand to cold audiences using clear value propositions, feeding engaged viewers into retargeting pools.'
    },
    mof: {
      title: 'Middle of Funnel (MOF) — Consideration & Traffic',
      platform: 'Meta Ads + Google Search Ads',
      objective: 'Qualified Website Visits & Social Proof Engagement',
      creative: 'Benefit-led Ad Copy, Testimonial Graphics & Solution Comparisons',
      opt: 'Keyword intent alignment, landing page bounce monitoring in Google Analytics',
      summary:
        'Captures active searchers on Google Ads while nurturing social engagers with deeper product and service clarity.'
    },
    bof: {
      title: 'Bottom of Funnel (BOF) — Lead Capture & Conversion',
      platform: 'Meta Lead Forms & Google Ads Conversions',
      objective: 'Qualified Inquiries, Bookings & Email Signups',
      creative: 'Direct Offer Cards, Urgency CTAs & Friction-Free Lead Forms',
      opt: 'Cost-per-lead tracking, retargeting warm traffic, and weekly budget reallocation',
      summary:
        'Converts high-intent prospects through clear CTAs, supported by email follow-ups and weekly reporting.'
    }
  };

  const funnelBtns = document.querySelectorAll('.funnel-btn');
  funnelBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const stage = funnelData[btn.dataset.stage];
      if (!stage) return;
      funnelBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      document.getElementById('funnelTitle').textContent = stage.title;
      document.getElementById('funnelPlatform').textContent = stage.platform;
      document.getElementById('funnelObjective').textContent = stage.objective;
      document.getElementById('funnelCreative').textContent = stage.creative;
      document.getElementById('funnelOpt').textContent = stage.opt;
      document.getElementById('funnelSummary').textContent = stage.summary;
    });
  });

  // 7. Content Calendar Channel Filter
  const filterChips = document.querySelectorAll('.filter-chip');
  const calCards = document.querySelectorAll('.cal-card');

  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const channel = chip.dataset.channel;
      filterChips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');

      calCards.forEach((card) => {
        const show = channel === 'all' || card.dataset.channel === channel;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  // 8. Interactive 5-Slide Instagram Carousel Previewer
  const carouselSlides = [
    {
      tag: 'SLIDE 01 · SCROLL-STOPPING HOOK',
      title: 'How We Grew 0 → 12K Followers Organically in 8 Months',
      body: 'No boosted vanity posts. Just a repeatable content calendar, clear Canva visual hierarchy, and daily engagement loops.',
      footer: 'Swipe to inspect the 4-step framework →',
      theme: 'theme-coral'
    },
    {
      tag: 'SLIDE 02 · AUDIENCE PAIN POINT',
      title: 'Why Most Brand Pages Stall Under 1,000 Followers',
      body: 'Random posting without a content pillar ratio confuses algorithms and fails to give visitors a reason to hit Save or Follow.',
      footer: 'Pillar Audit · Canva Template System',
      theme: 'theme-ink'
    },
    {
      tag: 'SLIDE 03 · 40 / 25 / 20 / 15 CONTENT MIX',
      title: 'Value First, Direct Conversion Second',
      body: '40% educational carousels, 25% brand storytelling, 20% interactive polls/Q&As, and 15% promotional lead CTAs.',
      footer: 'Weekly Content Calendar · Meta Business Suite',
      theme: 'theme-teal'
    },
    {
      tag: 'SLIDE 04 · ANALYTICS FEEDBACK LOOP',
      title: 'Letting Meta Insights & GA4 Pick Winning Formats',
      body: 'Every Saturday, top-saving hooks are turned into repeatable series while low-retention topics are retired quickly.',
      footer: 'Weekly Optimization · Google Analytics',
      theme: 'theme-amber'
    },
    {
      tag: 'SLIDE 05 · CONVERSION CTA',
      title: 'Want This Execution Discipline on Your Marketing Team?',
      body: 'Save this framework or connect with Saksham for full-time Digital Marketing & Social Media roles.',
      footer: 'Ssaksham1235@gmail.com · Faridabad, HR',
      theme: 'theme-accent'
    }
  ];

  const igCanvas = document.getElementById('igCanvas');
  const igSlideBadge = document.getElementById('igSlideBadge');
  const igSlideTag = document.getElementById('igSlideTag');
  const igSlideTitle = document.getElementById('igSlideTitle');
  const igSlideBody = document.getElementById('igSlideBody');
  const igSlideFooter = document.getElementById('igSlideFooter');
  const igDots = document.querySelectorAll('.ig-dot');
  const igPrev = document.getElementById('igPrevBtn');
  const igNext = document.getElementById('igNextBtn');
  let currentSlide = 0;

  function renderCarouselSlide(index) {
    if (!igCanvas) return;
    currentSlide = (index + carouselSlides.length) % carouselSlides.length;
    const slide = carouselSlides[currentSlide];

    igCanvas.className = `ig-canvas ${slide.theme}`;
    if (igSlideBadge) igSlideBadge.textContent = `${currentSlide + 1} / ${carouselSlides.length}`;
    if (igSlideTag) igSlideTag.textContent = slide.tag;
    if (igSlideTitle) igSlideTitle.textContent = slide.title;
    if (igSlideBody) igSlideBody.textContent = slide.body;
    if (igSlideFooter) igSlideFooter.textContent = slide.footer;

    igDots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentSlide);
      dot.setAttribute('aria-current', i === currentSlide ? 'true' : 'false');
    });
  }

  if (igPrev) igPrev.addEventListener('click', () => renderCarouselSlide(currentSlide - 1));
  if (igNext) igNext.addEventListener('click', () => renderCarouselSlide(currentSlide + 1));
  igDots.forEach((dot, i) => {
    dot.addEventListener('click', () => renderCarouselSlide(i));
  });

  // 9. Live Meta Ad + Google Search SERP + A/B Hook Previewer
  const adScenarios = {
    hiring: {
      metaPrimary:
        'Hiring faster starts with reaching candidates where they already scroll. See how structured social branding attracts qualified applicants consistently.',
      metaHeadline: 'Build an Employer Brand Talent Trusts',
      metaSub: 'Social Strategy · Recruitment Campaigns',
      metaCta: 'Learn More',
      serpUrl: 'https://yourbrand.in › careers › digital-marketing',
      serpTitle: 'Employer Branding & Talent Campaigns | High-Intent Hiring Funnel',
      serpDesc:
        'Reach active & passive candidates with targeted Meta Ads, consistent social storytelling, and conversion-focused career landing pages.',
      ab: {
        weakCopy: '“We are hiring now. Apply today on our website.”',
        weakReason: 'Generic announcement without audience benefit, role clarity, or thumb-stopping hook—leads to low CTR.',
        strongCopy: '“Still spending weeks waiting on job portals? Here’s how targeted social campaigns attract pre-qualified talent in 7 days.”',
        strongReason: 'Calls out the core pain point in line 1, promises a specific outcome, and boosts click-through intent.'
      }
    },
    leadgen: {
      metaPrimary:
        'Looking for predictable local inquiries without wasting ad budget? Our full-funnel Meta & Google Ads setup targets ready-to-book customers.',
      metaHeadline: 'Get Qualified Leads Every Week',
      metaSub: 'Meta Lead Forms + Google Search Intent',
      metaCta: 'Book Call',
      serpUrl: 'https://clientbrand.in › consultation',
      serpTitle: 'Trusted Service Experts Near You | Book Your Free Discovery Call',
      serpDesc:
        'Compare transparent plans, view verified customer work, and schedule a callback in under 60 seconds.',
      ab: {
        weakCopy: '“Best digital services in town. Contact us for pricing.”',
        weakReason: 'Vague claim (“best”) builds zero trust and gives prospects no concrete reason to click.',
        strongCopy: '“3–5 high-intent inquiries a week start with one fix: stop boosting posts and build a 2-step Lead + Retargeting funnel.”',
        strongReason: 'Contrasts a common mistake with a clear, actionable mechanism that pre-qualifies serious buyers.'
      }
    },
    d2c: {
      metaPrimary:
        'Designed for everyday routines—upgrade your daily essentials with clean aesthetics and fast doorstep delivery across India.',
      metaHeadline: 'Consistent Brand Identity That Converts',
      metaSub: 'Canva Carousel Creatives · Instagram Shop',
      metaCta: 'Shop Now',
      serpUrl: 'https://d2cstore.in › collections › bestsellers',
      serpTitle: 'Everyday Bestsellers | Clean Design & Pan-India Delivery',
      serpDesc:
        'Explore customer-favorite essentials crafted for daily use. Shop trending drops with easy checkout and fast support.',
      ab: {
        weakCopy: '“New collection is live! Check out our products.”',
        weakReason: 'Product-centric announcement fails to highlight why the customer needs it right now.',
        strongCopy: '“Why 12,000+ followers saved our styling guide this season—swipe to see the 3-piece routine everyone asks about.”',
        strongReason: 'Uses social proof + curiosity gap to earn saves, shares, and warm retargeting traffic.'
      }
    }
  };

  let activeNiche = 'hiring';
  let activeAbVariant = 'strong';

  const nicheTabs = document.querySelectorAll('.niche-tab');
  const abBtns = document.querySelectorAll('.ab-btn');

  function renderAdPreview() {
    const data = adScenarios[activeNiche];
    if (!data) return;

    const metaPrimary = document.getElementById('metaPrimaryText');
    const metaHeadline = document.getElementById('metaHeadline');
    const metaSub = document.getElementById('metaSub');
    const metaCta = document.getElementById('metaCta');
    const serpUrl = document.getElementById('serpUrl');
    const serpTitle = document.getElementById('serpTitle');
    const serpDesc = document.getElementById('serpDesc');
    const abCopy = document.getElementById('abCopy');
    const abReason = document.getElementById('abReason');

    if (metaPrimary) metaPrimary.textContent = data.metaPrimary;
    if (metaHeadline) metaHeadline.textContent = data.metaHeadline;
    if (metaSub) metaSub.textContent = data.metaSub;
    if (metaCta) metaCta.textContent = data.metaCta;
    if (serpUrl) serpUrl.textContent = data.serpUrl;
    if (serpTitle) serpTitle.textContent = data.serpTitle;
    if (serpDesc) serpDesc.textContent = data.serpDesc;

    if (abCopy && abReason) {
      if (activeAbVariant === 'weak') {
        abCopy.textContent = data.ab.weakCopy;
        abReason.textContent = `Why it underperforms: ${data.ab.weakReason}`;
      } else {
        abCopy.textContent = data.ab.strongCopy;
        abReason.textContent = `Why Saksham’s hook wins: ${data.ab.strongReason}`;
      }
    }
  }

  nicheTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeNiche = tab.dataset.niche || 'hiring';
      nicheTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      renderAdPreview();
    });
  });

  abBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeAbVariant = btn.dataset.variant || 'strong';
      abBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderAdPreview();
    });
  });

  // 10. Interactive Paid Ads & Funnel ROI Simulator
  const budgetSlider = document.getElementById('calcBudget');
  const cpcSlider = document.getElementById('calcCpc');
  const ctrSlider = document.getElementById('calcCtr');
  const cvrSlider = document.getElementById('calcCvr');

  function updateRoiCalculator() {
    if (!budgetSlider || !cpcSlider || !ctrSlider || !cvrSlider) return;

    const budget = Number(budgetSlider.value);
    const cpc = Number(cpcSlider.value);
    const ctr = Number(ctrSlider.value);
    const cvr = Number(cvrSlider.value);

    const clicks = Math.round(budget / cpc);
    const impressions = Math.round(clicks / (ctr / 100));
    const leads = Math.max(1, Math.round(clicks * (cvr / 100)));
    const cpl = Math.round(budget / leads);

    document.getElementById('valBudget').textContent = `₹${budget.toLocaleString('en-IN')}`;
    document.getElementById('valCpc').textContent = `₹${cpc}`;
    document.getElementById('valCtr').textContent = `${ctr.toFixed(1)}%`;
    document.getElementById('valCvr').textContent = `${cvr}%`;

    document.getElementById('outImpressions').textContent = impressions.toLocaleString('en-IN');
    document.getElementById('outClicks').textContent = clicks.toLocaleString('en-IN');
    document.getElementById('outLeads').textContent = leads.toLocaleString('en-IN');
    document.getElementById('outCpl').textContent = `₹${cpl.toLocaleString('en-IN')}`;

    const statusEl = document.getElementById('calcStatus');
    if (statusEl) {
      if (cvr < 5) {
        statusEl.textContent =
          'Diagnostic: Landing page CVR is low (<5%). Priority action: simplify lead form fields & tighten ad-to-page message match.';
      } else if (ctr < 1.3) {
        statusEl.textContent =
          'Diagnostic: CTR is soft (<1.3%). Priority action: refresh Canva creative hooks and test 2 new primary text angles in Meta Business Suite.';
      } else {
        statusEl.textContent =
          'Diagnostic: Balanced funnel metrics. Ready to split-test winning ad sets and scale budget steadily while tracking GA4 conversions.';
      }
    }
  }

  [budgetSlider, cpcSlider, ctrSlider, cvrSlider].forEach((slider) => {
    if (slider) slider.addEventListener('input', updateRoiCalculator);
  });
  updateRoiCalculator();

  // 11. Daily Execution Stack Tool Details
  const toolDetails = {
    canva:
      '<strong>Canva:</strong> Building reusable brand kits, multi-slide Instagram carousels, ad creatives, and promotional templates for fast, consistent turnaround across 3–5 monthly clients.',
    meta:
      '<strong>Meta Business Suite:</strong> Scheduling content calendars, managing Facebook & Instagram engagement, setting up Meta Ads campaigns, and tracking reach & audience insights.',
    ga:
      '<strong>Google Analytics:</strong> Measuring website traffic sources, evaluating campaign landing-page engagement, and compiling actionable client performance reports.',
    gads:
      '<strong>Google Ads:</strong> Structuring targeted search & traffic campaigns, monitoring clicks and keyword performance, and optimizing ad spend toward lead generation.'
  };

  const toolPills = document.querySelectorAll('.tool-pill');
  const toolDetailBar = document.getElementById('toolDetailBar');

  toolPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const key = pill.dataset.tool;
      toolPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      if (toolDetailBar && toolDetails[key]) {
        toolDetailBar.innerHTML = toolDetails[key];
      }
    });
  });

  // 12. Recruiter 30-Second Brief Modal + Print / PDF
  const briefModal = document.getElementById('briefModal');
  const openBriefBtns = [
    document.getElementById('recruiterBriefBtn'),
    document.getElementById('mobileBriefBtn')
  ];
  const closeBriefBtn = document.getElementById('closeBriefModal');

  function openBrief() {
    if (briefModal) briefModal.hidden = false;
  }

  function closeBrief() {
    if (briefModal) briefModal.hidden = true;
  }

  openBriefBtns.forEach((btn) => {
    if (btn) btn.addEventListener('click', openBrief);
  });

  if (closeBriefBtn) closeBriefBtn.addEventListener('click', closeBrief);
  if (briefModal) {
    briefModal.addEventListener('click', (e) => {
      if (e.target === briefModal) closeBrief();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeBrief();
  });

  [
    document.getElementById('printResumeBtn'),
    document.getElementById('mobilePrintBtn'),
    document.getElementById('modalPrintBtn')
  ].forEach((btn) => {
    if (btn) {
      btn.addEventListener('click', () => {
        closeBrief();
        window.print();
      });
    }
  });

  // 13. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const expanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.hidden = true;
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 14. Recruiter Quick-Connect Form
  const recruiterForm = document.getElementById('recruiterForm');
  const copyBriefMessageBtn = document.getElementById('copyBriefMessageBtn');

  function buildMessagePayload() {
    const company = document.getElementById('companyName').value.trim() || 'Our Team';
    const role = document.getElementById('roleTitle').value.trim() || 'Digital Marketing Executive';
    const note =
      document.getElementById('messageNote').value.trim() ||
      'Hi Saksham, we reviewed your portfolio and would like to connect regarding an opening.';
    return {
      subject: `Interview Opportunity: ${role} at ${company}`,
      body: `Company: ${company}\nRole: ${role}\n\n${note}`
    };
  }

  if (recruiterForm) {
    recruiterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const { subject, body } = buildMessagePayload();
      const mailto = `mailto:Ssaksham1235@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      showToast('Opening your email client...');
    });
  }

  if (copyBriefMessageBtn) {
    copyBriefMessageBtn.addEventListener('click', async () => {
      const { subject, body } = buildMessagePayload();
      const fullText = `${subject}\n\n${body}`;
      try {
        await navigator.clipboard.writeText(fullText);
        showToast('Inquiry message copied!');
      } catch {
        showToast('Ready to paste!');
      }
    });
  }

  // 15. Interactive Role-Fit Matcher (Skills & Overview)
  const roleMatcherData = {
    smm: {
      badge: '100% MATCH · SOCIAL MEDIA EXECUTIVE',
      title: 'Organic Community Growth & Daily Channel Ownership',
      summary:
        'Proven track record growing 12K organic followers in 8 months and managing social accounts + content calendars for 3–5 clients monthly alongside We Hire India operations.',
      chips: ['Social Media Marketing (SMM)', 'Content Calendars', 'Organic Growth', 'Audience Engagement', 'Canva', 'Meta Business Suite'],
      points: [
        'Plan and execute monthly social strategies with consistent posting cadence.',
        'Design carousels, reels covers, and brand posts rapidly in Canva.',
        'Track reach, saves, and engagement velocity inside Meta Business Suite.'
      ]
    },
    perf: {
      badge: '100% MATCH · PERFORMANCE MARKETING ASSOCIATE',
      title: 'Meta & Google Ads Execution with Analytics Tracking',
      summary:
        'Hands-on setup and optimization of Meta Ads (Facebook & Instagram) and Google Ads campaigns to drive qualified leads and website traffic, backed by GA4 & Meta reporting.',
      chips: ['Meta Ads (FB & IG)', 'Google Ads', 'Lead & Traffic Funnels', 'Google Analytics', 'Meta Business Suite', 'Reporting & Insights'],
      points: [
        'Structure TOF/MOF/BOF campaigns and split-test ad creatives & copy hooks.',
        'Monitor CPC, CTR, and landing page engagement in Google Analytics.',
        'Deliver clear weekly performance summaries with budget optimization steps.'
      ]
    },
    content: {
      badge: '100% MATCH · CONTENT & BRAND EXECUTIVE',
      title: 'Visual Brand Identity, Copywriting & Email Nurture',
      summary:
        'Combines Canva creative design, content planning, SEO fundamentals, and email marketing to build consistent brand recognition across touchpoints.',
      chips: ['Content Marketing', 'Brand Building', 'Creative Design (Canva)', 'SEO', 'Email Marketing', 'English & Hindi Copy'],
      points: [
        'Create cohesive posts, multi-slide carousels, and promotional campaign assets.',
        'Write high-intent hooks and bilingual (English + Hindi) audience messaging.',
        'Support organic search visibility and email campaigns to retain audience attention.'
      ]
    },
    generalist: {
      badge: '100% MATCH · DIGITAL MARKETING GENERALIST',
      title: 'End-to-End Multi-Channel Execution from Day One',
      summary:
        'Ideal for fast-moving teams seeking one executive who bridges organic social, Canva design, paid ads, SEO, email, and team coordination.',
      chips: ['SMM + Strategy', 'Meta & Google Ads', 'Canva Design', 'SEO & Email', 'Google Analytics', 'Cross-Team Coordination'],
      points: [
        'We Hire India (2024–2026) experience collaborating across internal teams.',
        'Agency-pace multitasking handling 3–5 concurrent freelance client accounts.',
        'Strong business grounding with a BBA from Maharshi Dayanand University (2023–2026).'
      ]
    }
  };

  const rolePills = document.querySelectorAll('.role-pill');
  rolePills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const data = roleMatcherData[pill.dataset.role];
      if (!data) return;
      rolePills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');

      const badge = document.getElementById('matcherBadge');
      const title = document.getElementById('matcherTitle');
      const summary = document.getElementById('matcherSummary');
      const chips = document.getElementById('matcherChips');
      const points = document.getElementById('matcherPoints');

      if (badge) badge.textContent = data.badge;
      if (title) title.textContent = data.title;
      if (summary) summary.textContent = data.summary;
      if (chips) chips.innerHTML = data.chips.map((c) => `<span>${c}</span>`).join('');
      if (points) points.innerHTML = data.points.map((pt) => `<li>${pt}</li>`).join('');
    });
  });

  // 16. Email Marketing Campaign Previewer
  const emailData = {
    welcome: {
      subject: 'Welcome! Here is your 3-step brand visibility checklist',
      preheader: 'Practical organic + paid wins you can apply this week.',
      heroTitle: 'Turn Social Views Into Consistent Inquiries',
      heroSub: 'Structured content calendars + clear CTAs built for busy teams.',
      body:
        'Hi there — thanks for connecting with us. Most brands post consistently yet struggle to convert attention into leads. Inside this short guide, we share our 3-part framework covering profile positioning, carousel hooks, and retargeting follow-ups.',
      cta: 'Download the Checklist →'
    },
    digest: {
      subject: 'This Week’s Growth Brief: What Drove 2x More Saves',
      preheader: 'Key takeaways from our latest content & Meta Ads experiments.',
      heroTitle: 'Weekly Digital Insights & Campaign Wins',
      heroSub: 'Curated from Meta Business Suite & Google Analytics reviews.',
      body:
        'Educational carousels outperformed single-image announcements again this week. By pairing a direct problem hook on Slide 1 with a clear takeaway on Slide 5, save rates climbed while retargeting audiences stayed warm for Meta Lead Ads.',
      cta: 'Read Full Breakdown →'
    },
    promo: {
      subject: 'Ready to scale your social presence before next quarter?',
      preheader: 'Book a quick 15-minute campaign audit slot.',
      heroTitle: 'Full-Funnel Growth Support for Your Brand',
      heroSub: 'Content Calendars • Canva Creatives • Meta & Google Ads',
      body:
        'Looking for consistent execution across social media, creatives, and lead generation? Let’s review your current channels and map out your next 30 days of organic content and targeted ad campaigns.',
      cta: 'Schedule 15-Min Call →'
    }
  };

  const emailBtns = document.querySelectorAll('.email-type-btn');
  emailBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = emailData[btn.dataset.email];
      if (!data) return;
      emailBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      document.getElementById('emailSubject').textContent = data.subject;
      document.getElementById('emailPreheader').textContent = data.preheader;
      document.getElementById('emailHeroTitle').textContent = data.heroTitle;
      document.getElementById('emailHeroSub').textContent = data.heroSub;
      document.getElementById('emailBodyCopy').textContent = data.body;
      document.getElementById('emailCtaBtn').textContent = data.cta;
    });
  });
})();
