/* ===================================================================
   ZUZUKI CAFE v2 — Frontend App & Backend Integration
   =================================================================== */
(function () {
  'use strict';

  const CFG = window.ZUZUKI_CFG || {};
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) =>
    String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = (n) => '₹' + Math.round(Number(n) || 0);

  /* ---------------- Fallback catalog (used only if /api/menu is unreachable) ---------------- */
  const FALLBACK_CATS = [
    { id: 'coffee', en: 'Coffee & Chai', hi: 'कॉफ़ी और चाय' },
    { id: 'breakfast', en: 'All Day Breakfast', hi: 'ऑल डे ब्रेकफास्ट' },
    { id: 'plates', en: 'Small Plates', hi: 'स्मॉल प्लेट्स' },
    { id: 'comfort', en: 'Burgers, Pasta & Pizza', hi: 'बर्गर, पास्ता और पिज़्ज़ा' },
    { id: 'mains', en: 'Main Courses', hi: 'मेन कोर्स' },
    { id: 'desserts', en: 'Desserts', hi: 'मीठा' }
  ];

  const FALLBACK_ADDONS = [
    { id: 'oat-milk', en: 'Oat milk', hi: 'ओट मिल्क', price: 45 },
    { id: 'extra-shot', en: 'Extra espresso shot', hi: 'एक्स्ट्रा शॉट', price: 50 },
    { id: 'iced', en: 'Make it iced', hi: 'आइस्ड बनाएँ', price: 20 },
    { id: 'cheese', en: 'Extra cheese', hi: 'एक्स्ट्रा चीज़', price: 40 },
    { id: 'fries', en: 'Side masala fries', hi: 'मसाला फ़्राइज़', price: 90 },
    { id: 'scoop', en: 'Extra vanilla scoop', hi: 'एक्स्ट्रा आइसक्रीम स्कूप', price: 60 }
  ];

  const GALLERY_ITEMS = [
    { src: 'assets/images/the-storefront.jpg', cat: 'space', en: 'Golden-hour storefront', hi: 'शाम की धूप में कैफ़े' },
    { src: 'assets/images/cappuccino.jpg', cat: 'drinks', en: 'Silky rosetta pour', hi: 'मखमली रोसेट्टा कॉफ़ी' },
    { src: 'assets/images/the-counter.jpg', cat: 'space', en: 'The espresso bar', hi: 'एस्प्रेसो बार' },
    { src: 'assets/images/fresh-pastries.jpg', cat: 'food', en: 'Morning bake counter', hi: 'ताज़े बेक्ड पेस्ट्रीज़' },
    { src: 'assets/images/cold-coffee.jpg', cat: 'drinks', en: 'Thick cold coffee frappe', hi: 'गाढ़ी कोल्ड कॉफ़ी' },
    { src: 'assets/images/behind-the-bar.jpg', cat: 'space', en: 'Behind the bar', hi: 'बार के पीछे' },
    { src: 'assets/images/friends-table.jpg', cat: 'space', en: 'Slow Sunday catch-ups', hi: 'दोस्तों के साथ सुकून' },
    { src: 'assets/images/masala-chai.jpg', cat: 'drinks', en: 'Spiced Assam masala chai', hi: 'मसाला चाय' },
    { src: 'assets/images/the-menu-board.jpg', cat: 'space', en: 'Today’s board', hi: 'आज का मेन्यू बोर्ड' },
    { src: 'assets/images/farmhouse-pizza.jpg', cat: 'food', en: 'Wood-fired style pizza', hi: 'फ़ार्महाउस पिज़्ज़ा' },
    { src: 'assets/images/warm-brownie-sundae.jpg', cat: 'food', en: 'Warm brownie sundae', hi: 'वार्म ब्राउनी संडे' },
    { src: 'assets/images/paneer-tikka-tacos.jpg', cat: 'food', en: 'Smoky paneer tacos', hi: 'पनीर टिक्का टैको' }
  ];

  /* ---------------- Complete EN / HI Dictionary ---------------- */
  const I18N = {
    en: {
      navHome: 'Home', navMenu: 'Menu', navStory: 'Story', navGallery: 'Gallery', navVisit: 'Visit',
      orderBtn: 'Order', todayOffer: 'Today’s offer', heroHeadline: 'Strong coffee.<br>Good company.',
      heroSub: 'Your sunlit neighbourhood corner for double-shot espresso, spiced masala chai, sourdough breakfast, and unhurried evenings.',
      exploreMenu: 'Explore the menu →', bookTable: 'Book a table', readyChip: 'Ready in ~12 min',
      buildOrder: 'Build & Order', buildOrderSub: 'Customize milk, shots & sides. Instant WhatsApp checkout with live GST receipt.',
      seatingChip: 'Window · Indoor · Patio',
      bookTableSub: 'Reserve a quiet laptop spot or weekend brunch table for 1–50 guests.',
      todaySpecial: 'Today’s special', addBtn: '+ Add', menuCountTitle: '19 Fresh Plates',
      menuCountSub: '6 categories · Veg, Egg & Non-veg', visitUs: 'Visit us', getDirectionsArrow: 'Get directions →',
      sigTitle: 'Signature picks', sigSub: 'Most-ordered cups and plates from our counter this week.',
      seeFullMenu: 'See full menu →', reviewsTitle: 'Loved by regulars',
      reviewsSub: 'Verified notes from folks who drop in for their daily pour.',
      writeReview: 'Write a review', menuHeading: 'Menu',
      menuLead: 'Brewed & plated fresh all day. Customize any item, build your order, and check out with a verified GST receipt.',
      vegOnly: '● Veg only', ctaTitle: 'Come grab a plate', viewOrder: 'View order',
      storyHeading: 'Story', storyLead: 'Built slowly, roasted carefully, and poured for the neighbourhood since 2021.',
      storyHeadline: 'A small place with a big love for good coffee.',
      storyP1: 'Zuzuki started with a simple idea: make a corner where the espresso is honest, the food is plated from scratch, and nobody ever feels rushed out of their seat.',
      storyP2: 'Today our bar brings together Chikmagalur micro-lot beans, slow-simmered Assam masala chai, crusty sourdough mornings, and warm plates that turn quick coffee runs into two-hour catch-ups.',
      statFounded: 'First cup poured', statCups: 'Cups served', statDishes: 'All-day dishes',
      val1Title: 'Fresh every day', val1Body: 'Small-batch beans, local farm milk, and morning-baked sourdough used right at peak flavour.',
      val2Title: 'Slow on purpose', val2Body: 'Every shot is dialed in by hand and every chai kettle simmers with whole crushed spices.',
      val3Title: 'Always welcome', val3Body: 'Drop in solo with a laptop, catch up with friends, or grab a sunny stool out front.',
      journeyTitle: 'Our journey', galleryHeading: 'Gallery',
      galleryLead: 'Sunlight, espresso pours, warm timber, and plates straight off the pass.',
      all: 'All', galSpace: 'Space', galDrinks: 'Coffee & Chai', galFood: 'Kitchen',
      igSub: 'Fresh bakes, seasonal drops, and weekend vinyl mornings.', openIg: 'Open Instagram ↗',
      visitHeading: 'Visit', visitLead: 'Reserve a corner table, check an order reference, or drop right in between 8 am and 10 pm.',
      bookFormSub: 'Instant reference number verified against cafe hours, plus optional WhatsApp confirmation.',
      lblName: 'Name', lblPhone: 'Phone', lblDate: 'Date', lblTime: 'Time', lblGuests: 'Guests',
      lblSeating: 'Preferred seating', seatWindow: 'Window', seatIndoor: 'Indoor', seatOutdoor: 'Outdoor patio',
      lblNote: 'Note (optional)', reqBooking: 'Confirm table request →', findUs: 'Find us',
      getDirections: 'Get directions ↗', chatWa: 'WhatsApp', lookupTitle: 'Track order or booking',
      lookupSub: 'Enter a reference like ZZK-AB12C or TBL-XY34Z.', checkBtn: 'Check',
      tapCheckout: 'Tap to review & checkout', yourOrder: 'Your order', customize: 'Customize',
      itemTotal: 'Item total', addToOrder: 'Add to order', lblRating: 'Your rating',
      lblFavDish: 'Favourite dish', lblComment: 'Your review', postReview: 'Post review',
      searchPlaceholder: 'Search dishes...',
      marquee: 'COFFEE   ✺   CHAI   ✺   SOURDOUGH   ✺   SMALL PLATES   ✺   OPEN 8 AM – 10 PM   ✺   USE CODE BREW10   ✺   '
    },
    hi: {
      navHome: 'होम', navMenu: 'मेन्यू', navStory: 'कहानी', navGallery: 'गैलरी', navVisit: 'आइए',
      orderBtn: 'ऑर्डर', todayOffer: 'आज का ऑफ़र', heroHeadline: 'कड़क कॉफ़ी।<br>अच्छा साथ।',
      heroSub: 'आपके मोहल्ले का सुहाना कोना — डबल-शॉट एस्प्रेसो, मसाला चाय, सावरडो नाश्ता और इत्मीनान भरी शामें।',
      exploreMenu: 'मेन्यू देखें →', bookTable: 'टेबल बुक करें', readyChip: '~12 मिनट में तैयार',
      buildOrder: 'ऑर्डर बनाएँ', buildOrderSub: 'मिल्क, शॉट और साइड चुनें। पक्की GST रसीद के साथ व्हाट्सऐप ऑर्डर।',
      seatingChip: 'विंडो · इनडोर · आंगन',
      bookTableSub: 'लैपटॉप के लिए शांत कोना या दोस्तों के साथ ब्रंच टेबल बुक करें (1–50 मेहमान)।',
      todaySpecial: 'आज का स्पेशल', addBtn: '+ जोड़ें', menuCountTitle: '19 ताज़ा डिशेज़',
      menuCountSub: '6 श्रेणियाँ · शाकाहारी, अंडा व नॉन-वेज', visitUs: 'पधारिए', getDirectionsArrow: 'रास्ता देखें →',
      sigTitle: 'सबसे पसंदीदा', sigSub: 'इस हफ़्ते काउंटर से सबसे ज़्यादा ऑर्डर किए गए कप और प्लेट्स।',
      seeFullMenu: 'पूरा मेन्यू देखें →', reviewsTitle: 'ग्राहकों का प्यार',
      reviewsSub: 'हमारे रोज़ आने वाले मेहमानों की राय।',
      writeReview: 'रिव्यू लिखें', menuHeading: 'मेन्यू',
      menuLead: 'हर रोज़ ताज़ा बना। मनपसंद ऐड-ऑन चुनें और पक्की GST रसीद के साथ ऑर्डर भेजें।',
      vegOnly: '● सिर्फ़ शाकाहारी', ctaTitle: 'आइए, कुछ खाइए', viewOrder: 'ऑर्डर देखें',
      storyHeading: 'कहानी', storyLead: '2021 से इत्मीनान से भुना, प्यार से बनाया और मोहल्ले को परोसा।',
      storyHeadline: 'अच्छी कॉफ़ी से बेइंतहा प्यार करने वाली एक छोटी सी जगह।',
      storyP1: 'ज़ुज़ुकी की शुरुआत एक सरल सोच से हुई: ऐसा कोना जहाँ कॉफ़ी असली हो, खाना ताज़ा बने और किसी को भी उठने की जल्दी न हो।',
      storyP2: 'आज हमारे बार में चिकमगलूर रोस्ट बीन्स, धीमी आंच की असम मसाला चाय, सावरडो नाश्ता और गरमा-गरम प्लेट्स मिलती हैं।',
      statFounded: 'पहला कप परोसा', statCups: 'कप परोसे गए', statDishes: 'ऑल-डे डिशेज़',
      val1Title: 'रोज़ ताज़ा', val1Body: 'ताज़ी भुनी बीन्स, लोकल दूध और सुबह की बेक्ड ब्रेड।',
      val2Title: 'जान-बूझकर धीरे', val2Body: 'हर शॉट हाथ से तैयार और हर चाय पूरे मसालों के साथ उबाली जाती है।',
      val3Title: 'हमेशा स्वागत है', val3Body: 'अकेले लैपटॉप लेकर आएँ, दोस्तों संग बैठें या बाहर धूप में जगह लें।',
      journeyTitle: 'हमारा सफ़र', galleryHeading: 'गैलरी',
      galleryLead: 'धूप, लत्ते आर्ट, लकड़ी का बार और गरमा-गरम प्लेट्स।',
      all: 'सभी', galSpace: 'जगह', galDrinks: 'कॉफ़ी और चाय', galFood: 'रसोई',
      igSub: 'ताज़ी बेकिंग और वीकेंड विनाइल सुबह।', openIg: 'इंस्टाग्राम खोलें ↗',
      visitHeading: 'आइए', visitLead: 'टेबल बुक करें, ऑर्डर ट्रैक करें या सुबह 8 से रात 10 बजे तक सीधे आएँ।',
      bookFormSub: 'तुरंत बुकिंग रेफ़रेंस पाएँ और चाहें तो व्हाट्सऐप पर भेजें।',
      lblName: 'नाम', lblPhone: 'फ़ोन', lblDate: 'तारीख़', lblTime: 'समय', lblGuests: 'मेहमान',
      lblSeating: 'बैठने की पसंद', seatWindow: 'विंडो', seatIndoor: 'इनडोर', seatOutdoor: 'बाहर आंगन',
      lblNote: 'नोट (वैकल्पिक)', reqBooking: 'टेबल अनुरोध भेजें →', findUs: 'हमें खोजें',
      getDirections: 'रास्ता देखें ↗', chatWa: 'व्हाट्सऐप', lookupTitle: 'ऑर्डर या बुकिंग ट्रैक करें',
      lookupSub: 'ZZK-AB12C या TBL-XY34Z जैसा नंबर डालें।', checkBtn: 'जाँचें',
      tapCheckout: 'ऑर्डर देखने व भेजने के लिए टैप करें', yourOrder: 'आपका ऑर्डर', customize: 'कस्टमाइज़ करें',
      itemTotal: 'कुल', addToOrder: 'ऑर्डर में जोड़ें', lblRating: 'आपकी रेटिंग',
      lblFavDish: 'पसंदीदा डिश', lblComment: 'आपका रिव्यू', postReview: 'रिव्यू भेजें',
      searchPlaceholder: 'डिश खोजें…',
      marquee: 'कॉफ़ी   ✺   चाय   ✺   सावरडो   ✺   स्मॉल प्लेट्स   ✺   सुबह 8 – रात 10   ✺   कोड BREW10   ✺   '
    }
  };

  /* ---------------- App State ---------------- */
  const state = {
    lang: localStorage.getItem('zzk_lang') || 'en',
    theme: localStorage.getItem('zzk_theme') || '',
    route: 'home',
    categories: [...FALLBACK_CATS],
    addons: [...FALLBACK_ADDONS],
    menu: [],
    menuById: new Map(),
    reviews: [],
    reviewAvg: 5.0,
    reviewCount: 0,
    cart: loadCart(),
    orderType: 'pickup',
    coupon: '',
    couponInfo: null,
    selectedSeating: 'window',
    filterCat: 'all',
    filterVeg: false,
    filterQuery: '',
    galCat: 'all',
    lbIndex: 0,
    lbList: [],
    liveOpen: true,
    apiConnected: false,
    gstRate: CFG.gstRate || 0.05,
    modalItem: null,
    modalAddons: new Set(),
    reviewRating: 5,
    lastOrderReceipt: null
  };

  function loadCart() {
    try {
      const parsed = JSON.parse(localStorage.getItem('zzk_cart') || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  function saveCart() {
    try {
      localStorage.setItem('zzk_cart', JSON.stringify(state.cart));
    } catch {}
  }

  function waLink(msg) {
    const num = String(CFG.wa || '').replace(/\D/g, '');
    return `https://wa.me/${num}?text=${encodeURIComponent(String(msg).slice(0, 1800))}`;
  }

  /* ---------------- Toast helper ---------------- */
  function toast(text) {
    const wrap = $('#toasts');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = text;
    wrap.appendChild(el);
    setTimeout(() => {
      el.classList.add('out');
      setTimeout(() => el.remove(), 260);
    }, 2600);
  }

  /* ---------------- Theme ---------------- */
  function applyTheme() {
    const root = document.documentElement;
    if (state.theme === 'dark' || state.theme === 'light') {
      root.setAttribute('data-theme', state.theme);
    } else {
      root.removeAttribute('data-theme');
    }
    const isDark =
      state.theme === 'dark' ||
      (!state.theme && matchMedia('(prefers-color-scheme: dark)').matches);
    $('#themeBtn').textContent = isDark ? '☀' : '◐';
    $('#themeBtn').setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
  }
  $('#themeBtn').addEventListener('click', () => {
    const isDarkNow =
      state.theme === 'dark' ||
      (!state.theme && matchMedia('(prefers-color-scheme: dark)').matches);
    state.theme = isDarkNow ? 'light' : 'dark';
    localStorage.setItem('zzk_theme', state.theme);
    applyTheme();
  });
  applyTheme();

  /* ---------------- Static Config Hydration ---------------- */
  function fmtHour(h) {
    return `${h % 12 || 12} ${h < 12 ? 'am' : 'pm'}`;
  }
  function updateOpenBadge(isOpen, closeHour = CFG.close || 22, openHour = CFG.open || 8) {
    state.liveOpen = isOpen;
    const isHi = state.lang === 'hi';
    const shortTxt = isOpen
      ? isHi ? 'खुला है' : 'Open now'
      : isHi ? 'बंद है' : 'Closed';
    const fullTxt = isOpen
      ? isHi ? `अभी खुला है · ${closeHour > 12 ? closeHour - 12 : closeHour} बजे रात तक` : `Open now · until ${fmtHour(closeHour)}`
      : isHi ? `बंद है · सुबह ${openHour} बजे खुलेगा` : `Closed · opens ${fmtHour(openHour)}`;

    $('#headerStatusTxt').textContent = shortTxt;
    $('#headerDot').classList.toggle('closed', !isOpen);
    $('#heroStatusTxt').textContent = fullTxt;
    $('#heroStatus').classList.toggle('closed', !isOpen);
    $('#infoLiveBadge').textContent = shortTxt;
    $('#infoLiveBadge').style.color = isOpen ? 'var(--yel)' : 'var(--muted)';
  }

  function hydrateConfig() {
    const addr = state.lang === 'hi' ? CFG.addressHi || CFG.address : CFG.address;
    const hours = state.lang === 'hi' ? CFG.hoursHi || CFG.hours : CFG.hours;
    $('#heroAddrMini').textContent = addr;
    $('#visitTileHours').textContent = hours;
    $('#visitTileAddr').textContent = addr;
    $('#visitTilePhone').textContent = CFG.phone;
    $('#ctaMetaMenu').textContent = `${hours} · ${addr}`;
    $('#ctaMetaStory').textContent = `${hours} · ${addr}`;
    $('#infoAddress').textContent = addr;
    $('#infoHours').textContent = `${hours} (IST)`;
    $('#infoPhoneLink').textContent = CFG.phone;
    $('#infoPhoneLink').href = `tel:${String(CFG.phone).replace(/[^\d+]/g, '')}`;
    $('#infoEmailLink').textContent = CFG.email;
    $('#infoEmailLink').href = `mailto:${CFG.email}`;
    $('#dirLink').href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CFG.address)}`;
    $('#waChatLink').href = waLink(`Hi ${CFG.name}! I have a question about the cafe.`);
    $('#igHeadline').textContent = `Follow along @${CFG.handle}`;
    $('#igLink').href = CFG.instagramUrl || `https://instagram.com/${CFG.handle}`;
    $('#footerIg').href = CFG.instagramUrl || `https://instagram.com/${CFG.handle}`;
    $('#footerName').textContent = CFG.fullName || 'Zuzuki Cafe';
    $('#offerText').textContent = state.lang === 'hi' ? CFG.offer?.hi : CFG.offer?.en;
    $('#copyCouponBtn').textContent = state.lang === 'hi' ? `कोड ${CFG.offer?.code || 'BREW10'}` : `Copy ${CFG.offer?.code || 'BREW10'}`;
    if (CFG.special) {
      $('#specialName').textContent = state.lang === 'hi' ? CFG.special.nameHi : CFG.special.name;
      $('#specialNote').textContent = state.lang === 'hi' ? CFG.special.noteHi : CFG.special.note;
    }
    const milestones = CFG.story?.milestones || [];
    $('#storyTimeline').innerHTML = milestones
      .map(
        (m) => `
      <div class="tl-item rv in">
        <div class="tl-year">${esc(m.year)}</div>
        <div class="tl-text">${esc(state.lang === 'hi' ? m.hi : m.en)}</div>
      </div>`
      )
      .join('');
    // Set local IST fallback open status immediately
    const now = new Date();
    const h = now.getHours() + now.getMinutes() / 60;
    updateOpenBadge(h >= (CFG.open || 8) && h < (CFG.close || 22));
  }

  /* ---------------- Language switcher ---------------- */
  function applyLang() {
    const dict = I18N[state.lang] || I18N.en;
    document.documentElement.lang = state.lang;
    $('#langBtn').textContent = state.lang === 'en' ? 'हिं' : 'EN';
    $$('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      if (dict[k]) {
        if (dict[k].includes('<br>')) el.innerHTML = dict[k];
        else el.textContent = dict[k];
      }
    });
    $('#searchInput').placeholder = dict.searchPlaceholder;
    $('#marqueeTrack').innerHTML = `<span>${esc(dict.marquee)}</span><span>${esc(dict.marquee)}</span>`;
    $('#bn').placeholder = state.lang === 'hi' ? 'आपका नाम' : 'Your name';
    $('#bnote').placeholder = state.lang === 'hi' ? 'जन्मदिन, विंडो सीट, एलर्जी…' : 'Birthday, laptop plug, allergies...';
    hydrateConfig();
    renderCatChips();
    renderFeatured();
    renderMenu();
    renderGallery();
    renderCart();
    moveNavPill();
  }
  $('#langBtn').addEventListener('click', () => {
    state.lang = state.lang === 'en' ? 'hi' : 'en';
    localStorage.setItem('zzk_lang', state.lang);
    applyLang();
  });

  /* ---------------- Router & Sliding Nav Pill ---------------- */
  const ROUTES = ['home', 'menu', 'story', 'gallery', 'visit'];
  const TITLES = {
    home: 'Zuzuki Cafe — Coffee, Chai & All-Day Bites',
    menu: 'Menu · Zuzuki Cafe',
    story: 'Our Story · Zuzuki Cafe',
    gallery: 'Gallery · Zuzuki Cafe',
    visit: 'Visit & Booking · Zuzuki Cafe'
  };

  function moveNavPill() {
    const active = $(`#navLinks a[href="#/${state.route}"]`);
    const pill = $('#navPill');
    if (!active || !pill) return;
    pill.style.width = `${active.offsetWidth}px`;
    pill.style.transform = `translateX(${active.offsetLeft}px)`;
  }

  function applyRoute(instant = false) {
    let p = (location.hash.replace(/^#\/?/, '') || 'home').toLowerCase();
    if (!ROUTES.includes(p)) p = 'home';
    state.route = p;
    ROUTES.forEach((r) => {
      const el = $(`#pg-${r}`);
      if (el) el.classList.toggle('on', r === p);
    });
    $$('#navLinks a').forEach((a) => {
      const isCur = a.getAttribute('href') === `#/${p}`;
      a.classList.toggle('on', isCur);
      if (isCur) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    document.title = TITLES[p];
    if (instant) window.scrollTo(0, 0);
    else window.scrollTo({ top: 0, behavior: 'auto' });
    requestAnimationFrame(() => {
      moveNavPill();
      observeReveals();
    });
  }

  let transitioning = false;
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#/"]');
    if (!a) return;
    e.preventDefault();
    const target = a.getAttribute('href');
    const nextRoute = target.replace(/^#\/?/, '') || 'home';
    closeCart();
    if (nextRoute === state.route) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (RM || transitioning) {
      location.hash = target;
      return;
    }
    transitioning = true;
    const cb = $('#cb');
    cb.textContent = nextRoute.toUpperCase();
    cb.style.transition = 'transform 0.36s cubic-bezier(0.76,0,0.24,1)';
    cb.style.transform = 'translateY(0)';
    setTimeout(() => {
      location.hash = target;
      cb.style.transform = 'translateY(-105%)';
      setTimeout(() => {
        cb.style.transition = 'none';
        cb.style.transform = 'translateY(105%)';
        transitioning = false;
      }, 380);
    }, 340);
  });

  window.addEventListener('hashchange', () => applyRoute(true));
  window.addEventListener('resize', () => {
    document.documentElement.style.setProperty('--nav-h', `${$('#siteHeader').offsetHeight}px`);
    moveNavPill();
  });

  /* ---------------- Safe Scroll Reveal (never leaves blank items!) ---------------- */
  let io = null;
  function observeReveals() {
    const nodes = $$('.pg.on .card, .pg.on .rev-card, .pg.on .gi, .pg.on .val-card, .pg.on .tl-item');
    if (RM || !('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('in'));
      return;
    }
    if (io) io.disconnect();
    io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '60px 0px 60px 0px' }
    );
    nodes.forEach((n, i) => {
      if (!n.classList.contains('in')) {
        n.classList.add('rv');
        n.style.transitionDelay = `${Math.min((i % 4) * 45, 160)}ms`;
        io.observe(n);
      }
    });
    // Safety net: ensure nothing stays hidden even on unusual viewports
    setTimeout(() => {
      nodes.forEach((n) => {
        const r = n.getBoundingClientRect();
        if (r.top < window.innerHeight + 120) n.classList.add('in');
      });
    }, 450);
  }

  /* ---------------- Dish Rendering ---------------- */
  function dietClass(tag) {
    if (tag === 'Egg') return 'egg';
    if (tag === 'Non-veg') return 'nonveg';
    return 'veg';
  }
  function itemQtyInCart(itemId) {
    return state.cart.filter((l) => l.id === itemId).reduce((s, l) => s + l.qty, 0);
  }
  function cardHTML(item) {
    const name = state.lang === 'hi' ? item.nameHi || item.name : item.name;
    const desc = state.lang === 'hi' ? item.descHi || item.desc : item.desc;
    const qty = itemQtyInCart(item.id);
    const hasAddons = item.addons && item.addons.length > 0;
    const isHot = item.badge === 'Bestseller' || item.badge === 'Signature' || item.badge === 'Must Try';
    return `
      <article class="card" data-id="${esc(item.id)}">
        <div class="ph">
          <img src="${esc(item.image)}" alt="${esc(name)}" loading="lazy">
          <div class="ph-badges">
            <span class="badge-pill${isHot ? ' hot' : ''}">${esc(item.badge || '')}</span>
            <span class="diet-mark ${dietClass(item.tag)}" title="${esc(item.tag)}" aria-label="${esc(item.tag)}"></span>
          </div>
        </div>
        <div class="cb">
          <div class="cb-top">
            <h3>${esc(name)}</h3>
            <span class="prep-chip">~${item.prepMins || 10}m</span>
          </div>
          <p class="cb-desc">${esc(desc)}</p>
          <div class="cb-foot">
            <span class="price">${money(item.price)}</span>
            <div class="card-actions">
              ${hasAddons ? `<button class="custom-btn" type="button" data-customize="${esc(item.id)}">${state.lang === 'hi' ? 'कस्टमाइज़' : 'Options'}</button>` : ''}
              ${
                qty > 0
                  ? `<span class="stepper">
                      <button type="button" data-quick-delta="-1" data-id="${esc(item.id)}" aria-label="Remove one">−</button>
                      <b>${qty}</b>
                      <button type="button" data-quick-delta="1" data-id="${esc(item.id)}" aria-label="Add one">+</button>
                    </span>`
                  : `<button class="add-btn" type="button" data-quick-delta="1" data-id="${esc(item.id)}">${state.lang === 'hi' ? '+ जोड़ें' : '+ Add'}</button>`
              }
            </div>
          </div>
        </div>
      </article>`;
  }

  function renderFeatured() {
    const grid = $('#homeFeaturedGrid');
    if (!grid) return;
    const picks = state.menu.filter((m) => m.featured).slice(0, 6);
    grid.innerHTML = picks.map(cardHTML).join('');
    if (state.route === 'home') observeReveals();
  }

  function renderCatChips() {
    const wrap = $('#catChips');
    if (!wrap) return;
    const allLabel = state.lang === 'hi' ? 'सभी' : 'All';
    const chips = [{ id: 'all', label: allLabel }].concat(
      state.categories.map((c) => ({ id: c.id, label: state.lang === 'hi' ? c.hi : c.en }))
    );
    wrap.innerHTML = chips
      .map(
        (c) =>
          `<button class="chip${state.filterCat === c.id ? ' on' : ''}" type="button" role="tab" aria-selected="${state.filterCat === c.id}" data-cat="${esc(c.id)}">${esc(c.label)}</button>`
      )
      .join('');
    $('#vegToggle').classList.toggle('veg-on', state.filterVeg);
    $('#vegToggle').setAttribute('aria-pressed', String(state.filterVeg));
  }

  function renderMenu() {
    const wrap = $('#menuContainer');
    if (!wrap) return;
    const q = state.filterQuery.trim().toLowerCase();
    const filtered = state.menu.filter((item) => {
      if (state.filterCat !== 'all' && item.category !== state.filterCat) return false;
      if (state.filterVeg && item.tag !== 'Veg') return false;
      if (q) {
        const hay = `${item.name} ${item.nameHi || ''} ${item.desc} ${item.badge || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    $('#resultCount').textContent =
      state.lang === 'hi' ? `${filtered.length} डिशेज़` : `${filtered.length} item${filtered.length === 1 ? '' : 's'}`;

    if (!filtered.length) {
      wrap.innerHTML = `<div class="empty-state">
        <div class="H" style="font-size:18px;margin-bottom:6px">${state.lang === 'hi' ? 'कोई डिश नहीं मिली' : 'No dishes match'}</div>
        <p style="margin:0 0 14px">${state.lang === 'hi' ? 'दूसरा फ़िल्टर आज़माएँ या खोज साफ़ करें।' : 'Try clearing your search or switching off Veg only.'}</p>
        <button class="btn out sm" type="button" id="resetFiltersBtn">${state.lang === 'hi' ? 'फ़िल्टर साफ़ करें' : 'Reset filters'}</button>
      </div>`;
      const rst = $('#resetFiltersBtn');
      if (rst) rst.onclick = resetFilters;
      return;
    }

    const html = state.categories
      .map((cat) => {
        const items = filtered.filter((i) => i.category === cat.id);
        if (!items.length) return '';
        const title = state.lang === 'hi' ? cat.hi : cat.en;
        return `<div class="menu-cat-block">
          <h2 class="menu-cat-title">${esc(title)} <span class="menu-cat-count">(${items.length})</span></h2>
          <div class="dish-grid">${items.map(cardHTML).join('')}</div>
        </div>`;
      })
      .join('');
    wrap.innerHTML = html;
    if (state.route === 'menu') observeReveals();
  }

  function resetFilters() {
    state.filterCat = 'all';
    state.filterVeg = false;
    state.filterQuery = '';
    $('#searchInput').value = '';
    $('#searchClear').classList.remove('show');
    renderCatChips();
    renderMenu();
  }

  $('#catChips').addEventListener('click', (e) => {
    const b = e.target.closest('[data-cat]');
    if (!b) return;
    state.filterCat = b.dataset.cat;
    renderCatChips();
    renderMenu();
  });
  $('#vegToggle').addEventListener('click', () => {
    state.filterVeg = !state.filterVeg;
    renderCatChips();
    renderMenu();
  });
  $('#searchInput').addEventListener('input', (e) => {
    state.filterQuery = e.target.value;
    $('#searchClear').classList.toggle('show', Boolean(state.filterQuery));
    renderMenu();
  });
  $('#searchClear').addEventListener('click', () => {
    state.filterQuery = '';
    $('#searchInput').value = '';
    $('#searchClear').classList.remove('show');
    renderMenu();
    $('#searchInput').focus();
  });

  /* ---------------- Cart Engine (supports custom add-ons!) ---------------- */
  function lineKey(id, addons) {
    return `${id}::${[...(addons || [])].sort().join(',')}`;
  }
  function addonPrice(id) {
    const found = state.addons.find((a) => a.id === id);
    return found ? found.price : 0;
  }
  function addonName(id) {
    const found = state.addons.find((a) => a.id === id);
    if (!found) return id;
    return state.lang === 'hi' ? found.hi || found.en : found.en;
  }
  function addToCart(itemId, addons = []) {
    const item = state.menuById.get(itemId);
    if (!item) return;
    const key = lineKey(itemId, addons);
    const existing = state.cart.find((l) => l.key === key);
    if (existing) {
      existing.qty = Math.min(20, existing.qty + 1);
    } else {
      state.cart.push({ key, id: itemId, addons: [...addons].sort(), qty: 1 });
    }
    state.lastOrderReceipt = null;
    saveCart();
    refreshCartUI();
    bumpBadge();
    const nm = state.lang === 'hi' ? item.nameHi || item.name : item.name;
    toast(`${state.lang === 'hi' ? 'जोड़ा गया' : 'Added'} ${nm} · ${money(item.price + addons.reduce((s, a) => s + addonPrice(a), 0))}`);
  }
  function adjustItem(itemId, delta, specificKey = null) {
    if (specificKey) {
      const idx = state.cart.findIndex((l) => l.key === specificKey);
      if (idx >= 0) {
        state.cart[idx].qty += delta;
        if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
      }
    } else if (delta > 0) {
      addToCart(itemId, []);
      return;
    } else {
      // Decrement last matching line for this item
      for (let i = state.cart.length - 1; i >= 0; i--) {
        if (state.cart[i].id === itemId) {
          state.cart[i].qty -= 1;
          if (state.cart[i].qty <= 0) state.cart.splice(i, 1);
          break;
        }
      }
    }
    state.lastOrderReceipt = null;
    saveCart();
    refreshCartUI();
  }
  function bumpBadge() {
    const b = $('#navCartCount');
    b.classList.remove('bump');
    void b.offsetWidth;
    b.classList.add('bump');
    setTimeout(() => b.classList.remove('bump'), 280);
  }
  function cartTotals() {
    let count = 0;
    let subtotal = 0;
    for (const line of state.cart) {
      const item = state.menuById.get(line.id);
      if (!item) continue;
      const unit = item.price + (line.addons || []).reduce((s, a) => s + addonPrice(a), 0);
      count += line.qty;
      subtotal += unit * line.qty;
    }
    let discount = 0;
    if (state.couponInfo && subtotal >= state.couponInfo.minSubtotal) {
      discount = state.couponInfo.percent
        ? Math.round((subtotal * state.couponInfo.percent) / 100)
        : Math.min(state.couponInfo.flat || 0, subtotal);
    }
    const taxable = Math.max(0, subtotal - discount);
    const gst = Math.round(taxable * state.gstRate);
    return { count, subtotal, discount, gst, total: taxable + gst };
  }
  function refreshCartUI() {
    const { count, total } = cartTotals();
    $('#navCartCount').textContent = String(count);
    $('#mobileCartSummary').textContent =
      state.lang === 'hi' ? `${count} आइटम · ${money(total)}` : `${count} item${count === 1 ? '' : 's'} · ${money(total)}`;
    $('#mobileCartBar').classList.toggle('show', count > 0);
    renderFeatured();
    renderMenu();
    renderCart();
  }

  function renderCart() {
    const body = $('#cartBody');
    const foot = $('#cartFooter');
    if (!body || !foot) return;

    if (state.lastOrderReceipt) {
      const o = state.lastOrderReceipt;
      body.innerHTML = `<div class="receipt-card">
        <div class="eyebrow">Order Confirmed</div>
        <div class="receipt-ref">${esc(o.ref)}</div>
        <div style="font-size:14px;color:var(--muted)">Estimated ready in <strong>~${o.estMins} min</strong> · ${esc(o.orderType.toUpperCase())}</div>
        <div style="border-top:1.5px dashed var(--line-soft);padding-top:10px;display:flex;flex-direction:column;gap:6px;font-size:14px">
          ${o.items.map((l) => `<div style="display:flex;justify-content:space-between"><span>${l.qty} × ${esc(l.name)}</span><strong>${money(l.lineTotal)}</strong></div>`).join('')}
        </div>
        <div class="summary-rows" style="padding-bottom:0">
          <div class="summary-row"><span>Subtotal</span><span>${money(o.subtotal)}</span></div>
          ${o.coupon ? `<div class="summary-row disc"><span>Coupon (${esc(o.coupon.code)})</span><span>−${money(o.coupon.amount)}</span></div>` : ''}
          <div class="summary-row"><span>GST (5%)</span><span>${money(o.gst)}</span></div>
          <div class="summary-row grand"><span>Total</span><span>${money(o.total)}</span></div>
        </div>
      </div>`;
      foot.innerHTML = `<div style="display:flex;flex-direction:column;gap:8px;padding-top:12px">
        <a class="btn red" href="${esc(o.whatsappUrl)}" target="_blank" rel="noopener noreferrer" style="width:100%">Send order on WhatsApp ↗</a>
        <div style="display:flex;gap:8px">
          <button class="btn out sm" id="copyOrderRefBtn" type="button" style="flex:1">Copy ${esc(o.ref)}</button>
          <button class="btn ink sm" id="newOrderBtn" type="button" style="flex:1">New order</button>
        </div>
      </div>`;
      $('#copyOrderRefBtn').onclick = () => copyText(o.ref, `Copied ${o.ref}`);
      $('#newOrderBtn').onclick = () => {
        state.lastOrderReceipt = null;
        renderCart();
      };
      return;
    }

    if (!state.cart.length) {
      body.innerHTML = `<div class="empty-state" style="margin-top:24px">
        <div style="font-size:32px;margin-bottom:8px">☕</div>
        <div class="H" style="font-size:17px">${state.lang === 'hi' ? 'आपका ऑर्डर खाली है' : 'Your cup is empty'}</div>
        <p style="font-size:14px;margin:6px 0 0">${state.lang === 'hi' ? 'मेन्यू से कुछ स्वादिष्ट चुनें।' : 'Add coffee, chai, or plates from the menu to get started.'}</p>
      </div>`;
      foot.innerHTML = `<a class="btn red" href="#/menu" style="width:100%;margin-top:10px">${state.lang === 'hi' ? 'मेन्यू देखें' : 'Browse the menu →'}</a>`;
      return;
    }

    const { subtotal, discount, gst, total } = cartTotals();
    body.innerHTML =
      state.cart
        .map((line) => {
          const item = state.menuById.get(line.id);
          if (!item) return '';
          const nm = state.lang === 'hi' ? item.nameHi || item.name : item.name;
          const unit = item.price + (line.addons || []).reduce((s, a) => s + addonPrice(a), 0);
          const addonsTxt = (line.addons || []).map((a) => `+${addonName(a)}`).join(', ');
          return `<div class="cart-line">
            <div>
              <div style="font-weight:700;font-size:15px">${esc(nm)}</div>
              ${addonsTxt ? `<div class="cart-line-meta">${esc(addonsTxt)}</div>` : ''}
              <div class="cart-line-meta">${money(unit)} × ${line.qty} = <strong>${money(unit * line.qty)}</strong></div>
            </div>
            <span class="stepper">
              <button type="button" data-line-key="${esc(line.key)}" data-line-delta="-1" aria-label="Remove one">−</button>
              <b>${line.qty}</b>
              <button type="button" data-line-key="${esc(line.key)}" data-line-delta="1" aria-label="Add one">+</button>
            </span>
          </div>`;
        })
        .join('') +
      `<div class="cart-extras">
        <div class="choice-row" id="orderTypeRow">
          ${['pickup', 'dine-in', 'delivery']
            .map(
              (t) =>
                `<button class="chip${state.orderType === t ? ' on' : ''}" type="button" data-otype="${t}">${t === 'dine-in' ? 'Dine-in' : t[0].toUpperCase() + t.slice(1)}</button>`
            )
            .join('')}
        </div>
        ${state.orderType === 'dine-in' ? `<input id="ordTable" type="text" maxlength="10" placeholder="Table number (optional)" style="border:1.5px solid var(--line);border-radius:12px;padding:9px 12px;background:var(--bg-elev);font-size:14px">` : ''}
        <input id="ordName" type="text" maxlength="50" placeholder="${state.lang === 'hi' ? 'आपका नाम (वैकल्पिक)' : 'Your name (optional)'}" style="border:1.5px solid var(--line);border-radius:12px;padding:9px 12px;background:var(--bg-elev);font-size:14px">
        <input id="ordNote" type="text" maxlength="160" placeholder="${state.lang === 'hi' ? 'कम शक्कर, बिना बर्फ़…' : 'Less sugar, no ice, spice note...'}" style="border:1.5px solid var(--line);border-radius:12px;padding:9px 12px;background:var(--bg-elev);font-size:14px">
        <div class="coupon-row">
          <input id="couponInput" type="text" maxlength="16" placeholder="Promo code (BREW10)" value="${esc(state.coupon)}">
          <button class="btn out sm" id="applyCouponBtn" type="button">Apply</button>
        </div>
        <div id="couponMsg" style="font-size:12.5px;color:${state.couponInfo ? 'var(--veg)' : 'var(--muted)'}">${state.couponInfo ? `Applied ${esc(state.couponInfo.code)}: ${esc(state.couponInfo.label)}` : 'Try BREW10 (10% off ₹200+) or FIRSTCUP (₹50 off)'}</div>
      </div>`;

    foot.innerHTML = `<div class="summary-rows">
      <div class="summary-row"><span>${state.lang === 'hi' ? 'सबटोटल' : 'Subtotal'}</span><span>${money(subtotal)}</span></div>
      ${discount ? `<div class="summary-row disc"><span>Discount (${esc(state.couponInfo.code)})</span><span>−${money(discount)}</span></div>` : ''}
      <div class="summary-row"><span>GST (5%)</span><span>${money(gst)}</span></div>
      <div class="summary-row grand"><span>${state.lang === 'hi' ? 'कुल' : 'Total'}</span><span>${money(total)}</span></div>
    </div>
    <button class="btn red" id="placeOrderBtn" type="button" style="width:100%">${state.lang === 'hi' ? 'ऑर्डर पक्का करें और भेजें →' : 'Place order & get receipt →'}</button>`;

    $('#applyCouponBtn').onclick = () => applyCoupon($('#couponInput').value);
    $('#placeOrderBtn').onclick = submitOrder;
    $('#orderTypeRow').addEventListener('click', (e) => {
      const b = e.target.closest('[data-otype]');
      if (!b) return;
      state.orderType = b.dataset.otype;
      renderCart();
    });
  }

  function applyCoupon(raw) {
    const code = String(raw || '').trim().toUpperCase();
    const COUPONS = {
      BREW10: { code: 'BREW10', percent: 10, minSubtotal: 200, label: '10% off orders ₹200+' },
      FIRSTCUP: { code: 'FIRSTCUP', flat: 50, minSubtotal: 150, label: '₹50 off orders ₹150+' }
    };
    if (!code) {
      state.coupon = '';
      state.couponInfo = null;
      renderCart();
      return;
    }
    const c = COUPONS[code];
    const { subtotal } = cartTotals();
    if (!c) {
      toast(`Invalid promo code "${code}"`);
      return;
    }
    if (subtotal < c.minSubtotal) {
      toast(`${code} needs ₹${c.minSubtotal}+ subtotal`);
      return;
    }
    state.coupon = code;
    state.couponInfo = c;
    toast(`Coupon ${code} applied!`);
    renderCart();
  }

  async function submitOrder() {
    const btn = $('#placeOrderBtn');
    if (!btn || !state.cart.length) return;
    btn.disabled = true;
    btn.textContent = state.lang === 'hi' ? 'ऑर्डर बन रहा है…' : 'Creating receipt...';

    const payload = {
      orderType: state.orderType,
      customerName: ($('#ordName')?.value || '').trim(),
      tableNo: ($('#ordTable')?.value || '').trim(),
      note: ($('#ordNote')?.value || '').trim(),
      coupon: state.couponInfo ? state.couponInfo.code : '',
      items: state.cart.map((l) => ({ id: l.id, qty: l.qty, addons: l.addons || [] }))
    };

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        toast(data.error || 'Could not place order.');
        btn.disabled = false;
        btn.textContent = 'Place order & get receipt →';
        return;
      }
      state.lastOrderReceipt = data.order;
      state.cart = [];
      state.coupon = '';
      state.couponInfo = null;
      saveCart();
      refreshCartUI();
      toast(`Order ${data.order.ref} ready!`);
    } catch {
      // Offline graceful fallback straight to WhatsApp
      const { total } = cartTotals();
      const lines = state.cart.map((l) => {
        const it = state.menuById.get(l.id);
        return `• ${l.qty} × ${it ? it.name : l.id}`;
      });
      const url = waLink(`Hi ${CFG.name}! Order:\n${lines.join('\n')}\nTotal: ${money(total)}`);
      window.open(url, '_blank', 'noopener,noreferrer');
      btn.disabled = false;
      btn.textContent = 'Place order & get receipt →';
      toast('Opened WhatsApp checkout.');
    }
  }

  /* ---------------- Customize Dish Modal ---------------- */
  function openCustomize(itemId) {
    const item = state.menuById.get(itemId);
    if (!item) return;
    state.modalItem = item;
    state.modalAddons = new Set();
    $('#addonModalTitle').textContent = state.lang === 'hi' ? item.nameHi || item.name : item.name;
    $('#addonModalDesc').textContent = state.lang === 'hi' ? item.descHi || item.desc : item.desc;
    const opts = (item.addons || [])
      .map((aid) => state.addons.find((a) => a.id === aid))
      .filter(Boolean);
    $('#addonOptions').innerHTML = opts
      .map(
        (a) => `
      <label class="addon-opt">
        <span class="addon-left">
          <input type="checkbox" value="${esc(a.id)}">
          <span>${esc(state.lang === 'hi' ? a.hi || a.en : a.en)}</span>
        </span>
        <strong>+${money(a.price)}</strong>
      </label>`
      )
      .join('');
    updateModalPrice();
    $('#addonModal').classList.add('on');
    $('#addonClose').focus();
  }
  function updateModalPrice() {
    if (!state.modalItem) return;
    const extra = [...state.modalAddons].reduce((s, id) => s + addonPrice(id), 0);
    $('#addonModalPrice').textContent = money(state.modalItem.price + extra);
  }
  $('#addonOptions').addEventListener('change', (e) => {
    const cb = e.target;
    if (cb.type !== 'checkbox') return;
    if (cb.checked) state.modalAddons.add(cb.value);
    else state.modalAddons.delete(cb.value);
    updateModalPrice();
  });
  $('#addonConfirmBtn').addEventListener('click', () => {
    if (!state.modalItem) return;
    addToCart(state.modalItem.id, [...state.modalAddons]);
    $('#addonModal').classList.remove('on');
  });
  $('#addonClose').addEventListener('click', () => $('#addonModal').classList.remove('on'));
  $('#addonModal').addEventListener('click', (e) => {
    if (e.target === $('#addonModal')) $('#addonModal').classList.remove('on');
  });

  /* ---------------- Cart Drawer Open/Close ---------------- */
  function openCart() {
    $('#cart').classList.add('open');
    $('#ovl').classList.add('on');
    $('#cart').setAttribute('aria-hidden', 'false');
    $('#closeCartBtn').focus();
  }
  function closeCart() {
    $('#cart').classList.remove('open');
    $('#ovl').classList.remove('on');
    $('#cart').setAttribute('aria-hidden', 'true');
  }
  $('#openCartBtn').addEventListener('click', openCart);
  $('#closeCartBtn').addEventListener('click', closeCart);
  $('#ovl').addEventListener('click', closeCart);

  /* Global delegated clicks for add/customize/open-cart */
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-open-cart]')) {
      openCart();
      return;
    }
    const cust = e.target.closest('[data-customize]');
    if (cust) {
      openCustomize(cust.dataset.customize);
      return;
    }
    const qd = e.target.closest('[data-quick-delta]');
    if (qd) {
      adjustItem(qd.dataset.id, Number(qd.dataset.quickDelta));
      return;
    }
    const ld = e.target.closest('[data-line-delta]');
    if (ld) {
      adjustItem('', Number(ld.dataset.lineDelta), ld.dataset.lineKey);
      return;
    }
    const cp = e.target.closest('[data-copy]');
    if (cp) {
      const k = cp.dataset.copy;
      if (CFG[k]) copyText(CFG[k], `Copied ${k}!`);
    }
  });

  $('#specialAddBtn').addEventListener('click', () => {
    if (CFG.special?.id) addToCart(CFG.special.id, []);
  });

  $('#copyCouponBtn').addEventListener('click', () => {
    const code = CFG.offer?.code || 'BREW10';
    copyText(code, `Promo code ${code} copied!`);
    state.coupon = code;
  });

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      toast(label || 'Copied!');
    } catch {
      toast(text);
    }
  }

  /* ---------------- Gallery & Lightbox ---------------- */
  function renderGallery() {
    const grid = $('#galleryGrid');
    if (!grid) return;
    state.lbList = GALLERY_ITEMS.filter((g) => state.galCat === 'all' || g.cat === state.galCat);
    grid.innerHTML = state.lbList
      .map(
        (g, i) => `
      <figure class="gi" data-gi="${i}" style="margin:0 0 18px">
        <img src="${esc(g.src)}" alt="${esc(state.lang === 'hi' ? g.hi : g.en)}" loading="lazy">
        <figcaption class="cap">${esc(state.lang === 'hi' ? g.hi : g.en)}</figcaption>
      </figure>`
      )
      .join('');
    if (state.route === 'gallery') observeReveals();
  }
  $('#galFilters').addEventListener('click', (e) => {
    const b = e.target.closest('[data-gcat]');
    if (!b) return;
    state.galCat = b.dataset.gcat;
    $$('#galFilters .chip').forEach((c) => c.classList.toggle('on', c === b));
    renderGallery();
  });
  $('#galleryGrid').addEventListener('click', (e) => {
    const gi = e.target.closest('[data-gi]');
    if (!gi) return;
    showLightbox(Number(gi.dataset.gi));
  });
  function showLightbox(idx) {
    if (!state.lbList.length) return;
    state.lbIndex = (idx + state.lbList.length) % state.lbList.length;
    const item = state.lbList[state.lbIndex];
    const cap = state.lang === 'hi' ? item.hi : item.en;
    $('#lbi').src = item.src;
    $('#lbi').alt = cap;
    $('#lbc').textContent = `${cap} (${state.lbIndex + 1} / ${state.lbList.length})`;
    $('#lb').classList.add('on');
    $('#lbx').focus();
  }
  $('#lbx').onclick = () => $('#lb').classList.remove('on');
  $('#lbp').onclick = () => showLightbox(state.lbIndex - 1);
  $('#lbn').onclick = () => showLightbox(state.lbIndex + 1);
  $('#lb').addEventListener('click', (e) => {
    if (e.target === $('#lb')) $('#lb').classList.remove('on');
  });
  let touchX = 0;
  $('#lb').addEventListener('touchstart', (e) => (touchX = e.touches[0].clientX));
  $('#lb').addEventListener('touchend', (e) => {
    const d = e.changedTouches[0].clientX - touchX;
    if (Math.abs(d) > 48) showLightbox(state.lbIndex + (d < 0 ? 1 : -1));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCart();
      $('#lb').classList.remove('on');
      $('#addonModal').classList.remove('on');
      $('#reviewModal').classList.remove('on');
    }
    if ($('#lb').classList.contains('on')) {
      if (e.key === 'ArrowRight') showLightbox(state.lbIndex + 1);
      if (e.key === 'ArrowLeft') showLightbox(state.lbIndex - 1);
    }
  });

  /* ---------------- Reviews (Live /api/reviews) ---------------- */
  function renderReviews() {
    $('#reviewSummary').textContent = `★ ${state.reviewAvg.toFixed(1)} · ${state.reviewCount} review${state.reviewCount === 1 ? '' : 's'}`;
    $('#heroRatingBadge').textContent = `★ ${state.reviewAvg.toFixed(1)} · Chikmagalur roast · Est. 2021`;
    $('#reviewsGrid').innerHTML = state.reviews
      .slice(0, 6)
      .map(
        (r) => `
      <article class="rev-card">
        <div>
          <div class="stars" aria-label="${r.rating} stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
          <p class="rev-quote" style="margin-top:10px">“${esc(r.comment)}”</p>
        </div>
        <div class="rev-foot">
          <span class="rev-name">${esc(r.name)}</span>
          <span class="rev-dish">${esc(r.dish || 'Coffee & Bites')}</span>
        </div>
      </article>`
      )
      .join('');
    if (state.route === 'home') observeReveals();
  }

  $('#openReviewBtn').addEventListener('click', () => {
    $('#rMsg').textContent = '';
    $('#reviewModal').classList.add('on');
    $('#rName').focus();
  });
  $('#reviewClose').addEventListener('click', () => $('#reviewModal').classList.remove('on'));
  $('#reviewModal').addEventListener('click', (e) => {
    if (e.target === $('#reviewModal')) $('#reviewModal').classList.remove('on');
  });
  $('#starPicker').addEventListener('click', (e) => {
    const b = e.target.closest('[data-star]');
    if (!b) return;
    state.reviewRating = Number(b.dataset.star);
    $$('#starPicker button').forEach((s) => s.classList.toggle('on', Number(s.dataset.star) <= state.reviewRating));
  });
  $('#reviewForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = $('#reviewSubmit');
    const msg = $('#rMsg');
    msg.className = 'form-status';
    btn.disabled = true;
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: $('#rName').value,
          dish: $('#rDish').value,
          comment: $('#rComment').value,
          rating: state.reviewRating,
          website: $('#rWebsite').value
        })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        msg.className = 'form-status err';
        msg.textContent = data.error || 'Please check your review details.';
        btn.disabled = false;
        return;
      }
      state.reviews = data.reviews;
      state.reviewAvg = data.average;
      state.reviewCount = data.count;
      renderReviews();
      $('#reviewForm').reset();
      state.reviewRating = 5;
      $$('#starPicker button').forEach((s) => s.classList.add('on'));
      $('#reviewModal').classList.remove('on');
      toast('Thanks for sharing your review!');
    } catch {
      msg.className = 'form-status err';
      msg.textContent = 'Could not submit right now. Please try again.';
    }
    btn.disabled = false;
  });

  /* ---------------- Booking Form (POST /api/bookings) ---------------- */
  const todayStr = (() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  })();
  $('#bd').min = todayStr;
  $('#bd').value = todayStr;
  $('#bt').value = '18:30';

  $('#seatingChips').addEventListener('click', (e) => {
    const b = e.target.closest('[data-seat]');
    if (!b) return;
    state.selectedSeating = b.dataset.seat;
    $$('#seatingChips .chip').forEach((c) => c.classList.toggle('on', c === b));
  });

  $('#bookingForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = $('#bsend');
    const msg = $('#bmsg');
    const receipt = $('#bookingReceipt');
    msg.className = 'form-status';
    msg.textContent = '';
    receipt.innerHTML = '';

    btn.disabled = true;
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: $('#bn').value,
          phone: $('#bp').value,
          date: $('#bd').value,
          time: $('#bt').value,
          guests: $('#bg').value,
          seating: state.selectedSeating,
          note: $('#bnote').value,
          website: $('#bWebsite').value
        })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        msg.className = 'form-status err';
        msg.textContent = data.error || 'Please check your booking details.';
        btn.disabled = false;
        return;
      }
      const b = data.booking;
      receipt.innerHTML = `<div class="receipt-card">
        <div class="eyebrow">Table Request Saved</div>
        <div class="receipt-ref">${esc(b.ref)}</div>
        <div style="font-size:14.5px"><strong>${esc(b.name)}</strong> · ${b.guests} guest${b.guests === 1 ? '' : 's'} (${esc(b.seating)})<br>${esc(b.date)} at ${esc(b.time)}</div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:4px">
          <a class="btn red sm" href="${esc(b.whatsappUrl)}" target="_blank" rel="noopener noreferrer">Send on WhatsApp ↗</a>
          <button class="btn out sm" type="button" id="copyBookRefBtn">Copy ${esc(b.ref)}</button>
        </div>
      </div>`;
      $('#copyBookRefBtn').onclick = () => copyText(b.ref, `Copied ${b.ref}`);
      toast(`Booking ${b.ref} confirmed!`);
    } catch {
      msg.className = 'form-status err';
      msg.textContent = 'Offline fallback — please confirm directly on WhatsApp.';
    }
    btn.disabled = false;
  });

  /* ---------------- Order / Booking Reference Lookup ---------------- */
  $('#lookupForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const ref = $('#lookupInput').value.trim().toUpperCase();
    const out = $('#lookupResult');
    out.className = 'form-status';
    if (!/^(ZZK|TBL)-[A-Z0-9]{5}$/.test(ref)) {
      out.className = 'form-status err';
      out.textContent = 'Use format ZZK-AB12C or TBL-XY34Z.';
      return;
    }
    out.textContent = 'Checking...';
    const endpoint = ref.startsWith('ZZK-') ? `/api/orders?ref=${encodeURIComponent(ref)}` : `/api/bookings?ref=${encodeURIComponent(ref)}`;
    try {
      const res = await fetch(endpoint);
      const data = await res.json();
      if (!res.ok || !data.ok) {
        out.className = 'form-status err';
        out.textContent = data.error || 'Reference not found.';
        return;
      }
      if (data.order) {
        out.innerHTML = `<strong>${esc(data.order.ref)}</strong> · ${money(data.order.total)} · ${esc(data.order.orderType)} (~${data.order.estMins} min)`;
      } else {
        out.innerHTML = `<strong>${esc(data.booking.ref)}</strong> · ${esc(data.booking.name)} · ${data.booking.guests} guests on ${esc(data.booking.date)} at ${esc(data.booking.time)}`;
      }
    } catch {
      out.className = 'form-status err';
      out.textContent = 'Lookup temporarily unavailable.';
    }
  });

  /* ---------------- Scroll Progress, Header Shadow & Kinetic Marquee ---------------- */
  let lastY = window.scrollY;
  let rate = 1;
  const marqueeAnim = () => {
    const el = $('#marqueeTrack');
    return el && el.getAnimations ? el.getAnimations()[0] : null;
  };
  function tick() {
    if (!document.hidden) {
      const y = window.scrollY;
      const dy = Math.abs(y - lastY);
      lastY = y;
      rate += (1 + Math.min(dy / 12, 4.5) - rate) * 0.1;
      const anim = marqueeAnim();
      if (anim) anim.playbackRate = rate;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      $('#prog').style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      $('#siteHeader').classList.toggle('scrolled', y > 24);
    }
    requestAnimationFrame(tick);
  }
  if (!RM) requestAnimationFrame(tick);

  /* ---------------- Subtle Magnetic Pull on Primary CTAs ---------------- */
  if (FINE && !RM) {
    document.addEventListener('mousemove', (e) => {
      const btn = e.target.closest('.btn.red, .btn.yel');
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      const x = ((e.clientX - r.left - r.width / 2) * 0.14).toFixed(1);
      const y = ((e.clientY - r.top - r.height / 2) * 0.18).toFixed(1);
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    document.addEventListener('mouseout', (e) => {
      const btn = e.target.closest('.btn.red, .btn.yel');
      if (btn && !btn.contains(e.relatedTarget)) btn.style.transform = '';
    });
  }

  /* ---------------- Hero Letter Drop ---------------- */
  const hw = $('#heroWordmark');
  if (hw && !RM) {
    hw.innerHTML = hw.textContent
      .split('')
      .map((ch, i) => `<span class="lt" style="animation-delay:${(0.05 + i * 0.055).toFixed(2)}s">${esc(ch)}</span>`)
      .join('');
  }

  /* ---------------- Snappy Preloader ---------------- */
  const pre = $('#pre');
  let seen = false;
  try { seen = sessionStorage.getItem('zzk_pre') === '1'; } catch {}
  if (RM || seen) {
    pre?.remove();
  } else {
    setTimeout(() => {
      pre?.classList.add('hide');
      setTimeout(() => pre?.remove(), 480);
    }, 950);
    try { sessionStorage.setItem('zzk_pre', '1'); } catch {}
  }

  /* ---------------- Bootstrap Live API Data ---------------- */
  async function loadBackend() {
    try {
      const [menuRes, revRes, healthRes] = await Promise.all([
        fetch('/api/menu'),
        fetch('/api/reviews'),
        fetch('/api/health')
      ]);
      if (menuRes.ok) {
        const m = await menuRes.json();
        if (m.ok) {
          state.categories = m.categories;
          state.addons = m.addons;
          state.menu = m.items;
          state.menuById = new Map(m.items.map((x) => [x.id, x]));
          state.gstRate = m.gstRate || 0.05;
          state.apiConnected = true;
          $('#cartApiBadge').textContent = 'Live API · Server-verified INR pricing';
        }
      }
      if (revRes.ok) {
        const r = await revRes.json();
        if (r.ok) {
          state.reviews = r.reviews;
          state.reviewAvg = r.average;
          state.reviewCount = r.count;
        }
      }
      if (healthRes.ok) {
        const h = await healthRes.json();
        if (h.ok && h.clock) {
          updateOpenBadge(h.clock.isOpen, h.clock.closeHour, h.clock.openHour);
        }
      }
    } catch {
      $('#cartApiBadge').textContent = 'Offline demo pricing';
    }
    if (!state.menu.length) {
      // Minimal safety message if API failed
      state.menu = [];
    }
    const spec = state.menuById.get(CFG.special?.id || 'mango-cheesecake-jar');
    if (spec) $('#specialPrice').textContent = money(spec.price);
    refreshCartUI();
    renderReviews();
  }

  /* ---------------- Cute Glassmorphic Cookie Robot Mascot ---------------- */
  (function initMascot() {
    const bot = $('#zzkMascot');
    const eyes = $('#zzkEyes');
    if (!bot || !eyes) return;

    const MAX_X = 7.4;
    const MAX_Y = 4.6;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let pointerX = null;
    let pointerY = null;
    let rafId = 0;

    function updateTargetFromPoint(x, y) {
      const r = bot.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height * 0.53;
      const dx = x - cx;
      const dy = y - cy;
      const dist = Math.hypot(dx, dy) || 1;
      // High sensitivity: reaches full deflection quickly with small cursor movement
      const reach = Math.min(1, dist / 75);
      targetX = Math.max(-MAX_X, Math.min(MAX_X, (dx / dist) * MAX_X * reach));
      targetY = Math.max(-MAX_Y, Math.min(MAX_Y, (dy / dist) * MAX_Y * reach));
    }

    function stepEyes() {
      if (pointerX !== null && pointerY !== null) {
        updateTargetFromPoint(pointerX, pointerY);
      }
      // Snappy yet silky smooth eye interpolation
      curX += (targetX - curX) * 0.36;
      curY += (targetY - curY) * 0.36;
      eyes.setAttribute('transform', `translate(${curX.toFixed(2)} ${curY.toFixed(2)})`);
      rafId = requestAnimationFrame(stepEyes);
    }

    if (!RM) {
      if (FINE) {
        window.addEventListener(
          'pointermove',
          (e) => {
            if (e.pointerType === 'mouse' || e.pointerType === 'pen') {
              pointerX = e.clientX;
              pointerY = e.clientY;
            }
          },
          { passive: true }
        );
        document.addEventListener('mouseleave', () => {
          pointerX = null;
          pointerY = null;
          targetX = 0;
          targetY = 0;
        });
      }

      // Touch devices: eyes look toward the last tap
      window.addEventListener(
        'pointerdown',
        (e) => {
          if (e.pointerType === 'touch') {
            pointerX = e.clientX;
            pointerY = e.clientY;
            updateTargetFromPoint(e.clientX, e.clientY);
          }
        },
        { passive: true }
      );

      rafId = requestAnimationFrame(stepEyes);

      // Periodic friendly blink
      let blinkTimer;
      const scheduleBlink = () => {
        const delay = 2600 + Math.random() * 2600;
        blinkTimer = setTimeout(() => {
          if (!document.hidden && !bot.matches(':hover') && !bot.classList.contains('broken')) {
            eyes.classList.add('blink');
            setTimeout(() => eyes.classList.remove('blink'), 140);
          }
          scheduleBlink();
        }, delay);
      };
      scheduleBlink();

      window.addEventListener('pagehide', () => {
        cancelAnimationFrame(rafId);
        clearTimeout(blinkTimer);
      });
    }

    // Break into jagged cookie shards + crumbs on tap/click, then reassemble!
    let breaking = false;
    let happyTimer;
    let reformTimer;
    bot.addEventListener('click', () => {
      if (RM || breaking) return;
      breaking = true;
      bot.classList.remove('reform', 'happy');
      void bot.offsetWidth;
      bot.classList.add('broken');

      reformTimer = setTimeout(() => {
        bot.classList.remove('broken');
        bot.classList.add('reform', 'happy');
        breaking = false;
        clearTimeout(happyTimer);
        happyTimer = setTimeout(() => {
          bot.classList.remove('happy', 'reform');
        }, 550);
      }, 1560);
    });
  })();

  /* ---------------- Init ---------------- */
  hydrateConfig();
  applyLang();
  renderGallery();
  applyRoute(true);
  loadBackend();
})();
