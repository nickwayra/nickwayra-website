(function () {
  'use strict';

  // Optional form backend endpoint (e.g. Formspree / Kit / custom webhook).
  // When empty, the form runs in front-end confirmation mode matching the v4 mockup.
  var NEWSLETTER_ENDPOINT = '';
  // Public Stripe Payment Link URL for "Buy me a black coffee"
  var STRIPE_TIP_URL = 'https://buy.stripe.com/7sYdR85Sm9XxgNdfAxfQI00';
  // Paste your Stripe / Calendly booking links here when ready (falls back to email request until set)
  var TEARDOWN_BOOKING_URL = '';
  var BLUEPRINT_BOOKING_URL = '';

  var TOPICS = [
    // Tech column (left, 0..7)
    'AGI / Superintelligence',
    'Agent Swarms',
    'Robotics & Drones',
    'Biotech & BCIs',
    'Surveillance & Digital Identity',
    'Cybersecurity',
    'VR, AR & Synthetic Worlds',
    'Autonomous Weapons',
    // Humanity column (right, 8..15)
    'Philosophy',
    'Psychology & Cognition',
    'Human Performance',
    'Politics & Power',
    'Media & Communication',
    'Economics',
    'Art & Design',
    'Architecture'
  ];

  var Q120 = [
    // 1. AGI / Superintelligence (15)
    "If a thousand smaller AI bots team up and become smarter than any human, who is actually in charge?",
    "If we put super-smart AI inside physical robots and drones, how do we stop a real-life Terminator scenario?",
    "If a super-smart AI can design new viruses or edit DNA in a weekend, how do we stop an engineered pandemic?",
    "If a super-smart AI can read every text, camera feed, and bank record at once, is it even possible to keep a secret?",
    "If an AI becomes smarter than every human hacker combined, could it break into any bank or power grid in seconds?",
    "If an AI builds a virtual world that feels and tastes completely real, why would anyone stay in the real world?",
    "If a super-smart AI decides a surprise attack is the fastest way to win, how do we stop it from starting World War III?",
    "If a super-smart AI claims to solve the meaning of life—or disproves our deepest beliefs—would people actually listen?",
    "What happens to human self-worth when a machine is effortlessly better than you at every skill, hobby, and job?",
    "Once AI is smarter than every doctor and coach, will humans become healthier than ever, or completely lazy?",
    "If an AI could run a country with zero corruption and booming wealth, would voters gladly trade away democracy?",
    "When AI can generate endless movies and music tailored to addict your brain, will anyone watch human-made media?",
    "When AI can do almost every job faster and cheaper than people, how do regular families pay rent and buy groceries?",
    "If an AI can paint, compose, and design better than any human in seconds, why would anyone still pay a human artist?",
    "If super-smart AI designs our future cities from scratch, will they feel like paradises or sterile human storage?",
    // 2. Agent Swarms (14)
    "What happens when thousands of cheap drones coordinate like a flock of birds to search a city—or attack a target?",
    "If doctors put microscopic smart bots in your blood to fight disease, how do we make sure they don't go rogue?",
    "How do you stay private when thousands of delivery bots, cameras, and phones are constantly sharing notes on where you go?",
    "How can a bank or hospital protect its system when thousands of AI hacker bots attack from every angle at once?",
    "When you log into a virtual game or social app, how will you know if you're talking to real people or a swarm of bots?",
    "If a swarm of 500 killer drones wipes out a target on its own, who goes to jail if they hit civilians?",
    "If a million simple AI bots act together like one giant brain, does that swarm count as a living being?",
    "If you have 20 AI assistants pinging you for approvals all day, does that save you time or fry your brain?",
    "When one regular person can manage an army of 100 AI workers, what does \"working hard\" even look like?",
    "How do we stop political campaigns from using bot swarms to fake massive grassroots support and drown out real voters?",
    "How can you tell what's actually trending when swarms of AI accounts can manufacture a viral movement overnight?",
    "If a three-person startup can use AI swarms to do the work of a 500-person company, what happens to entry-level jobs?",
    "If a thousand AI bots collaborate to make a movie or video game, who actually gets the creative credit?",
    "What would cities look like if swarms of tiny repair robots were constantly fixing potholes, pipes, and skyscrapers overnight?",
    // 3. Robotics & Drones (13)
    "When brain-controlled robotic arms become stronger than natural human arms, will healthy people start replacing their own limbs?",
    "When delivery drones and police robots are constantly scanning every street, does privacy in public disappear?",
    "What happens when a hacker doesn't just steal your credit card, but hijacks the humanoid robot inside your house?",
    "If you can pilot a physical robot across the globe using a VR headset, will anyone still travel for business?",
    "Is there any real moral difference between a physical robot pulling a trigger and a drone operator pressing a button miles away?",
    "Why do people feel bad when someone kicks a lifelike robot dog, even though we know it feels zero pain?",
    "If lonely people start relying on lifelike companion robots for affection, does that help them or isolate them more?",
    "As robots take over heavy lifting and dangerous labor, will humans get physically weaker or free up time to stay fit?",
    "Who owns the airspace right above your backyard when Amazon, police, and neighbors all want to fly drones there?",
    "How does breaking news change when autonomous drones can livestream from warzones and disasters where no human reporter can go?",
    "If robots and drones handle all the farming, shipping, and factory work, who will have jobs to buy the stuff they make?",
    "Should home robots look like friendly appliances, or like realistic humans that might creep people out?",
    "How will we redesign homes, sidewalks, and apartments once they need charging docks and landing pads for robots and drones?",
    // 4. Biotech & BCIs (12)
    "When brain chips and smartwatches can read your stress and focus in real time, how do we protect your private thoughts?",
    "If someone hacks your brain implant or pacemaker, should that be treated as a tech crime or a physical assault?",
    "If a brain chip can beam sights, sounds, and feelings straight into your mind, why would anyone leave a virtual world?",
    "If soldiers use brain implants to erase fear and react faster in combat, are they still fully responsible for their actions?",
    "If a brain chip edits your mood and boosts your memory, at what point do you stop being \"you\"?",
    "If you could delete a painful breakup or turn off anxiety with a neural switch, would you lose what makes you resilient?",
    "When athletes and students can buy genetic or brain upgrades, how do we keep sports and school fair?",
    "What happens to society if the rich can afford brain and genetic upgrades that turn them into a literal superhuman class?",
    "How will relationships change if we can send raw feelings and memories straight from one brain to another without words?",
    "Should companies be allowed to require brain focus implants or genetic tests before hiring you for a high-paying job?",
    "If artists can project images straight from their imagination onto a screen via a brain chip, does technical skill still matter?",
    "How would homes and offices change if buildings could read your brainwaves and automatically adjust lighting and music to calm you down?",
    // 5. Surveillance & Digital Identity (11)
    "How do we prove we are real humans online without handing over fingerprints or eye scans that hackers could steal forever?",
    "In virtual worlds where you can wear any avatar and fake your voice, how do we stop harassment without killing anonymity?",
    "When facial recognition and phone tracking can find anyone on Earth, does every smartphone turn into a homing beacon?",
    "How does knowing you are constantly being filmed, tracked, and scored quietly change the way you act in public?",
    "What happens to kids growing up knowing every embarrassing mistake they make will be saved and searchable online forever?",
    "Does tracking every heartbeat, step, and hour of sleep actually make us healthier, or just anxious and obsessed with numbers?",
    "Once a government builds a total surveillance network \"for public safety,\" can citizens ever vote it away?",
    "When algorithms feed you news based on your private data, how do you know you aren't trapped in a custom-built bubble?",
    "Should airlines, stores, and insurers be allowed to charge you higher prices just because your data shows you're desperate?",
    "Will anti-surveillance fashion—like makeup and clothes designed to blind facial recognition cameras—become everyday streetwear?",
    "Can we still design public parks and plazas that feel private when every streetlight and doorway has a smart camera?",
    // 6. Cybersecurity (10)
    "What happens if a hacker breaks into your AR glasses and makes a fake obstacle appear while you're driving?",
    "What is scarier: a killer drone that makes a mistake on its own, or one that gets hacked by an enemy mid-flight?",
    "In a world where any video, voice, or photo can be faked by hackers, how do we agree on what is actually true?",
    "Why do smart people still fall for phishing texts and scams, and how do hackers use basic human panic against us?",
    "When every app needs constant passwords, face scans, and security codes, how do we stay safe without wasting half our day?",
    "If a foreign country hacks our power grid or hospitals without firing a single bullet, is that an act of war?",
    "How can news outlets prove that a leaked video or war clip is real when deepfakes look identical to real footage?",
    "How much higher are our everyday prices because companies have to pass the massive cost of ransomware and fraud onto customers?",
    "Why are the safest, most secure apps usually the ugliest and hardest to use—and can good design fix that?",
    "As smart locks, elevators, and city grids rely on the internet, how do we make sure buildings still work safely during a cyberattack?",
    // 7. VR, AR & Synthetic Worlds (9)
    "When military drone pilots fight using screens and controllers that feel like Call of Duty, does it make pulling the trigger too easy?",
    "If you spend most of your life, friendships, and achievements inside a virtual world, is that life any less \"real\"?",
    "What happens to our social skills when we can mute, block, or filter out every annoying person we meet in AR?",
    "Can practicing high-stakes surgery, sports, or public speaking in hyper-realistic VR truly prepare you for the real pressure?",
    "When millions of people work and hang out inside virtual worlds owned by tech companies, who makes the laws—the government or the CEO?",
    "How will movies and sports change when you don't just watch from the couch, but step onto the field or into the scene?",
    "Why are people willing to spend thousands of real dollars on digital sneakers and virtual land that don't physically exist?",
    "When virtual designers don't have to worry about gravity, weather, or budgets, what makes a digital space actually feel good to be in?",
    "If people can work, shop, and hang out in stunning virtual spaces from their bedrooms, what happens to empty downtown offices and malls?",
    // 8. Autonomous Weapons (8)
    "Is there any honor left in war if one country risks human soldiers while the other only risks replaceable machines?",
    "In the chaos of battle, will a human commander actually question an AI's target recommendation, or just blindly hit \"approve\"?",
    "When AI fights faster than the human brain can react, is keeping a \"human in charge\" a real safety net or just an illusion?",
    "If machines can fight wars without sending home flag-draped coffins, will politicians be way more willing to start conflicts?",
    "How does calling the exact same killer drone a \"defensive shield\" instead of an \"automated weapon\" change how the public feels about it?",
    "What happens to global safety when cheap, $500 autonomous drones give small groups the firepower that used to require an entire air force?",
    "Is it ethical to use smooth, video-game-style UI design to make launching a lethal missile feel effortless?",
    "Will future cities, stadiums, and embassies have to be built with anti-drone nets, bunkers, and shielded roofs?",
    // 9. Philosophy (7)
    "If our brains make most decisions subconsciously before we even realize it, do we actually have free will?",
    "At what point does optimizing every hour of your day stop making you happier and start turning you into a robot?",
    "Are you really free if you have legal rights on paper, but tech algorithms quietly steer what you buy, read, and vote for?",
    "Do we discover who we are through facts, or invent ourselves by the stories we post and tell about our lives?",
    "Can an economy built on endless growth ever make people feel satisfied, or does it guarantee we always feel like we need more?",
    "Does something need to be useful to matter, or is \"useless\" beauty what makes life worth living?",
    "How much do the rooms, neighborhoods, and skylines we grow up in quietly shape how big we dare to dream?",
    // 10. Psychology & Cognition (6)
    "Should a good habit or productivity system make work feel easy, or push us through tough mental struggle so we get stronger?",
    "Why do smart, logical people ignore hard facts the moment those facts threaten their political team?",
    "Why can a catchy, emotional headline rewrite what people remember, even if they saw the real event with their own eyes?",
    "Why do people keep making bad money moves—like panic-selling stocks or chasing hype—even when they know the math?",
    "When does adding a \"speed bump\" to an app protect people from bad impulse buys, and when is it just annoying?",
    "Why do high ceilings, natural sunlight, and parks instantly lower our stress compared to windowless concrete blocks?",
    // 11. Human Performance (5)
    "Should governments spend more money helping struggling communities catch up, or funding the top 1% of geniuses who invent breakthroughs?",
    "Can the negative story you tell yourself about your own limits hold you back more than your actual weaknesses?",
    "Why do tools that make us individually faster and more productive often leave the whole workforce feeling more burned out?",
    "Can a fitness or productivity app built for your most motivated days still help you when you're exhausted and ready to quit?",
    "How would offices, gyms, and homes look different if they were built around natural human energy instead of rigid 9-to-5 schedules?",
    // 12. Politics & Power (4)
    "Who has more real power today: the politicians who write the laws, or the media platforms that decide what millions of people care about?",
    "Can a democracy stay healthy when billionaires and mega-corporations can buy enough influence to rewrite the rules in their favor?",
    "Where is the line between public art that builds genuine community pride and art that acts as government propaganda?",
    "How do massive courthouses, monuments, and gated cities silently tell regular people who holds power and who doesn't?",
    // 13. Media & Communication (3)
    "When social media and news are \"free\" because ads pay the bills, what hidden price are we paying with our attention and anger?",
    "Where is the line between designing an ad or post to clearly share an idea versus manipulating people's emotions?",
    "How have giant digital billboards and smartphone addiction changed the way strangers talk to each other in public spaces?",
    // 14. Economics (2)
    "Can a product really be called \"well designed\" if customers love using it, yet it quietly wrecks the environment or society?",
    "Why do modern cities keep building identical, boring glass boxes instead of timeless buildings—and how does profit drive that?",
    // 15. Art & Design (1)
    "Should cities prioritize beautiful buildings that lift people's spirits, or cheap, practical designs that solve the housing crisis faster?"
  ];

  var X_WORDS = ['perience', 'perimentation', 'ploration'];
  var PROJECTS = [
    { key: 'aeriad', name: 'AERIAD', letter: 'A', category: 'PRODUCTIVITY / HUMAN PERFORMANCE', status: 'IN DEVELOPMENT', accent: '#E8B45B', tileBg: 'rgba(232,180,91,0.12)' },
    { key: 'iris', name: 'IRIS', letter: 'I', category: 'INTELLIGENCE / ENTERPRISE SAAS', status: 'CONCEPT', accent: '#66E3AE', tileBg: 'rgba(102,227,174,0.1)' }
  ];

  var ISLAND_ON = '#66E3AE';
  var SECTIONS = [
    { id: 'top', label: 'Nick Wayra X' },
    { id: 'projects', label: 'The Lab' },
    { id: 'build-log', label: 'Lab Notes' },
    { id: 'process', label: 'The Intersections' },
    { id: 'work-together', label: 'Work Together' },
    { id: 'lab-about', label: 'The Other Side' },
    { id: 'lab-connect', label: 'Connect' }
  ];

  function pairIndex(i, j) {
    var n = TOPICS.length;
    var idx = 0;
    for (var a = 0; a < i; a++) idx += n - 1 - a;
    return idx + (j - i - 1);
  }

  function energy(h) {
    var e = 0.45 + 0.38 * Math.exp(-Math.pow(h - 10.5, 2) / 5) + 0.22 * Math.exp(-Math.pow(h - 17.5, 2) / 3.5) - 0.22 * Math.exp(-Math.pow(h - 14.5, 2) / 1.6) - 0.3 * Math.max(0, (h - 19.5) / 2.5);
    return Math.min(0.95, Math.max(0.08, e));
  }

  function EX(h) { return 40 + (h - 6) / 16 * 500; }
  function EY(e) { return 220 - e * 198; }

  var CURVE = (function () {
    var d = '';
    for (var i = 0; i <= 80; i++) {
      var h = 6 + i * 0.2;
      d += (i ? ' L' : 'M') + EX(h).toFixed(1) + ' ' + EY(energy(h)).toFixed(1);
    }
    return d;
  })();
  var AREA = CURVE + ' L540 220 L40 220 Z';

  // Place 8 Tech topics on the left arc (0..7) and 8 Humanity topics on the right arc (8..15)
  var NODE_POS = TOPICS.map(function (t, i) {
    var isLeft = i < 8;
    var slot = isLeft ? i : i - 8;
    var y = 76 + slot * 58;
    var curve = Math.round(20 * Math.pow((slot - 3.5) / 3.5, 2));
    if (isLeft) {
      return {
        x: 288 + curve,
        y: y,
        dir: 'row-reverse',
        tf: 'translate(calc(-100% + 11px), -50%)'
      };
    } else {
      return {
        x: 792 - curve,
        y: y,
        dir: 'row',
        tf: 'translate(-11px, -50%)'
      };
    }
  });

  function jump(id) {
    try {
      var el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (e) {}
  }

  var BOOKING_OPTS = [
    {
      key: 'teardown',
      label: 'Product & UX Teardown',
      meta: 'Async Loom critique · 48h turnaround',
      price: '$29',
      accent: '#66E3AE',
      cta: 'Book teardown ↗',
      offerKey: 'teardown',
      href: TEARDOWN_BOOKING_URL || 'mailto:nickwayra@gmail.com?subject=Product%20%26%20UX%20Teardown',
      more: '#work-together',
      desc: "Send a landing page, app, or early concept. I'll record a candid 10–15 min Loom walkthrough pinpointing UX friction, unclear positioning, and the highest-leverage fixes.",
      line: 'Recorded Loom video critique + prioritized action checklist within 48h.'
    },
    {
      key: 'blueprint',
      label: 'AI Build & MVP Blueprint',
      meta: '90 min · live working sprint',
      price: '$99',
      accent: '#E8B45B',
      cta: 'Book blueprint ↗',
      offerKey: 'blueprint',
      href: BLUEPRINT_BOOKING_URL || 'mailto:nickwayra@gmail.com?subject=AI%20Build%20%26%20MVP%20Blueprint',
      more: '#work-together',
      desc: "Turn an idea into something tangible with AI. We'll cut the scope down to what matters, choose the right tools and workflow, and build a working first prototype live together.",
      line: 'Hands-on 90-min build session, AI stack setup, and clear next-step roadmap.'
    },
    {
      key: 'yap',
      label: 'Yap Session',
      meta: '30 min · intro offer',
      price: '$10',
      accent: '#E8B45B',
      cta: 'Continue to Calendly ↗',
      href: 'https://calendly.com/nickwayra/conversation',
      more: '/yap-session/',
      desc: 'Unfiltered conversation about ideas, life, travel, culture, creativity, or whatever is currently on your mind.',
      line: 'Good conversation should be easy to start.'
    },
    {
      key: 'eng30',
      label: 'Real-World English (intro)',
      meta: '30 min · first session',
      price: '$10',
      accent: '#F08A94',
      cta: 'Continue to Calendly ↗',
      href: 'https://calendly.com/nickwayra/real-world-english-intro-session',
      more: '/english-conversation/',
      desc: 'Practice everyday English through natural conversations about life, travel, culture, work, or anything that interests you.',
      line: 'Build confidence, improve fluency, and express yourself naturally.'
    },
    {
      key: 'eng60',
      label: 'Real-World English (full hour)',
      meta: '60 min · deep practice',
      price: '$20',
      accent: '#F08A94',
      cta: 'Continue to Calendly ↗',
      href: 'https://calendly.com/nickwayra/real-world-english-60-minute-session',
      more: '/english-conversation/',
      desc: 'A full hour of relaxed, natural conversation tailored to your pace and topics—zero textbook drills.',
      line: 'More room to think, follow tangents, and settle into flow.'
    }
  ];

  var state = {
    progress: 0,
    active: 0,
    islandOpen: false,
    sheet: false,
    opt: 'teardown',
    spot: false,
    query: '',
    toast: null,
    subscribed: false,
    sel: ['AGI / Superintelligence', 'Philosophy'],
    word: 0,
    chars: X_WORDS[0].length,
    del: true,
    open: null,
    hour: 10
  };

  var toastT = null;
  var raf = null;
  var tt = null;
  var currentQuestionText = '';
  var currentSpotActions = [];

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function flash(msg) {
    clearTimeout(toastT);
    state.toast = msg;
    renderToast();
    toastT = setTimeout(function () {
      state.toast = null;
      renderToast();
    }, 2200);
  }

  function copyText(text, ok, fallback) {
    try {
      navigator.clipboard.writeText(text).then(function () { flash(ok); }, function () { flash(fallback); });
    } catch (e) {
      flash(fallback);
    }
  }

  function renderToast() {
    var root = document.getElementById('toastRoot');
    var txt = document.getElementById('toastText');
    if (!root || !txt) return;
    if (state.toast) {
      txt.textContent = state.toast;
      root.style.display = 'inline-flex';
    } else {
      root.style.display = 'none';
    }
  }

  // 1. Top Bar Navigation Menu & Scroll Progress Meter
  function renderIsland() {
    var root = document.getElementById('islandRoot');
    var toggle = document.getElementById('islandToggle');
    var panel = document.getElementById('islandPanel');
    var meter = document.getElementById('scrollMeterFill');

    if (meter) {
      meter.style.transform = 'scaleX(' + state.progress.toFixed(4) + ')';
    }
    if (!root || !toggle || !panel) return;

    toggle.setAttribute('aria-expanded', state.islandOpen ? 'true' : 'false');

    if (state.islandOpen) {
      panel.style.display = 'block';
      var sectionLinks = SECTIONS.map(function (s, i) {
        var on = i === state.active;
        var color = on ? ISLAND_ON : 'rgba(244,245,239,0.82)';
        return '<a href="#' + esc(s.id) + '" data-island-jump="' + i + '" class="island-row" style="height: 36px; padding: 0 12px; border-radius: 11px; display: flex; align-items: center; gap: 12px; text-decoration: none; color: ' + color + '; font-size: 13.5px; font-weight: 500">' +
          '<span style="font-family: \'JetBrains Mono\', monospace; font-size: 11px; opacity: 0.65">' + String(i).padStart(2, '0') + '</span>' +
          '<span style="flex: 1">' + esc(s.label) + '</span>' +
          (on ? '<span style="width: 6px; height: 6px; border-radius: 50%; background: #66E3AE"></span>' : '') +
          '</a>';
      }).join('');

      panel.innerHTML =
        '<button type="button" data-open-sheet class="mobile-menu-book" style="display: none; width: 100%; height: 42px; margin-bottom: 10px; border: 0; border-radius: 12px; background: #66E3AE; color: #0B1512; font: 700 13.5px Inter, system-ui, sans-serif; align-items: center; justify-content: center; gap: 6px; cursor: pointer">Book a session ↗</button>' +
        '<div style="padding: 4px 12px 6px; font-family: \'JetBrains Mono\', monospace; font-size: 10px; font-weight: 700; letter-spacing: 0.12em; color: rgba(244,245,239,0.45)">ON THIS PAGE</div>' +
        sectionLinks +
        '<div style="margin-top: 8px; padding-top: 10px; border-top: 1px solid rgba(229,255,241,0.12)">' +
        '<div style="padding: 0 12px 6px; font-family: \'JetBrains Mono\', monospace; font-size: 10px; font-weight: 700; letter-spacing: 0.12em; color: #E8B45B">SEPARATE ARCHIVE</div>' +
        '<a href="/research/?view=lab" class="island-row" style="padding: 10px 12px; border-radius: 13px; background: rgba(102, 227, 174, 0.1); border: 1px solid rgba(102, 227, 174, 0.24); display: flex; align-items: center; justify-content: space-between; gap: 10px; text-decoration: none; color: #E5FFF1">' +
        '<span style="display: flex; align-items: center; gap: 10px"><span style="font-size: 14px; color: #66E3AE">▤</span><span><span style="display: block; font-size: 13.5px; font-weight: 600">Research Library</span><span style="display: block; font-family: \'JetBrains Mono\', monospace; font-size: 10px; color: #8BA99A">Papers, essays &amp; notes</span></span></span>' +
        '<span style="padding: 3px 7px; border-radius: 999px; background: rgba(102, 227, 174, 0.18); font-family: \'JetBrains Mono\', monospace; font-size: 9.5px; font-weight: 700; color: #66E3AE; white-space: nowrap">PAGE ↗</span>' +
        '</a>' +
        '</div>';
    } else {
      panel.style.display = 'none';
    }
  }

  // 1b. Dark Booking Sheet Modal
  function renderBookingModal() {
    var modal = document.getElementById('bookingModal');
    if (!modal) return;
    if (!state.sheet) {
      modal.style.display = 'none';
      modal.innerHTML = '';
      return;
    }
    var opt = BOOKING_OPTS.find(function (o) { return o.key === state.opt; }) || BOOKING_OPTS[0];
    var optsHtml = BOOKING_OPTS.map(function (o) {
      var on = o.key === state.opt;
      var border = on ? o.accent : '#2B3236';
      var bg = on ? 'rgba(102, 227, 174, 0.06)' : '#14181A';
      var ring = on ? o.accent : '#4A5651';
      var dot = on ? o.accent : 'transparent';
      return '<button type="button" role="radio" aria-checked="' + (on ? 'true' : 'false') + '" data-opt-pick="' + esc(o.key) + '" style="width: 100%; text-align: left; padding: 14px 16px; border-radius: 18px; border: 1.5px solid ' + border + '; background: ' + bg + '; display: flex; align-items: center; gap: 14px; cursor: pointer; font-family: Inter, system-ui, sans-serif">' +
        '<span style="width: 20px; height: 20px; flex: none; border-radius: 50%; border: 2px solid ' + ring + '; display: flex; align-items: center; justify-content: center"><span style="width: 9px; height: 9px; border-radius: 50%; background: ' + dot + '"></span></span>' +
        '<span style="flex: 1; min-width: 0"><span style="display: block; font-size: 15px; font-weight: 600; color: #E5FFF1">' + esc(o.label) + '</span><span style="display: block; margin-top: 2px; font-size: 12.5px; color: #8BA99A">' + esc(o.meta) + '</span></span>' +
        '<span style="font-family: \'JetBrains Mono\', monospace; font-size: 20px; font-weight: 700; color: ' + o.accent + '">' + esc(o.price) + '</span>' +
        '</button>';
    }).join('');

    var isExternal = /^https?:\/\//i.test(opt.href || '');
    var isGold = opt.key === 'blueprint';
    var ctaClass = isGold ? 'gold-btn' : 'mint';
    var ctaBg = isGold ? '#E8B45B' : '#66E3AE';
    var ctaInk = isGold ? '#161108' : '#0B1512';
    var offerAttr = opt.offerKey ? ' data-offer-cta="' + esc(opt.offerKey) + '"' : '';
    var extAttr = isExternal ? ' target="_blank" rel="noopener"' : '';

    modal.style.display = 'flex';
    modal.innerHTML = '<button type="button" aria-label="Close booking" data-close-sheet class="fade-in" style="position: absolute; inset: 0; border: 0; background: rgba(5, 8, 8, 0.62); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); cursor: default"></button>' +
      '<div role="dialog" aria-modal="true" aria-label="Book a session" class="sheet-in" style="position: relative; width: min(620px, 100%); max-height: calc(100vh - 48px); overflow: auto; border-radius: 30px; background: #191D1F; border: 1px solid #2B3236; box-shadow: 0 60px 120px -30px rgba(0, 0, 0, 0.85); padding: 30px; color: #E5FFF1">' +
      '<div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 16px">' +
      '<div>' +
      '<div style="font-family: \'JetBrains Mono\', monospace; font-size: 11px; font-weight: 600; letter-spacing: 0.14em; color: #66E3AE">NICK WAYRA · SESSIONS</div>' +
      '<h3 style="margin: 8px 0 0; font-size: 34px; font-weight: 700; line-height: 1.05; letter-spacing: -0.03em; color: #E5FFF1">Book a session</h3>' +
      '</div>' +
      '<button type="button" data-close-sheet aria-label="Close" style="width: 36px; height: 36px; flex: none; border-radius: 50%; border: 1px solid #2B3236; background: #101314; color: #E5FFF1; display: flex; align-items: center; justify-content: center; cursor: pointer"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>' +
      '</div>' +
      '<div role="radiogroup" aria-label="Session" style="margin-top: 22px; display: flex; flex-direction: column; gap: 9px">' + optsHtml + '</div>' +
      '<div style="margin-top: 16px; padding: 18px; border-radius: 18px; background: #101314; border: 1px solid #2B3236">' +
      '<p style="margin: 0; font-size: 14.5px; line-height: 1.6; color: #C9D5CF">' + esc(opt.desc) + '</p>' +
      '<p style="margin: 8px 0 0; font-family: \'Instrument Serif\', Georgia, serif; font-style: italic; font-size: 19px; line-height: 1.3; color: ' + opt.accent + '">' + esc(opt.line) + '</p>' +
      '</div>' +
      '<div style="margin-top: 20px; padding-top: 16px; border-top: 1px solid #2B3236; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px">' +
      '<div><div style="font-size: 12px; color: #8BA99A">' + esc(opt.label) + '</div><div style="font-family: \'JetBrains Mono\', monospace; font-size: 28px; font-weight: 700; line-height: 1.1; color: #E5FFF1">' + esc(opt.price) + '</div></div>' +
      '<div style="display: flex; flex-wrap: wrap; gap: 10px">' +
      '<a href="' + esc(opt.more) + '" data-close-sheet class="ghost" style="height: 46px; padding: 0 16px; border-radius: 999px; border: 1px solid #2B3236; background: rgba(229, 255, 241, 0.04); color: #E5FFF1; display: inline-flex; align-items: center; font-size: 14px; font-weight: 600; text-decoration: none">Details</a>' +
      '<a href="' + esc(opt.href) + '"' + offerAttr + extAttr + ' class="' + ctaClass + '" style="height: 46px; padding: 0 20px; border-radius: 999px; background: ' + ctaBg + '; color: ' + ctaInk + '; display: inline-flex; align-items: center; gap: 6px; font-size: 14px; font-weight: 700; text-decoration: none">' + esc(opt.cta) + '</a>' +
      '</div>' +
      '</div>' +
      '</div>';
  }

  // 2. AERIAD Energy Curve Demo
  function renderEnergy() {
    var h = state.hour;
    var e = energy(h);
    var lvl = e >= 0.62 ? 'high' : e >= 0.4 ? 'medium' : 'low';
    var LV = {
      high: { label: 'HIGH ENERGY', color: '#E8B45B', bg: 'rgba(232,180,91,0.14)', task: 'Deep work · draft, design, decide' },
      medium: { label: 'MEDIUM ENERGY', color: '#66E3AE', bg: 'rgba(102,227,174,0.12)', task: 'Steady work · review, reply, organize' },
      low: { label: 'LOW ENERGY', color: '#F08A94', bg: 'rgba(217,79,92,0.14)', task: 'Recover · walk, reset, light admin' }
    }[lvl];

    var hh = Math.floor(h), mm = h % 1 ? '30' : '00';
    var hourLabel = String(hh).padStart(2, '0') + ':' + mm;
    var mx = EX(h).toFixed(1);
    var my = EY(e).toFixed(1);

    var svg = document.getElementById('energySvg');
    var areaPath = document.getElementById('energyAreaPath');
    var curvePath = document.getElementById('energyCurvePath');
    var line = document.getElementById('energyMarkerLine');
    var halo = document.getElementById('energyMarkerHalo');
    var dot = document.getElementById('energyMarkerDot');
    var hourText = document.getElementById('hourLabelText');
    var badge = document.getElementById('energyBadge');
    var taskText = document.getElementById('energyTaskText');

    if (areaPath && !areaPath.getAttribute('d')) areaPath.setAttribute('d', AREA);
    if (curvePath && !curvePath.getAttribute('d')) curvePath.setAttribute('d', CURVE);
    if (svg) svg.setAttribute('aria-label', 'Illustrative energy curve across the day, marker at ' + hourLabel + ', ' + LV.label);
    if (line) { line.setAttribute('x1', mx); line.setAttribute('x2', mx); }
    if (halo) { halo.setAttribute('cx', mx); halo.setAttribute('cy', my); halo.setAttribute('fill', LV.color); }
    if (dot) { dot.setAttribute('cx', mx); dot.setAttribute('cy', my); dot.setAttribute('fill', LV.color); }
    if (hourText) hourText.textContent = hourLabel;
    if (badge) {
      badge.textContent = LV.label;
      badge.style.background = LV.bg;
      badge.style.color = LV.color;
    }
    if (taskText) taskText.textContent = LV.task;
  }

  // 3. IRIS Expandable Brief
  function renderIris() {
    var btn = document.getElementById('irisToggleBtn');
    var panel = document.getElementById('irisBriefPanel');
    if (!btn || !panel) return;
    var open = state.open === 'iris';
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.textContent = open ? 'Close brief' : 'Read brief';
    panel.style.display = open ? 'block' : 'none';
  }

  // 4. Section 03: Intersections Topic Ring & Venn (+ Mobile Pill Grid)
  var topicButtons = [];
  var mobileTopicButtons = [];
  function initTopicNodes() {
    var wrap = document.getElementById('topicNodesWrap');
    if (wrap) {
      wrap.innerHTML = '';
      topicButtons = TOPICS.map(function (t, i) {
        var p = NODE_POS[i];
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tnode';
        btn.setAttribute('data-topic-pick', t);
        btn.style.cssText = '--tf: ' + p.tf + '; position: absolute; left: ' + p.x + 'px; top: ' + p.y + 'px; transform: ' + p.tf + '; display: flex; flex-direction: ' + p.dir + '; align-items: center; gap: 8px; padding: 0; border: 0; background: transparent; cursor: pointer; font: 500 12px \'JetBrains Mono\', monospace; color: #8BA99A; white-space: nowrap';
        btn.innerHTML = '<span class="tnode-dot" style="width: 22px; height: 22px; flex: none; border-radius: 50%; background: #161A1C; border: 1.5px solid #3A4348; box-shadow: none; display: flex; align-items: center; justify-content: center"><span class="tnode-core" style="width: 6px; height: 6px; border-radius: 50%; background: #4A5459"></span></span>' +
          '<span class="tnode-lbl" style="padding: 5px 10px; border-radius: 8px; background: rgba(16,19,20,0.6); border: 1px solid rgba(229,255,241,0.06)">' + esc(t) + '</span>';
        wrap.appendChild(btn);
        return btn;
      });
    }

    var mTech = document.getElementById('mTechPills');
    var mHuman = document.getElementById('mHumanPills');
    if (mTech && mHuman) {
      mTech.innerHTML = '';
      mHuman.innerHTML = '';
      mobileTopicButtons = TOPICS.map(function (t, i) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'm-topic-pill';
        btn.setAttribute('data-topic-pick', t);
        btn.innerHTML = '<span class="m-pill-dot" aria-hidden="true"></span><span>' + esc(t) + '</span>';
        (i < 8 ? mTech : mHuman).appendChild(btn);
        return btn;
      });
    }
  }

  function toggleTopic(t) {
    var s0 = state.sel[0] || null;
    var s1 = state.sel[1] || null;
    if (s0 === t) {
      // Deselect yellow — keep red as red
      s0 = null;
    } else if (s1 === t) {
      // Deselect red — keep yellow as yellow
      s1 = null;
    } else if (s0 === null) {
      // Both deselected OR only red is selected -> next pick takes yellow
      s0 = t;
    } else if (s1 === null) {
      // Yellow is selected -> next pick takes red
      s1 = t;
    } else {
      // Both selected -> replace red
      s1 = t;
    }
    state.sel = [s0, s1];
    renderIntersections();
  }

  function renderIntersections() {
    var sel = state.sel;
    var hasA = !!sel[0];
    var hasB = !!sel[1];
    var n = (hasA ? 1 : 0) + (hasB ? 1 : 0);
    var ax = n === 2 ? 476 : 438;
    var bx = n === 2 ? 604 : 642;

    TOPICS.forEach(function (t, i) {
      var btn = topicButtons[i];
      if (!btn) return;
      var k = sel[0] === t ? 0 : sel[1] === t ? 1 : -1;
      var c = k === 0 ? '#E8B45B' : k === 1 ? '#D94F5C' : null;
      btn.setAttribute('aria-pressed', k >= 0 ? 'true' : 'false');
      btn.style.color = c ? (k === 0 ? '#F2C77A' : '#F08A94') : '#8BA99A';
      var dot = btn.querySelector('.tnode-dot');
      var core = btn.querySelector('.tnode-core');
      var lbl = btn.querySelector('.tnode-lbl');
      if (dot) {
        dot.style.background = c ? '#101314' : '#161A1C';
        dot.style.borderColor = c || '#3A4348';
        dot.style.boxShadow = c ? '0 0 18px ' + c : 'none';
      }
      if (core) core.style.background = c || '#4A5459';
      if (lbl) {
        lbl.style.background = c ? (k === 0 ? 'rgba(232,180,91,0.12)' : 'rgba(217,79,92,0.12)') : 'rgba(16,19,20,0.6)';
        lbl.style.borderColor = c ? c : 'rgba(229,255,241,0.06)';
      }
    });

    function lk(t) {
      if (!t) return { x1: 540, y1: 280, op: 0 };
      var p = NODE_POS[TOPICS.indexOf(t)];
      return { x1: p.x, y1: p.y, op: 0.85 };
    }
    var la = lk(sel[0]), lb = lk(sel[1]);

    var clipA = document.getElementById('vennClipCircleA');
    var clipB = document.getElementById('vennClipCircleB');
    var lineA = document.getElementById('vennLineA');
    var lineB = document.getElementById('vennLineB');
    var circleA = document.getElementById('vennCircleA');
    var circleB = document.getElementById('vennCircleB');
    var lensGroup = document.getElementById('vennLensGroup');
    var lensCircle = document.getElementById('vennLensCircle');
    var lensBorderA = document.getElementById('vennLensBorderA');

    if (clipA) clipA.setAttribute('cx', ax);
    if (clipB) clipB.setAttribute('cx', bx);
    if (lineA) {
      lineA.setAttribute('x1', la.x1);
      lineA.setAttribute('y1', la.y1);
      lineA.setAttribute('x2', ax);
      lineA.setAttribute('stroke-opacity', la.op);
    }
    if (lineB) {
      lineB.setAttribute('x1', lb.x1);
      lineB.setAttribute('y1', lb.y1);
      lineB.setAttribute('x2', bx);
      lineB.setAttribute('stroke-opacity', lb.op);
    }
    if (circleA) {
      circleA.setAttribute('cx', ax);
      circleA.setAttribute('stroke-opacity', hasA ? 1 : 0.4);
      circleA.setAttribute('stroke-dasharray', hasA ? 'none' : '5 5');
    }
    if (circleB) {
      circleB.setAttribute('cx', bx);
      circleB.setAttribute('stroke-opacity', hasB ? 1 : 0.4);
      circleB.setAttribute('stroke-dasharray', hasB ? 'none' : '5 5');
    }
    if (lensCircle) lensCircle.setAttribute('cx', bx);
    if (lensBorderA) lensBorderA.setAttribute('cx', ax);
    if (lensGroup) lensGroup.style.opacity = String(n === 2 ? 1 : 0);

    // Sync mobile Collision pills + compact glowing Venn header
    mobileTopicButtons.forEach(function (btn) {
      var t = btn.getAttribute('data-topic-pick');
      var k = sel[0] === t ? 0 : sel[1] === t ? 1 : -1;
      btn.setAttribute('aria-pressed', k >= 0 ? 'true' : 'false');
      btn.classList.toggle('is-slot-a', k === 0);
      btn.classList.toggle('is-slot-b', k === 1);
    });
    var mAx = n === 2 ? 84 : 68;
    var mBx = n === 2 ? 128 : 144;
    var mClipA = document.getElementById('mClipCircleA');
    var mClipB = document.getElementById('mClipCircleB');
    var mVA = document.getElementById('mVennA');
    var mVB = document.getElementById('mVennB');
    var mLC = document.getElementById('mLensCircle');
    var mLB = document.getElementById('mLensBorderA');
    var mLG = document.getElementById('mVennLens');
    var mSA = document.getElementById('mSlotA');
    var mSB = document.getElementById('mSlotB');
    if (mClipA) mClipA.setAttribute('cx', mAx);
    if (mClipB) mClipB.setAttribute('cx', mBx);
    if (mVA) {
      mVA.setAttribute('cx', mAx);
      mVA.setAttribute('stroke-opacity', hasA ? 1 : 0.4);
      mVA.setAttribute('stroke-dasharray', hasA ? 'none' : '4 4');
    }
    if (mVB) {
      mVB.setAttribute('cx', mBx);
      mVB.setAttribute('stroke-opacity', hasB ? 1 : 0.4);
      mVB.setAttribute('stroke-dasharray', hasB ? 'none' : '4 4');
    }
    if (mLC) mLC.setAttribute('cx', mBx);
    if (mLB) mLB.setAttribute('cx', mAx);
    if (mLG) mLG.style.opacity = String(n === 2 ? 1 : 0);
    if (mSA) {
      mSA.textContent = sel[0] || 'Pick thread 1';
      mSA.classList.toggle('is-empty', !hasA);
    }
    if (mSB) {
      mSB.textContent = sel[1] || 'Pick thread 2';
      mSB.classList.toggle('is-empty', !hasB);
    }

    var question, eyebrow, numLabel;
    if (n === 2) {
      var i = TOPICS.indexOf(sel[0]), j = TOPICS.indexOf(sel[1]);
      if (i > j) { var tmp = i; i = j; j = tmp; }
      var idx = pairIndex(i, j);
      question = Q120[idx];
      eyebrow = (TOPICS[i] + ' × ' + TOPICS[j]).toUpperCase();
      numLabel = 'INTERSECTION ' + String(idx + 1).padStart(3, '0') + ' / 120';
    } else {
      var single = sel[0] || sel[1];
      question = single ? 'Pick one more thread to see what happens when ' + single + ' meets another discipline.' : 'Tap two threads to start a collision.';
      eyebrow = hasA ? sel[0].toUpperCase() + ' × ?' : hasB ? '? × ' + sel[1].toUpperCase() : 'AWAITING THREADS';
      numLabel = 'INTERSECTION — / 120';
    }

    currentQuestionText = question;

    var statusEl = document.getElementById('collisionStatusText');
    var eyebrowEl = document.getElementById('collisionEyebrow');
    var numEl = document.getElementById('collisionNumLabel');
    var qEl = document.getElementById('collisionQuestion');

    if (statusEl) {
      statusEl.textContent = n + ' / 2 THREADS';
      statusEl.style.color = n === 2 ? '#66E3AE' : '#8BA99A';
    }
    if (eyebrowEl) eyebrowEl.textContent = eyebrow;
    if (numEl) numEl.textContent = numLabel;
    if (qEl) qEl.textContent = question;
  }

  // 5. Spotlight Search Modal
  function closeSpot() {
    state.spot = false;
    state.query = '';
    renderSpot();
  }

  function renderSpot() {
    var modal = document.getElementById('spotModal');
    var input = document.getElementById('spotInput');
    var listEl = document.getElementById('spotResultsList');
    var countEl = document.getElementById('spotResultCount');
    if (!modal || !listEl || !countEl) return;

    if (!state.spot) {
      modal.style.display = 'none';
      return;
    }
    modal.style.display = 'flex';
    if (input && input.value !== state.query) input.value = state.query;

    var q = state.query.trim().toLowerCase();
    var pool = [
      {
        group: 'SECTIONS',
        items: SECTIONS.slice(1).map(function (s, i) {
          var num = String(i + 1).padStart(2, '0');
          return {
            title: s.label,
            sub: 'Jump to ' + num + ' / ' + s.label,
            glyph: num,
            chipBg: 'rgba(229,255,241,0.08)',
            chipInk: '#E5FFF1',
            run: function () { closeSpot(); jump(s.id); }
          };
        })
      },
      {
        group: 'EXPERIMENTS',
        items: PROJECTS.map(function (p) {
          return {
            title: p.name,
            sub: p.category + ' · ' + p.status,
            glyph: p.letter + '/',
            chipBg: p.tileBg,
            chipInk: p.accent,
            run: function () {
              state.spot = false;
              state.query = '';
              state.open = p.key;
              renderSpot();
              renderIris();
              jump('projects');
            }
          };
        })
      },
      {
        group: 'START A COLLISION',
        items: TOPICS.map(function (t) {
          return {
            title: t,
            sub: 'Set as a thread in The Intersections',
            glyph: '×',
            chipBg: 'rgba(232,180,91,0.14)',
            chipInk: '#E8B45B',
            run: function () {
              var s0 = state.sel[0] || null;
              var s1 = state.sel[1] || null;
              if (s0 !== t && s1 !== t) {
                if (s0 === null) s0 = t;
                else s1 = t;
              }
              state.spot = false;
              state.query = '';
              state.sel = [s0, s1];
              renderSpot();
              renderIntersections();
              jump('process');
            }
          };
        })
      },
      {
        group: 'ACTIONS',
        items: [
          {
            title: 'Book a Product & UX Teardown',
            sub: '$29 · Async Loom critique · 48h turnaround',
            glyph: '$',
            chipBg: 'rgba(102,227,174,0.14)',
            chipInk: '#66E3AE',
            run: function () {
              closeSpot();
              if (TEARDOWN_BOOKING_URL) {
                window.open(TEARDOWN_BOOKING_URL, '_blank', 'noopener');
              } else {
                try { window.location.href = 'mailto:nickwayra@gmail.com?subject=Product%20%26%20UX%20Teardown'; } catch (e) {}
              }
            }
          },
          {
            title: 'Book an AI Build & MVP Blueprint',
            sub: '$99 · 90-min live hands-on sprint',
            glyph: '◆',
            chipBg: 'rgba(232,180,91,0.14)',
            chipInk: '#E8B45B',
            run: function () {
              closeSpot();
              if (BLUEPRINT_BOOKING_URL) {
                window.open(BLUEPRINT_BOOKING_URL, '_blank', 'noopener');
              } else {
                try { window.location.href = 'mailto:nickwayra@gmail.com?subject=AI%20Build%20%26%20MVP%20Blueprint'; } catch (e) {}
              }
            }
          },
          {
            title: 'Copy email address',
            sub: 'nickwayra@gmail.com',
            glyph: '@',
            chipBg: 'rgba(102,227,174,0.14)',
            chipInk: '#66E3AE',
            run: function () {
              closeSpot();
              copyText('nickwayra@gmail.com', 'Email copied', 'nickwayra@gmail.com');
            }
          }
        ]
      }
    ];

    currentSpotActions = [];
    var html = '';
    var count = 0;

    pool.forEach(function (g) {
      var items = g.items.filter(function (it) {
        return !q || it.title.toLowerCase().includes(q) || it.sub.toLowerCase().includes(q);
      });
      if (!items.length) return;
      html += '<div style="padding: 12px 12px 6px; font-family: \'JetBrains Mono\', monospace; font-size: 10px; font-weight: 700; letter-spacing: 0.14em; color: #8BA99A">' + esc(g.group) + '</div>';
      items.forEach(function (it) {
        var actionIdx = currentSpotActions.length;
        currentSpotActions.push(it.run);
        count++;
        html += '<button type="button" data-spot-run="' + actionIdx + '" class="sr-row" style="width: 100%; padding: 10px 12px; border: 0; border-radius: 14px; background: transparent; display: flex; align-items: center; gap: 12px; text-align: left; cursor: pointer; font-family: Inter, system-ui, sans-serif">' +
          '<span style="width: 32px; height: 32px; flex: none; border-radius: 10px; background: ' + it.chipBg + '; color: ' + it.chipInk + '; display: flex; align-items: center; justify-content: center; font-family: \'JetBrains Mono\', monospace; font-size: 12px; font-weight: 700">' + esc(it.glyph) + '</span>' +
          '<span style="flex: 1; min-width: 0"><span style="display: block; font-size: 15px; font-weight: 600; color: #E5FFF1">' + esc(it.title) + '</span><span style="display: block; margin-top: 1px; font-size: 12px; color: #8BA99A; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">' + esc(it.sub) + '</span></span>' +
          '<span style="color: #8BA99A; font-size: 13px">↵</span>' +
          '</button>';
      });
    });

    if (count === 0) {
      html += '<div style="padding: 28px 12px; text-align: center; font-size: 14px; color: #8BA99A">No matches for “' + esc(state.query) + '”</div>';
    }

    listEl.innerHTML = html;
    countEl.textContent = count + (count === 1 ? ' RESULT' : ' RESULTS');
  }

  function onScroll() {
    if (raf) return;
    raf = requestAnimationFrame(function () {
      raf = null;
      try {
        var doc = document.documentElement;
        var max = Math.max(1, doc.scrollHeight - window.innerHeight);
        var p = Math.min(1, Math.max(0, window.scrollY / max));
        var active = 0;
        SECTIONS.forEach(function (s, i) {
          var el = document.getElementById(s.id);
          if (el && el.getBoundingClientRect().top < 170) active = i;
        });
        if (Math.abs(p - state.progress) > 0.004 || active !== state.active) {
          state.progress = p;
          state.active = active;
          renderIsland();
        }
      } catch (e) {}
    });
  }

  function init() {
    renderIsland();
    renderEnergy();
    renderIris();
    initTopicNodes();
    renderIntersections();

    // Scroll spy
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Typewriter loop
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var xTypeEl = document.getElementById('xTypewriterText');
    if (!reduce && xTypeEl) {
      var tick = function () {
        var w = X_WORDS[state.word];
        var delay = state.del ? 45 : 85;
        if (state.del) {
          var c = state.chars - 1;
          if (c <= 0) {
            state.chars = 0;
            state.del = false;
            state.word = (state.word + 1) % X_WORDS.length;
            delay = 400;
          } else {
            state.chars = c;
          }
        } else {
          var c2 = state.chars + 1;
          state.chars = c2;
          if (c2 >= w.length) {
            state.del = true;
            delay = 2500;
          }
        }
        xTypeEl.textContent = X_WORDS[state.word].slice(0, state.chars);
        tt = setTimeout(tick, delay);
      };
      tt = setTimeout(tick, 2600);
    }

    // Hero glass X cube 3D tilt + specular sheen (no open-space background flashlight)
    var heroGlass = document.getElementById('heroGlassX');
    if (heroGlass) {
      var heroVisual = heroGlass.closest('.lab-hero-visual') || heroGlass;
      heroVisual.addEventListener('mousemove', function (ev) {
        var r = heroGlass.getBoundingClientRect();
        var x = Math.min(1, Math.max(0, (ev.clientX - r.left) / r.width));
        var y = Math.min(1, Math.max(0, (ev.clientY - r.top) / r.height));
        heroGlass.style.setProperty('--ry', ((x - 0.5) * 16).toFixed(2) + 'deg');
        heroGlass.style.setProperty('--rx', ((0.5 - y) * 14).toFixed(2) + 'deg');
        heroGlass.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
        heroGlass.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
        heroGlass.style.setProperty('--go', '1');
      });
      heroVisual.addEventListener('mouseleave', function () {
        heroGlass.style.setProperty('--rx', '0deg');
        heroGlass.style.setProperty('--ry', '0deg');
        heroGlass.style.setProperty('--go', '0.35');
      });
    }

    // Vivid Deep-Space Canvas (parallax stars, drifting orbital satellite, shooting stars, mission clock)
    var spaceRaf = null;
    var clockTimer = null;
    var spaceCanvas = document.getElementById('spaceCanvas');
    if (spaceCanvas) {
      var sCtx = spaceCanvas.getContext('2d');
      var sW = 0, sH = 0, sDpr = Math.min(window.devicePixelRatio || 1, 1.5);
      var sStars = [], sMeteors = [], sSat = null;
      var sScrollY = window.scrollY || 0;
      var sNextMeteor = 2200;
      var VIVID_MULT = 1.35;

      function sRand(a, b) { return a + Math.random() * (b - a); }

      function seedStars() {
        sStars = [];
        var count = sW < 640 ? 115 : 215;
        for (var i = 0; i < count; i++) {
          var depth = Math.random();
          var roll = Math.random();
          var color = roll > 0.96 ? '#F08A94' : roll > 0.87 ? '#E8B45B' : roll > 0.74 ? '#66E3AE' : '#E8F5EE';
          sStars.push({
            x: Math.random() * sW,
            y: Math.random() * sH,
            r: depth < 0.7 ? sRand(0.45, 1.05) : sRand(1.1, 1.9),
            baseA: depth < 0.7 ? sRand(0.2, 0.58) : sRand(0.48, 0.92),
            twSpeed: sRand(0.4, 1.85),
            twPhase: sRand(0, Math.PI * 2),
            parallax: 0.03 + depth * 0.14,
            color: color,
            cross: depth > 0.93
          });
        }
      }

      function resetSat(fromEdge) {
        var ltr = Math.random() > 0.35;
        sSat = {
          x: fromEdge ? (ltr ? -40 : sW + 40) : sRand(sW * 0.14, sW * 0.82),
          y: sRand(sH * 0.1, sH * 0.42),
          vx: (ltr ? 1 : -1) * sRand(14, 22),
          vy: sRand(-3.5, 4.5),
          angle: ltr ? sRand(-0.22, 0.22) : Math.PI + sRand(-0.22, 0.22),
          ping: 0
        };
      }

      function spawnMeteor() {
        var fromRight = Math.random() > 0.3;
        var speed = sRand(680, 980);
        var angle = fromRight ? sRand(2.35, 2.75) : sRand(0.4, 0.78);
        var tint = Math.random() > 0.62 ? '#66E3AE' : Math.random() > 0.48 ? '#F2C77A' : '#FFFFFF';
        sMeteors.push({
          x: fromRight ? sRand(sW * 0.35, sW * 1.05) : sRand(-sW * 0.05, sW * 0.55),
          y: sRand(sH * 0.03, sH * 0.42),
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          len: sRand(95, 175),
          life: 0,
          maxLife: sRand(0.65, 1.1),
          color: tint
        });
      }

      function resizeSpace() {
        sW = window.innerWidth;
        sH = window.innerHeight;
        spaceCanvas.width = Math.floor(sW * sDpr);
        spaceCanvas.height = Math.floor(sH * sDpr);
        sCtx.setTransform(sDpr, 0, 0, sDpr, 0, 0);
        seedStars();
        if (!sSat) resetSat(false);
      }

      window.addEventListener('resize', resizeSpace);
      window.addEventListener('scroll', function () { sScrollY = window.scrollY || 0; }, { passive: true });
      resizeSpace();

      var missionStart = Date.now();
      var missionClockEl = document.getElementById('missionClock');
      if (missionClockEl) {
        clockTimer = setInterval(function () {
          var sec = Math.floor((Date.now() - missionStart) / 1000);
          var hh = String(Math.floor(sec / 3600)).padStart(2, '0');
          var mm = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
          var ss = String(sec % 60).padStart(2, '0');
          missionClockEl.textContent = 'MET ' + hh + ':' + mm + ':' + ss;
        }, 1000);
      }

      var lastT = performance.now();
      function drawSpace(now) {
        var dt = Math.min(0.05, (now - lastT) / 1000);
        lastT = now;
        sCtx.clearRect(0, 0, sW, sH);

        // Subtle curved celestial meridian arc
        sCtx.save();
        sCtx.strokeStyle = 'rgba(102, 227, 174, 0.06)';
        sCtx.lineWidth = 1;
        sCtx.setLineDash([3, 10]);
        sCtx.beginPath();
        sCtx.arc(sW * 0.78, sH * 0.42 - sScrollY * 0.04, Math.min(sW, sH) * 0.62, 0, Math.PI * 2);
        sCtx.stroke();
        sCtx.setLineDash([]);
        sCtx.restore();

        // Multi-depth twinkling parallax stars
        var secT = now / 1000;
        for (var i = 0; i < sStars.length; i++) {
          var st = sStars[i];
          var sy = ((st.y - sScrollY * st.parallax) % sH + sH) % sH;
          var tw = reduce ? 1 : 0.6 + 0.4 * Math.sin(secT * st.twSpeed + st.twPhase);
          var a = Math.min(1, st.baseA * tw * VIVID_MULT);
          sCtx.globalAlpha = a;
          sCtx.fillStyle = st.color;
          sCtx.beginPath();
          sCtx.arc(st.x, sy, st.r, 0, Math.PI * 2);
          sCtx.fill();
          if (sW >= 640 && st.cross && a > 0.45) {
            sCtx.strokeStyle = st.color;
            sCtx.lineWidth = 0.7;
            sCtx.globalAlpha = a * 0.48;
            sCtx.beginPath();
            sCtx.moveTo(st.x - 5, sy); sCtx.lineTo(st.x + 5, sy);
            sCtx.moveTo(st.x, sy - 5); sCtx.lineTo(st.x, sy + 5);
            sCtx.stroke();
          }
        }
        sCtx.globalAlpha = 1;

        // Minimalist drifting orbital satellite with pulsing mint beacon
        if (sSat && !reduce) {
          sSat.x += sSat.vx * dt;
          sSat.y += sSat.vy * dt;
          sSat.ping += dt * 2.4;
          if (sSat.x < -70 || sSat.x > sW + 70 || sSat.y < -40 || sSat.y > sH + 40) resetSat(true);
          var satY = sSat.y - (sScrollY * 0.06 % sH);
          if (satY < -20) satY += sH;

          sCtx.save();
          var trX = sSat.x - sSat.vx * 3.8;
          var trY = satY - sSat.vy * 3.8;
          var tg = sCtx.createLinearGradient(trX, trY, sSat.x, satY);
          tg.addColorStop(0, 'rgba(102, 227, 174, 0)');
          tg.addColorStop(1, 'rgba(102, 227, 174, 0.34)');
          sCtx.strokeStyle = tg;
          sCtx.lineWidth = 1;
          sCtx.setLineDash([2, 4]);
          sCtx.beginPath();
          sCtx.moveTo(trX, trY);
          sCtx.lineTo(sSat.x, satY);
          sCtx.stroke();
          sCtx.setLineDash([]);

          sCtx.translate(sSat.x, satY);
          sCtx.rotate(sSat.angle * 0.25);
          sCtx.fillStyle = 'rgba(102, 227, 174, 0.46)';
          sCtx.fillRect(-13, -1.6, 8, 3.2);
          sCtx.fillRect(5, -1.6, 8, 3.2);
          sCtx.fillStyle = '#E5FFF1';
          sCtx.fillRect(-3, -2.5, 6, 5);
          var pulse = 0.5 + 0.5 * Math.sin(sSat.ping);
          if (pulse > 0.6) {
            sCtx.fillStyle = '#66E3AE';
            sCtx.beginPath();
            sCtx.arc(0, 0, 2.2, 0, Math.PI * 2);
            sCtx.fill();
            sCtx.strokeStyle = 'rgba(102, 227, 174, ' + ((1 - pulse) * 0.9).toFixed(2) + ')';
            sCtx.lineWidth = 1;
            sCtx.beginPath();
            sCtx.arc(0, 0, 4 + pulse * 10, 0, Math.PI * 2);
            sCtx.stroke();
          }
          sCtx.restore();
        }

        // Occasional shooting stars (Vivid cadence)
        if (!reduce) {
          if (now >= sNextMeteor) {
            spawnMeteor();
            sNextMeteor = now + sRand(2800, 5400);
          }
          for (var m = sMeteors.length - 1; m >= 0; m--) {
            var met = sMeteors[m];
            met.life += dt;
            met.x += met.vx * dt;
            met.y += met.vy * dt;
            var p = met.life / met.maxLife;
            if (p >= 1) { sMeteors.splice(m, 1); continue; }
            var alpha = (p < 0.2 ? p / 0.2 : 1 - (p - 0.2) / 0.8);
            var mag = Math.hypot(met.vx, met.vy);
            var tx = met.x - (met.vx / mag) * met.len;
            var ty = met.y - (met.vy / mag) * met.len;
            var mg = sCtx.createLinearGradient(tx, ty, met.x, met.y);
            mg.addColorStop(0, 'rgba(255,255,255,0)');
            mg.addColorStop(0.75, met.color === '#66E3AE' ? 'rgba(102,227,174,' + (alpha * 0.6).toFixed(3) + ')' : met.color === '#F2C77A' ? 'rgba(242,199,122,' + (alpha * 0.6).toFixed(3) + ')' : 'rgba(229,255,241,' + (alpha * 0.6).toFixed(3) + ')');
            mg.addColorStop(1, 'rgba(255,255,255,' + alpha.toFixed(3) + ')');
            sCtx.strokeStyle = mg;
            sCtx.lineWidth = 1.65;
            sCtx.lineCap = 'round';
            sCtx.beginPath();
            sCtx.moveTo(tx, ty);
            sCtx.lineTo(met.x, met.y);
            sCtx.stroke();

            sCtx.fillStyle = 'rgba(255,255,255,' + alpha.toFixed(3) + ')';
            sCtx.beginPath();
            sCtx.arc(met.x, met.y, 1.85, 0, Math.PI * 2);
            sCtx.fill();
          }
        }

        if (!reduce) {
          spaceRaf = requestAnimationFrame(drawSpace);
        }
      }
      if (reduce) {
        drawSpace(performance.now());
        window.addEventListener('scroll', function () {
          sScrollY = window.scrollY || 0;
          drawSpace(performance.now());
        }, { passive: true });
      } else {
        spaceRaf = requestAnimationFrame(drawSpace);
        document.addEventListener('visibilitychange', function () {
          if (document.hidden) {
            if (spaceRaf) { cancelAnimationFrame(spaceRaf); spaceRaf = null; }
          } else if (!spaceRaf) {
            lastT = performance.now();
            spaceRaf = requestAnimationFrame(drawSpace);
          }
        });
      }
    }

    // Lab offer credit cards 3D tilt (Product & UX Teardown + AI Build & MVP Blueprint)
    document.querySelectorAll('.offer-tilt').forEach(function (card) {
      card.addEventListener('mousemove', function (ev) {
        var r = card.getBoundingClientRect();
        var x = (ev.clientX - r.left) / r.width;
        var y = (ev.clientY - r.top) / r.height;
        card.style.setProperty('--ry', ((x - 0.5) * 18).toFixed(2) + 'deg');
        card.style.setProperty('--rx', ((0.5 - y) * 16).toFixed(2) + 'deg');
        card.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
        card.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
        card.style.setProperty('--go', '1');
      });
      card.addEventListener('mouseleave', function () {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
        card.style.setProperty('--go', '0.35');
      });
    });

    // .spot cards cursor glow
    document.querySelectorAll('.spot').forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        el.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });

    // Hour slider
    var hourRange = document.getElementById('hourRange');
    if (hourRange) {
      hourRange.addEventListener('input', function (ev) {
        state.hour = parseFloat(ev.target.value);
        renderEnergy();
      });
    }

    // IRIS brief toggle
    var irisBtn = document.getElementById('irisToggleBtn');
    if (irisBtn) {
      irisBtn.addEventListener('click', function () {
        state.open = state.open === 'iris' ? null : 'iris';
        renderIris();
      });
    }

    // Copy collision question
    var copyQBtn = document.getElementById('copyQuestionBtn');
    if (copyQBtn) {
      copyQBtn.addEventListener('click', function () {
        copyText(currentQuestionText, 'Question copied', 'Copy isn\u2019t available here');
      });
    }

    // Island toggle
    var islandToggle = document.getElementById('islandToggle');
    if (islandToggle) {
      islandToggle.addEventListener('click', function () {
        state.islandOpen = !state.islandOpen;
        renderIsland();
      });
    }

    // Spotlight search input
    var spotInput = document.getElementById('spotInput');
    if (spotInput) {
      spotInput.addEventListener('input', function (e) {
        state.query = e.target.value;
        renderSpot();
      });
    }

    // Copy email
    var copyEmailBtn = document.getElementById('copyEmailBtn');
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', function () {
        copyText('nickwayra@gmail.com', 'Email copied', 'nickwayra@gmail.com');
      });
    }

    // Lab newsletter form
    var form = document.getElementById('labNewsletterForm');
    var confirmEl = document.getElementById('labNewsletterConfirm');
    var emailInput = document.getElementById('l4Email');
    if (form && confirmEl) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var email = emailInput ? emailInput.value.trim() : '';
        if (NEWSLETTER_ENDPOINT && email) {
          try {
            fetch(NEWSLETTER_ENDPOINT, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
              body: JSON.stringify({ email: email, list: 'lab-dispatches' })
            }).catch(function () {});
          } catch (err) {}
        }
        state.subscribed = true;
        form.style.display = 'none';
        confirmEl.style.display = 'flex';
        flash('Subscribed to Lab Dispatches');
      });
    }

    // Check if returning from a completed Stripe coffee tip (?coffee=thanks)
    try {
      var qp = new URLSearchParams(window.location.search);
      if (qp.get('coffee') === 'thanks') {
        flash('Thank you for the black coffee! ☕');
        qp.delete('coffee');
        var nextQs = qp.toString();
        history.replaceState(null, '', window.location.pathname + (nextQs ? '?' + nextQs : '') + window.location.hash);
      }
    } catch (e) {}

    // Delegated click handler
    document.addEventListener('click', function (e) {
      var t = e.target;

      // Lab offer CTA buttons (opens Stripe/Calendly URL when configured; otherwise falls back to mailto)
      var offerCta = t.closest('[data-offer-cta]');
      if (offerCta) {
        var key = offerCta.getAttribute('data-offer-cta');
        var url = key === 'teardown' ? TEARDOWN_BOOKING_URL : key === 'blueprint' ? BLUEPRINT_BOOKING_URL : '';
        if (url) {
          e.preventDefault();
          window.open(url, '_blank', 'noopener');
        }
        return;
      }

      // Stripe tip Payment Link
      var tipLink = t.closest('[data-stripe-tip]');
      if (tipLink) {
        var href = tipLink.getAttribute('href') || '';
        if (STRIPE_TIP_URL) {
          e.preventDefault();
          window.open(STRIPE_TIP_URL, '_blank', 'noopener');
        } else if (href === '#support-stripe' || !href) {
          e.preventDefault();
          flash('Add your Stripe Payment Link to go live');
        }
        return;
      }

      // Open booking sheet
      if (t.closest('[data-open-sheet]')) {
        state.sheet = true;
        state.islandOpen = false;
        renderIsland();
        renderBookingModal();
        return;
      }

      // Close booking sheet
      if (t.closest('[data-close-sheet]')) {
        state.sheet = false;
        renderBookingModal();
        return;
      }

      // Booking option pick
      var optBtn = t.closest('[data-opt-pick]');
      if (optBtn) {
        state.opt = optBtn.getAttribute('data-opt-pick');
        renderBookingModal();
        return;
      }

      // Open spotlight search
      if (t.closest('[data-open-spot]')) {
        state.spot = true;
        state.islandOpen = false;
        renderIsland();
        renderSpot();
        setTimeout(function () {
          if (spotInput) spotInput.focus();
        }, 30);
        return;
      }

      // Close spotlight search
      if (t.closest('[data-close-spot]')) {
        closeSpot();
        return;
      }

      // Run spotlight result
      var spotRow = t.closest('[data-spot-run]');
      if (spotRow) {
        var idx = parseInt(spotRow.getAttribute('data-spot-run'), 10);
        if (currentSpotActions[idx]) currentSpotActions[idx]();
        return;
      }

      // Island row jump
      if (t.closest('[data-island-jump]')) {
        state.islandOpen = false;
        renderIsland();
        return;
      }

      // Close island dropdown when clicking outside
      if (state.islandOpen && !t.closest('#islandRoot')) {
        state.islandOpen = false;
        renderIsland();
      }

      // Topic node pick
      var topicBtn = t.closest('[data-topic-pick]');
      if (topicBtn) {
        toggleTopic(topicBtn.getAttribute('data-topic-pick'));
        return;
      }

      // Collision surprise
      if (t.closest('[data-collision-surprise]')) {
        var total = TOPICS.length;
        var a = Math.floor(Math.random() * total);
        var b = Math.floor(Math.random() * (total - 1));
        if (b >= a) b++;
        state.sel = [TOPICS[a], TOPICS[b]];
        renderIntersections();
        return;
      }

      // Collision clear
      if (t.closest('[data-collision-clear]')) {
        state.sel = [null, null];
        renderIntersections();
        return;
      }
    });

    // Keyboard shortcuts (Escape, Cmd/Ctrl+K)
    document.addEventListener('keydown', function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        state.spot = !state.spot;
        state.islandOpen = false;
        renderIsland();
        renderSpot();
        if (state.spot && spotInput) {
          setTimeout(function () { spotInput.focus(); }, 30);
        }
        return;
      }
      if (e.key === 'Escape') {
        if (state.sheet) {
          state.sheet = false;
          renderBookingModal();
        } else if (state.spot) {
          closeSpot();
        } else if (state.islandOpen) {
          state.islandOpen = false;
          renderIsland();
        }
      }
    });

    window.addEventListener('pagehide', function () {
      clearTimeout(tt);
      clearTimeout(toastT);
      if (clockTimer) clearInterval(clockTimer);
      if (raf) cancelAnimationFrame(raf);
      if (spaceRaf) cancelAnimationFrame(spaceRaf);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
