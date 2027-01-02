/* ===================================================================
   ZUZUKI CAFE v3 — Frontend Application
   Clean URL routing, accessible focus traps, full EN/HI strings,
   single-source API pricing & coupons, graceful offline fallback.
   =================================================================== */
(function () {
  'use strict';

  const CFG = window.ZUZUKI_CFG || {};
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) =>
    String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = (n) => '₹' + Math.round(Number(n) || 0);

  /* ---------------- Offline Fallback Catalog (mirrors api/_lib/data.js) ---------------- */
  const FALLBACK_CATS = [
    { id: 'coffee', en: 'Coffee & Chai', hi: 'कॉफ़ी और चाय' },
    { id: 'breakfast', en: 'Breakfast', hi: 'नाश्ता' },
    { id: 'plates', en: 'Small Plates', hi: 'स्मॉल प्लेट्स' },
    { id: 'comfort', en: 'Burgers, Pasta & Pizza', hi: 'बर्गर, पास्ता और पिज़्ज़ा' },
    { id: 'mains', en: 'Main Courses', hi: 'मेन कोर्स' },
    { id: 'desserts', en: 'Desserts', hi: 'मीठा' }
  ];
  const FALLBACK_ADDONS = [
    { id: 'oat-milk', en: 'Oat milk', hi: 'ओट मिल्क', price: 45 },
    { id: 'extra-shot', en: 'Extra espresso shot', hi: 'एक्स्ट्रा शॉट', price: 50 },
    { id: 'iced', en: 'Served iced', hi: 'बर्फ़ के साथ', price: 20 },
    { id: 'cheese', en: 'Extra cheese', hi: 'एक्स्ट्रा चीज़', price: 40 },
    { id: 'fries', en: 'Side masala fries', hi: 'मसाला फ़्राइज़', price: 90 },
    { id: 'scoop', en: 'Vanilla ice cream scoop', hi: 'वनीला आइसक्रीम स्कूप', price: 60 }
  ];
  const FALLBACK_MENU = [
    { id: 'espresso', name: 'Espresso', nameHi: 'एस्प्रेसो', desc: 'Double shot, medium-dark roast.', descHi: 'डबल शॉट, मीडियम-डार्क रोस्ट।', price: 120, category: 'coffee', tag: 'Veg', image: 'assets/images/espresso.jpg', prepMins: 4, addons: ['extra-shot', 'iced'], featured: false },
    { id: 'cappuccino', name: 'Cappuccino', nameHi: 'कैपुचिनो', desc: 'Double espresso with steamed milk and foam.', descHi: 'डबल एस्प्रेसो, गर्म दूध और फ़ोम।', price: 160, category: 'coffee', tag: 'Veg', image: 'assets/images/cappuccino.jpg', prepMins: 5, addons: ['oat-milk', 'extra-shot'], featured: true },
    { id: 'masala-chai', name: 'Masala Chai', nameHi: 'मसाला चाय', desc: 'Black tea simmered with ginger, cardamom, and whole spices.', descHi: 'अदरक, इलायची और साबुत मसालों के साथ उबली चाय।', price: 80, category: 'coffee', tag: 'Veg', image: 'assets/images/masala-chai.jpg', prepMins: 6, addons: ['oat-milk'], featured: true },
    { id: 'cold-coffee', name: 'Cold Coffee', nameHi: 'कोल्ड कॉफ़ी', desc: 'Blended chilled coffee with cocoa over ice.', descHi: 'कोको और बर्फ़ के साथ ब्लेंड की हुई ठंडी कॉफ़ी।', price: 180, category: 'coffee', tag: 'Veg', image: 'assets/images/cold-coffee.jpg', prepMins: 5, addons: ['oat-milk', 'extra-shot', 'scoop'], featured: true },
    { id: 'masala-omelette-toast', name: 'Masala Omelette Toast', nameHi: 'मसाला आमलेट टोस्ट', desc: 'Spiced eggs, chilli, and coriander on buttered sourdough.', descHi: 'बटर्ड सावरडो पर मसालेदार अंडे, मिर्च और धनिया।', price: 200, category: 'breakfast', tag: 'Egg', image: 'assets/images/masala-omelette-toast.jpg', prepMins: 10, addons: ['cheese'], featured: false },
    { id: 'fruit-granola-bowl', name: 'Fruit & Granola Bowl', nameHi: 'फ्रूट एंड ग्रैनोला बाउल', desc: 'Curd, seasonal fruit, honey, and toasted oat granola.', descHi: 'दही, मौसमी फल, शहद और रोस्टेड ओट ग्रैनोला।', price: 220, category: 'breakfast', tag: 'Veg', image: 'assets/images/fruit-granola-bowl.jpg', prepMins: 6, addons: [], featured: false },
    { id: 'sunrise-platter', name: 'Sunrise Platter', nameHi: 'सनराइज़ प्लैटर', desc: 'Toast, eggs cooked to order, herb potatoes, and fresh juice.', descHi: 'टोस्ट, अंडे, हर्ब आलू और ताज़ा जूस।', price: 320, category: 'breakfast', tag: 'Egg', image: 'assets/images/sunrise-platter.jpg', prepMins: 14, addons: ['cheese', 'fries'], featured: false },
    { id: 'crispy-corn-bites', name: 'Crispy Corn Bites', nameHi: 'क्रिस्पी कॉर्न बाइट्स', desc: 'Spiced corn fritters served with lime and house dip.', descHi: 'नींबू और हाउस डिप के साथ कुरकुरे कॉर्न फ्रिटर्स।', price: 180, category: 'plates', tag: 'Veg', image: 'assets/images/crispy-corn-bites.jpg', prepMins: 10, addons: ['cheese'], featured: false },
    { id: 'paneer-tikka-tacos', name: 'Paneer Tikka Tacos', nameHi: 'पनीर टिक्का टैको', desc: 'Roasted spiced paneer, pickled onion slaw, and mint curd.', descHi: 'भुना मसाला पनीर, प्याज़ स्लॉ और पुदीना दही।', price: 240, category: 'plates', tag: 'Veg', image: 'assets/images/paneer-tikka-tacos.jpg', prepMins: 12, addons: ['cheese'], featured: true },
    { id: 'loaded-nachos', name: 'Loaded Nachos', nameHi: 'लोडेड नाचोज़', desc: 'Tortilla chips with cheddar sauce, black beans, salsa, and jalapeños.', descHi: 'चीज़ सॉस, ब्लैक बीन्स, साल्सा और जलापेनो के साथ नाचोज़।', price: 260, category: 'plates', tag: 'Veg', image: 'assets/images/loaded-nachos.jpg', prepMins: 9, addons: ['cheese'], featured: false },
    { id: 'zuzuki-crunch-burger', name: 'Zuzuki Crunch Burger', nameHi: 'ज़ुज़ुकी क्रंच बर्गर', desc: 'Crisp vegetable patty, chipotle mayo, lettuce, and sesame bun.', descHi: 'क्रिस्पी वेज पैटी, चिपोटल मेयो, लेट्यूस और टोस्टेड बन।', price: 280, category: 'comfort', tag: 'Veg', image: 'assets/images/zuzuki-crunch-burger.jpg', prepMins: 14, addons: ['cheese', 'fries'], featured: true },
    { id: 'creamy-alfredo-penne', name: 'Creamy Alfredo Penne', nameHi: 'क्रीमी अल्फ्रेडो पेने', desc: 'Penne pasta in garlic cream sauce with herbs and parmesan.', descHi: 'गार्लिक क्रीम सॉस, हर्ब्स और पार्मेज़ान के साथ पेने पास्ता।', price: 300, category: 'comfort', tag: 'Veg', image: 'assets/images/creamy-alfredo-penne.jpg', prepMins: 15, addons: ['cheese'], featured: false },
    { id: 'farmhouse-pizza', name: 'Farmhouse Pizza', nameHi: 'फ़ार्महाउस पिज़्ज़ा', desc: 'Mushroom, bell pepper, olives, and mozzarella on thin crust.', descHi: 'पतले क्रस्ट पर मशरूम, शिमला मिर्च, ऑलिव और मोज़रेला।', price: 340, category: 'comfort', tag: 'Veg', image: 'assets/images/farmhouse-pizza.jpg', prepMins: 16, addons: ['cheese'], featured: true },
    { id: 'butter-chicken-rice-bowl', name: 'Butter Chicken Rice Bowl', nameHi: 'बटर चिकन राइस बाउल', desc: 'Chicken in tomato-butter gravy served over cumin basmati rice.', descHi: 'जीरा बासमती चावल के साथ टमाटर-मक्खन ग्रेवी में चिकन।', price: 360, category: 'mains', tag: 'Non-veg', image: 'assets/images/butter-chicken-rice-bowl.jpg', prepMins: 15, addons: [], featured: false },
    { id: 'teriyaki-veg-noodles', name: 'Teriyaki Veg Noodles', nameHi: 'तेरियाकी वेज नूडल्स', desc: 'Wok-tossed noodles with vegetables, sesame, and sweet-soy glaze.', descHi: 'सब्ज़ियों, तिल और स्वीट-सॉय ग्लेज़ के साथ वॉक नूडल्स।', price: 260, category: 'mains', tag: 'Veg', image: 'assets/images/teriyaki-veg-noodles.jpg', prepMins: 13, addons: [], featured: false },
    { id: 'grilled-fish-wedges', name: 'Grilled Fish & Wedges', nameHi: 'ग्रिल्ड फ़िश एंड वेजेज़', desc: 'Pan-seared lemon-herb fish fillet with spiced potato wedges.', descHi: 'लेमन-हर्ब फ़िश फ़िले और मसालेदार पोटैटो वेजेज़।', price: 380, category: 'mains', tag: 'Non-veg', image: 'assets/images/grilled-fish-wedges.jpg', prepMins: 18, addons: ['fries'], featured: false },
    { id: 'warm-brownie-sundae', name: 'Warm Brownie Sundae', nameHi: 'वार्म ब्राउनी संडे', desc: 'Warm chocolate brownie, vanilla ice cream, and chocolate sauce.', descHi: 'गर्म चॉकलेट ब्राउनी, वनीला आइसक्रीम और चॉकलेट सॉस।', price: 220, category: 'desserts', tag: 'Egg', image: 'assets/images/warm-brownie-sundae.jpg', prepMins: 7, addons: ['scoop'], featured: false },
    { id: 'churro-bites', name: 'Churro Bites', nameHi: 'चुरो बाइट्स', desc: 'Cinnamon-sugar pastry bites with warm chocolate dip.', descHi: 'दालचीनी शक्कर वाले चुरो और गर्म चॉकलेट डिप।', price: 200, category: 'desserts', tag: 'Egg', image: 'assets/images/churro-bites.jpg', prepMins: 8, addons: ['scoop'], featured: false },
    { id: 'mango-cheesecake-jar', name: 'Mango Cheesecake Jar', nameHi: 'मैंगो चीज़केक जार', desc: 'Layered mango compote, cream cheese, and biscuit base.', descHi: 'आम की परत, क्रीम चीज़ और बिस्किट बेस।', price: 180, category: 'desserts', tag: 'Egg', image: 'assets/images/mango-cheesecake-jar.jpg', prepMins: 3, addons: [], featured: false }
  ];

  const GALLERY_ITEMS = [
    { src: '/assets/images/the-storefront.jpg', cat: 'space', en: 'Cafe storefront', hi: 'कैफ़े का बाहर का हिस्सा' },
    { src: '/assets/images/cappuccino.jpg', cat: 'drinks', en: 'Cappuccino', hi: 'कैपुचिनो' },
    { src: '/assets/images/the-counter.jpg', cat: 'space', en: 'Espresso counter', hi: 'एस्प्रेसो काउंटर' },
    { src: '/assets/images/fresh-pastries.jpg', cat: 'food', en: 'Pastry display', hi: 'पेस्ट्री काउंटर' },
    { src: '/assets/images/cold-coffee.jpg', cat: 'drinks', en: 'Cold coffee', hi: 'कोल्ड कॉफ़ी' },
    { src: '/assets/images/behind-the-bar.jpg', cat: 'space', en: 'Coffee bar', hi: 'कॉफ़ी बार' },
    { src: '/assets/images/friends-table.jpg', cat: 'space', en: 'Seating area', hi: 'बैठने की जगह' },
    { src: '/assets/images/masala-chai.jpg', cat: 'drinks', en: 'Masala chai', hi: 'मसाला चाय' },
    { src: '/assets/images/the-menu-board.jpg', cat: 'space', en: 'Menu board', hi: 'मेन्यू बोर्ड' },
    { src: '/assets/images/farmhouse-pizza.jpg', cat: 'food', en: 'Farmhouse pizza', hi: 'फ़ार्महाउस पिज़्ज़ा' },
    { src: '/assets/images/warm-brownie-sundae.jpg', cat: 'food', en: 'Warm brownie sundae', hi: 'वार्म ब्राउनी संडे' },
    { src: '/assets/images/paneer-tikka-tacos.jpg', cat: 'food', en: 'Paneer tikka tacos', hi: 'पनीर टिक्का टैको' }
  ];

  /* ---------------- Complete EN / HI Dictionary ---------------- */
  const I18N = {
    en: {
      skipToMain: 'Skip to content',
      demoNotice: 'Demo mode — add real cafe contact details in config.js and Vercel env vars before taking live orders.',
      navHome: 'Home', navMenu: 'Menu', navStory: 'Story', navGallery: 'Gallery', navVisit: 'Visit',
      orderBtn: 'Order', heroHeadline: 'Coffee, chai, and food made to order.',
      heroSub: 'All-day cafe menu with double-shot espresso, spiced masala chai, sourdough toast, burgers, pasta, and desserts. Order for pickup or request a table.',
      viewMenu: 'View menu', bookTable: 'Book a table',
      stripHoursLabel: 'Hours', stripHoursNote: 'Daily (IST)',
      stripOfferLabel: 'Current promo', stripOfferNote: 'Apply in your order drawer',
      stripMenuLabel: 'Menu', stripMenuNote: 'Veg, Egg, and Non-veg options',
      todaySpecial: 'House feature', addBtn: 'Add',
      sigTitle: 'Popular picks', sigSub: 'Six items from our coffee bar and kitchen.',
      seeFullMenu: 'See full menu', reviewsTitle: 'Guest notes',
      reviewOnGoogle: 'Review on Google', writeReview: 'Write a review',
      menuHeading: 'Menu', menuLead: 'Prices in INR. Add options where available and review your itemized GST total in the order drawer.',
      vegOnly: 'Veg only', ctaTitle: 'Ready to order or visit?', viewOrder: 'View order',
      storyHeading: 'About', storyLead: 'What we serve and how we run the counter.',
      storyHeadline: 'A calm place for coffee, chai, and a full plate.',
      storyP1: 'Zuzuki Cafe pairs espresso and spiced masala chai with an all-day kitchen — breakfast toast, tacos, burgers, pasta, rice bowls, and desserts.',
      storyP2: 'Every cup is prepared when ordered, with simple add-ons like oat milk or an extra shot, and tables welcome both quick stops and longer sit-downs.',
      val1Title: 'Prepared to order', val1Body: 'Drinks are brewed per cup and kitchen plates are cooked when your order comes in.',
      val2Title: 'Clear menu & pricing', val2Body: 'Veg, Egg, and Non-veg items are labeled directly, with itemized 5% GST shown before checkout.',
      val3Title: 'Pickup or dine-in', val3Body: 'Place a pickup order ahead of time or request a window, indoor, or outdoor seat.',
      galleryHeading: 'Gallery', galleryLead: 'Photos of the counter, drinks, and kitchen plates.',
      all: 'All', galSpace: 'Space', galDrinks: 'Coffee & Chai', galFood: 'Kitchen',
      igSub: 'Daily photos and seasonal updates.', openIg: 'Open Instagram',
      visitHeading: 'Visit', visitLead: 'Request a table, check opening hours, or look up an order or booking reference.',
      bookFormSub: 'Validated against cafe hours. You will receive a reference code immediately.',
      lblName: 'Name', lblPhone: 'Phone (optional)', lblDate: 'Date', lblTime: 'Time', lblGuests: 'Guests',
      lblSeating: 'Preferred seating', seatWindow: 'Window', seatIndoor: 'Indoor', seatOutdoor: 'Outdoor patio',
      lblNote: 'Note (optional)', reqBooking: 'Submit table request', findUs: 'Hours & contact',
      lookupTitle: 'Track reference', lookupSub: 'Enter a code like ZZK-AB12C or TBL-XY34Z.', checkBtn: 'Check',
      footerDesc: 'Coffee, chai, and all-day kitchen.', footerHoursTitle: 'Hours & Contact', footerLinksTitle: 'Pages',
      tapCheckout: 'Tap to review your order', yourOrder: 'Your order', customize: 'Options',
      itemTotal: 'Item total', addToOrder: 'Add to order', lblRating: 'Rating',
      lblFavDish: 'Item tried (optional)', lblComment: 'Note', postReview: 'Post note',
      searchPlaceholder: 'Search dishes...', namePlaceholder: 'Your name', phonePlaceholder: 'Phone number',
      notePlaceholder: 'Allergies, seating note...', dishPlaceholder: 'e.g. Cappuccino',
      reviewPlaceholder: 'What did you think?', tablePlaceholder: 'Table number (optional)',
      ordNamePlaceholder: 'Your name (optional)', ordNotePlaceholder: 'Less sugar, no ice...',
      couponPlaceholder: 'Promo code', applyBtn: 'Apply', copyBtn: 'Copy', copiedTxt: 'Copied',
      subtotal: 'Subtotal', discount: 'Discount', gst: 'GST (5%)', total: 'Total',
      placeOrder: 'Place order & get receipt', creatingReceipt: 'Creating receipt...',
      orderConfirmed: 'Order received', estReady: 'Estimated ready in',
      sendWa: 'Send on WhatsApp', newOrder: 'New order',
      bookingSaved: 'Table request saved',
      emptyCartTitle: 'Your order is empty', emptyCartBody: 'Add drinks or plates from the menu to start an order.',
      browseMenu: 'Browse menu',
      noReviewsTitle: 'No guest notes yet', noReviewsBody: 'Visited recently? Be the first to share a short note about what you tried.',
      noDishesTitle: 'No matching dishes', noDishesBody: 'Try clearing your search or turning off Veg only.',
      resetFilters: 'Reset filters',
      emptySearch: 'items', emptySearchOne: 'item',
      pickup: 'Pickup', dineIn: 'Dine-in', delivery: 'Delivery',
      openNow: 'Open now', closedNow: 'Closed', openDaily: 'Open daily',
      until: 'until', opensAt: 'opens',
      apiLive: 'Live API · server-calculated INR pricing',
      apiOffline: 'Offline catalog · orders require connection',
      addedPrefix: 'Added',
      tagVeg: 'Veg', tagEgg: 'Egg', tagNonveg: 'Non-veg',
      directions: 'Directions', whatsapp: 'WhatsApp',
      contactUnset: 'Contact details are not configured yet (demo mode).',
      invalidRef: 'Use format ZZK-AB12C or TBL-XY34Z.',
      checking: 'Checking...', lookupErr: 'Lookup unavailable right now.',
      reviewThanks: 'Thank you — your note has been posted.',
      reviewErr: 'Could not post right now. Please try again.',
      bookingErr: 'Could not submit right now. Please try again.',
      orderOfflineErr: 'Unable to reach order API right now. Please try again when connected.',
      invalidPromo: 'Promo code not recognized.',
      demoFooter: 'Demo mode — sample menu pricing, no live payments.',
      noPromo: 'No active promo',
      promoHint: 'Available codes:',
      hoursLabel: 'Hours', addressLabel: 'Address', phoneLabel: 'Phone', emailLabel: 'Email',
      minPrefix: 'min', guestsWord: 'guests', guestWord: 'guest',
      onWord: 'on', atWord: 'at'
    },
    hi: {
      skipToMain: 'मुख्य सामग्री पर जाएँ',
      demoNotice: 'डेमो मोड — लाइव ऑर्डर लेने से पहले config.js और Vercel env में असली जानकारी जोड़ें।',
      navHome: 'होम', navMenu: 'मेन्यू', navStory: 'हमारे बारे में', navGallery: 'गैलरी', navVisit: 'आइए',
      orderBtn: 'ऑर्डर', heroHeadline: 'कॉफ़ी, चाय और खाना — ताज़ा बना।',
      heroSub: 'एस्प्रेसो, मसाला चाय, सावरडो टोस्ट, बर्गर, पास्ता और मिठाइयाँ। पिकअप ऑर्डर करें या टेबल बुक करें।',
      viewMenu: 'मेन्यू देखें', bookTable: 'टेबल बुक करें',
      stripHoursLabel: 'समय', stripHoursNote: 'रोज़ाना (IST)',
      stripOfferLabel: 'चल रहा ऑफ़र', stripOfferNote: 'ऑर्डर ड्रॉअर में कोड लगाएँ',
      stripMenuLabel: 'मेन्यू', stripMenuNote: 'शाकाहारी, अंडा व मांसाहारी विकल्प',
      todaySpecial: 'आज की ख़ास डिश', addBtn: 'जोड़ें',
      sigTitle: 'पसंदीदा विकल्प', sigSub: 'कॉफ़ी बार और रसोई से छह मुख्य डिश।',
      seeFullMenu: 'पूरा मेन्यू देखें', reviewsTitle: 'मेहमानों की राय',
      reviewOnGoogle: 'गूगल पर रिव्यू दें', writeReview: 'नोट लिखें',
      menuHeading: 'मेन्यू', menuLead: 'सभी दाम ₹ (INR) में। ज़रूरत हो तो विकल्प चुनें और ऑर्डर ड्रॉअर में GST सहित कुल देखें।',
      vegOnly: 'सिर्फ़ शाकाहारी', ctaTitle: 'ऑर्डर करें या पधारें?', viewOrder: 'ऑर्डर देखें',
      storyHeading: 'हमारे बारे में', storyLead: 'हम क्या परोसते हैं और काउंटर कैसे चलाते हैं।',
      storyHeadline: 'कॉफ़ी, चाय और पूरे खाने के लिए एक शांत जगह।',
      storyP1: 'ज़ुज़ुकी कैफ़े में एस्प्रेसो और मसाला चाय के साथ नाश्ता, टैको, बर्गर, पास्ता, राइस बाउल और डेज़र्ट मिलते हैं।',
      storyP2: 'हर कप ऑर्डर पर तैयार होता है, और जल्दी रुकने व आराम से बैठने — दोनों के लिए टेबल उपलब्ध हैं।',
      val1Title: 'ऑर्डर पर तैयार', val1Body: 'हर कप ताज़ा बनता है और प्लेटें ऑर्डर आने पर पकाई जाती हैं।',
      val2Title: 'साफ़ मेन्यू व दाम', val2Body: 'शाकाहारी, अंडा व मांसाहारी विकल्प साफ़ लिखे हैं, और 5% GST पहले ही दिखता है।',
      val3Title: 'पिकअप या डाइन-इन', val3Body: 'पिकअप के लिए पहले से ऑर्डर करें या विंडो, इनडोर या आंगन की सीट मांगें।',
      galleryHeading: 'गैलरी', galleryLead: 'काउंटर, ड्रिंक्स और रसोई की तस्वीरें।',
      all: 'सभी', galSpace: 'जगह', galDrinks: 'कॉफ़ी और चाय', galFood: 'रसोई',
      igSub: 'ताज़ी तस्वीरें और अपडेट।', openIg: 'इंस्टाग्राम खोलें',
      visitHeading: 'आइए', visitLead: 'टेबल अनुरोध भेजें, समय देखें या अपना ऑर्डर/बुकिंग नंबर जाँचें।',
      bookFormSub: 'कैफ़े के समय के हिसाब से जाँचा जाता है। तुरंत रेफ़रेंस कोड मिलेगा।',
      lblName: 'नाम', lblPhone: 'फ़ोन (वैकल्पिक)', lblDate: 'तारीख़', lblTime: 'समय', lblGuests: 'मेहमान',
      lblSeating: 'बैठने की पसंद', seatWindow: 'विंडो', seatIndoor: 'इनडोर', seatOutdoor: 'बाहर आंगन',
      lblNote: 'नोट (वैकल्पिक)', reqBooking: 'टेबल अनुरोध भेजें', findUs: 'समय व संपर्क',
      lookupTitle: 'रेफ़रेंस ट्रैक करें', lookupSub: 'ZZK-AB12C या TBL-XY34Z जैसा नंबर डालें।', checkBtn: 'जाँचें',
      footerDesc: 'कॉफ़ी, चाय और ऑल-डे किचन।', footerHoursTitle: 'समय व संपर्क', footerLinksTitle: 'पेज',
      tapCheckout: 'ऑर्डर देखने के लिए टैप करें', yourOrder: 'आपका ऑर्डर', customize: 'विकल्प',
      itemTotal: 'कुल', addToOrder: 'ऑर्डर में जोड़ें', lblRating: 'रेटिंग',
      lblFavDish: 'कौन सी डिश ली (वैकल्पिक)', lblComment: 'नोट', postReview: 'पोस्ट करें',
      searchPlaceholder: 'डिश खोजें…', namePlaceholder: 'आपका नाम', phonePlaceholder: 'फ़ोन नंबर',
      notePlaceholder: 'एलर्जी, सीटिंग नोट…', dishPlaceholder: 'जैसे कैपुचिनो',
      reviewPlaceholder: 'आपका अनुभव कैसा रहा?', tablePlaceholder: 'टेबल नंबर (वैकल्पिक)',
      ordNamePlaceholder: 'आपका नाम (वैकल्पिक)', ordNotePlaceholder: 'कम चीनी, बिना बर्फ़…',
      couponPlaceholder: 'प्रोमो कोड', applyBtn: 'लागू करें', copyBtn: 'कॉपी', copiedTxt: 'कॉपी हो गया',
      subtotal: 'सबटोटल', discount: 'छूट', gst: 'GST (5%)', total: 'कुल',
      placeOrder: 'ऑर्डर करें व रसीद पाएँ', creatingReceipt: 'रसीद बन रही है…',
      orderConfirmed: 'ऑर्डर प्राप्त हुआ', estReady: 'अनुमानित समय',
      sendWa: 'व्हाट्सऐप पर भेजें', newOrder: 'नया ऑर्डर',
      bookingSaved: 'टेबल अनुरोध सहेजा गया',
      emptyCartTitle: 'आपका ऑर्डर खाली है', emptyCartBody: 'ऑर्डर शुरू करने के लिए मेन्यू से कुछ जोड़ें।',
      browseMenu: 'मेन्यू देखें',
      noReviewsTitle: 'अभी कोई नोट नहीं है', noReviewsBody: 'हाल ही में आए थे? अपना पहला अनुभव साझा करें।',
      noDishesTitle: 'कोई डिश नहीं मिली', noDishesBody: 'खोज साफ़ करें या सिर्फ़ शाकाहारी बंद करें।',
      resetFilters: 'फ़िल्टर साफ़ करें',
      emptySearch: 'डिशें', emptySearchOne: 'डिश',
      pickup: 'पिकअप', dineIn: 'डाइन-इन', delivery: 'डिलीवरी',
      openNow: 'खुला है', closedNow: 'बंद है', openDaily: 'रोज़ाना खुला',
      until: 'तक', opensAt: 'खुलेगा',
      apiLive: 'लाइव API · सर्वर से जाँचे गए ₹ दाम',
      apiOffline: 'ऑफ़लाइन कैटलॉग · ऑर्डर के लिए इंटरनेट चाहिए',
      addedPrefix: 'जोड़ा गया',
      tagVeg: 'शाकाहारी', tagEgg: 'अंडा', tagNonveg: 'मांसाहारी',
      directions: 'रास्ता', whatsapp: 'व्हाट्सऐप',
      contactUnset: 'संपर्क जानकारी अभी सेट नहीं की गई है (डेमो मोड)।',
      invalidRef: 'ZZK-AB12C या TBL-XY34Z फ़ॉर्मेट इस्तेमाल करें।',
      checking: 'जाँच रहे हैं…', lookupErr: 'अभी जाँच उपलब्ध नहीं है।',
      reviewThanks: 'धन्यवाद — आपका नोट पोस्ट हो गया।',
      reviewErr: 'अभी पोस्ट नहीं हो सका। कृपया फिर कोशिश करें।',
      bookingErr: 'अभी सबमिट नहीं हो सका। कृपया फिर कोशिश करें।',
      orderOfflineErr: 'ऑर्डर सर्वर से कनेक्शन नहीं मिला। कृपया दोबारा कोशिश करें।',
      invalidPromo: 'यह प्रोमो कोड मान्य नहीं है।',
      demoFooter: 'डेमो मोड — सैंपल मेन्यू दाम, कोई लाइव पेमेंट नहीं।',
      noPromo: 'कोई सक्रिय प्रोमो नहीं',
      promoHint: 'उपलब्ध कोड:',
      hoursLabel: 'समय', addressLabel: 'पता', phoneLabel: 'फ़ोन', emailLabel: 'ईमेल',
      minPrefix: 'मिनट', guestsWord: 'मेहमान', guestWord: 'मेहमान',
      onWord: 'को', atWord: 'बजे'
    }
  };
  const t = (key) => (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;

  /* ---------------- State ---------------- */
  const ROUTE_META = {
    '/': { id: 'home', title: 'Zuzuki Cafe — Coffee, Chai & All-Day Kitchen', desc: 'All-day cafe menu with espresso, masala chai, breakfast, plates, mains, and desserts.' },
    '/menu': { id: 'menu', title: 'Menu · Zuzuki Cafe', desc: 'Browse all 19 menu items with INR pricing, options, and Veg filter.' },
    '/story': { id: 'story', title: 'About · Zuzuki Cafe', desc: 'How Zuzuki Cafe prepares drinks and runs its all-day kitchen.' },
    '/gallery': { id: 'gallery', title: 'Gallery · Zuzuki Cafe', desc: 'Photos of the counter, drinks, and plates at Zuzuki Cafe.' },
    '/visit': { id: 'visit', title: 'Visit & Booking · Zuzuki Cafe', desc: 'Request a table, check opening hours, or track a reference code.' }
  };

  const state = {
    lang: localStorage.getItem('zzk_lang') || 'en',
    theme: localStorage.getItem('zzk_theme') || '',
    route: '/',
    categories: [...FALLBACK_CATS],
    addons: [...FALLBACK_ADDONS],
    coupons: [],
    menu: [...FALLBACK_MENU],
    menuById: new Map(FALLBACK_MENU.map((m) => [m.id, m])),
    reviews: [],
    reviewAvg: null,
    reviewCount: 0,
    cart: loadCart(),
    orderType: 'pickup',
    couponCode: '',
    couponInfo: null,
    selectedSeating: 'window',
    filterCat: 'all',
    filterVeg: false,
    filterQuery: '',
    galCat: 'all',
    lbIndex: 0,
    lbList: [],
    gstRate: CFG.gstRate || 0.05,
    apiLive: false,
    modalItem: null,
    modalAddons: new Set(),
    reviewRating: 5,
    lastOrderReceipt: null,
    lastBookingReceipt: null
  };

  function loadCart() {
    try {
      const p = JSON.parse(localStorage.getItem('zzk_cart') || '[]');
      return Array.isArray(p) ? p : [];
    } catch { return []; }
  }
  function saveCart() {
    try { localStorage.setItem('zzk_cart', JSON.stringify(state.cart)); } catch {}
  }

  /* ---------------- Accessible Focus Trap Utility ---------------- */
  let activeTrapCleanup = null;
  let lastFocusedBeforeModal = null;

  function openDialog(el, focusSelector) {
    releaseFocus();
    lastFocusedBeforeModal = document.activeElement;
    el.setAttribute('aria-hidden', 'false');
    el.classList.add(el.id === 'cart' ? 'open' : 'on');
    const first = $(focusSelector, el) || el.querySelector('button, [href], input, textarea, select');
    if (first) first.focus();

    const onKey = (e) => {
      if (e.key !== 'Tab') return;
      const focusables = $$('a[href], button:not([disabled]), input:not([disabled]):not(.hp-field), textarea:not([disabled]), select:not([disabled])', el)
        .filter((node) => node.offsetParent !== null);
      if (!focusables.length) return;
      const a = focusables[0];
      const z = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    el.addEventListener('keydown', onKey);
    activeTrapCleanup = () => el.removeEventListener('keydown', onKey);
  }

  function releaseFocus() {
    if (activeTrapCleanup) { activeTrapCleanup(); activeTrapCleanup = null; }
  }

  function closeAllOverlays() {
    $('#cart').classList.remove('open');
    $('#cart').setAttribute('aria-hidden', 'true');
    $('#ovl').classList.remove('on');
    ['#addonModal', '#reviewModal', '#lb'].forEach((sel) => {
      const m = $(sel);
      if (m) { m.classList.remove('on'); m.setAttribute('aria-hidden', 'true'); }
    });
    releaseFocus();
    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
      lastFocusedBeforeModal.focus();
      lastFocusedBeforeModal = null;
    }
  }

  /* ---------------- Toast ---------------- */
  function toast(text) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = text;
    $('#toasts').appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }

  /* ---------------- Theme ---------------- */
  function applyTheme() {
    const root = document.documentElement;
    if (state.theme === 'dark' || state.theme === 'light') root.setAttribute('data-theme', state.theme);
    else root.removeAttribute('data-theme');
    const isDark = state.theme === 'dark' || (!state.theme && matchMedia('(prefers-color-scheme: dark)').matches);
    $('#themeIcon use').setAttribute('href', isDark ? '#i-sun' : '#i-moon');
    $('#themeBtn').setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
  }
  $('#themeBtn').addEventListener('click', () => {
    const isDarkNow = state.theme === 'dark' || (!state.theme && matchMedia('(prefers-color-scheme: dark)').matches);
    state.theme = isDarkNow ? 'light' : 'dark';
    localStorage.setItem('zzk_theme', state.theme);
    applyTheme();
  });
  applyTheme();

  /* ---------------- Header height sync (fixes sticky filter bar on mobile!) ---------------- */
  function syncNavHeight() {
    const h = $('#siteHeader').offsetHeight || 64;
    document.documentElement.style.setProperty('--nav-h', `${h}px`);
  }
  syncNavHeight();
  if (window.ResizeObserver) new ResizeObserver(syncNavHeight).observe($('#siteHeader'));
  window.addEventListener('resize', syncNavHeight);

  /* ---------------- Mobile Nav ---------------- */
  function setMobileNav(open) {
    $('#navMobile').classList.toggle('open', open);
    $('#menuToggle').setAttribute('aria-expanded', String(open));
    $('#menuToggleIcon use').setAttribute('href', open ? '#i-close' : '#i-menu');
    syncNavHeight();
  }
  $('#menuToggle').addEventListener('click', () => {
    setMobileNav(!$('#navMobile').classList.contains('open'));
  });

  /* ---------------- Config & Hours Hydration (zero fake links!) ---------------- */
  function fmtHour(h) { return `${h % 12 || 12}:00 ${h < 12 ? 'am' : 'pm'}`; }
  function updateOpenStatus(isOpen, closeHour = CFG.close || 22, openHour = CFG.open || 8) {
    const msg = isOpen
      ? `${t('openNow')} · ${state.lang === 'hi' ? `${closeHour > 12 ? closeHour - 12 : closeHour}:00 ${t('until')}` : `${t('until')} ${fmtHour(closeHour)}`}`
      : `${t('closedNow')} · ${state.lang === 'hi' ? `${openHour}:00 ${t('opensAt')}` : `${t('opensAt')} ${fmtHour(openHour)}`}`;
    $('#heroDot').classList.toggle('closed', !isOpen);
    $('#heroStatusTxt').textContent = msg;
  }

  function hydrateInfo() {
    $('#demoStrip').classList.toggle('hidden', !CFG.demo);
    $('#footerDemoNote').textContent = CFG.demo ? t('demoFooter') : '';
    const hours = state.lang === 'hi' ? (CFG.hoursHi || CFG.hours) : CFG.hours;
    $('#stripHours').textContent = hours;
    $('#ctaMetaMenu').textContent = `${t('openDaily')} · ${hours}`;
    $('#ctaMetaStory').textContent = `${t('openDaily')} · ${hours}`;
    $('#footerHours').textContent = `${t('openDaily')} · ${hours} (IST)`;
    $('#footerName').textContent = CFG.fullName || 'Zuzuki Cafe';
    $('#footerCopyName').textContent = CFG.fullName || 'Zuzuki Cafe';

    // Coupon strip reflects ONLY real server-returned coupons
    if (state.coupons.length) {
      const c = state.coupons[0];
      $('#stripOffer').textContent = `${c.code} — ${state.lang === 'hi' && c.labelHi ? c.labelHi : c.label}`;
      $('#stripOfferNote').textContent = state.lang === 'hi' ? 'ऑर्डर ड्रॉअर में लागू करें' : 'Apply in your order drawer';
    } else {
      $('#stripOffer').textContent = t('noPromo');
      $('#stripOfferNote').textContent = '';
    }

    const totalCats = state.categories.length;
    $('#stripMenuCount').textContent =
      state.lang === 'hi'
        ? `${totalCats} श्रेणियों में ${state.menu.length} डिशें`
        : `${state.menu.length} dishes across ${totalCats} sections`;

    const spec = state.menuById.get(CFG.specialId || 'mango-cheesecake-jar');
    if (spec) {
      $('#specialName').textContent = state.lang === 'hi' ? spec.nameHi || spec.name : spec.name;
      $('#specialNote').textContent = state.lang === 'hi' ? spec.descHi || spec.desc : spec.desc;
      $('#specialPrice').textContent = money(spec.price);
    }

    // Contact list on Visit page (only shows fields that are actually configured!)
    const rows = [
      { label: t('hoursLabel'), val: `${hours} (IST)`, copy: false }
    ];
    if (CFG.address) rows.push({ label: t('addressLabel'), val: state.lang === 'hi' ? (CFG.addressHi || CFG.address) : CFG.address, copyKey: 'address' });
    if (CFG.phone) rows.push({ label: t('phoneLabel'), val: CFG.phone, href: `tel:${String(CFG.phone).replace(/[^\d+]/g, '')}`, copyKey: 'phone' });
    if (CFG.email) rows.push({ label: t('emailLabel'), val: CFG.email, href: `mailto:${CFG.email}`, copyKey: 'email' });

    const contactList = $('#contactList');
    contactList.innerHTML =
      rows
        .map((r) => {
          const valHtml = r.href ? `<a href="${esc(r.href)}">${esc(r.val)}</a>` : `<span>${esc(r.val)}</span>`;
          const btn = r.copyKey ? `<button class="copy-btn" type="button" data-copy="${esc(r.copyKey)}">${esc(t('copyBtn'))}</button>` : '';
          return `<div class="info-row"><div><div class="tiny muted">${esc(r.label)}</div>${valHtml}</div>${btn}</div>`;
        })
        .join('') +
      (!CFG.address && !CFG.phone && !CFG.email ? `<p class="tiny muted">${esc(t('contactUnset'))}</p>` : '');

    // External action links only when configured
    const linkParts = [];
    if (CFG.address) {
      linkParts.push(`<a class="btn btn-secondary btn-sm" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CFG.address)}" target="_blank" rel="noopener noreferrer">${esc(t('directions'))}</a>`);
    }
    if (CFG.wa) {
      const n = String(CFG.wa).replace(/\D/g, '');
      linkParts.push(`<a class="btn btn-primary btn-sm" href="https://wa.me/${n}" target="_blank" rel="noopener noreferrer">${esc(t('whatsapp'))}</a>`);
    }
    $('#visitLinks').innerHTML = linkParts.join('');

    const footerContact = [CFG.phone, CFG.email].filter(Boolean).join(' · ');
    $('#footerContact').textContent = footerContact;

    const hasIg = Boolean(CFG.instagramUrl);
    $('#igStrip').classList.toggle('hidden', !hasIg);
    $('#footerIg').classList.toggle('hidden', !hasIg);
    if (hasIg) {
      $('#igLink').href = CFG.instagramUrl;
      $('#footerIg').href = CFG.instagramUrl;
      $('#igHeadline').textContent = CFG.handle ? `@${CFG.handle}` : 'Instagram';
    }
    const gUrl = Boolean(CFG.googleReviewUrl);
    $('#googleReviewLink').classList.toggle('hidden', !gUrl);
    if (gUrl) $('#googleReviewLink').href = CFG.googleReviewUrl;

    $('#cartApiBadge').textContent = state.apiLive ? t('apiLive') : t('apiOffline');

    const now = new Date();
    const h = now.getHours() + now.getMinutes() / 60;
    updateOpenStatus(h >= (CFG.open || 8) && h < (CFG.close || 22));
  }

  /* ---------------- Language ---------------- */
  function applyLang() {
    document.documentElement.lang = state.lang;
    $('#langBtn').textContent = state.lang === 'en' ? 'हिं' : 'EN';
    $$('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    $('#searchInput').placeholder = t('searchPlaceholder');
    $('#bn').placeholder = t('namePlaceholder');
    $('#bp').placeholder = t('phonePlaceholder');
    $('#bnote').placeholder = t('notePlaceholder');
    $('#rName').placeholder = t('namePlaceholder');
    $('#rDish').placeholder = t('dishPlaceholder');
    $('#rComment').placeholder = t('reviewPlaceholder');
    hydrateInfo();
    renderCatChips();
    renderFeatured();
    renderMenu();
    renderGallery();
    renderReviews();
    renderCart();
    if (state.lastBookingReceipt) renderBookingReceipt(state.lastBookingReceipt);
  }
  $('#langBtn').addEventListener('click', () => {
    state.lang = state.lang === 'en' ? 'hi' : 'en';
    localStorage.setItem('zzk_lang', state.lang);
    applyLang();
  });

  /* ---------------- Clean URL Routing (+ legacy #/hash compatibility) ---------------- */
  function normalizePath(raw) {
    const clean = (raw || '/').split('?')[0].replace(/\/+$/, '') || '/';
    return ROUTE_META[clean] ? clean : '/';
  }

  function renderRoute(path, scrollTop = true) {
    const norm = normalizePath(path);
    state.route = norm;
    const meta = ROUTE_META[norm];
    Object.values(ROUTE_META).forEach((m) => {
      $(`#pg-${m.id}`).classList.toggle('on', m.id === meta.id);
    });
    $$('a[data-route]').forEach((a) => {
      if (a.dataset.route === norm) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    document.title = meta.title;
    const descEl = $('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.desc);
    setMobileNav(false);
    if (scrollTop) window.scrollTo(0, 0);
  }

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[data-route]');
    if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    const target = normalizePath(link.dataset.route);
    closeAllOverlays();
    if (target !== location.pathname) history.pushState({}, '', target);
    renderRoute(target, true);
  });

  window.addEventListener('popstate', () => renderRoute(location.pathname, true));

  // Migrate legacy #/menu links cleanly
  if (location.hash.startsWith('#/')) {
    const mapped = normalizePath('/' + location.hash.slice(2));
    history.replaceState({}, '', mapped);
  }

  /* ---------------- Dish Rendering ---------------- */
  function dietInfo(tag) {
    if (tag === 'Egg') return { cls: 'egg', label: t('tagEgg') };
    if (tag === 'Non-veg') return { cls: 'nonveg', label: t('tagNonveg') };
    return { cls: '', label: t('tagVeg') };
  }
  function qtyFor(itemId) {
    return state.cart.filter((l) => l.id === itemId).reduce((s, l) => s + l.qty, 0);
  }
  function cardHTML(item) {
    const name = state.lang === 'hi' ? item.nameHi || item.name : item.name;
    const desc = state.lang === 'hi' ? item.descHi || item.desc : item.desc;
    const diet = dietInfo(item.tag);
    const qty = qtyFor(item.id);
    const hasOpts = item.addons && item.addons.length > 0;
    return `
      <article class="card">
        <div class="card-img">
          <img src="/${esc(item.image.replace(/^\//, ''))}" width="700" height="467" alt="${esc(name)}" loading="lazy">
        </div>
        <div class="card-body">
          <div class="card-meta">
            <span class="diet-label ${diet.cls}"><span class="diet-sq" aria-hidden="true"></span>${esc(diet.label)}</span>
            <span>~${item.prepMins || 10} ${esc(t('minPrefix'))}</span>
          </div>
          <h3 class="card-title">${esc(name)}</h3>
          <p class="card-desc">${esc(desc)}</p>
          <div class="card-foot">
            <span class="price">${money(item.price)}</span>
            <div class="card-actions">
              ${hasOpts ? `<button class="opt-btn" type="button" data-customize="${esc(item.id)}">${esc(t('customize'))}</button>` : ''}
              ${
                qty > 0
                  ? `<span class="stepper">
                      <button type="button" data-quick-delta="-1" data-id="${esc(item.id)}" aria-label="Remove one">−</button>
                      <b>${qty}</b>
                      <button type="button" data-quick-delta="1" data-id="${esc(item.id)}" aria-label="Add one">+</button>
                    </span>`
                  : `<button class="add-btn" type="button" data-quick-delta="1" data-id="${esc(item.id)}">${esc(t('addBtn'))}</button>`
              }
            </div>
          </div>
        </div>
      </article>`;
  }

  function renderFeatured() {
    $('#homeFeaturedGrid').innerHTML = state.menu.filter((m) => m.featured).slice(0, 6).map(cardHTML).join('');
  }

  function renderCatChips() {
    const chips = [{ id: 'all', label: t('all') }].concat(
      state.categories.map((c) => ({ id: c.id, label: state.lang === 'hi' ? c.hi : c.en }))
    );
    $('#catChips').innerHTML = chips
      .map((c) => `<button class="chip${state.filterCat === c.id ? ' on' : ''}" type="button" role="tab" aria-selected="${state.filterCat === c.id}" data-cat="${esc(c.id)}">${esc(c.label)}</button>`)
      .join('');
    $('#vegToggle').classList.toggle('veg-on', state.filterVeg);
    $('#vegToggle').setAttribute('aria-pressed', String(state.filterVeg));
  }

  function renderMenu() {
    const q = state.filterQuery.trim().toLowerCase();
    const filtered = state.menu.filter((item) => {
      if (state.filterCat !== 'all' && item.category !== state.filterCat) return false;
      if (state.filterVeg && item.tag !== 'Veg') return false;
      if (q) {
        const hay = `${item.name} ${item.nameHi || ''} ${item.desc} ${item.descHi || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    $('#resultCount').textContent = `${filtered.length} ${filtered.length === 1 ? t('emptySearchOne') : t('emptySearch')}`;

    if (!filtered.length) {
      $('#menuContainer').innerHTML = `<div class="empty-state">
        <h3>${esc(t('noDishesTitle'))}</h3>
        <p>${esc(t('noDishesBody'))}</p>
        <button class="btn btn-secondary btn-sm" type="button" id="resetFiltersBtn">${esc(t('resetFilters'))}</button>
      </div>`;
      $('#resetFiltersBtn').onclick = () => {
        state.filterCat = 'all';
        state.filterVeg = false;
        state.filterQuery = '';
        $('#searchInput').value = '';
        $('#searchClear').classList.remove('show');
        renderCatChips();
        renderMenu();
      };
      return;
    }

    $('#menuContainer').innerHTML = state.categories
      .map((cat) => {
        const items = filtered.filter((i) => i.category === cat.id);
        if (!items.length) return '';
        return `<div class="menu-cat-block">
          <div class="menu-cat-head">
            <h2>${esc(state.lang === 'hi' ? cat.hi : cat.en)}</h2>
            <span class="menu-cat-count">(${items.length})</span>
          </div>
          <div class="dish-grid">${items.map(cardHTML).join('')}</div>
        </div>`;
      })
      .join('');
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

  /* ---------------- Cart Engine ---------------- */
  const addonById = (id) => state.addons.find((a) => a.id === id);
  const addonPrice = (id) => addonById(id)?.price || 0;
  const addonName = (id) => {
    const a = addonById(id);
    return a ? (state.lang === 'hi' ? a.hi || a.en : a.en) : id;
  };
  const lineKey = (id, addons) => `${id}::${[...(addons || [])].sort().join(',')}`;

  function addToCart(itemId, addons = []) {
    const item = state.menuById.get(itemId);
    if (!item) return;
    const key = lineKey(itemId, addons);
    const existing = state.cart.find((l) => l.key === key);
    if (existing) existing.qty = Math.min(20, existing.qty + 1);
    else state.cart.push({ key, id: itemId, addons: [...addons].sort(), qty: 1 });
    state.lastOrderReceipt = null;
    saveCart();
    refreshCartUI();
    const nm = state.lang === 'hi' ? item.nameHi || item.name : item.name;
    toast(`${t('addedPrefix')} ${nm} · ${money(item.price + addons.reduce((s, a) => s + addonPrice(a), 0))}`);
  }

  function adjustCart(itemId, delta, specificKey = null) {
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
    $('#mobileCartSummary').textContent = `${count} ${count === 1 ? t('emptySearchOne') : t('emptySearch')} · ${money(total)}`;
    $('#mobileCartBar').classList.toggle('show', count > 0);
    renderFeatured();
    renderMenu();
    renderCart();
  }

  function renderCart() {
    const body = $('#cartBody');
    const foot = $('#cartFooter');

    if (state.lastOrderReceipt) {
      const o = state.lastOrderReceipt;
      const typeLabel = o.orderType === 'dine-in' ? t('dineIn') : o.orderType === 'delivery' ? t('delivery') : t('pickup');
      body.innerHTML = `<div class="receipt-card">
        <span class="eyebrow">${esc(t('orderConfirmed'))}</span>
        <div class="receipt-ref">${esc(o.ref)}</div>
        <div class="small muted">${esc(t('estReady'))} <strong>~${o.estMins} ${esc(t('minPrefix'))}</strong> · ${esc(typeLabel)}</div>
        <div class="receipt-lines">
          ${o.items.map((l) => `<div class="receipt-line"><span>${l.qty} × ${esc(l.name)}</span><strong>${money(l.lineTotal)}</strong></div>`).join('')}
        </div>
        <div class="summary-rows">
          <div class="summary-row"><span>${esc(t('subtotal'))}</span><span>${money(o.subtotal)}</span></div>
          ${o.coupon ? `<div class="summary-row disc"><span>${esc(t('discount'))} (${esc(o.coupon.code)})</span><span>−${money(o.coupon.amount)}</span></div>` : ''}
          <div class="summary-row"><span>${esc(t('gst'))}</span><span>${money(o.gst)}</span></div>
          <div class="summary-row grand"><span>${esc(t('total'))}</span><span>${money(o.total)}</span></div>
        </div>
      </div>`;
      foot.innerHTML = `<div class="receipt-actions">
        ${o.whatsappUrl ? `<a class="btn btn-primary btn-block" href="${esc(o.whatsappUrl)}" target="_blank" rel="noopener noreferrer">${esc(t('sendWa'))}</a>` : ''}
        <div class="receipt-actions-row">
          <button class="btn btn-secondary btn-sm" id="copyOrderRefBtn" type="button">${esc(t('copyBtn'))} ${esc(o.ref)}</button>
          <button class="btn btn-dark btn-sm" id="newOrderBtn" type="button">${esc(t('newOrder'))}</button>
        </div>
      </div>`;
      $('#copyOrderRefBtn').onclick = () => copyText(o.ref, `${t('copiedTxt')}: ${o.ref}`);
      $('#newOrderBtn').onclick = () => { state.lastOrderReceipt = null; renderCart(); };
      return;
    }

    if (!state.cart.length) {
      body.innerHTML = `<div class="empty-state">
        <svg class="ico ico-lg" aria-hidden="true"><use href="#i-cup"/></svg>
        <h3>${esc(t('emptyCartTitle'))}</h3>
        <p>${esc(t('emptyCartBody'))}</p>
      </div>`;
      foot.innerHTML = `<a class="btn btn-primary btn-block" href="/menu" data-route="/menu">${esc(t('browseMenu'))}</a>`;
      return;
    }

    const { subtotal, discount, gst, total } = cartTotals();
    const couponHint = state.coupons.length
      ? `${t('promoHint')} ${state.coupons.map((c) => c.code).join(', ')}`
      : t('noPromo');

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
              <div class="cart-line-name">${esc(nm)}</div>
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
          ${[
            ['pickup', t('pickup')],
            ['dine-in', t('dineIn')],
            ['delivery', t('delivery')]
          ]
            .map(([k, lbl]) => `<button class="chip${state.orderType === k ? ' on' : ''}" type="button" data-otype="${k}" aria-pressed="${state.orderType === k}">${esc(lbl)}</button>`)
            .join('')}
        </div>
        ${state.orderType === 'dine-in' ? `<input class="input-sm" id="ordTable" type="text" maxlength="10" placeholder="${esc(t('tablePlaceholder'))}">` : ''}
        <input class="input-sm" id="ordName" type="text" maxlength="50" placeholder="${esc(t('ordNamePlaceholder'))}">
        <input class="input-sm" id="ordNote" type="text" maxlength="160" placeholder="${esc(t('ordNotePlaceholder'))}">
        ${
          state.coupons.length
            ? `<div class="coupon-row">
                <input class="input-sm" id="couponInput" type="text" maxlength="16" placeholder="${esc(t('couponPlaceholder'))}" value="${esc(state.couponCode)}" aria-label="${esc(t('couponPlaceholder'))}">
                <button class="btn btn-secondary btn-sm" id="applyCouponBtn" type="button">${esc(t('applyBtn'))}</button>
              </div>
              <div class="coupon-msg${state.couponInfo ? ' ok' : ''}">${
                state.couponInfo
                  ? `${esc(state.couponInfo.code)}: ${esc(state.lang === 'hi' && state.couponInfo.labelHi ? state.couponInfo.labelHi : state.couponInfo.label)}`
                  : esc(couponHint)
              }</div>`
            : ''
        }
      </div>`;

    foot.innerHTML = `<div class="summary-rows">
      <div class="summary-row"><span>${esc(t('subtotal'))}</span><span>${money(subtotal)}</span></div>
      ${discount ? `<div class="summary-row disc"><span>${esc(t('discount'))} (${esc(state.couponInfo.code)})</span><span>−${money(discount)}</span></div>` : ''}
      <div class="summary-row"><span>${esc(t('gst'))}</span><span>${money(gst)}</span></div>
      <div class="summary-row grand"><span>${esc(t('total'))}</span><span>${money(total)}</span></div>
    </div>
    <button class="btn btn-primary btn-block" id="placeOrderBtn" type="button" ${state.apiLive ? '' : 'disabled'}>${esc(t('placeOrder'))}</button>`;

    const applyBtn = $('#applyCouponBtn');
    if (applyBtn) applyBtn.onclick = () => applyCoupon($('#couponInput').value);
    const placeBtn = $('#placeOrderBtn');
    if (placeBtn) placeBtn.onclick = submitOrder;
    $('#orderTypeRow').addEventListener('click', (e) => {
      const b = e.target.closest('[data-otype]');
      if (!b) return;
      state.orderType = b.dataset.otype;
      renderCart();
    });
  }

  function applyCoupon(raw) {
    const code = String(raw || '').trim().toUpperCase();
    if (!code) { state.couponCode = ''; state.couponInfo = null; renderCart(); return; }
    const found = state.coupons.find((c) => c.code === code);
    if (!found) { toast(t('invalidPromo')); return; }
    const { subtotal } = cartTotals();
    if (subtotal < found.minSubtotal) {
      toast(`${found.code}: min ${money(found.minSubtotal)}`);
      return;
    }
    state.couponCode = code;
    state.couponInfo = found;
    toast(`${found.code} applied`);
    renderCart();
  }

  async function submitOrder() {
    const btn = $('#placeOrderBtn');
    if (!btn || !state.cart.length) return;
    btn.disabled = true;
    btn.textContent = t('creatingReceipt');
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderType: state.orderType,
          customerName: ($('#ordName')?.value || '').trim(),
          tableNo: ($('#ordTable')?.value || '').trim(),
          note: ($('#ordNote')?.value || '').trim(),
          coupon: state.couponInfo ? state.couponInfo.code : '',
          items: state.cart.map((l) => ({ id: l.id, qty: l.qty, addons: l.addons || [] }))
        })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        toast(data.error || t('orderOfflineErr'));
        btn.disabled = false;
        btn.textContent = t('placeOrder');
        return;
      }
      state.lastOrderReceipt = data.order;
      state.cart = [];
      state.couponCode = '';
      state.couponInfo = null;
      saveCart();
      refreshCartUI();
      toast(`${t('orderConfirmed')}: ${data.order.ref}`);
    } catch {
      toast(t('orderOfflineErr'));
      btn.disabled = false;
      btn.textContent = t('placeOrder');
    }
  }

  /* ---------------- Customize Modal ---------------- */
  function openCustomize(itemId) {
    const item = state.menuById.get(itemId);
    if (!item) return;
    state.modalItem = item;
    state.modalAddons = new Set();
    $('#addonModalTitle').textContent = state.lang === 'hi' ? item.nameHi || item.name : item.name;
    $('#addonModalDesc').textContent = state.lang === 'hi' ? item.descHi || item.desc : item.desc;
    const opts = (item.addons || []).map(addonById).filter(Boolean);
    $('#addonOptions').innerHTML = opts
      .map(
        (a) => `<label class="addon-opt">
          <span class="addon-left">
            <input type="checkbox" value="${esc(a.id)}">
            <span>${esc(state.lang === 'hi' ? a.hi || a.en : a.en)}</span>
          </span>
          <strong>+${money(a.price)}</strong>
        </label>`
      )
      .join('');
    updateModalPrice();
    openDialog($('#addonModal'), '#addonClose');
  }
  function updateModalPrice() {
    if (!state.modalItem) return;
    const extra = [...state.modalAddons].reduce((s, id) => s + addonPrice(id), 0);
    $('#addonModalPrice').textContent = money(state.modalItem.price + extra);
  }
  $('#addonOptions').addEventListener('change', (e) => {
    if (e.target.type !== 'checkbox') return;
    if (e.target.checked) state.modalAddons.add(e.target.value);
    else state.modalAddons.delete(e.target.value);
    updateModalPrice();
  });
  $('#addonConfirmBtn').addEventListener('click', () => {
    if (state.modalItem) addToCart(state.modalItem.id, [...state.modalAddons]);
    closeAllOverlays();
  });
  $('#addonClose').addEventListener('click', closeAllOverlays);
  $('#addonModal').addEventListener('click', (e) => { if (e.target === $('#addonModal')) closeAllOverlays(); });

  /* ---------------- Drawer & Global Clicks ---------------- */
  function openCart() {
    $('#ovl').classList.add('on');
    openDialog($('#cart'), '#closeCartBtn');
  }
  $('#openCartBtn').addEventListener('click', openCart);
  $('#closeCartBtn').addEventListener('click', closeAllOverlays);
  $('#ovl').addEventListener('click', closeAllOverlays);

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-open-cart]')) { openCart(); return; }
    const cust = e.target.closest('[data-customize]');
    if (cust) { openCustomize(cust.dataset.customize); return; }
    const qd = e.target.closest('[data-quick-delta]');
    if (qd) { adjustCart(qd.dataset.id, Number(qd.dataset.quickDelta)); return; }
    const ld = e.target.closest('[data-line-delta]');
    if (ld) { adjustCart('', Number(ld.dataset.lineDelta), ld.dataset.lineKey); return; }
    const cp = e.target.closest('[data-copy]');
    if (cp && CFG[cp.dataset.copy]) copyText(CFG[cp.dataset.copy], t('copiedTxt'));
  });

  $('#specialAddBtn').addEventListener('click', () => addToCart(CFG.specialId || 'mango-cheesecake-jar', []));

  async function copyText(text, label) {
    try { await navigator.clipboard.writeText(text); toast(label || t('copiedTxt')); }
    catch { toast(text); }
  }

  /* ---------------- Gallery & Lightbox ---------------- */
  function renderGallery() {
    state.lbList = GALLERY_ITEMS.filter((g) => state.galCat === 'all' || g.cat === state.galCat);
    $('#galleryGrid').innerHTML = state.lbList
      .map(
        (g, i) => `<figure class="gi">
          <button class="gi-btn" type="button" data-gi="${i}">
            <div class="gi-img"><img src="${esc(g.src)}" width="700" height="467" alt="${esc(state.lang === 'hi' ? g.hi : g.en)}" loading="lazy"></div>
            <figcaption>${esc(state.lang === 'hi' ? g.hi : g.en)}</figcaption>
          </button>
        </figure>`
      )
      .join('');
  }
  $('#galFilters').addEventListener('click', (e) => {
    const b = e.target.closest('[data-gcat]');
    if (!b) return;
    state.galCat = b.dataset.gcat;
    $$('#galFilters .chip').forEach((c) => c.classList.toggle('on', c === b));
    renderGallery();
  });
  $('#galleryGrid').addEventListener('click', (e) => {
    const b = e.target.closest('[data-gi]');
    if (!b) return;
    showLightbox(Number(b.dataset.gi), true);
  });
  function showLightbox(idx, shouldTrap = false) {
    if (!state.lbList.length) return;
    state.lbIndex = (idx + state.lbList.length) % state.lbList.length;
    const item = state.lbList[state.lbIndex];
    const cap = state.lang === 'hi' ? item.hi : item.en;
    $('#lbi').src = item.src;
    $('#lbi').alt = cap;
    $('#lbc').textContent = `${cap} (${state.lbIndex + 1} / ${state.lbList.length})`;
    if (shouldTrap) openDialog($('#lb'), '#lbx');
  }
  $('#lbx').onclick = closeAllOverlays;
  $('#lbp').onclick = () => showLightbox(state.lbIndex - 1);
  $('#lbn').onclick = () => showLightbox(state.lbIndex + 1);
  $('#lb').addEventListener('click', (e) => { if (e.target === $('#lb')) closeAllOverlays(); });

  let tx = 0;
  $('#lb').addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; });
  $('#lb').addEventListener('touchend', (e) => {
    const d = e.changedTouches[0].clientX - tx;
    if (Math.abs(d) > 48) showLightbox(state.lbIndex + (d < 0 ? 1 : -1));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeAllOverlays(); setMobileNav(false); }
    if ($('#lb').classList.contains('on')) {
      if (e.key === 'ArrowRight') showLightbox(state.lbIndex + 1);
      if (e.key === 'ArrowLeft') showLightbox(state.lbIndex - 1);
    }
  });

  /* ---------------- Reviews (Honest empty state when 0 reviews) ---------------- */
  function renderReviews() {
    const summaryEl = $('#reviewSummary');
    const wrap = $('#reviewsContainer');
    if (!state.reviews.length) {
      summaryEl.textContent = t('noReviewsTitle');
      wrap.innerHTML = `<div class="empty-state">
        <h3>${esc(t('noReviewsTitle'))}</h3>
        <p>${esc(t('noReviewsBody'))}</p>
      </div>`;
      return;
    }
    summaryEl.textContent = `★ ${state.reviewAvg.toFixed(1)} · ${state.reviewCount}`;
    wrap.innerHTML = `<div class="reviews-grid">${state.reviews
      .slice(0, 6)
      .map(
        (r) => `<article class="rev-card">
          <div>
            <div class="stars" aria-label="${r.rating} / 5">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
            <p class="rev-quote">“${esc(r.comment)}”</p>
          </div>
          <div class="rev-foot">
            <strong>${esc(r.name)}</strong>
            <span class="muted">${esc(r.dish || '')}</span>
          </div>
        </article>`
      )
      .join('')}</div>`;
  }

  $('#openReviewBtn').addEventListener('click', () => {
    $('#rMsg').textContent = '';
    openDialog($('#reviewModal'), '#rName');
  });
  $('#reviewClose').addEventListener('click', closeAllOverlays);
  $('#reviewModal').addEventListener('click', (e) => { if (e.target === $('#reviewModal')) closeAllOverlays(); });

  $('#starPicker').addEventListener('click', (e) => {
    const b = e.target.closest('[data-star]');
    if (!b) return;
    state.reviewRating = Number(b.dataset.star);
    $$('#starPicker button').forEach((s) => {
      const on = Number(s.dataset.star) <= state.reviewRating;
      s.classList.toggle('on', on);
      s.setAttribute('aria-pressed', String(on));
    });
  });

  $('#reviewForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = $('#reviewSubmit');
    const msg = $('#rMsg');
    msg.className = 'form-status';
    msg.textContent = '';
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
        msg.textContent = data.error || t('reviewErr');
        btn.disabled = false;
        return;
      }
      state.reviews = data.reviews;
      state.reviewAvg = data.average;
      state.reviewCount = data.count;
      renderReviews();
      $('#reviewForm').reset();
      state.reviewRating = 5;
      $$('#starPicker button').forEach((s) => { s.classList.add('on'); s.setAttribute('aria-pressed', 'true'); });
      closeAllOverlays();
      toast(t('reviewThanks'));
    } catch {
      msg.className = 'form-status err';
      msg.textContent = t('reviewErr');
    }
    btn.disabled = false;
  });

  /* ---------------- Booking Form ---------------- */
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
    $$('#seatingChips .chip').forEach((c) => {
      const on = c === b;
      c.classList.toggle('on', on);
      c.setAttribute('aria-pressed', String(on));
    });
  });

  function renderBookingReceipt(b) {
    const seatLabel = b.seating === 'window' ? t('seatWindow') : b.seating === 'outdoor' ? t('seatOutdoor') : t('seatIndoor');
    $('#bookingReceipt').innerHTML = `<div class="receipt-card">
      <span class="eyebrow">${esc(t('bookingSaved'))}</span>
      <div class="receipt-ref">${esc(b.ref)}</div>
      <div class="small"><strong>${esc(b.name)}</strong> · ${b.guests} ${esc(b.guests === 1 ? t('guestWord') : t('guestsWord'))} (${esc(seatLabel)})<br>${esc(b.date)} · ${esc(b.time)}</div>
      <div class="visit-links">
        ${b.whatsappUrl ? `<a class="btn btn-primary btn-sm" href="${esc(b.whatsappUrl)}" target="_blank" rel="noopener noreferrer">${esc(t('sendWa'))}</a>` : ''}
        <button class="btn btn-secondary btn-sm" type="button" id="copyBookRefBtn">${esc(t('copyBtn'))} ${esc(b.ref)}</button>
      </div>
    </div>`;
    $('#copyBookRefBtn').onclick = () => copyText(b.ref, `${t('copiedTxt')}: ${b.ref}`);
  }

  $('#bookingForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = $('#bsend');
    const msg = $('#bmsg');
    msg.className = 'form-status';
    msg.textContent = '';
    $('#bookingReceipt').innerHTML = '';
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
        msg.textContent = data.error || t('bookingErr');
        btn.disabled = false;
        return;
      }
      state.lastBookingReceipt = data.booking;
      renderBookingReceipt(data.booking);
      toast(`${t('bookingSaved')}: ${data.booking.ref}`);
    } catch {
      msg.className = 'form-status err';
      msg.textContent = t('bookingErr');
    }
    btn.disabled = false;
  });

  /* ---------------- Reference Lookup ---------------- */
  $('#lookupForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const ref = $('#lookupInput').value.trim().toUpperCase();
    const out = $('#lookupResult');
    out.className = 'form-status';
    if (!/^(ZZK|TBL)-[A-Z0-9]{5}$/.test(ref)) {
      out.className = 'form-status err';
      out.textContent = t('invalidRef');
      return;
    }
    out.textContent = t('checking');
    const url = ref.startsWith('ZZK-') ? `/api/orders?ref=${encodeURIComponent(ref)}` : `/api/bookings?ref=${encodeURIComponent(ref)}`;
    try {
      const res = await fetch(url);
      const data = await res.json();
      if (!res.ok || !data.ok) {
        out.className = 'form-status err';
        out.textContent = data.error || t('lookupErr');
        return;
      }
      if (data.order) {
        out.textContent = `${data.order.ref} · ${money(data.order.total)} · ~${data.order.estMins} ${t('minPrefix')}`;
      } else {
        out.textContent = `${data.booking.ref} · ${data.booking.name} · ${data.booking.guests} ${t('guestsWord')} · ${data.booking.date} ${data.booking.time}`;
      }
    } catch {
      out.className = 'form-status err';
      out.textContent = t('lookupErr');
    }
  });

  /* ---------------- Bootstrap Backend Data ---------------- */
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
          state.coupons = m.coupons || [];
          state.menu = m.items;
          state.menuById = new Map(m.items.map((x) => [x.id, x]));
          state.gstRate = m.gstRate || 0.05;
          state.apiLive = true;
        }
      }
      if (revRes.ok) {
        const r = await revRes.json();
        if (r.ok) {
          state.reviews = r.reviews || [];
          state.reviewAvg = r.average;
          state.reviewCount = r.count || 0;
        }
      }
      if (healthRes.ok) {
        const h = await healthRes.json();
        if (h.ok && h.clock) updateOpenStatus(h.clock.isOpen, h.clock.closeHour, h.clock.openHour);
      }
    } catch {
      state.apiLive = false;
    }
    hydrateInfo();
    refreshCartUI();
    renderReviews();
  }

  /* ---------------- Init ---------------- */
  applyLang();
  renderGallery();
  renderRoute(location.pathname, false);
  loadBackend();
})();
