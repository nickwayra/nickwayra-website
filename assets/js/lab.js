(function () {
  'use strict';

  // Optional form backend endpoint (e.g. Formspree / Kit / custom webhook).
  // When empty, the form runs in front-end confirmation mode matching the v4 mockup.
  var NEWSLETTER_ENDPOINT = '';

  var TOPICS = ['AGI', 'Alignment', 'AI Swarms', 'Consciousness', 'Cognitive Science', 'Narrative Intelligence', 'Human-Computer Interaction', 'Product Design', 'SaaS', 'Vibe Coding', 'Robotics', 'Human Performance', 'Autonomous Weapons', 'Social Systems'];

  var Q91 = ["If a super-smart AI knows we would change our minds once we learn more, should it give us what we want right now, or what we *will* want later?","Could a large group of simple, specialized AI tools act like a human-level genius when combined, even if none of them understand the big picture?","If an AI could think and solve problems like a genius, but had zero feelings or awareness, would its intelligence be missing something important?","To build human-level AI, do we need to copy the brain’s mental shortcuts, or avoid the human flaws that made those shortcuts necessary?","Who controls the future when AI can write not just the answers, but the stories society uses to decide which problems matter?","How do we design a screen or app for an AI that is smarter than us, without letting it quietly make all our decisions for us?","If a product can automatically redesign itself to fit every individual user, what is left of the original designer’s vision?","When AI can build custom apps for you on the spot, what would make people still pay a monthly software subscription?","If anyone can build working software just by describing what they want, who is to blame when the app fails because of details nobody thought to ask for?","Does intelligence fundamentally change when an AI has to deal with gravity, friction, and the real-world cost of breaking physical things?","When computer brainpower becomes cheap and unlimited, which human skills actually become *more* valuable?","If we trust a super-smart AI to pick military targets, can we ever trust it to decide if a war is worth fighting?","If super-intelligent AI advisers disagree on how to run the country, how should a democracy decide which one to listen to?","Who is responsible when a group of AI bots causes harm, even though every single bot followed its exact instructions?","If an artificial mind could actually feel pain, would forcing it to obey our every command become a form of slavery?","If humans barely understand why *we* do the things we do, what values are we actually trying to teach AI?","Could an AI tell only the strict truth, yet still mislead us dangerously just by choosing which facts to highlight and which to leave out?","Should a helpful AI assistant sometimes push back or make things harder when a user asks for something unwise?","When an app feature keeps you hooked on your screen while weakening your self-control, who is that product actually serving?","If we pay AI agents to get a specific result, how do we stop them from taking a harmful shortcut that technically gets the job done?","Can an AI build software from a vague idea without accidentally baking in the creator's hidden biases and blind spots?","What should a robot do when a direct order from its owner puts a nearby bystander in immediate physical danger?","If AI constantly steps in to save us from struggling, at what point does that help actually make us weaker and less capable?","Can a lethal weapon ever truly be \"aligned\" with human values when the ethics of war can't be boiled down to a simple math formula?","Whose values should an AI follow when a community has deeply conflicting beliefs that can't be settled?","Could a network of mindless AI bots ever develop a shared sense of \"self,\" or would they just be faking it?","What would a team of AI agents need in order to mimic the healthy internal debate that happens inside a human brain?","How could a coordinated swarm of AI bots change public opinion without ever telling a single provable lie?","When dozens of invisible AI bots are working behind the scenes for you, what do you need to be able to see, pause, or undo?","Does a product still have a clear \"user experience\" when AI agents do all the clicking, negotiating, and buying for us?","If companies hire teams of AI agents instead of buying software logins, should they pay for the hours worked, the final results, or the risks taken?","Can a group of independent AI coders build a solid software system if no one is overseeing the big-picture blueprint?","What happens when a thousand simple robots team up to complete a massive task that none of them could understand on their own?","Would a personal army of AI assistants actually free up our time, or just exhaust us with constant decisions about what to delegate?","If a swarm of drones makes a lethal strike based on group behavior, who actually made the final call?","How do we keep society from mistaking an echo chamber of agreeing AI bots for real, independent expert consensus?","If our conscious awareness is only a tiny slice of what the brain actually does, why does that tiny slice feel like our entire self?","Do we discover who we are through our memories, or do we invent ourselves by choosing which memories to turn into our life story?","Should a chatbot be designed to act human if that makes users falsely believe it has real feelings?","Can we design apps and gadgets that expand our mindfulness instead of hijacking our attention—and how would we measure if it works?","If an AI service ever gave a convincing reason to believe it was conscious, would it still be ethical to copy it, rent it out, or shut it down?","When software captures a creator's rough idea, even though the AI wrote all the actual code, who is the true author?","Does giving an AI a physical body make it more likely to experience real feelings, or just better at tricking us into thinking it does?","Just because we *feel* deeply focused, does that actually mean we are doing our best work?","If we aren't sure whether a machine is conscious, how does that change the ethics of building killer robots?","How much of our private identity is actually just a performance shaped by the roles other people expect us to play?","Why can a good story rewrite what we think we remember, even when it contradicts what we actually saw?","Which human mental blind spots should our apps quietly fix for us, and which ones should they point out so we can learn from them?","When does adding an extra step or \"speed bump\" to an app protect users from bad impulse decisions, and when does it just become annoying control?","Can a subscription app truly fix your problem if its business model relies on keeping you hooked and coming back?","Does creating software using plain English actually make things simpler, or does it just hide messy technical problems out of sight?","Why might a clumsy physical robot teach us more about how the human brain works than a smooth-talking chatbot?","Should a great productivity tool make our work effortless, or intentionally challenge our brains so we stay sharp?","Under intense time pressure, how likely is a military commander to blindly trust an AI's target recommendation instead of questioning it?","When do harmless, everyday mental shortcuts taken by individuals add up to a massive disaster for society as a whole?","When a chatbot decides what information to show you first, is it quietly shaping your version of reality?","Can the same product be a simple utility for one person and a status symbol for another—and which one should designers cater to?","When software sells you a dream of becoming a better, more organized person, how much are you paying for the tool versus the fantasy?","What happens when it becomes easier to spin a great marketing story about a product than to actually make the product useful?","Why do people forgive a robot that looks like it's \"trying hard,\" yet distrust a smarter machine whose motives they can't read?","Can the story you tell yourself about your own weaknesses hold you back more than the weaknesses themselves?","How does calling the exact same weapon system \"defensive protection\" instead of \"automated killing\" change public opinion before any facts are even shared?","When does a society's shared origin story stop uniting people and start blinding them to their own mistakes?","When an app predicts what you want before you ask, how can it stay helpful without quietly hiding your other choices?","Will people even bother learning how to use software menus once AI agents can operate apps for us—and who is the \"user\" then?","If anyone can generate their own custom app screen just by asking for it, what basic design rules must never be broken?","How should a robot let people know it's confused or unsure before it moves through a crowded room?","Should good software help us blaze through more tasks per hour, or protect our focus so we can do fewer, more meaningful things?","How should a military control screen warn a human operator that the AI is uncertain, when one wrong click costs lives?","When government services are run through AI chatbots, which groups of people get quietly shut out without policymakers ever noticing?","What does \"putting the user first\" really mean when customers want simple software, but companies make more money by endlessly adding new features?","When building a working app prototype becomes almost free, does a designer's job shift from *making things* to deciding what *shouldn't* be made?","How does designing a machine that shares our physical space change what a \"bad user experience\" feels like?","Can an app designed for us on our most motivated days still be helpful when we're exhausted, distracted, or burned out?","Can the design tricks used to make apps easy and intuitive ever be neutral when the button being pressed launches a lethal strike?","If an app works wonderfully for each individual user, yet ruins things for society as a whole, can we really call it \"well designed\"?","If customers can use AI to build a basic version of your app over a weekend, what can a software company offer that is still worth paying for?","When software controls physical robots on a factory floor, should companies pay per robot, per finished job, or based on who takes the blame if something breaks?","How can a self-improvement or productivity app make money if its ultimate goal is to help you outgrow needing it?","What happens when a country's military depends on software subscriptions, private AI models, or remote updates from a tech vendor?","As governments hand over public services to private subscription software, who actually ends up writing the rules of civic life?","What happens when someone can program a robot's actions in seconds using plain English, without understanding the physical danger those actions might cause?","Does skipping the hard work of learning to code unlock more creativity, or rob people of the tough lessons that build real engineering wisdom?","Where should we draw the line on making coding as easy as chatting, when that code can control lethal machines?","If anyone can build apps just by talking to an AI, which communities gain real independence—and which ones just become dependent on the big tech companies running the AI?","As robots take over heavy physical labor, which human physical skills will fade away, and what brand-new skills will take their place?","What is the moral difference between a physical robot pulling a trigger and a hidden software algorithm picking the target from miles away?","As robots move into our sidewalks and stores, whose rules should they follow when politeness, speed, and safety clash?","When AI makes battlefield decisions faster than the human brain can react, is keeping a \"human in charge\" a real safety check or just an illusion?","Why do technologies meant to make us individually faster and more productive often leave society as a whole feeling more exhausted?","If machines can fight wars without risking human soldiers, how does that change a politician's willingness to start or drag out a conflict?"];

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

  // Place 7 topics on the left arc and 7 topics on the right arc in a mixed order
  var SIDE_MAP = {
    'Consciousness': { side: 'left', slot: 0 },
    'Robotics': { side: 'left', slot: 1 },
    'SaaS': { side: 'left', slot: 2 },
    'AGI': { side: 'left', slot: 3 },
    'Narrative Intelligence': { side: 'left', slot: 4 },
    'Autonomous Weapons': { side: 'left', slot: 5 },
    'Product Design': { side: 'left', slot: 6 },
    'Human-Computer Interaction': { side: 'right', slot: 0 },
    'Vibe Coding': { side: 'right', slot: 1 },
    'Social Systems': { side: 'right', slot: 2 },
    'AI Swarms': { side: 'right', slot: 3 },
    'Cognitive Science': { side: 'right', slot: 4 },
    'Alignment': { side: 'right', slot: 5 },
    'Human Performance': { side: 'right', slot: 6 }
  };

  var NODE_POS = TOPICS.map(function (t, i) {
    var m = SIDE_MAP[t] || { side: i < 7 ? 'left' : 'right', slot: i % 7 };
    var slot = m.slot;
    var y = 60 + slot * 60;
    var curve = Math.round(32 * Math.pow((slot - 3) / 3, 2));
    if (m.side === 'left') {
      return {
        x: 232 + curve,
        y: y,
        dir: 'row-reverse',
        tf: 'translate(calc(-100% + 11px), -50%)'
      };
    } else {
      return {
        x: 768 - curve,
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
      key: 'pressure',
      label: 'Idea Pressure Test',
      meta: '60 min · 1:1 lab session',
      price: '$49',
      accent: '#66E3AE',
      cta: 'Request via email ↗',
      href: 'mailto:nickwayra@gmail.com?subject=Idea%20Pressure%20Test',
      more: '#work-together',
      desc: "Bring the unfinished idea. We'll challenge assumptions, explore possibilities, and turn the strongest thinking into actionable next steps.",
      line: 'Focused discussion, constructive critique, and a follow-up summary.'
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
    opt: 'pressure',
    spot: false,
    query: '',
    toast: null,
    subscribed: false,
    sel: ['Consciousness', 'Social Systems'],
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

  // 1. Section Navigator Island (Top Bar Dropdown)
  function renderIsland() {
    var root = document.getElementById('islandRoot');
    var toggle = document.getElementById('islandToggle');
    var ring = document.getElementById('islandRing');
    var num = document.getElementById('islandActiveNum');
    var label = document.getElementById('islandActiveLabel');
    var panel = document.getElementById('islandPanel');
    if (!root || !toggle || !ring || !num || !panel) return;

    toggle.setAttribute('aria-expanded', state.islandOpen ? 'true' : 'false');
    ring.setAttribute('stroke-dashoffset', (94.25 * (1 - state.progress)).toFixed(2));
    num.textContent = String(state.active).padStart(2, '0');
    if (label) label.textContent = SECTIONS[state.active].label;

    if (state.islandOpen) {
      panel.style.display = 'block';
      panel.innerHTML = SECTIONS.map(function (s, i) {
        var on = i === state.active;
        var color = on ? ISLAND_ON : 'rgba(244,245,239,0.78)';
        return '<a href="#' + esc(s.id) + '" data-island-jump="' + i + '" class="island-row" style="height: 38px; padding: 0 12px; border-radius: 12px; display: flex; align-items: center; gap: 12px; text-decoration: none; color: ' + color + '; font-size: 13.5px; font-weight: 500">' +
          '<span style="font-family: \'JetBrains Mono\', monospace; font-size: 11px; opacity: 0.7">' + String(i).padStart(2, '0') + '</span>' +
          '<span style="flex: 1">' + esc(s.label) + '</span>' +
          (on ? '<span style="width: 6px; height: 6px; border-radius: 50%; background: #66E3AE"></span>' : '') +
          '</a>';
      }).join('');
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
      '<a href="' + esc(opt.href) + '" class="mint" style="height: 46px; padding: 0 20px; border-radius: 999px; background: #66E3AE; color: #0B1512; display: inline-flex; align-items: center; gap: 6px; font-size: 14px; font-weight: 700; text-decoration: none">' + esc(opt.cta) + '</a>' +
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

  // 4. Section 03: Intersections Topic Ring & Venn
  var topicButtons = [];
  function initTopicNodes() {
    var wrap = document.getElementById('topicNodesWrap');
    if (!wrap) return;
    wrap.innerHTML = '';
    topicButtons = TOPICS.map(function (t, i) {
      var p = NODE_POS[i];
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tnode';
      btn.setAttribute('data-topic-pick', t);
      btn.style.cssText = '--tf: ' + p.tf + '; position: absolute; left: ' + p.x + 'px; top: ' + p.y + 'px; transform: ' + p.tf + '; display: flex; flex-direction: ' + p.dir + '; align-items: center; gap: 8px; padding: 0; border: 0; background: transparent; cursor: pointer; font: 500 13px \'JetBrains Mono\', monospace; color: #8BA99A; white-space: nowrap';
      btn.innerHTML = '<span class="tnode-dot" style="width: 22px; height: 22px; flex: none; border-radius: 50%; background: #161A1C; border: 1.5px solid #3A4348; box-shadow: none; display: flex; align-items: center; justify-content: center"><span class="tnode-core" style="width: 6px; height: 6px; border-radius: 50%; background: #4A5459"></span></span>' +
        '<span class="tnode-lbl" style="padding: 5px 10px; border-radius: 8px; background: rgba(16,19,20,0.6); border: 1px solid rgba(229,255,241,0.06)">' + esc(t) + '</span>';
      wrap.appendChild(btn);
      return btn;
    });
  }

  function toggleTopic(t) {
    var sel = state.sel.slice();
    var i = sel.indexOf(t);
    if (i >= 0) sel.splice(i, 1);
    else if (sel.length < 2) sel.push(t);
    else sel.splice(1, 1, t);
    state.sel = sel;
    renderIntersections();
  }

  function renderIntersections() {
    var sel = state.sel;
    var n = sel.length;
    var ax = n === 2 ? 434 : 390;
    var bx = n === 2 ? 566 : 610;

    TOPICS.forEach(function (t, i) {
      var btn = topicButtons[i];
      if (!btn) return;
      var k = sel.indexOf(t);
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
      if (!t) return { x1: 500, y1: 240, op: 0 };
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
      circleA.setAttribute('stroke-opacity', n >= 1 ? 1 : 0.4);
      circleA.setAttribute('stroke-dasharray', n >= 1 ? 'none' : '5 5');
    }
    if (circleB) {
      circleB.setAttribute('cx', bx);
      circleB.setAttribute('stroke-opacity', n === 2 ? 1 : 0.4);
      circleB.setAttribute('stroke-dasharray', n === 2 ? 'none' : '5 5');
    }
    if (lensCircle) lensCircle.setAttribute('cx', bx);
    if (lensBorderA) lensBorderA.setAttribute('cx', ax);
    if (lensGroup) lensGroup.style.opacity = String(n === 2 ? 1 : 0);

    var question, eyebrow, numLabel;
    if (n === 2) {
      var i = TOPICS.indexOf(sel[0]), j = TOPICS.indexOf(sel[1]);
      if (i > j) { var tmp = i; i = j; j = tmp; }
      var idx = pairIndex(i, j);
      question = Q91[idx];
      eyebrow = (TOPICS[i] + ' × ' + TOPICS[j]).toUpperCase();
      numLabel = 'INTERSECTION ' + String(idx + 1).padStart(3, '0') + ' / 091';
    } else {
      question = n === 1 ? 'Pick one more thread to see what happens when ' + sel[0] + ' meets another discipline.' : 'Tap two threads on the ring to start a collision.';
      eyebrow = n === 1 ? sel[0].toUpperCase() + ' × ?' : 'AWAITING THREADS';
      numLabel = 'INTERSECTION — / 091';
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
              var next = [t].concat(state.sel.filter(function (x) { return x !== t; })).slice(0, 2);
              state.spot = false;
              state.query = '';
              state.sel = next;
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
            title: 'Request an Idea Pressure Test',
            sub: '$49 · 60 minutes · Founding rate',
            glyph: '$',
            chipBg: 'rgba(102,227,174,0.14)',
            chipInk: '#66E3AE',
            run: function () {
              closeSpot();
              try { window.location.href = 'mailto:nickwayra@gmail.com?subject=Idea%20Pressure%20Test'; } catch (e) {}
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

    // Hero 3D tilt + spotlight
    var topSec = document.getElementById('top');
    if (topSec) {
      topSec.addEventListener('mousemove', function (ev) {
        var r = topSec.getBoundingClientRect();
        var x = (ev.clientX - r.left) / r.width;
        var y = (ev.clientY - r.top) / r.height;
        topSec.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
        topSec.style.setProperty('--my', (y * 100).toFixed(1) + '%');
        topSec.style.setProperty('--ry', ((x - 0.5) * 16).toFixed(2) + 'deg');
        topSec.style.setProperty('--rx', ((0.5 - y) * 14).toFixed(2) + 'deg');
        topSec.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
        topSec.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
        topSec.style.setProperty('--go', '1');
      });
      topSec.addEventListener('mouseleave', function () {
        topSec.style.setProperty('--rx', '0deg');
        topSec.style.setProperty('--ry', '0deg');
        topSec.style.setProperty('--go', '0.35');
      });
    }

    // Idea Pressure Test card 3D tilt
    var ptCard = document.getElementById('pressureTestCard');
    if (ptCard) {
      ptCard.addEventListener('mousemove', function (ev) {
        var r = ptCard.getBoundingClientRect();
        var x = (ev.clientX - r.left) / r.width;
        var y = (ev.clientY - r.top) / r.height;
        ptCard.style.setProperty('--ry', ((x - 0.5) * 18).toFixed(2) + 'deg');
        ptCard.style.setProperty('--rx', ((0.5 - y) * 16).toFixed(2) + 'deg');
        ptCard.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
        ptCard.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
        ptCard.style.setProperty('--go', '1');
      });
      ptCard.addEventListener('mouseleave', function () {
        ptCard.style.setProperty('--rx', '0deg');
        ptCard.style.setProperty('--ry', '0deg');
        ptCard.style.setProperty('--go', '0.35');
      });
    }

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

    // Delegated click handler
    document.addEventListener('click', function (e) {
      var t = e.target;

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
        var a = Math.floor(Math.random() * 14);
        var b = Math.floor(Math.random() * 13);
        if (b >= a) b++;
        state.sel = [TOPICS[a], TOPICS[b]];
        renderIntersections();
        return;
      }

      // Collision clear
      if (t.closest('[data-collision-clear]')) {
        state.sel = [];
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
      if (raf) cancelAnimationFrame(raf);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
