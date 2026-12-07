import { GuestReview, MenuCategory, MenuItem } from '../types';

export const CAFE_INFO = {
  name: 'The Pavilion Cafe',
  shortBrand: 'the pavilion',
  addressEn: 'CBG Sports Complex, opposite Muhammadi Masjid, Phase II Cantt, Gujranwala (DOHS Phase 2)',
  addressUr: 'سی بی جی اسپورٹس کمپلیکس، بالمقابل محمدی مسجد، فیز 2 کینٹ، گوجرانوالہ (DOHS فیز 2)',
  whatsappDisplay: '+92 339 8887876',
  whatsappDigits: '923398887876',
  phoneDisplay: '(055) 3867876',
  phoneHref: 'tel:+92553867876',
  facebookUrl: 'https://www.facebook.com/ThePavilionCafe.Cantt/?locale=en_US',
  rating: 4.2,
  reviewCount: 213,
  timingEn: 'Daily 4:30 PM – 1:00 AM',
  timingUr: 'روزانہ شام 4:30 سے رات 1:00 بجے تک',
  logoSrc: '/assets/aistudio/914280537_1781411463991017_7572622427410900638_n_dab5d4ff.jpg',
  heroImage: '/src/assets/images/hero_iced_coffee_splash_1796643458240.jpg',
  storyImage: '/src/assets/images/story_hand_iced_latte_1796643458331.jpg',
  outdoorImage: '/src/assets/images/pavilion_outdoor_lounge_1796643460120.jpg',
};

export const MENU_CATEGORIES: { id: MenuCategory; label: { en: string; ur: string } }[] = [
  { id: 'all', label: { en: 'All Creations', ur: 'مکمل مینیو' } },
  { id: 'coffee-shakes', label: { en: 'Coffee & Shakes', ur: 'کافی اور شیکس' } },
  { id: 'burgers-wraps', label: { en: 'Burgers & Wraps', ur: 'برگر اور ریپس' } },
  { id: 'wings-fries', label: { en: 'Wings & Loaded Fries', ur: 'ونگز اور لوڈڈ فرائز' } },
  { id: 'biryani-rice', label: { en: 'Biryani & Special Rice', ur: 'بریانی، پلاؤ اور اسپیشل رائس' } },
  { id: 'sandwiches', label: { en: 'Artisan Sandwiches', ur: 'اسپیشل سینڈوچز' } },
  { id: 'tea-desserts', label: { en: 'Chai & Desserts', ur: 'چائے اور ڈیزرٹس' } },
];

