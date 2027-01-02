export const CAFE = {
  name: 'Zuzuki Cafe',
  wa: process.env.ZUZUKI_WA_NUMBER || '',
  phone: process.env.ZUZUKI_PHONE || '',
  email: process.env.ZUZUKI_EMAIL || '',
  address: process.env.ZUZUKI_ADDRESS || '',
  openHour: Number(process.env.ZUZUKI_OPEN_HOUR || 8),
  closeHour: Number(process.env.ZUZUKI_CLOSE_HOUR || 22),
  timezone: 'Asia/Kolkata',
  gstRate: 0.05
};

export const CATEGORIES = [
  { id: 'coffee', en: 'Coffee & Chai', hi: 'कॉफ़ी और चाय' },
  { id: 'breakfast', en: 'Breakfast', hi: 'नाश्ता' },
  { id: 'plates', en: 'Small Plates', hi: 'स्मॉल प्लेट्स' },
  { id: 'comfort', en: 'Burgers, Pasta & Pizza', hi: 'बर्गर, पास्ता और पिज़्ज़ा' },
  { id: 'mains', en: 'Main Courses', hi: 'मेन कोर्स' },
  { id: 'desserts', en: 'Desserts', hi: 'मीठा' }
];

export const ADDONS = {
  'oat-milk': { id: 'oat-milk', en: 'Oat milk', hi: 'ओट मिल्क', price: 45 },
  'extra-shot': { id: 'extra-shot', en: 'Extra espresso shot', hi: 'एक्स्ट्रा शॉट', price: 50 },
  'iced': { id: 'iced', en: 'Served iced', hi: 'बर्फ़ के साथ', price: 20 },
  'cheese': { id: 'cheese', en: 'Extra cheese', hi: 'एक्स्ट्रा चीज़', price: 40 },
  'fries': { id: 'fries', en: 'Side masala fries', hi: 'मसाला फ़्राइज़', price: 90 },
  'scoop': { id: 'scoop', en: 'Vanilla ice cream scoop', hi: 'वनीला आइसक्रीम स्कूप', price: 60 }
};

