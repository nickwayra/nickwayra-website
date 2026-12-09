(function () {
  'use strict';

  // Optional form backend endpoint (e.g. Formspree / Kit / custom webhook).
  // When empty, the form runs in front-end confirmation mode matching the v4 mockup.
  var NEWSLETTER_ENDPOINT = '';
  // Public Stripe Payment Link URL for "Buy me a black coffee"
  var STRIPE_TIP_URL = 'https://buy.stripe.com/7sYdR85Sm9XxgNdfAxfQI00';

  var SLIDES = [
    { src: 'assets/img/barcelona.jpg', place: 'Barcelona', country: 'Spain', coord: '41.39°N 2.17°E', left: '16px', right: 'auto', top: '96px', w: 196, h: 234, r: -6, d: 22 },
    { src: 'assets/img/san-diego-dusk.jpg', place: 'San Diego', country: 'California', coord: '32.72°N 117.16°W', left: '56px', right: 'auto', top: '430px', w: 190, h: 224, r: 4, d: 30 },
    { src: 'assets/img/big-bear.jpg', place: 'Big Bear', country: 'California', coord: '34.24°N 116.91°W', left: 'auto', right: '18px', top: '88px', w: 204, h: 242, r: 5, d: 28 },
    { src: 'assets/img/ucsd-night.jpg', place: 'UCSD', country: 'La Jolla, California', coord: '32.88°N 117.23°W', left: 'auto', right: '52px', top: '434px', w: 190, h: 220, r: -4, d: 20 }
  ];

  var LENSES = [
    { key: 'mind', num: '01', name: 'Mind', short: 'Psychology', tagline: 'MIND · PSYCHOLOGY · PHILOSOPHY · COGNITION', title: 'Architecture of belief.', copy: 'Belief, attention, consciousness, and the internal stories we use to make sense of reality and ourselves.', tags: ['Psychology', 'Philosophy', 'Cognition'], bg: 'linear-gradient(140deg, #E3F6EC 0%, #C9EAD8 100%)', ink: '#163D30', tab: 'rgba(255,255,255,0.82)' },
    { key: 'world', num: '02', name: 'World', short: 'Culture', tagline: 'WORLD · CULTURE · TRAVEL · HUMAN CONNECTION', title: 'Life across borders.', copy: 'How cultures shape behavior, why societies develop the way they do, and how unfamiliar environments challenge our assumptions.', tags: ['Culture', 'Travel', 'Human connection'], bg: 'linear-gradient(140deg, #FCE9D0 0%, #F4CF9E 100%)', ink: '#4A2F0A', tab: 'rgba(255,255,255,0.8)' },
    { key: 'future', num: '03', name: 'Future', short: 'Technology', tagline: 'FUTURE · AI · TECHNOLOGY · INNOVATION', title: 'Building for tomorrow.', copy: 'Futurism, AI, extended reality, and the friction between emerging technology and human agency.', tags: ['AI', 'Technology', 'Innovation'], bg: 'linear-gradient(140deg, #F4E2E6 0%, #E2BFC7 100%)', ink: '#4A1F25', tab: 'rgba(255,255,255,0.78)' }
  ];

  var SHELF = [
    { key: 'writing', num: '01', label: 'Writing', glyph: '✎', status: '[ In development ]', lens: 'Mind × World · Monograph · Essay series', headline: 'On Curiosity, Culture & the Stories We Live By', desc: 'Writing is where I slow down a question to see what holds up under scrutiny—exploring psychology, philosophy, cultural differences, and how technology reshapes human behavior.', tags: ['Cultural essays', 'Academic papers', 'Field notes'], cta: 'Browse Research Library ↗', href: '/research/', bg: 'linear-gradient(160deg, #DCEFE2 0%, #C6E3CF 100%)', ink: '#163D30', orb1: 'rgba(232,180,91,0.3)', orb2: 'rgba(232,180,91,0.7)', rule: 'rgba(22,61,48,0.18)', chip: 'rgba(255,255,255,0.6)', ctaBg: '#163D30', ctaInk: '#F4F5EF' },
    { key: 'video', num: '02', label: 'Video essays', glyph: '▶', status: '[ Channel active ]', lens: 'World × Future · Video essays · Talks', headline: 'Thinking Out Loud: Perspectives on People, Places & Systems', desc: 'Some thoughts come alive best when spoken face-to-face. Across long-form YouTube talks and daily short-form series, I explore human psychology, language, travel reflections, and everyday observations.', tags: ['Long-form video essays', 'Daily Yaps', 'Real-world stories'], cta: 'Watch on YouTube ↗', href: 'https://www.youtube.com/@nickwayra', bg: 'linear-gradient(160deg, #1B5A42 0%, #102820 100%)', ink: '#E5FFF1', orb1: 'rgba(102,227,174,0.1)', orb2: 'rgba(102,227,174,0.2)', rule: 'rgba(229,255,241,0.18)', chip: 'rgba(229,255,241,0.12)', ctaBg: '#66E3AE', ctaInk: '#102820' },
    { key: 'audio', num: '03', label: 'Audio', glyph: '♫', status: '[ In development ]', lens: 'Mind × Conversation · Voice notes · Dialogues', headline: 'Unfiltered Reflections & Late-Night Questions', desc: 'Not every idea needs a scripted production. This space is designed for raw voice recordings, travel audio notes captured in unfamiliar cities, and long-form conversations with interesting minds.', tags: ['Travel voice memos', 'Recorded dialogues', 'Philosophical notes'], cta: 'Book a live 1:1 conversation', href: '#conversations', bg: 'linear-gradient(160deg, #7E414A 0%, #4E2329 100%)', ink: '#F7EEEF', orb1: 'rgba(232,180,91,0.14)', orb2: 'rgba(232,180,91,0.3)', rule: 'rgba(247,238,239,0.2)', chip: 'rgba(247,238,239,0.14)', ctaBg: '#F7EEEF', ctaInk: '#4E2329' },
    { key: 'creative', num: '04', label: 'Creative work', glyph: '✦', status: '[ Experimental ]', lens: 'Mind × World × Future · Cross-medium', headline: 'Cartography, Visual Storytelling & Interactive Essays', desc: 'When a standard article or video isn’t the right container for an idea, I like building interactive experiences—like the Travel Atlas below or the Interdisciplinary Collision Engine over in X Labs.', tags: ['Interactive cartography', 'Photographic series', 'Speculative essays'], cta: 'Explore the Travel Atlas', href: '#atlas', bg: 'linear-gradient(160deg, #FBE5C8 0%, #EFC797 100%)', ink: '#4A2F0A', orb1: 'rgba(22,116,81,0.12)', orb2: 'rgba(200,50,70,0.26)', rule: 'rgba(74,47,10,0.18)', chip: 'rgba(255,255,255,0.55)', ctaBg: '#4A2F0A', ctaInk: '#FBE5C8' }
  ];

  var PLACES = [{"id":"usa","n":"United States","reg":"northamerica","intro":"A continent-scale patchwork of cities, landscapes, and subcultures—where ambition, reinvention, and vastly different ways of living exist side by side.","x":20.43,"y":29.73,"e":[{"k":"reflection","p":"How scale and mobility shape the American idea of reinvention.","b":"Living and traveling across the US reveals how strongly geography and local culture shape everyday assumptions about work, community, and independence. Personal essays from here will be added as the archive is organized.","t":["Culture & Identity","Urban vs. Open Space","Reinvention"]},{"k":"photo","p":"Cities, highways, and everyday scenes across the States.","b":"Reserved for personal photographs capturing neighborhoods, coastlines, and candid moments from time spent across the US.","t":["Personal Photography","Street & Landscape","Archive Slot"]},{"k":"audio","p":"Spoken reflections on pace of life, conversation culture, and contrast.","b":"Reserved for recorded voice memos and conversational reflections comparing American social rhythms with life abroad.","t":["Voice Memo Slot","Social Rhythms","Perspective"]}]},{"id":"canada","n":"Canada","reg":"northamerica","intro":"Vast natural scale paired with multicultural cities and a distinct civic calm across provinces and languages.","x":18.29,"y":17.4,"e":[{"k":"reflection","p":"Politeness, pluralism, and how cities feel when cultures overlap.","b":"Reflections on how Canadian cities balance international diversity, public order, and relationship with nature. Full written entry incoming.","t":["Civic Culture","Multicultural Cities","North America"]},{"k":"photo","p":"Northern light, urban neighborhoods, and open landscapes.","b":"Reserved for personal photographs from Canada—being curated from my travel archive.","t":["Personal Photography","Architecture & Nature","Archive Slot"]},{"k":"audio","p":"Firsthand impressions recorded while exploring.","b":"Reserved for short audio notes on language, social warmth, and subtle cross-border differences.","t":["Voice Memo Slot","Cross-Border Notes"]}]},{"id":"mexico","n":"Mexico","reg":"latam","intro":"Deep history, extraordinary food, warm social fabric, and cities where street life, art, and family connection are woven into every hour of the day.","x":19.43,"y":40.97,"e":[{"k":"reflection","p":"What happens when public plazas and shared meals anchor daily life.","b":"Exploring how warmth, humor, and presence shape everyday human interactions in Mexico—and how that contrasts with more individualistic societies.","t":["Social Warmth","Public Life","Culture & Food"]},{"k":"photo","p":"Color, architecture, markets, and street scenes from Mexico.","b":"Reserved for personal photographs from time in Mexico—being selected and captioned for the journal.","t":["Personal Photography","Street Life","Archive Slot"]},{"k":"audio","p":"Language, hospitality, and the rhythm of Spanish conversation.","b":"Reserved for voice reflections on language, expression, and memorable encounters.","t":["Voice Memo Slot","Language & Connection"]}]},{"id":"ecuador","n":"Ecuador","reg":"latam","intro":"The Andes, Pacific coast, Amazon, and temperate highland cities in one compact country—a place of deep personal connection and perspective.","x":26.17,"y":59.1,"e":[{"k":"reflection","p":"Four worlds in one country: altitude, geography, and human pace.","b":"How moving between highland Andean cities and the coast changes the rhythm of daily life, community ties, and what people value most.","t":["Andean Perspective","Lived Experience","Community"]},{"k":"photo","p":"Highland valleys, historic streets, and everyday moments in Ecuador.","b":"Reserved for personal photographs and visual stories from Ecuador.","t":["Personal Photography","Andes & Coast","Archive Slot"]},{"k":"audio","p":"Personal stories, roots, and reflections on home and abroad.","b":"Reserved for spoken reflections on identity, family, and seeing the world from two hemispheres.","t":["Voice Memo Slot","Identity & Perspective"]}]},{"id":"spain","n":"Spain","reg":"europe","intro":"Walkable plazas, late dinners, expressive conversation, and a culture designed around actually being outside with other people.","x":47.51,"y":28.86,"e":[{"k":"reflection","p":"Sobremesa and the art of not rushing away from the table.","b":"How Spanish urban design and social customs turn everyday meals and evening walks into genuine community—and what that teaches us about time.","t":["Sobremesa","Walkable Cities","Social Architecture"]},{"k":"photo","p":"Plazas, architecture, and golden-hour streets in Spain.","b":"Reserved for personal photographs from Spain—being organized for the visual archive.","t":["Personal Photography","Iberia","Archive Slot"]},{"k":"audio","p":"Notes on rhythm, directness, and living in the present.","b":"Reserved for audio field notes recorded from time spent in Spain.","t":["Voice Memo Slot","Daily Rhythm"]}]},{"id":"portugal","n":"Portugal","reg":"europe","intro":"Tiled facades, Atlantic light, steep hills, and a reflective, unhurried coastal sensibility.","x":46.2,"y":29.3,"e":[{"k":"reflection","p":"Atlantic stillness and the emotional texture of old neighborhoods.","b":"Exploring why certain coastal places invite slower thinking, long walks, and quiet conversation.","t":["Coastal Pace","Memory & Place","Iberia"]},{"k":"photo","p":"Azulejos, viewpoints, and Atlantic light across Portugal.","b":"Reserved for personal photographs from Portugal.","t":["Personal Photography","Atlantic Coast","Archive Slot"]},{"k":"audio","p":"Spoken impressions on atmosphere and tempo.","b":"Reserved for voice reflections from Portugal.","t":["Voice Memo Slot","Atmosphere"]}]},{"id":"france","n":"France","reg":"europe","intro":"Where café debate, aesthetics, regional pride, and a fierce protection of everyday quality of life shape the public square.","x":49.26,"y":24.08,"e":[{"k":"reflection","p":"Why treating conversation and aesthetics seriously changes daily life.","b":"Observations on how French culture approaches disagreement, ideas, food, and the boundary between work and life.","t":["Intellectual Culture","Aesthetics","Public Space"]},{"k":"photo","p":"Boulevards, cafés, and coastal corners of France.","b":"Reserved for personal travel photography from France.","t":["Personal Photography","Western Europe","Archive Slot"]},{"k":"audio","p":"Notes on conversation as a cultural sport.","b":"Reserved for spoken field notes from France.","t":["Voice Memo Slot","Dialogue"]}]},{"id":"monaco","n":"Monaco","reg":"europe","intro":"A vertical Mediterranean microstate carved into the cliffs of the Riviera—a study in density, spectacle, and contrast.","x":50.69,"y":26.29,"e":[{"k":"reflection","p":"What a two-square-kilometer world on the Mediterranean reveals about status and space.","b":"Observing the surreal architecture, harbor geometry, and human theater of one of the smallest and most concentrated places on Earth.","t":["Microstate","Mediterranean","Observation"]},{"k":"photo","p":"Cliffside roads, harbor views, and Riviera geometry.","b":"Reserved for personal photographs from Monaco.","t":["Personal Photography","Riviera","Archive Slot"]},{"k":"audio","p":"Firsthand impressions from the Côte d’Azur.","b":"Reserved for short audio notes on Monaco.","t":["Voice Memo Slot","Field Impression"]}]},{"id":"italy","n":"Italy","reg":"europe","intro":"Layered history in every stone, expressive human warmth, and an instinctive devotion to beauty, gesture, and the shared table.","x":52.17,"y":27.12,"e":[{"k":"reflection","p":"Living inside history without treating it like a museum.","b":"How Italian towns and cities blend ancient architecture with loud, vibrant, modern human connection—and how beauty shapes mood.","t":["History & Beauty","Human Expression","Piazza Life"]},{"k":"photo","p":"Piazzas, architecture, and everyday moments in Italy.","b":"Reserved for personal photographs from Italy.","t":["Personal Photography","Southern Europe","Archive Slot"]},{"k":"audio","p":"Notes on gesture, voice, and la passeggiata.","b":"Reserved for audio reflections from Italy.","t":["Voice Memo Slot","Culture & Ritual"]}]},{"id":"germany","n":"Germany","reg":"europe","intro":"Precision, deep philosophical and historical consciousness, and cities that balance industrial strength with countercultural creativity.","x":51.54,"y":20.96,"e":[{"k":"reflection","p":"Structure, directness, and the freedom that comes from clear rules.","b":"Exploring how German directness in communication and high-trust public systems create a distinct kind of social trust.","t":["Communication Style","Social Trust","Central Europe"]},{"k":"photo","p":"Architecture, transit, and neighborhood character in Germany.","b":"Reserved for personal photographs from Germany.","t":["Personal Photography","Urban Form","Archive Slot"]},{"k":"audio","p":"Reflections on directness vs. small talk across cultures.","b":"Reserved for spoken observations from Germany.","t":["Voice Memo Slot","Cross-Cultural"]}]},{"id":"netherlands","n":"Netherlands","reg":"europe","intro":"Human-scale canals, bicycles outnumbering cars, pragmatic openness, and some of the most thoughtfully designed urban space in the world.","x":50.09,"y":20.16,"e":[{"k":"reflection","p":"How designing cities for bicycles and pedestrians changes how people interact.","b":"When streets aren’t dominated by heavy traffic, the entire soundscape and psychological feel of a city shifts.","t":["Human-Scale Design","Pragmatism","Urban Psychology"]},{"k":"photo","p":"Canals, brick gables, and cycling streets in the Netherlands.","b":"Reserved for personal photographs from the Netherlands.","t":["Personal Photography","Canals & Streets","Archive Slot"]},{"k":"audio","p":"Spoken notes on Dutch openness and international life.","b":"Reserved for voice memos from the Netherlands.","t":["Voice Memo Slot","Urban Life"]}]},{"id":"uk","n":"United Kingdom","reg":"europe","intro":"Global crossroads, dry wit, literary history, and neighborhoods where centuries of tradition meet every corner of the modern world.","x":48,"y":18.85,"e":[{"k":"reflection","p":"Humor, understatement, and the layered codes of British conversation.","b":"Observing how irony, pub culture, and unspoken social rules operate in one of the world’s most international crossroads.","t":["Language & Wit","Global Crossroads","Tradition & Modernity"]},{"k":"photo","p":"Streets, parks, and historic corners across the UK.","b":"Reserved for personal photographs from the United Kingdom.","t":["Personal Photography","United Kingdom","Archive Slot"]},{"k":"audio","p":"Reflections on English across accents, classes, and cultures.","b":"Reserved for audio notes from the UK.","t":["Voice Memo Slot","Communication"]}]},{"id":"greece","n":"Greece","reg":"europe","intro":"Ancient philosophical roots, sunlit coastlines, and a culture of hospitality where strangers are still welcomed into long conversations.","x":54.86,"y":29.59,"e":[{"k":"reflection","p":"Walking where the oldest questions about human nature were first argued.","b":"Reflections on philoxenia (hospitality), Mediterranean rhythm, and the continuity between ancient inquiry and everyday Greek life.","t":["Philosophy & Roots","Hospitality","Mediterranean"]},{"k":"photo","p":"Aegean light, ancient ruins, and lively evening streets in Greece.","b":"Reserved for personal photographs from Greece.","t":["Personal Photography","Aegean","Archive Slot"]},{"k":"audio","p":"Spoken impressions from Athens and the coast.","b":"Reserved for voice reflections from Greece.","t":["Voice Memo Slot","Perspective"]}]},{"id":"japan","n":"Japan","reg":"asia","intro":"An extraordinary coexistence of hyper-modern precision and quiet centuries-old ritual—where attention to detail and consideration for others are elevated to an art form.","x":88.06,"y":31.76,"e":[{"k":"reflection","p":"What happens when a society treats even the smallest daily task as a craft.","b":"Experiencing Japan challenges almost every Western assumption about how a massive metropolis can feel peaceful, safe, and deeply considerate.","t":["Craft & Attention","Social Harmony","Contrast"]},{"k":"photo","p":"Neon alleys, quiet shrines, transit precision, and street scenes in Japan.","b":"Reserved for personal photographs from Japan.","t":["Personal Photography","East Asia","Archive Slot"]},{"k":"audio","p":"Audio notes on silence, respect, and sensory contrast.","b":"Reserved for voice memos recorded in Japan.","t":["Voice Memo Slot","Cultural Contrast"]}]},{"id":"thailand","n":"Thailand","reg":"asia","intro":"Kinetic night markets, ornate temples, tropical coastlines, and a social philosophy that meets life’s friction with warmth and grace.","x":77.43,"y":46.99,"e":[{"k":"reflection","p":"Sanuk, sabai, and the wisdom of not taking every moment too pesado.","b":"How Thai culture balances bustling street energy with spiritual calm, warmth, and an ability to let minor stresses roll off.","t":["Warmth & Calm","Street Culture","Southeast Asia"]},{"k":"photo","p":"Night markets, temples, and coastal horizons in Thailand.","b":"Reserved for personal photographs from Thailand.","t":["Personal Photography","Southeast Asia","Archive Slot"]},{"k":"audio","p":"Firsthand impressions on hospitality and sensory energy.","b":"Reserved for audio notes from Thailand.","t":["Voice Memo Slot","Travel Journal"]}]},{"id":"vietnam","n":"Vietnam","reg":"asia","intro":"A river of scooters, sidewalk coffee stools, relentless forward momentum, and some of the most vibrant street-level social life anywhere on the planet.","x":79.43,"y":46.41,"e":[{"k":"reflection","p":"How chaos on the surface reveals an intricate, self-organizing rhythm underneath.","b":"Crossing the street or sitting at a tiny plastic sidewalk table in Vietnam teaches you immediately about flow, adaptability, and collective momentum.","t":["Emergent Order","Street Coffee Culture","Momentum"]},{"k":"photo","p":"Sidewalk cafés, lantern streets, and landscapes in Vietnam.","b":"Reserved for personal photographs from Vietnam.","t":["Personal Photography","Vietnam","Archive Slot"]},{"k":"audio","p":"Spoken notes on energy, optimism, and human connection.","b":"Reserved for voice memos from Vietnam.","t":["Voice Memo Slot","Street Soundscape"]}]},{"id":"philippines","n":"Philippines","reg":"asia","intro":"An archipelago of thousands of islands, deep warmth, boundless hospitality, and an innate musicality and resilience woven into daily conversation.","x":83.43,"y":48.59,"e":[{"k":"reflection","p":"Bayanihan, warmth, and what genuine hospitality feels like.","b":"Observing how connection, communal spirit (bayanihan), and warmth define daily interactions across the islands—where strangers are treated like family from the first greeting.","t":["Hospitality & Family","Island Life","Southeast Asia"]},{"k":"photo","p":"Coastal horizons, island transit, and everyday warmth across the Philippines.","b":"Reserved for personal photographs and visual stories from the Philippines.","t":["Personal Photography","Archipelago","Archive Slot"]},{"k":"audio","p":"Spoken impressions on language, humor, and social warmth.","b":"Reserved for audio notes and reflections from time in the Philippines.","t":["Voice Memo Slot","Humor & Warmth"]}]}];

  var REGION_INFO = {
    northamerica: { label: 'North America', eyebrow: 'North America · 2 countries', name: 'Scale, reinvention, and continental horizons.', note: 'Across the United States and Canada, vast geography meets hyper-diverse cities—offering a lens into how mobility, ambition, and pluralism shape modern life.', themes: 'Urban identity vs. open space · Work and ambition · Multicultural cities · Cross-border perspectives', c: [22, 28], s: 2.4, bg: '#E1F5EA', border: '#BFE3CF', dot: '#167451' },
    latam: { label: 'Latin America', eyebrow: 'Latin America · 2 countries', name: 'Warmth, presence, and life lived in community.', note: 'From Mexico to the Andes and coast of Ecuador, daily life is anchored by family, plazas, shared meals, and an unmistakable human warmth.', themes: 'Public plazas & community · Language & humor · Andean & coastal rhythms · Two-hemisphere identity', c: [23, 50], s: 2.2, bg: '#FBE7CC', border: '#EFCB97', dot: '#E8B45B' },
    europe: { label: 'Europe', eyebrow: 'Europe · 9 countries', name: 'Layered history, walkable cities, and distinct ways of living.', note: 'Crossing borders in Europe reveals how differently neighboring societies organize work, leisure, conversation, architecture, and the public square.', themes: 'Walkable urban design · Sobremesa & café debate · Historical continuity · Communication codes', c: [50.5, 24.5], s: 4.0, bg: '#E1F5EA', border: '#BFE3CF', dot: '#167451' },
    asia: { label: 'Asia', eyebrow: 'East & Southeast Asia · 4 countries', name: 'Precision, momentum, and philosophies that reframe the everyday.', note: 'Exploring Japan, Thailand, Vietnam, and the Philippines challenges familiar Western assumptions—from quiet craft and consideration to kinetic street life, island warmth, and emergent order.', themes: 'Craft & mindfulness · Street-level vibrancy · Island hospitality & warmth · Sensory contrast', c: [82.5, 40], s: 3.0, bg: '#F1DDE1', border: '#DDBAC1', dot: '#773B42' }
  };

  var KIND = {
    reflection: { label: 'Reflection', format: 'Field note · written reflection', bg: '#EAF5EE' },
    photo: { label: 'Photos', format: 'Visual journal · photographic archive', bg: '#FBEFDD' },
    audio: { label: 'Voice note', format: 'Voice note · spoken observation', bg: '#F3E4E7' }
  };

  var ISLAND_ON = '#66E3AE';
  var SECTIONS = [
    { id: 'top', label: 'Ideas worth thinking about' },
    { id: 'ideas', label: 'Ideas & perspectives' },
    { id: 'media', label: 'Media & research' },
    { id: 'atlas', label: 'The Travel Atlas' },
    { id: 'conversations', label: 'Conversation Studio' },
    { id: 'how', label: 'How it works' },
    { id: 'about', label: 'About Nick' },
    { id: 'connect', label: 'Connect' }
  ];

  var OPTS = [
    { key: 'yap', label: '1-on-1 Yap Session', meta: '30 min · Open conversation · Introductory offer', price: '$10', accent: '#167451', tint: '#EAF5EE',
      desc: 'Bring a life dilemma, a relationship question, a philosophical rabbit hole, or an idea you\u2019ve been sitting on.', line: 'No pressure, no judgment. Just a genuine conversation, wherever it takes us.',
      summary: '30 min · Google Meet', cal: 'https://calendly.com/nickwayra/conversation', more: '/yap-session/' },
    { key: 'intro', label: 'Real-World English · Intro', meta: '30 min · Fluency & confidence', price: '$10', accent: '#773B42', tint: '#F6EAEC',
      desc: 'Forget stiff textbook drills. Practice everyday English through natural conversations about life, travel, culture, work, or anything that interests you.', line: 'Build confidence, improve fluency, and learn to express yourself more naturally.',
      summary: '30-min intro · Google Meet', cal: 'https://calendly.com/nickwayra/real-world-english-intro-session', more: '/english-conversation/' },
    { key: 'full', label: 'Real-World English · Full hour', meta: '60 min · Fluency & confidence', price: '$20', accent: '#773B42', tint: '#F6EAEC',
      desc: 'Forget stiff textbook drills. Practice everyday English through natural conversations about life, travel, culture, work, or anything that interests you.', line: 'Build confidence, improve fluency, and learn to express yourself more naturally.',
      summary: '60 min · Google Meet', cal: 'https://calendly.com/nickwayra/real-world-english-60-minute-session', more: '/english-conversation/' }
  ];

  var state = {
    progress: 0,
    active: 0,
    islandOpen: false,
    sheet: false,
    opt: 'yap',
    toast: null,
    subscribed: false,
    lens: 'mind',
    media: 'writing',
    region: 'all',
    country: null,
    entry: 0,
    postcard: null
  };

  var toastT = null;
  var raf = null;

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
        '<button type="button" data-open-sheet class="mobile-menu-book" style="display: none; width: 100%; height: 42px; margin-bottom: 10px; border: 0; border-radius: 12px; background: #66E3AE; color: #102820; font: 700 13.5px Inter, system-ui, sans-serif; align-items: center; justify-content: center; gap: 6px; cursor: pointer">Book a session ↗</button>' +
        '<div style="padding: 4px 12px 6px; font-family: \'JetBrains Mono\', monospace; font-size: 10px; font-weight: 700; letter-spacing: 0.12em; color: rgba(244,245,239,0.45)">ON THIS PAGE</div>' +
        sectionLinks +
        '<div style="margin-top: 8px; padding-top: 10px; border-top: 1px solid rgba(244,245,239,0.12)">' +
        '<div style="padding: 0 12px 6px; font-family: \'JetBrains Mono\', monospace; font-size: 10px; font-weight: 700; letter-spacing: 0.12em; color: #E8B45B">SEPARATE ARCHIVE</div>' +
        '<a href="/research/" class="island-row" style="padding: 10px 12px; border-radius: 13px; background: rgba(102, 227, 174, 0.1); border: 1px solid rgba(102, 227, 174, 0.24); display: flex; align-items: center; justify-content: space-between; gap: 10px; text-decoration: none; color: #F4F5EF">' +
        '<span style="display: flex; align-items: center; gap: 10px"><span style="font-size: 14px; color: #66E3AE">▤</span><span><span style="display: block; font-size: 13.5px; font-weight: 600">Research Library</span><span style="display: block; font-family: \'JetBrains Mono\', monospace; font-size: 10px; color: rgba(244,245,239,0.62)">Papers, essays &amp; notes</span></span></span>' +
        '<span style="padding: 3px 7px; border-radius: 999px; background: rgba(102, 227, 174, 0.18); font-family: \'JetBrains Mono\', monospace; font-size: 9.5px; font-weight: 700; color: #66E3AE; white-space: nowrap">PAGE ↗</span>' +
        '</a>' +
        '</div>';
    } else {
      panel.style.display = 'none';
    }
  }

  // 2. Section 01: Three Lenses
  function renderLenses() {
    var stage = document.getElementById('lensStage');
    var tabsEl = document.getElementById('lensTabs');
    var contentEl = document.getElementById('lensContent');
    var artEl = document.getElementById('lensArt');
    if (!stage || !tabsEl || !contentEl || !artEl) return;

    var lens = LENSES.find(function (l) { return l.key === state.lens; }) || LENSES[0];
    stage.style.background = lens.bg;

    tabsEl.innerHTML = LENSES.map(function (l) {
      var on = l.key === state.lens;
      var bg = on ? lens.tab : 'rgba(255,255,255,0.18)';
      var border = on ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.35)';
      var shadow = on ? '0 18px 36px -24px rgba(16,40,32,0.45)' : 'none';
      return '<button type="button" role="tab" aria-selected="' + (on ? 'true' : 'false') + '" data-lens-pick="' + esc(l.key) + '" class="lens-tab" style="text-align: left; padding: 18px 22px; border-radius: 22px; border: 1px solid ' + border + '; background: ' + bg + '; box-shadow: ' + shadow + '; cursor: pointer; font-family: Inter, system-ui, sans-serif">' +
        '<span class="lens-tab-meta" style="display: flex; justify-content: space-between; font-family: \'JetBrains Mono\', monospace; font-size: 11px; font-weight: 600; color: ' + lens.ink + '"><span>' + esc(l.num) + '</span><span class="lens-tab-short">' + esc(l.short) + '</span></span>' +
        '<span class="lens-tab-name" style="display: block; margin-top: 8px; font-family: \'Instrument Serif\', Georgia, serif; font-size: 32px; line-height: 1; color: ' + lens.ink + '">' + esc(l.name) + '</span>' +
        '</button>';
    }).join('');

    contentEl.style.color = lens.ink;
    contentEl.innerHTML = '<div class="lens-detail" style="max-width: 520px">' +
      '<div style="font-size: 12px; font-weight: 700; letter-spacing: 0.14em">' + esc(lens.tagline) + '</div>' +
      '<h3 class="lens-title" style="margin: 14px 0 0; font-family: \'Instrument Serif\', Georgia, serif; font-weight: 400; font-size: 64px; line-height: 0.95; letter-spacing: -0.03em">' + esc(lens.title) + '</h3>' +
      '<p style="margin: 18px 0 0; font-size: 18px; line-height: 1.55; opacity: 0.88">' + esc(lens.copy) + '</p>' +
      '<div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 24px">' +
      lens.tags.map(function (t) {
        return '<span style="padding: 8px 14px; border-radius: 999px; background: rgba(255, 255, 255, 0.55); border: 1px solid rgba(255, 255, 255, 0.7); font-size: 13px; font-weight: 600">' + esc(t) + '</span>';
      }).join('') +
      '</div>' +
      '</div>';

    if (state.lens === 'mind') {
      artEl.innerHTML = '<svg class="art" viewBox="0 0 300 300" width="276" height="276" fill="none"><circle cx="150" cy="150" r="140" stroke="#167451" stroke-opacity="0.2"/><circle cx="150" cy="150" r="110" stroke="#167451" stroke-opacity="0.3" stroke-dasharray="3 8"/><circle cx="150" cy="150" r="78" stroke="#167451" stroke-opacity="0.45"/><circle cx="150" cy="150" r="44" fill="#167451" fill-opacity="0.85"/><circle cx="150" cy="10" r="7" fill="#E8B45B"/><circle cx="260" cy="150" r="5" fill="#167451"/><circle cx="72" cy="150" r="4" fill="#C83246"/></svg>';
    } else if (state.lens === 'world') {
      artEl.innerHTML = '<svg class="art" viewBox="0 0 300 300" width="276" height="276" fill="none"><circle cx="150" cy="150" r="130" fill="#E8B45B" fill-opacity="0.22" stroke="#B07A1A" stroke-opacity="0.5"/><ellipse cx="150" cy="150" rx="56" ry="130" stroke="#B07A1A" stroke-opacity="0.5"/><ellipse cx="150" cy="150" rx="100" ry="130" stroke="#B07A1A" stroke-opacity="0.3"/><path d="M22 110h256M20 150h260M22 190h256" stroke="#B07A1A" stroke-opacity="0.35"/><circle cx="190" cy="105" r="9" fill="#167451"/><circle cx="96" cy="170" r="6" fill="#C83246"/></svg>';
    } else {
      artEl.innerHTML = '<svg viewBox="0 0 300 300" width="276" height="276" fill="none"><path d="M20 260 C 110 255, 170 220, 280 40" stroke="#773B42" stroke-width="3"/><path d="M20 260 C 120 252, 190 210, 280 100" stroke="#C83246" stroke-opacity="0.55" stroke-width="2"/><path d="M20 260 C 130 256, 210 236, 280 160" stroke="#167451" stroke-opacity="0.45" stroke-width="2"/><circle cx="280" cy="40" r="9" fill="#773B42"/><g stroke="#773B42" stroke-width="2.4" stroke-linecap="round" transform="translate(40 40) scale(2.6)"><path d="M12 2.5v19M2.5 12h19M5.3 5.3l13.4 13.4M5.3 18.7L18.7 5.3" stroke-opacity="0.3"/></g></svg>';
    }
  }

  // 3. Section 02: Media Bookshelf Accordion
  var shelfEls = {};
  function initShelf() {
    var wrap = document.getElementById('mediaShelf');
    if (!wrap) return;
    wrap.innerHTML = '';
    SHELF.forEach(function (s) {
      var div = document.createElement('div');
      div.className = 'shelf';
      div.setAttribute('data-shelf-key', s.key);
      div.style.cssText = 'position: relative; overflow: hidden; flex: 1 1 0; min-width: 84px; border-radius: 32px; background: ' + s.bg + '; color: ' + s.ink;
      shelfEls[s.key] = div;
      wrap.appendChild(div);
    });
    renderShelf();
  }

  function renderShelf() {
    SHELF.forEach(function (s) {
      var div = shelfEls[s.key];
      if (!div) return;
      var on = s.key === state.media;
      div.style.flex = (on ? 7 : 1) + ' 1 0';
      div.setAttribute('data-open', on ? 'true' : 'false');
      var orbs = '<span aria-hidden="true" style="position: absolute; right: -120px; top: -120px; width: 420px; height: 420px; border-radius: 50%; background: ' + s.orb1 + '"></span>' +
        '<span aria-hidden="true" style="position: absolute; right: -20px; top: -20px; width: 240px; height: 240px; border-radius: 50%; background: ' + s.orb2 + '"></span>';
      if (!on) {
        div.innerHTML = orbs +
          '<button type="button" role="tab" aria-selected="false" data-media-pick="' + esc(s.key) + '" aria-label="' + esc(s.label) + '" class="shelf-closed-btn" style="position: absolute; inset: 0; border: 0; background: transparent; color: inherit; cursor: pointer; display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding: 26px 0">' +
          '<span style="font-family: \'JetBrains Mono\', monospace; font-size: 12px; font-weight: 600">' + esc(s.num) + '</span>' +
          '<span class="shelf-closed-label" style="writing-mode: vertical-rl; transform: rotate(180deg); font-family: \'Instrument Serif\', Georgia, serif; font-size: 34px; white-space: nowrap">' + esc(s.label) + '</span>' +
          '<span style="font-size: 20px">' + esc(s.glyph) + '</span>' +
          '</button>';
      } else {
        div.innerHTML = orbs +
          '<div class="shelf-detail" style="position: absolute; inset: 0; padding: 36px 40px; display: flex; flex-direction: column; justify-content: space-between">' +
          '<div style="display: flex; justify-content: space-between; font-family: \'JetBrains Mono\', monospace; font-size: 11px; font-weight: 600"><span>' + esc(s.num) + ' — ' + esc(s.label) + '</span><span>' + esc(s.status) + '</span></div>' +
          '<div style="max-width: 620px">' +
          '<div style="font-family: \'JetBrains Mono\', monospace; font-size: 11px; opacity: 0.75">' + esc(s.lens) + '</div>' +
          '<div class="shelf-headline" style="margin-top: 12px; font-family: \'Instrument Serif\', Georgia, serif; font-size: 58px; line-height: 0.98; letter-spacing: -0.025em">' + esc(s.headline) + '</div>' +
          '<p style="margin: 18px 0 0; max-width: 540px; font-size: 16px; line-height: 1.55; opacity: 0.86">' + esc(s.desc) + '</p>' +
          '</div>' +
          '<div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px; padding-top: 18px; border-top: 1px solid ' + s.rule + '">' +
          '<div style="display: flex; flex-wrap: wrap; gap: 8px">' +
          s.tags.map(function (t) {
            return '<span style="padding: 6px 12px; border-radius: 999px; background: ' + s.chip + '; font-size: 12px; font-weight: 600">' + esc(t) + '</span>';
          }).join('') +
          '</div>' +
          '<a href="' + esc(s.href) + '" style="height: 44px; padding: 0 18px; border-radius: 999px; background: ' + s.ctaBg + '; color: ' + s.ctaInk + '; display: inline-flex; align-items: center; font-size: 14px; font-weight: 700; text-decoration: none">' + esc(s.cta) + '</a>' +
          '</div>' +
          '</div>';
      }
    });
  }

  // 4. Section 03: Travel Atlas (Natural Earth 1 · 1:50m Realistic Geography + Rounded Globe)
  var monacoBtn = null;
  var hoveredRegion = null;
  var hoveredCountry = null;

  var ATLAS_NAME_MAP = {
    'United States of America': 'usa',
    'United States': 'usa',
    'Canada': 'canada',
    'Mexico': 'mexico',
    'Ecuador': 'ecuador',
    'Spain': 'spain',
    'Portugal': 'portugal',
    'France': 'france',
    'Monaco': 'monaco',
    'Italy': 'italy',
    'Germany': 'germany',
    'Netherlands': 'netherlands',
    'United Kingdom': 'uk',
    'Greece': 'greece',
    'Japan': 'japan',
    'Thailand': 'thailand',
    'Vietnam': 'vietnam',
    'Viet Nam': 'vietnam',
    'Philippines': 'philippines'
  };

  var ATLAS_ISO_MAP = {
    '840': 'usa', '124': 'canada', '484': 'mexico', '218': 'ecuador',
    '724': 'spain', '620': 'portugal', '250': 'france', '492': 'monaco',
    '380': 'italy', '276': 'germany', '528': 'netherlands', '826': 'uk',
    '300': 'greece', '392': 'japan', '764': 'thailand', '704': 'vietnam',
    '608': 'philippines'
  };

  function filterTerritoryGeometry(key, f) {
    if (!f || !f.geometry || f.geometry.type !== 'MultiPolygon') return f;
    var polys;
    if (key === 'france') {
      polys = f.geometry.coordinates.filter(function (poly) {
        var pt = poly[0][0];
        return pt[0] > -10 && pt[0] < 15 && pt[1] > 40;
      });
      return { type: f.type, id: f.id, properties: f.properties, geometry: { type: 'MultiPolygon', coordinates: polys } };
    }
    if (key === 'netherlands') {
      polys = f.geometry.coordinates.filter(function (poly) {
        var pt = poly[0][0];
        return pt[0] > 2 && pt[0] < 9 && pt[1] > 50;
      });
      return { type: f.type, id: f.id, properties: f.properties, geometry: { type: 'MultiPolygon', coordinates: polys } };
    }
    if (key === 'usa') {
      polys = f.geometry.coordinates.filter(function (poly) {
        var pt = poly[0][0];
        return pt[0] < -60 && pt[1] > 18;
      });
      return { type: f.type, id: f.id, properties: f.properties, geometry: { type: 'MultiPolygon', coordinates: polys } };
    }
    return f;
  }

  function initAtlasPins() {
    var pinsWrap = document.getElementById('atlasPins');
    if (!pinsWrap) return;
    pinsWrap.innerHTML = '';

    // Keep only the dot for Monaco (tiny microstate)
    var m = PLACES.find(function (p) { return p.id === 'monaco'; });
    if (m) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'monacoPin';
      btn.className = 'monaco-pin';
      btn.setAttribute('aria-label', 'Monaco');
      btn.setAttribute('title', 'Monaco');
      btn.setAttribute('data-country-id', 'monaco');
      btn.setAttribute('data-region', 'europe');
      btn.style.cssText = 'position: absolute; left: 52.1%; top: 24.4%; width: 22px; height: 22px; margin: -11px 0 0 -11px; padding: 0; border: 0; background: transparent; cursor: pointer; transform: scale(1.5); z-index: 3';
      btn.innerHTML = '<span class="pin-dot" style="position: absolute; left: 50%; top: 50%; width: 9px; height: 9px; transform: translate(-50%, -50%); border-radius: 50%; background: #3FAE80; border: 1.5px solid #163D30; box-shadow: 0 2px 6px rgba(16, 40, 32, 0.35)"></span>';
      monacoBtn = btn;
      pinsWrap.appendChild(btn);
    }

    // Build Natural Earth 1 globe + 1:50m realistic country geometry
    if (window.d3 && window.topojson) {
      var NS = 'http://www.w3.org/2000/svg';
      function svgEl(tag, attrs) {
        var node = document.createElementNS(NS, tag);
        for (var k in attrs) {
          if (Object.prototype.hasOwnProperty.call(attrs, k)) node.setAttribute(k, attrs[k]);
        }
        return node;
      }

      var VW = 1000, VH = 520;
      var projection = window.d3.geoNaturalEarth1().fitExtent([[12, 10], [988, 510]], { type: 'Sphere' });
      var pathGen = window.d3.geoPath(projection);

      // Compute exact Natural Earth projected centers (%) for region zoom cameras
      var regLonLat = {
        northamerica: { ll: [-100, 50], s: 2.35 },
        latam: { ll: [-90, 12], s: 2.25 },
        europe: { ll: [8, 47.5], s: 4.1 },
        asia: { ll: [119, 22], s: 2.95 }
      };
      Object.keys(regLonLat).forEach(function (rk) {
        if (!REGION_INFO[rk]) return;
        var xy = projection(regLonLat[rk].ll);
        if (xy) {
          REGION_INFO[rk].c = [+(xy[0] / VW * 100).toFixed(2), +(xy[1] / VH * 100).toFixed(2)];
          REGION_INFO[rk].s = regLonLat[rk].s;
        }
      });

      // Position Monaco pin at its exact projected Riviera coordinates
      if (monacoBtn) {
        var mp = projection([7.42, 43.74]);
        if (mp) {
          monacoBtn.style.left = (mp[0] / VW * 100).toFixed(3) + '%';
          monacoBtn.style.top = (mp[1] / VH * 100).toFixed(3) + '%';
        }
      }

      var gGrat = document.getElementById('atlasGraticule');
      var gLand = document.getElementById('atlasLand');
      var gCountries = document.getElementById('atlasCountriesGroup');

      if (gGrat) {
        gGrat.innerHTML = '';
        gGrat.appendChild(svgEl('path', { 'class': 'atlas-sphere', d: pathGen({ type: 'Sphere' }) }));
        gGrat.appendChild(svgEl('path', { 'class': 'atlas-grat', d: pathGen(window.d3.geoGraticule10()) }));
      }

      fetch('https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json')
        .then(function (r) { return r.json(); })
        .then(function (topo) {
          if (!gLand || !gCountries) return;
          var feats = window.topojson.feature(topo, topo.objects.countries).features;
          var renderedKeys = {};
          gLand.innerHTML = '';
          gCountries.innerHTML = '';

          feats.forEach(function (f) {
            var name = f.properties && f.properties.name ? f.properties.name : '';
            var fid = String(f.id || '');
            if (name === 'Antarctica' || fid === '010' || fid === '10') return;
            var dStr = pathGen(f);
            if (dStr) gLand.appendChild(svgEl('path', { 'class': 'atlas-land', d: dStr }));
          });

          feats.forEach(function (f) {
            var name = f.properties && f.properties.name ? f.properties.name : '';
            var fid = String(f.id || '');
            var key = ATLAS_NAME_MAP[name] || ATLAS_ISO_MAP[fid] || ATLAS_ISO_MAP[String(Number(fid))];
            if (!key || key === 'monaco' || renderedKeys[key]) return;
            renderedKeys[key] = true;

            var place = PLACES.find(function (p) { return p.id === key; });
            if (!place) return;
            var feat = filterTerritoryGeometry(key, f);
            var dStr = pathGen(feat);
            if (!dStr) return;

            var pEl = svgEl('path', {
              'class': 'atlas-ctry',
              'data-country-id': key,
              'data-region': place.reg,
              d: dStr
            });
            var titleEl = svgEl('title', {});
            titleEl.textContent = place.n;
            pEl.appendChild(titleEl);
            gCountries.appendChild(pEl);
          });

          updateAtlasVisualState();
        })
        .catch(function () {});
    }

    // Wire hover events on country SVG paths and Monaco dot
    var mapLayer = document.getElementById('atlasMapLayer');
    if (mapLayer) {
      mapLayer.addEventListener('mouseover', function (e) {
        var el = e.target.closest('[data-country-id]');
        if (!el) return;
        var cid = el.getAttribute('data-country-id');
        var reg = el.getAttribute('data-region');
        if (state.region === 'all' && !state.country) {
          if (hoveredRegion !== reg) {
            hoveredRegion = reg;
            hoveredCountry = null;
            updateAtlasVisualState();
          }
        } else {
          if (hoveredCountry !== cid) {
            hoveredCountry = cid;
            hoveredRegion = null;
            updateAtlasVisualState();
          }
        }
      });

      mapLayer.addEventListener('mouseout', function (e) {
        var el = e.target.closest('[data-country-id]');
        if (!el) return;
        var rel = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest('[data-country-id]') : null;
        if (!rel) {
          hoveredRegion = null;
          hoveredCountry = null;
          updateAtlasVisualState();
        }
      });
    }
  }

  function updateAtlasVisualState() {
    var cur = state.country ? PLACES.find(function (p) { return p.id === state.country; }) : null;
    var zr = REGION_INFO[cur ? cur.reg : state.region];
    var camStatusEl = document.getElementById('atlasCameraStatus');

    var paths = document.querySelectorAll('#atlasCountriesGroup .atlas-ctry');
    paths.forEach(function (pathEl) {
      var cid = pathEl.getAttribute('data-country-id');
      var reg = pathEl.getAttribute('data-region');
      var fill = '#3FAE80';
      var op = 1;

      if (cur) {
        // A country is selected: selected country is normal green, others turn faded green
        if (cid === cur.id) {
          fill = '#3FAE80';
          op = 1;
        } else if (hoveredCountry === cid) {
          fill = '#3FAE80';
          op = 0.62;
        } else {
          fill = '#3FAE80';
          op = 0.3;
        }
      } else if (state.region !== 'all') {
        // Region view: countries in region are normal green (deep green on hover), outside region are faded
        if (reg === state.region) {
          fill = hoveredCountry === cid ? '#167451' : '#3FAE80';
          op = 1;
        } else {
          fill = '#3FAE80';
          op = hoveredCountry === cid ? 0.5 : 0.24;
        }
      } else {
        // Global view: hovering a country highlights its whole region
        if (hoveredRegion) {
          if (reg === hoveredRegion) {
            fill = '#167451';
            op = 1;
          } else {
            fill = '#3FAE80';
            op = 0.36;
          }
        } else {
          fill = '#3FAE80';
          op = 1;
        }
      }

      pathEl.style.fill = fill;
      pathEl.style.opacity = String(op);
    });

    if (monacoBtn) {
      var mDot = monacoBtn.querySelector('.pin-dot');
      var mFill = '#3FAE80';
      var mOp = 1;
      var mSize = 9;

      if (cur) {
        if (cur.id === 'monaco') {
          mFill = '#3FAE80';
          mOp = 1;
          mSize = 12;
        } else {
          mFill = '#3FAE80';
          mOp = hoveredCountry === 'monaco' ? 0.65 : 0.3;
        }
      } else if (state.region !== 'all') {
        if (state.region === 'europe') {
          mFill = hoveredCountry === 'monaco' ? '#167451' : '#3FAE80';
          mOp = 1;
          mSize = hoveredCountry === 'monaco' ? 11 : 9;
        } else {
          mFill = '#3FAE80';
          mOp = 0.24;
        }
      } else {
        if (hoveredRegion) {
          if (hoveredRegion === 'europe') {
            mFill = '#167451';
            mOp = 1;
          } else {
            mFill = '#3FAE80';
            mOp = 0.36;
          }
        }
      }

      monacoBtn.style.opacity = String(mOp);
      if (mDot) {
        mDot.style.background = mFill;
        mDot.style.width = mSize + 'px';
        mDot.style.height = mSize + 'px';
      }
    }

    if (camStatusEl) {
      if (cur) {
        camStatusEl.textContent = cur.n + ' · journal open';
      } else if (zr) {
        if (hoveredCountry) {
          var hp = PLACES.find(function (p) { return p.id === hoveredCountry; });
          camStatusEl.textContent = hp ? hp.n + ' · click to open journal' : zr.label + ' · click a country';
        } else {
          camStatusEl.textContent = zr.label + ' · click any country';
        }
      } else if (hoveredRegion && REGION_INFO[hoveredRegion]) {
        camStatusEl.textContent = REGION_INFO[hoveredRegion].label + ' · click to zoom in';
      } else {
        camStatusEl.textContent = 'Hover a region · click to zoom in';
      }
    }
  }

  function renderAtlas() {
    var mapLayer = document.getElementById('atlasMapLayer');
    var regTabsEl = document.getElementById('atlasRegionTabs');
    var camStatusEl = document.getElementById('atlasCameraStatus');
    var cardEl = document.getElementById('atlasCard');
    if (!mapLayer || !regTabsEl || !camStatusEl || !cardEl) return;

    var cur = state.country ? PLACES.find(function (p) { return p.id === state.country; }) : null;
    var zr = REGION_INFO[cur ? cur.reg : state.region];
    var isMobile = window.innerWidth <= 820;
    var s = zr ? (isMobile ? Math.min(zr.s, 3.4) : zr.s) : (isMobile ? 0.98 : 0.71);
    var cx = isMobile ? 50 : 33.5;
    var mapT = zr
      ? 'translate(' + (cx - zr.c[0] * s) + '%, ' + (50 - zr.c[1] * s) + '%) scale(' + s + ')'
      : (isMobile ? 'translate(1%, 2%) scale(0.98)' : 'translate(-1.8%, 13.5%) scale(0.71)');
    var inv = (1 / s).toFixed(3);

    mapLayer.style.transform = mapT;
    var atlasSvg = document.getElementById('atlasSvg');
    if (atlasSvg) {
      atlasSvg.style.setProperty('--map-inv', inv);
    }
    if (monacoBtn) {
      monacoBtn.style.transform = 'scale(' + inv + ')';
    }

    updateAtlasVisualState();

    var regList = [{ key: 'all', label: 'All 17' }].concat(Object.keys(REGION_INFO).map(function (k) {
      return { key: k, label: REGION_INFO[k].label };
    }));
    regTabsEl.innerHTML = regList.map(function (r) {
      var on = r.key === state.region;
      return '<button type="button" role="tab" aria-selected="' + (on ? 'true' : 'false') + '" data-region-pick="' + esc(r.key) + '" style="height: 36px; padding: 0 15px; border: 0; border-radius: 999px; background: ' + (on ? '#163D30' : 'transparent') + '; color: ' + (on ? '#F4F5EF' : '#3A443E') + '; font: 600 13px Inter, system-ui, sans-serif; cursor: pointer; white-space: nowrap; flex: none">' + esc(r.label) + '</button>';
    }).join('');

    var mobileCountriesEl = document.getElementById('atlasMobileCountries');
    if (mobileCountriesEl) {
      var activeReg = state.region !== 'all' ? state.region : (cur ? cur.reg : 'all');
      var list = activeReg === 'all' ? PLACES : PLACES.filter(function (p) { return p.reg === activeReg; });
      mobileCountriesEl.innerHTML = list.map(function (p) {
        var on = cur && cur.id === p.id;
        return '<button type="button" data-country-pick="' + esc(p.id) + '" class="atlas-country-pill' + (on ? ' is-active' : '') + '">' + esc(p.n) + '</button>';
      }).join('');
    }

    if (!cur && state.region === 'all') {
      // Overview
      var hubsHtml = Object.keys(REGION_INFO).map(function (k) {
        var r = REGION_INFO[k];
        var cnt = PLACES.filter(function (p) { return p.reg === k; }).length;
        return '<button type="button" data-region-pick="' + esc(k) + '" class="chip" style="height: 54px; padding: 0 14px 0 16px; border-radius: 16px; border: 1px solid ' + r.border + '; background: ' + r.bg + '; display: flex; align-items: center; justify-content: space-between; font: 600 14px Inter, system-ui, sans-serif; color: #163D30; cursor: pointer">' +
          '<span style="display: inline-flex; align-items: center; gap: 10px"><span style="width: 8px; height: 8px; border-radius: 50%; background: ' + r.dot + '"></span>' + esc(r.label) + '</span>' +
          '<span style="display: inline-flex; align-items: center; gap: 8px; font-family: \'JetBrains Mono\', monospace; font-size: 12px; color: #55625A">' + cnt + ' <span>›</span></span>' +
          '</button>';
      }).join('');

      cardEl.innerHTML = '<div style="display: flex; flex-direction: column; gap: 16px; height: 100%">' +
        '<div style="width: 40px; height: 5px; border-radius: 3px; background: #D5DCD4; align-self: center"></div>' +
        '<div style="font-family: \'JetBrains Mono\', monospace; font-size: 11px; font-weight: 600; color: #167451">Interactive travel journal</div>' +
        '<h3 style="margin: 0; font-family: \'Instrument Serif\', Georgia, serif; font-weight: 400; font-size: 36px; line-height: 1; letter-spacing: -0.02em; color: #163D30">Places that shaped a worldview.</h3>' +
        '<p style="margin: 0; font-size: 14px; line-height: 1.6; color: #3A443E">Every environment has its own rhythm—how people greet strangers, how cities balance public and private life, and what a culture treats as normal.</p>' +
        '<div style="display: flex; flex-direction: column; gap: 8px">' + hubsHtml + '</div>' +
        '<div style="flex: 1"></div>' +
        '<div style="padding: 12px 14px; border-radius: 14px; background: #FDF6E8; border: 1px solid #EED9B0; font-size: 12px; line-height: 1.5; color: #3A443E"><strong style="color: #8A5A0E">Living archive.</strong> Field notes, photographs, and voice memos currently being organized from personal camera rolls and journals.</div>' +
        '<button type="button" data-atlas-random class="btn-em" style="height: 46px; border: 0; border-radius: 999px; background: #163D30; color: #F4F5EF; font: 600 14px Inter, system-ui, sans-serif; cursor: pointer">Explore a random country ↻</button>' +
        '</div>';
    } else if (!cur && state.region !== 'all') {
      // Region view
      var ri = REGION_INFO[state.region] || REGION_INFO.europe;
      var regCountries = PLACES.filter(function (p) { return p.reg === state.region; });
      cardEl.innerHTML = '<div style="display: flex; flex-direction: column; gap: 16px; height: 100%">' +
        '<button type="button" data-atlas-all style="align-self: flex-start; padding: 0; border: 0; background: transparent; font: 600 13px Inter, system-ui, sans-serif; color: #167451; cursor: pointer">‹ All regions</button>' +
        '<div style="font-family: \'JetBrains Mono\', monospace; font-size: 11px; font-weight: 600; color: #167451">' + esc(ri.eyebrow) + '</div>' +
        '<h3 style="margin: 0; font-family: \'Instrument Serif\', Georgia, serif; font-weight: 400; font-size: 32px; line-height: 1.04; letter-spacing: -0.02em; color: #163D30">' + esc(ri.name) + '</h3>' +
        '<p style="margin: 0; font-size: 14px; line-height: 1.6; color: #3A443E">' + esc(ri.note) + '</p>' +
        '<div style="padding: 14px 16px; border-radius: 16px; background: #163D30; color: #F4F5EF; font-size: 13px; line-height: 1.55"><div style="font-family: \'JetBrains Mono\', monospace; font-size: 10px; color: #66E3AE; margin-bottom: 4px">Recurring themes</div>' + esc(ri.themes) + '</div>' +
        '<div style="display: flex; flex-direction: column; gap: 6px">' +
        regCountries.map(function (c) {
          return '<button type="button" data-country-pick="' + esc(c.id) + '" class="chip" style="height: 46px; padding: 0 14px; border-radius: 14px; border: 1px solid #DCE3DC; background: #FFFFFF; display: flex; align-items: center; justify-content: space-between; font: 600 14px Inter, system-ui, sans-serif; color: #163D30; cursor: pointer">' + esc(c.n) + '<span style="color: #55625A">›</span></button>';
        }).join('') +
        '</div>' +
        '</div>';
    } else if (cur) {
      // Country view
      var e = cur.e[state.entry] || cur.e[0];
      var kindInfo = KIND[e.k];
      var backLabel = REGION_INFO[cur.reg] ? REGION_INFO[cur.reg].label : 'Region';
      var tabsHtml = cur.e.map(function (x, i) {
        var on = i === state.entry;
        return '<button type="button" role="tab" aria-selected="' + (on ? 'true' : 'false') + '" data-entry-pick="' + i + '" style="height: 32px; border: 0; border-radius: 9px; background: ' + (on ? '#FFFFFF' : 'transparent') + '; box-shadow: ' + (on ? '0 1px 4px rgba(16,40,32,0.15)' : 'none') + '; color: #163D30; font: 600 12px Inter, system-ui, sans-serif; cursor: pointer">' + esc(KIND[x.k].label) + '</button>';
      }).join('');

      cardEl.innerHTML = '<div style="display: flex; flex-direction: column; gap: 14px; height: 100%">' +
        '<button type="button" data-atlas-back-region style="align-self: flex-start; padding: 0; border: 0; background: transparent; font: 600 13px Inter, system-ui, sans-serif; color: #167451; cursor: pointer">‹ ' + esc(backLabel) + '</button>' +
        '<div style="display: flex; align-items: baseline; justify-content: space-between; gap: 10px">' +
        '<h3 style="margin: 0; font-family: \'Instrument Serif\', Georgia, serif; font-weight: 400; font-size: 40px; line-height: 1; letter-spacing: -0.02em; color: #163D30">' + esc(cur.n) + '</h3>' +
        '<span style="font-family: \'JetBrains Mono\', monospace; font-size: 11px; color: #55625A">Entry ' + (state.entry + 1) + ' of 3</span>' +
        '</div>' +
        '<p style="margin: 0; font-size: 13px; line-height: 1.6; color: #3A443E">' + esc(cur.intro) + '</p>' +
        '<div role="tablist" aria-label="Journal entry type" style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); padding: 3px; border-radius: 12px; background: rgba(22, 61, 48, 0.07)">' + tabsHtml + '</div>' +
        '<div style="border-radius: 18px; background: ' + kindInfo.bg + '; padding: 18px">' +
        '<div style="font-family: \'JetBrains Mono\', monospace; font-size: 10px; font-weight: 600; color: #167451">' + esc(kindInfo.format) + '</div>' +
        '<div style="margin-top: 10px; font-family: \'Instrument Serif\', Georgia, serif; font-style: italic; font-size: 24px; line-height: 1.2; color: #163D30">' + esc(e.p) + '</div>' +
        '<p style="margin: 10px 0 0; font-size: 13px; line-height: 1.55; color: #3A443E">' + esc(e.b) + '</p>' +
        '</div>' +
        '<div style="display: flex; flex-wrap: wrap; gap: 6px">' +
        e.t.map(function (tg) {
          return '<span style="padding: 4px 10px; border-radius: 999px; background: #FFFFFF; border: 1px solid #E6DCCB; font-size: 11px; font-weight: 600; color: #55625A">' + esc(tg) + '</span>';
        }).join('') +
        '</div>' +
        '<div style="flex: 1"></div>' +
        '<button type="button" data-atlas-random style="align-self: flex-start; padding: 0; border: 0; background: transparent; font: 600 13px Inter, system-ui, sans-serif; color: #167451; cursor: pointer">Random country ↻</button>' +
        '</div>';
    }
  }

  // 5. Postcard Lightbox Modal
  function renderPostcardModal() {
    var modal = document.getElementById('postcardModal');
    if (!modal) return;
    if (state.postcard == null) {
      modal.style.display = 'none';
      modal.innerHTML = '';
      return;
    }
    var pcIdx = state.postcard;
    var pc = SLIDES[pcIdx];
    var pcCounter = String(pcIdx + 1).padStart(2, '0') + ' / ' + String(SLIDES.length).padStart(2, '0');

    modal.style.display = 'flex';
    modal.innerHTML = '<button type="button" aria-label="Close postcard" data-pc-close class="fade-in" style="position: absolute; inset: 0; border: 0; background: rgba(16, 40, 32, 0.55); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); cursor: default"></button>' +
      '<div role="dialog" aria-modal="true" aria-label="Postcard from ' + esc(pc.place) + '" class="sheet-in" style="position: relative; display: flex; flex-wrap: wrap; width: min(880px, 100%); max-height: calc(100vh - 48px); overflow: auto; border-radius: 32px; background: #FFFEFA; box-shadow: 0 60px 120px -30px rgba(0, 0, 0, 0.6)">' +
      '<img src="' + esc(pc.src) + '" alt="Nick in ' + esc(pc.place) + '" style="flex: 1 1 380px; min-width: 0; width: 100%; height: 600px; max-height: 76vh; object-fit: cover">' +
      '<div style="flex: 1 1 300px; padding: 32px; display: flex; flex-direction: column; justify-content: space-between; gap: 24px">' +
      '<div style="display: flex; justify-content: space-between; align-items: center"><span style="font-family: \'JetBrains Mono\', monospace; font-size: 11px; color: #55625A">' + esc(pcCounter) + '</span><button type="button" data-pc-close aria-label="Close" style="width: 36px; height: 36px; border-radius: 50%; border: 0; background: #F0F2EC; color: #163D30; display: flex; align-items: center; justify-content: center; cursor: pointer"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>' +
      '<div style="position: relative">' +
      '<span aria-hidden="true" style="position: absolute; right: 0; top: -10px; width: 86px; height: 86px; border-radius: 50%; border: 1.5px dashed #B07A1A; display: flex; align-items: center; justify-content: center; transform: rotate(-12deg); color: #B07A1A"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 2.5v19M2.5 12h19M5.3 5.3l13.4 13.4M5.3 18.7L18.7 5.3"/></svg></span>' +
      '<div style="font-family: \'JetBrains Mono\', monospace; font-size: 11px; color: #167451">Postcard from</div>' +
      '<div style="margin-top: 10px; font-family: \'Instrument Serif\', Georgia, serif; font-size: 60px; line-height: 0.95; letter-spacing: -0.02em; color: #163D30">' + esc(pc.place) + '</div>' +
      '<div style="margin-top: 8px; font-size: 16px; color: #3A443E">' + esc(pc.country) + '</div>' +
      '<div style="margin-top: 18px; padding-top: 14px; border-top: 1px dashed #D5DFD9; font-family: \'JetBrains Mono\', monospace; font-size: 12px; color: #55625A">' + esc(pc.coord) + '</div>' +
      '</div>' +
      '<div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px">' +
      '<div style="display: flex; gap: 8px">' +
      '<button type="button" data-pc-prev aria-label="Previous postcard" style="width: 44px; height: 44px; border-radius: 50%; border: 1px solid #D5DFD9; background: #FFFEFA; color: #163D30; display: flex; align-items: center; justify-content: center; cursor: pointer"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg></button>' +
      '<button type="button" data-pc-next aria-label="Next postcard" style="width: 44px; height: 44px; border-radius: 50%; border: 1px solid #D5DFD9; background: #FFFEFA; color: #163D30; display: flex; align-items: center; justify-content: center; cursor: pointer"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button>' +
      '</div>' +
      '<a href="#atlas" data-pc-close class="btn-em" style="height: 44px; padding: 0 18px; border-radius: 999px; background: #167451; color: #F4F5EF; display: inline-flex; align-items: center; font-size: 14px; font-weight: 600; text-decoration: none">Open the Atlas</a>' +
      '</div>' +
      '</div>' +
      '</div>';
  }

  // 6. Booking Sheet Modal
  function renderBookingModal() {
    var modal = document.getElementById('bookingModal');
    if (!modal) return;
    if (!state.sheet) {
      modal.style.display = 'none';
      modal.innerHTML = '';
      return;
    }
    var opt = OPTS.find(function (o) { return o.key === state.opt; }) || OPTS[0];
    var optsHtml = OPTS.map(function (o) {
      var on = o.key === state.opt;
      var border = on ? o.accent : '#E1E7E1';
      var bg = on ? '#FFFFFF' : '#FBFBF7';
      var shadow = on ? '0 14px 30px -20px rgba(16,40,32,0.5)' : 'none';
      var ring = on ? o.accent : '#C8D0C9';
      var dot = on ? o.accent : 'transparent';
      return '<button type="button" role="radio" aria-checked="' + (on ? 'true' : 'false') + '" data-opt-pick="' + esc(o.key) + '" class="opt" style="width: 100%; text-align: left; padding: 16px 18px; border-radius: 20px; border: 1.5px solid ' + border + '; background: ' + bg + '; box-shadow: ' + shadow + '; display: flex; align-items: center; gap: 14px; cursor: pointer; font-family: Inter, system-ui, sans-serif">' +
        '<span style="width: 22px; height: 22px; flex: none; border-radius: 50%; border: 2px solid ' + ring + '; display: flex; align-items: center; justify-content: center"><span style="width: 10px; height: 10px; border-radius: 50%; background: ' + dot + '"></span></span>' +
        '<span style="flex: 1; min-width: 0"><span style="display: block; font-size: 16px; font-weight: 600; color: #163D30">' + esc(o.label) + '</span><span style="display: block; margin-top: 2px; font-size: 13px; color: #55625A">' + esc(o.meta) + '</span></span>' +
        '<span style="font-family: \'Instrument Serif\', Georgia, serif; font-size: 30px; color: ' + o.accent + '">' + esc(o.price) + '</span>' +
        '</button>';
    }).join('');

    modal.style.display = 'flex';
    modal.innerHTML = '<button type="button" aria-label="Close booking" data-close-sheet class="fade-in" style="position: absolute; inset: 0; border: 0; background: rgba(16, 40, 32, 0.42); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); cursor: default"></button>' +
      '<div role="dialog" aria-modal="true" aria-label="Book a conversation" class="sheet-in" style="position: relative; width: min(640px, 100%); max-height: calc(100vh - 48px); overflow: auto; border-radius: 34px; background: #FFFEFA; box-shadow: 0 60px 120px -30px rgba(16, 40, 32, 0.6); padding: 32px">' +
      '<div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 16px">' +
      '<div>' +
      '<div style="font-family: \'JetBrains Mono\', monospace; font-size: 11px; font-weight: 600; letter-spacing: 0.14em; color: #167451">04 / THE CONVERSATION STUDIO</div>' +
      '<h3 style="margin: 8px 0 0; font-family: \'Instrument Serif\', Georgia, serif; font-weight: 400; font-size: 44px; line-height: 1; letter-spacing: -0.02em; color: #163D30">Book a conversation</h3>' +
      '</div>' +
      '<button type="button" data-close-sheet aria-label="Close" style="width: 36px; height: 36px; flex: none; border-radius: 50%; border: 0; background: #F0F2EC; color: #163D30; display: flex; align-items: center; justify-content: center; cursor: pointer"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>' +
      '</div>' +
      '<div role="radiogroup" aria-label="Session" style="margin-top: 24px; display: flex; flex-direction: column; gap: 10px">' + optsHtml + '</div>' +
      '<div style="margin-top: 18px; padding: 20px; border-radius: 22px; background: ' + opt.tint + '">' +
      '<p style="margin: 0; font-size: 15px; line-height: 1.6; color: #2A332E">' + esc(opt.desc) + '</p>' +
      '<p style="margin: 10px 0 0; font-family: \'Instrument Serif\', Georgia, serif; font-style: italic; font-size: 20px; line-height: 1.3; color: ' + opt.accent + '">' + esc(opt.line) + '</p>' +
      '</div>' +
      '<div style="margin-top: 18px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px">' +
      '<div style="padding: 14px; border-radius: 16px; border: 1px solid #E5EAE4"><div style="font-family: \'Instrument Serif\', Georgia, serif; font-size: 26px; line-height: 1; color: #167451">01</div><div style="margin-top: 6px; font-size: 13px; font-weight: 600; color: #163D30">Pick a slot</div></div>' +
      '<div style="padding: 14px; border-radius: 16px; border: 1px solid #E5EAE4"><div style="font-family: \'Instrument Serif\', Georgia, serif; font-size: 26px; line-height: 1; color: #B07A1A">02</div><div style="margin-top: 6px; font-size: 13px; font-weight: 600; color: #163D30">Set the vibe</div></div>' +
      '<div style="padding: 14px; border-radius: 16px; border: 1px solid #E5EAE4"><div style="font-family: \'Instrument Serif\', Georgia, serif; font-size: 26px; line-height: 1; color: #773B42">03</div><div style="margin-top: 6px; font-size: 13px; font-weight: 600; color: #163D30">Show up</div></div>' +
      '</div>' +
      '<div style="margin-top: 22px; padding-top: 18px; border-top: 1px solid #E5EAE4; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px">' +
      '<div><div style="font-size: 12px; color: #55625A">' + esc(opt.summary) + '</div><div style="font-family: \'Instrument Serif\', Georgia, serif; font-size: 34px; line-height: 1.1; color: #163D30">' + esc(opt.price) + '</div></div>' +
      '<div style="display: flex; flex-wrap: wrap; gap: 10px">' +
      '<a href="' + esc(opt.more) + '" class="btn-out" style="height: 48px; padding: 0 18px; border-radius: 999px; border: 1px solid #C8D6CC; background: #FFFEFA; color: #163D30; display: inline-flex; align-items: center; font-size: 14px; font-weight: 600; text-decoration: none">Session details</a>' +
      '<a href="' + esc(opt.cal) + '" class="btn-em" style="height: 48px; padding: 0 22px; border-radius: 999px; background: #167451; color: #F4F5EF; display: inline-flex; align-items: center; gap: 6px; font-size: 14px; font-weight: 600; text-decoration: none; box-shadow: 0 12px 26px -12px rgba(22, 116, 81, 0.7)">Continue to Calendly ↗</a>' +
      '</div>' +
      '</div>' +
      '<p style="margin: 14px 0 0; font-family: \'JetBrains Mono\', monospace; font-size: 11px; color: #55625A">Online via Google Meet · Link sent after booking · Camera on or audio-only</p>' +
      '</div>';
  }

  function pickCountry(id) {
    var place = PLACES.find(function (p) { return p.id === id; });
    if (!place) return;
    state.country = id;
    state.entry = 0;
    state.region = place.reg;
    renderAtlas();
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
    renderLenses();
    initShelf();
    initAtlasPins();
    renderAtlas();

    // Scroll spy
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Island toggle
    var islandToggle = document.getElementById('islandToggle');
    if (islandToggle) {
      islandToggle.addEventListener('click', function () {
        state.islandOpen = !state.islandOpen;
        renderIsland();
      });
    }

    // Copy email
    var copyEmailBtn = document.getElementById('copyEmailBtn');
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', function () {
        copyText('nickwayra@gmail.com', 'Email copied', 'nickwayra@gmail.com');
      });
    }

    // Newsletter form
    var form = document.getElementById('newsletterForm');
    var confirmEl = document.getElementById('newsletterConfirm');
    var emailInput = document.getElementById('h4Email');
    if (form && confirmEl) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var email = emailInput ? emailInput.value.trim() : '';
        if (NEWSLETTER_ENDPOINT && email) {
          try {
            fetch(NEWSLETTER_ENDPOINT, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
              body: JSON.stringify({ email: email, list: 'human-dispatches' })
            }).catch(function () {});
          } catch (err) {}
        }
        state.subscribed = true;
        form.style.display = 'none';
        confirmEl.style.display = 'flex';
        flash('Subscribed to Dispatches');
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

      // Booking option radio
      var optBtn = t.closest('[data-opt-pick]');
      if (optBtn) {
        state.opt = optBtn.getAttribute('data-opt-pick');
        renderBookingModal();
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

      // Open postcard modal
      var pcBtn = t.closest('[data-postcard-idx]');
      if (pcBtn) {
        state.postcard = parseInt(pcBtn.getAttribute('data-postcard-idx'), 10);
        renderPostcardModal();
        return;
      }

      // Close postcard modal
      if (t.closest('[data-pc-close]')) {
        state.postcard = null;
        renderPostcardModal();
        return;
      }

      // Prev / Next postcard
      if (t.closest('[data-pc-prev]')) {
        var curIdx = state.postcard == null ? 0 : state.postcard;
        state.postcard = (curIdx + SLIDES.length - 1) % SLIDES.length;
        renderPostcardModal();
        return;
      }
      if (t.closest('[data-pc-next]')) {
        var nextIdx = state.postcard == null ? 0 : state.postcard;
        state.postcard = (nextIdx + 1) % SLIDES.length;
        renderPostcardModal();
        return;
      }

      // Lens tab
      var lensBtn = t.closest('[data-lens-pick]');
      if (lensBtn) {
        state.lens = lensBtn.getAttribute('data-lens-pick');
        renderLenses();
        return;
      }

      // Media shelf tab
      var mediaBtn = t.closest('[data-media-pick]');
      if (mediaBtn) {
        state.media = mediaBtn.getAttribute('data-media-pick');
        renderShelf();
        return;
      }

      // Atlas region filter
      var regBtn = t.closest('[data-region-pick]');
      if (regBtn) {
        state.region = regBtn.getAttribute('data-region-pick');
        state.country = null;
        state.entry = 0;
        hoveredRegion = null;
        hoveredCountry = null;
        renderAtlas();
        return;
      }

      // Atlas country pick (from right card list)
      var ctryBtn = t.closest('[data-country-pick]');
      if (ctryBtn) {
        hoveredRegion = null;
        hoveredCountry = null;
        pickCountry(ctryBtn.getAttribute('data-country-pick'));
        return;
      }

      // Atlas map country shape or Monaco dot click
      var mapCtryEl = t.closest('[data-country-id]');
      if (mapCtryEl) {
        var cid = mapCtryEl.getAttribute('data-country-id');
        var reg = mapCtryEl.getAttribute('data-region');
        hoveredRegion = null;
        hoveredCountry = null;
        if (state.region === 'all' && !state.country) {
          // Clicking a country from the overall world map zooms into its region
          state.region = reg;
          state.country = null;
          state.entry = 0;
          renderAtlas();
        } else {
          // When zoomed in, clicking a country selects that country
          pickCountry(cid);
        }
        return;
      }

      // Atlas entry tab pick
      var entryBtn = t.closest('[data-entry-pick]');
      if (entryBtn) {
        state.entry = parseInt(entryBtn.getAttribute('data-entry-pick'), 10);
        renderAtlas();
        return;
      }

      // Atlas show all regions
      if (t.closest('[data-atlas-all]')) {
        state.region = 'all';
        state.country = null;
        state.entry = 0;
        renderAtlas();
        return;
      }

      // Atlas back to region
      if (t.closest('[data-atlas-back-region]')) {
        state.country = null;
        state.entry = 0;
        renderAtlas();
        return;
      }

      // Atlas random country
      if (t.closest('[data-atlas-random]')) {
        var pick = PLACES[Math.floor(Math.random() * PLACES.length)];
        pickCountry(pick.id);
        return;
      }
    });

    // Keyboard shortcuts (Escape for modals/island, Left/Right arrows in postcard lightbox)
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (state.postcard != null) {
          state.postcard = null;
          renderPostcardModal();
        } else if (state.sheet) {
          state.sheet = false;
          renderBookingModal();
        } else if (state.islandOpen) {
          state.islandOpen = false;
          renderIsland();
        }
      } else if (state.postcard != null) {
        if (e.key === 'ArrowLeft') {
          state.postcard = (state.postcard + SLIDES.length - 1) % SLIDES.length;
          renderPostcardModal();
        } else if (e.key === 'ArrowRight') {
          state.postcard = (state.postcard + 1) % SLIDES.length;
          renderPostcardModal();
        }
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