export const MENU_ITEMS: MenuItem[] = [
  // Featured Signature Trio (displayed in the 3-card elevated showcase matching the inspiration layout)
  {
    id: 'pavilion-smash-burger',
    category: 'burgers-wraps',
    name: { en: 'Pavilion Double Smash Burger', ur: 'پویلین ڈبل اسمیش برگر' },
    description: {
      en: 'Char-seared twin beef patties, aged cheddar, caramelized shallots, and smoked truffle glaze in toasted brioche.',
      ur: 'دو بیف پیٹیز، پگھلا ہوا چیڈر چیز، کیراملائزڈ پیاز اور اسموکی ٹرفل ساس بروش بن میں۔',
    },
    pricePkr: 1290,
    image: '/src/assets/images/signature_gourmet_burger_1796643458756.jpg',
    featured: true,
    dailySpecialDay: 1,
    tag: { en: 'Chef Signature', ur: 'شیف اسپیشل' },
    prepMinutes: 18,
  },
  {
    id: 'belgian-chocolate-freakshake',
    category: 'coffee-shakes',
    name: { en: 'Belgian Chocolate Silk Shake', ur: 'بیلجین چاکلیٹ سلک شیک' },
    description: {
      en: 'Velvety dark Belgian cocoa spun with chilled cream, espresso whisper, and hand-shaved chocolate shards.',
      ur: 'خالص بیلجین ڈارک چاکلیٹ، ٹھنڈی کریم اور کرسپی کوکو فلیکس کا لاجواب امتزاج۔',
    },
    pricePkr: 790,
    image: '/src/assets/images/signature_chocolate_freakshake_1796643460570.jpg',
    featured: true,
    dailySpecialDay: 3,
    tag: { en: 'House Favorite', ur: 'سب سے مقبول' },
    prepMinutes: 8,
  },
  {
    id: 'shahi-saffron-biryani',
    category: 'biryani-rice',
    name: { en: 'Shahi Zafrani Chicken Biryani', ur: 'شاہی زعفرانی چکن بریانی' },
    description: {
      en: 'Aromatic long-grain basmati slow-steamed with saffron, roasted spices, mint raita, and crispy shallots.',
      ur: 'زعفرانی باسمتی چاول، دیسی مصالحہ جات، پودینے کا رائتہ اور سنہری تلی ہوئی پیاز۔',
    },
    pricePkr: 950,
    image: '/src/assets/images/signature_shahi_biryani_1796643460028.jpg',
    featured: true,
    dailySpecialDay: 5,
    tag: { en: 'Dinner Highlight', ur: 'ڈنر اسپیشل' },
    prepMinutes: 20,
  },

  // Coffee & Shakes
  {
    id: 'iced-caramel-macchiato',
    category: 'coffee-shakes',
    name: { en: 'Iced Caramel Macchiato', ur: 'آئسڈ کیرامل میکیاٹو' },
    description: {
      en: 'Double-shot single-origin espresso poured over velvety milk and slow-simmered sea-salt caramel.',
      ur: 'ڈبل شاٹ اسپریسو، تازہ دودھ اور کیرامل ساس کے ساتھ ٹھنڈی کافی۔',
    },
    pricePkr: 680,
    image: '/src/assets/images/hero_iced_coffee_splash_1796643458240.jpg',
    dailySpecialDay: 0,
    prepMinutes: 6,
  },
  {
    id: 'mocha-bliss-cold-brew',
    category: 'coffee-shakes',
    name: { en: 'Mocha Bliss Espresso', ur: 'موکا بلس اسپریسو' },
    description: {
      en: 'Rich dark cacao blended with 18-hour cold brew concentrate and sweet vanilla cream foam.',
      ur: 'ڈارک کوکو اور کولڈ بریو کافی کا ونیلا فوم کے ساتھ منفرد ذائقہ۔',
    },
    pricePkr: 720,
    image: '/src/assets/images/story_hand_iced_latte_1796643458331.jpg',
    prepMinutes: 6,
  },
  {
    id: 'lotus-caramel-shake',
    category: 'coffee-shakes',
    name: { en: 'Lotus Biscoff Velvet Shake', ur: 'لوٹس بسکوف ویلویٹ شیک' },
    description: {
      en: 'Spiced caramelized biscuit butter blended with artisanal vanilla gelato and crushed Biscoff rim.',
      ur: 'لوٹس بسکوف اسپریڈ اور ونیلا جلیٹو کا کریمی شیک۔',
    },
    pricePkr: 820,
    prepMinutes: 8,
  },
  {
    id: 'spanish-rose-latte',
    category: 'coffee-shakes',
    name: { en: 'Spanish Condensed Latte', ur: 'اسپینش کنڈینسڈ لیٹے' },
    description: {
      en: 'Hot or iced textured milk sweetened gently with condensed cream and roasted Arabica espresso.',
      ur: 'عربیکا اسپریسو اور میٹھے کنڈینسڈ ملک کے ساتھ گرم یا ٹھنڈی لیٹے۔',
    },
    pricePkr: 650,
    prepMinutes: 5,
  },

  // Burgers & Wraps
  {
    id: 'zinger-crunch-royal',
    category: 'burgers-wraps',
    name: { en: 'Cantt Crispy Zinger Burger', ur: 'کینٹ کرسپی زنگر برگر' },
    description: {
      en: 'Golden buttermilk crispy thigh fillet, pepper jack cheese, garlic aioli, and crisp iceberg slaw.',
      ur: 'خستہ فرائیڈ چکن فلے، پیپر جیک چیز اور گارلک آئولی ساس۔',
    },
    pricePkr: 890,
    image: '/src/assets/images/signature_gourmet_burger_1796643458756.jpg',
    dailySpecialDay: 2,
    prepMinutes: 15,
  },
  {
    id: 'smoky-tikka-wrap',
    category: 'burgers-wraps',
    name: { en: 'Charcoal Tikka Tortilla Wrap', ur: 'چارکول تکہ ٹورٹیلا ریپ' },
    description: {
      en: 'Flame-grilled chicken tikka strips, pickled red onions, roasted garlic mayo, and toasted tortilla.',
      ur: 'کوئلے پر تیار چکن تکہ، اچار پیاز اور گارلک میو ریپ میں۔',
    },
    pricePkr: 760,
    prepMinutes: 14,
  },
  {
    id: 'peri-peri-wrap',
    category: 'burgers-wraps',
    name: { en: 'Peri-Peri Grilled Chicken Wrap', ur: 'پیری پیری گرلڈ چکن ریپ' },
    description: {
      en: 'Tender herb-marinated chicken breast tossed in fiery peri-peri glaze with crisp greens.',
      ur: 'گرلڈ چکن بریسٹ، پیری پیری ساس اور تازہ سلاد کے ساتھ۔',
    },
    pricePkr: 790,
    prepMinutes: 14,
  },

  // Wings & Loaded Fries
  {
    id: 'honey-bbq-wings',
    category: 'wings-fries',
    name: { en: 'Honey Glazed BBQ Wings (8 pcs)', ur: 'ہنی گلیزڈ بی بی کیو ونگز (8 پیس)' },
    description: {
      en: 'Crispy double-dredged wings lacquered in smoky wildflower honey BBQ glaze with ranch dip.',
      ur: 'کرسپی چکن ونگز اسموکی شہد اور بی بی کیو گلیز اور رینچ ڈپ کے ساتھ۔',
    },
    pricePkr: 850,
    dailySpecialDay: 4,
    prepMinutes: 16,
  },
  {
    id: 'fiery-buffalo-wings',
    category: 'wings-fries',
    name: { en: 'Fiery Buffalo Crunch Wings (8 pcs)', ur: 'فائری بفیلو کرنچ ونگز (8 پیس)' },
    description: {
      en: 'Bold cayenne-butter tossed wings finished with toasted sesame and cool herb dip.',
      ur: 'تیکھے بفیلو ساس میں تیار کرنچی ونگز ٹھنڈی ہرب ڈپ کے ساتھ۔',
    },
    pricePkr: 870,
    prepMinutes: 16,
  },
  {
    id: 'volcano-loaded-fries',
    category: 'wings-fries',
    name: { en: 'Pavilion Volcano Loaded Fries', ur: 'پویلین وولکینو لوڈڈ فرائز' },
    description: {
      en: 'Skin-on hand-cut fries drenched in warm cheddar fondue, spiced chicken chunks, jalapeños, and chipotle.',
      ur: 'کرسپی فرائز چیڈر چیز، چکن چنکس، جلاپینو اور چپوٹلے ساس کے ساتھ۔',
    },
    pricePkr: 740,
    dailySpecialDay: 6,
    prepMinutes: 12,
  },

  // Biryani, Pulao & Special Rice
  {
    id: 'yakhni-beef-pulao',
    category: 'biryani-rice',
    name: { en: 'Lahori Yakhni Beef Pulao', ur: 'لاہوری یخنی بیف پلاؤ' },
    description: {
      en: 'Slow-simmered marrow broth basmati rice studded with tender beef cuts and whole garam masala.',
      ur: 'خوشبودار یخنی میں پکا ہوا نرم بیف اور باسمتی پلاؤ، چٹنی کے ساتھ۔',
    },
    pricePkr: 1080,
    image: '/src/assets/images/signature_shahi_biryani_1796643460028.jpg',
    prepMinutes: 20,
  },
  {
    id: 'pavilion-special-rice',
    category: 'biryani-rice',
    name: { en: 'Pavilion Special Wok Rice & Manchurian', ur: 'پویلین اسپیشل رائس اور منچورین' },
    description: {
      en: 'High-flame garlic egg fried rice paired with tangy sweet-chili chicken manchurian gravy.',
      ur: 'گارلک ایگ فرائیڈ رائس اور چٹپٹا چکن منچورین۔',
    },
    pricePkr: 990,
    prepMinutes: 18,
  },

  // Sandwiches
  {
    id: 'pavilion-club-sandwich',
    category: 'sandwiches',
    name: { en: 'Pavilion Triple-Decker Club', ur: 'پویلین ٹرپل ڈیکر کلب سینڈوچ' },
    description: {
      en: 'Three toasted layers with pulled pepper chicken, herb omelette, cheddar, tomato, and house fries.',
      ur: 'گرلڈ چکن، آملیٹ، چیز اور کرسپی فرائز کے ساتھ تین تہوں والا کلب سینڈوچ۔',
    },
    pricePkr: 840,
    prepMinutes: 15,
  },
  {
    id: 'smoked-steak-panini',
    category: 'sandwiches',
    name: { en: 'Grilled Chicken & Herb Panini', ur: 'گرلڈ چکن اور ہرب پانینی' },
    description: {
      en: 'Pressed ciabatta filled with basil pesto chicken, mozzarella pull, and roasted bell peppers.',
      ur: 'موزاریلا چیز، پیسٹو چکن اور بھنی ہوئی شملہ مرچ کے ساتھ گرلڈ پانینی۔',
    },
    pricePkr: 890,
    prepMinutes: 14,
  },

  // Chai & Desserts
  {
    id: 'elaichi-karak-chai',
    category: 'tea-desserts',
    name: { en: 'Peshawari Elaichi Karak Chai', ur: 'پشاوری الائچی کڑک چائے' },
    description: {
      en: 'Slow-brewed loose Assam leaf simmered with crushed green cardamom pods and rich milk.',
      ur: 'ہری الائچی اور خالص دودھ میں دھیمی آنچ پر پکی کڑک چائے۔',
    },
    pricePkr: 260,
    prepMinutes: 7,
  },
  {
    id: 'molten-lava-sundae',
    category: 'tea-desserts',
    name: { en: 'Warm Chocolate Molten Lava', ur: 'وارم چاکلیٹ مولٹن لاوا کیک' },
    description: {
      en: 'Baked-to-order dark chocolate fondant with flowing ganache core and vanilla bean scoop.',
      ur: 'پگھلتی ہوئی ڈارک چاکلیٹ کیک ونیلا آئس کریم اسکوپ کے ساتھ۔',
    },
    pricePkr: 690,
    image: '/src/assets/images/signature_chocolate_freakshake_1796643460570.jpg',
    prepMinutes: 14,
  },
  {
    id: 'lotus-cheesecake-slice',
    category: 'tea-desserts',
    name: { en: 'New York Lotus Cheesecake', ur: 'نیو یارک لوٹس چیز کیک' },
    description: {
      en: 'Creamy baked mascarpone cheesecake crowned with warm caramelized Biscoff glaze.',
      ur: 'بیکڈ کریم چیز کیک لوٹس بسکوف ٹاپنگ کے ساتھ۔',
    },
    pricePkr: 740,
    prepMinutes: 5,
  },
];