export const MENU = [
  {
    id: 'espresso',
    name: 'Espresso',
    nameHi: 'एस्प्रेसो',
    desc: 'Double shot, medium-dark roast.',
    descHi: 'डबल शॉट, मीडियम-डार्क रोस्ट।',
    price: 120,
    category: 'coffee',
    tag: 'Veg',
    image: 'assets/images/espresso.jpg',
    prepMins: 4,
    addons: ['extra-shot', 'iced'],
    featured: false
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    nameHi: 'कैपुचिनो',
    desc: 'Double espresso with steamed milk and foam.',
    descHi: 'डबल एस्प्रेसो, गर्म दूध और फ़ोम।',
    price: 160,
    category: 'coffee',
    tag: 'Veg',
    image: 'assets/images/cappuccino.jpg',
    prepMins: 5,
    addons: ['oat-milk', 'extra-shot'],
    featured: true
  },
  {
    id: 'masala-chai',
    name: 'Masala Chai',
    nameHi: 'मसाला चाय',
    desc: 'Black tea simmered with ginger, cardamom, and whole spices.',
    descHi: 'अदरक, इलायची और साबुत मसालों के साथ उबली चाय।',
    price: 80,
    category: 'coffee',
    tag: 'Veg',
    image: 'assets/images/masala-chai.jpg',
    prepMins: 6,
    addons: ['oat-milk'],
    featured: true
  },
  {
    id: 'cold-coffee',
    name: 'Cold Coffee',
    nameHi: 'कोल्ड कॉफ़ी',
    desc: 'Blended chilled coffee with cocoa over ice.',
    descHi: 'कोको और बर्फ़ के साथ ब्लेंड की हुई ठंडी कॉफ़ी।',
    price: 180,
    category: 'coffee',
    tag: 'Veg',
    image: 'assets/images/cold-coffee.jpg',
    prepMins: 5,
    addons: ['oat-milk', 'extra-shot', 'scoop'],
    featured: true
  },
  {
    id: 'masala-omelette-toast',
    name: 'Masala Omelette Toast',
    nameHi: 'मसाला आमलेट टोस्ट',
    desc: 'Spiced eggs, chilli, and coriander on buttered sourdough.',
    descHi: 'बटर्ड सावरडो पर मसालेदार अंडे, मिर्च और धनिया।',
    price: 200,
    category: 'breakfast',
    tag: 'Egg',
    image: 'assets/images/masala-omelette-toast.jpg',
    prepMins: 10,
    addons: ['cheese'],
    featured: false
  },
  {
    id: 'fruit-granola-bowl',
    name: 'Fruit & Granola Bowl',
    nameHi: 'फ्रूट एंड ग्रैनोला बाउल',
    desc: 'Curd, seasonal fruit, honey, and toasted oat granola.',
    descHi: 'दही, मौसमी फल, शहद और रोस्टेड ओट ग्रैनोला।',
    price: 220,
    category: 'breakfast',
    tag: 'Veg',
    image: 'assets/images/fruit-granola-bowl.jpg',
    prepMins: 6,
    addons: [],
    featured: false
  },
  {
    id: 'sunrise-platter',
    name: 'Sunrise Platter',
    nameHi: 'सनराइज़ प्लैटर',
    desc: 'Toast, eggs cooked to order, herb potatoes, and fresh juice.',
    descHi: 'टोस्ट, अंडे, हर्ब आलू और ताज़ा जूस।',
    price: 320,
    category: 'breakfast',
    tag: 'Egg',
    image: 'assets/images/sunrise-platter.jpg',
    prepMins: 14,
    addons: ['cheese', 'fries'],
    featured: false
  },
  {
    id: 'crispy-corn-bites',
    name: 'Crispy Corn Bites',
    nameHi: 'क्रिस्पी कॉर्न बाइट्स',
    desc: 'Spiced corn fritters served with lime and house dip.',
    descHi: 'नींबू और हाउस डिप के साथ कुरकुरे कॉर्न फ्रिटर्स।',
    price: 180,
    category: 'plates',
    tag: 'Veg',
    image: 'assets/images/crispy-corn-bites.jpg',
    prepMins: 10,
    addons: ['cheese'],
    featured: false
  },
  {
    id: 'paneer-tikka-tacos',
    name: 'Paneer Tikka Tacos',
    nameHi: 'पनीर टिक्का टैको',
    desc: 'Roasted spiced paneer, pickled onion slaw, and mint curd.',
    descHi: 'भुना मसाला पनीर, प्याज़ स्लॉ और पुदीना दही।',
    price: 240,
    category: 'plates',
    tag: 'Veg',
    image: 'assets/images/paneer-tikka-tacos.jpg',
    prepMins: 12,
    addons: ['cheese'],
    featured: true
  },
  {
    id: 'loaded-nachos',
    name: 'Loaded Nachos',
    nameHi: 'लोडेड नाचोज़',
    desc: 'Tortilla chips with cheddar sauce, black beans, salsa, and jalapeños.',
    descHi: 'चीज़ सॉस, ब्लैक बीन्स, साल्सा और जलापेनो के साथ नाचोज़।',
    price: 260,
    category: 'plates',
    tag: 'Veg',
    image: 'assets/images/loaded-nachos.jpg',
    prepMins: 9,
    addons: ['cheese'],
    featured: false
  },
  {
    id: 'zuzuki-crunch-burger',
    name: 'Zuzuki Crunch Burger',
    nameHi: 'ज़ुज़ुकी क्रंच बर्गर',
    desc: 'Crisp vegetable patty, chipotle mayo, lettuce, and sesame bun.',
    descHi: 'क्रिस्पी वेज पैटी, चिपोटल मेयो, लेट्यूस और टोस्टेड बन।',
    price: 280,
    category: 'comfort',
    tag: 'Veg',
    image: 'assets/images/zuzuki-crunch-burger.jpg',
    prepMins: 14,
    addons: ['cheese', 'fries'],
    featured: true
  },
  {
    id: 'creamy-alfredo-penne',
    name: 'Creamy Alfredo Penne',
    nameHi: 'क्रीमी अल्फ्रेडो पेने',
    desc: 'Penne pasta in garlic cream sauce with herbs and parmesan.',
    descHi: 'गार्लिक क्रीम सॉस, हर्ब्स और पार्मेज़ान के साथ पेने पास्ता।',
    price: 300,
    category: 'comfort',
    tag: 'Veg',
    image: 'assets/images/creamy-alfredo-penne.jpg',
    prepMins: 15,
    addons: ['cheese'],
    featured: false
  },
  {
    id: 'farmhouse-pizza',
    name: 'Farmhouse Pizza',
    nameHi: 'फ़ार्महाउस पिज़्ज़ा',
    desc: 'Mushroom, bell pepper, olives, and mozzarella on thin crust.',
    descHi: 'पतले क्रस्ट पर मशरूम, शिमला मिर्च, ऑलिव और मोज़रेला।',
    price: 340,
    category: 'comfort',
    tag: 'Veg',
    image: 'assets/images/farmhouse-pizza.jpg',
    prepMins: 16,
    addons: ['cheese'],
    featured: true
  },
  {
    id: 'butter-chicken-rice-bowl',
    name: 'Butter Chicken Rice Bowl',
    nameHi: 'बटर चिकन राइस बाउल',
    desc: 'Chicken in tomato-butter gravy served over cumin basmati rice.',
    descHi: 'जीरा बासमती चावल के साथ टमाटर-मक्खन ग्रेवी में चिकन।',
    price: 360,
    category: 'mains',
    tag: 'Non-veg',
    image: 'assets/images/butter-chicken-rice-bowl.jpg',
    prepMins: 15,
    addons: [],
    featured: false
  },
  {
    id: 'teriyaki-veg-noodles',
    name: 'Teriyaki Veg Noodles',
    nameHi: 'तेरियाकी वेज नूडल्स',
    desc: 'Wok-tossed noodles with vegetables, sesame, and sweet-soy glaze.',
    descHi: 'सब्ज़ियों, तिल और स्वीट-सॉय ग्लेज़ के साथ वॉक नूडल्स।',
    price: 260,
    category: 'mains',
    tag: 'Veg',
    image: 'assets/images/teriyaki-veg-noodles.jpg',
    prepMins: 13,
    addons: [],
    featured: false
  },
  {
    id: 'grilled-fish-wedges',
    name: 'Grilled Fish & Wedges',
    nameHi: 'ग्रिल्ड फ़िश एंड वेजेज़',
    desc: 'Pan-seared lemon-herb fish fillet with spiced potato wedges.',
    descHi: 'लेमन-हर्ब फ़िश फ़िले और मसालेदार पोटैटो वेजेज़।',
    price: 380,
    category: 'mains',
    tag: 'Non-veg',
    image: 'assets/images/grilled-fish-wedges.jpg',
    prepMins: 18,
    addons: ['fries'],
    featured: false
  },
  {
    id: 'warm-brownie-sundae',
    name: 'Warm Brownie Sundae',
    nameHi: 'वार्म ब्राउनी संडे',
    desc: 'Warm chocolate brownie, vanilla ice cream, and chocolate sauce.',
    descHi: 'गर्म चॉकलेट ब्राउनी, वनीला आइसक्रीम और चॉकलेट सॉस।',
    price: 220,
    category: 'desserts',
    tag: 'Egg',
    image: 'assets/images/warm-brownie-sundae.jpg',
    prepMins: 7,
    addons: ['scoop'],
    featured: false
  },
  {
    id: 'churro-bites',
    name: 'Churro Bites',
    nameHi: 'चुरो बाइट्स',
    desc: 'Cinnamon-sugar pastry bites with warm chocolate dip.',
    descHi: 'दालचीनी शक्कर वाले चुरो और गर्म चॉकलेट डिप।',
    price: 200,
    category: 'desserts',
    tag: 'Egg',
    image: 'assets/images/churro-bites.jpg',
    prepMins: 8,
    addons: ['scoop'],
    featured: false
  },
  {
    id: 'mango-cheesecake-jar',
    name: 'Mango Cheesecake Jar',
    nameHi: 'मैंगो चीज़केक जार',
    desc: 'Layered mango compote, cream cheese, and biscuit base.',
    descHi: 'आम की परत, क्रीम चीज़ और बिस्किट बेस।',
    price: 180,
    category: 'desserts',
    tag: 'Egg',
    image: 'assets/images/mango-cheesecake-jar.jpg',
    prepMins: 3,
    addons: [],
    featured: false
  }
];

export const MENU_BY_ID = new Map(MENU.map((item) => [item.id, item]));

export const COUPONS = {
  BREW10: { percent: 10, minSubtotal: 200, label: '10% off orders above ₹200', labelHi: '₹200+ के ऑर्डर पर 10% छूट' },
  FIRSTCUP: { flat: 50, minSubtotal: 150, label: '₹50 off orders above ₹150', labelHi: '₹150+ के ऑर्डर पर ₹50 छूट' }
};

// No fabricated reviews: starts honestly empty until real guests submit via /api/reviews.
export const INITIAL_REVIEWS = [];