export const INITIAL_REVIEWS: GuestReview[] = [
  {
    id: 'rev-1',
    author: 'Hamza Tariq',
    rating: 5,
    comment: {
      en: 'The outdoor seating at CBG Sports Complex feels so serene in the evening. Shahi Biryani and Iced Caramel Latte are unmatched in Gujranwala Cantt.',
      ur: 'شام کے وقت سی بی جی اسپورٹس کمپلیکس میں آؤٹ ڈور سٹنگ بہت پرسکون ہے۔ شاہی بریانی اور آئسڈ لیٹے گوجرانوالہ کینٹ میں بے مثال ہیں۔',
    },
    dateLabel: '2 days ago',
    dishTag: 'Shahi Zafrani Biryani',
  },
  {
    id: 'rev-2',
    author: 'Ayesha Kamran',
    rating: 5,
    comment: {
      en: 'Perfect family-friendly spot! We came for dinner at 9 PM—the Double Smash Burger, Volcano Loaded Fries, and Karak Chai arrived piping hot.',
      ur: 'فیملی کے لیے بہترین جگہ! ڈبل اسمیش برگر، وولکینو لوڈڈ فرائز اور کڑک چائے بالکل تازہ اور گرم سرو ہوئے۔',
    },
    dateLabel: '5 days ago',
    dishTag: 'Double Smash Burger',
  },
  {
    id: 'rev-3',
    author: 'Saad Mehmood',
    rating: 4,
    comment: {
      en: 'Super fast delivery to DOHS Phase 2 and the Belgian Chocolate Silk Shake stayed thick and chilled. Love ordering directly through WhatsApp.',
      ur: 'فیز 2 کینٹ میں ڈیلیوری بہت تیز تھی اور بیلجین چاکلیٹ شیک بالکل ٹھنڈا اور گاڑھا پہنچا۔',
    },
    dateLabel: '1 week ago',
    dishTag: 'Belgian Chocolate Shake',
  },
  {
    id: 'rev-4',
    author: 'Zainab Waqar',
    rating: 5,
    comment: {
      en: 'Every detail feels intentional—from the warm lantern lighting outdoors to the Honey BBQ Wings and freshly brewed espresso.',
      ur: 'آؤٹ ڈور لائٹنگ، ہنی بی بی کیو ونگز اور فریش اسپریسو کافی—ہر چیز نہایت معیاری اور شاندار ہے۔',
    },
    dateLabel: '2 weeks ago',
    dishTag: 'Honey BBQ Wings',
  },
];
