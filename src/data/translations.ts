import { Language } from '../types';

export const COPY = {
  en: {
    brandName: 'The Pavilion Cafe',
    nav: {
      home: 'Home',
      menu: 'Menu',
      daily: 'Daily Menu',
      booking: 'Book Table',
      track: 'Track Order',
      reviews: 'Reviews',
      profile: 'Profile',
    },
    hero: {
      kicker: 'CBG Sports Complex · Phase II Cantt, Gujranwala',
      titleLine1: 'An Elevated',
      titleLine2: 'Culinary & Coffee',
      titleLine3: 'Experience',
      noteHeading: 'Lunch, Dinner & Brews',
      noteBody:
        'Outdoor garden seating, family-friendly dining, specialty coffees, gourmet burgers, and Shahi biryani — open daily 4:30 PM to 1:00 AM.',
      orderCta: 'Order now',
      bookCta: 'Reserve Table',
      searchPlaceholder: 'Search burgers, biryani, shakes, chai...',
    },
    story: {
      title: 'Crafted Beyond the Ordinary',
      body: 'Located opposite Muhammadi Masjid in DOHS Phase 2, The Pavilion Cafe brings quiet luxury to Gujranwala Cantt. Every espresso shot, hand-smashed burger, saffron rice platter, and Belgian chocolate shake is prepared fresh to order for families, evening coffee lovers, and late-night diners.',
      highlights: [
        'Outdoor Garden Seating',
        'Family Friendly Lounge',
        'Fast Cantt Delivery',
        'Lunch & Dinner Served',
      ],
    },
    featured: {
      subtitle:
        'A curated selection crafted with prime ingredients for bold, memorable flavor in every bite and sip.',
      title: 'Curated for Refined Palates',
      viewAll: 'Explore Full Menu',
      dailyBannerTitle: "Today's Daily Chef Highlight",
      dailyBannerAction: 'View Daily Menu',
    },
    reviewsSection: {
      title: 'Moments Worth Returning For',
      ratingLine: '4.2 ★ Rating · 213 Verified Guest Reviews',
      writeHeading: 'Share Your Pavilion Experience',
      nameLabel: 'Your Name',
      dishLabel: 'Favorite Dish or Drink',
      commentLabel: 'Your Review',
      submitBtn: 'Publish Review',
    },
    bottomCta: {
      title: 'Find Your Signature Table & Cup',
      cta: 'Book now',
      whatsappCta: 'WhatsApp Order',
    },
    booking: {
      title: 'Reserve Your Table',
      subtitle:
        'Enjoy open-air twilight garden seating or our climate-controlled family indoor lounge at CBG Sports Complex.',
      zones: {
        outdoor: 'Outdoor Garden Seating',
        family_indoor: 'Family Indoor Lounge',
        private_lounge: 'Private Celebration Table',
      },
      guestName: 'Full Name',
      phone: 'Mobile / WhatsApp Number',
      date: 'Reservation Date',
      timeSlot: 'Evening Slot (4:30 PM – 1:00 AM)',
      guests: 'Guests',
      occasion: 'Special Request (Optional)',
      submit: 'Confirm Table Booking',
      whatsappConfirm: 'Confirm via WhatsApp',
    },
    cart: {
      title: 'Your Order Bag',
      empty: 'Your bag is empty. Add your favorite burgers, biryani, or iced coffee.',
      delivery: 'Home Delivery',
      dineIn: 'Dine-In',
      pickup: 'Self Pickup',
      subtotal: 'Subtotal',
      deliveryFee: 'Cantt Delivery',
      total: 'Total Payable',
      paymentMethod: 'Secure Payment Gateway',
      placeOrder: 'Place Order & Track Live',
      sendWhatsapp: 'Send Order on WhatsApp',
    },
    tracker: {
      title: 'Live Order Tracking',
      subtitle: 'Real-time kitchen & rider status updates with push alerts.',
      advanceDemo: 'Simulate Next Live Update',
      stages: {
        received: 'Order Confirmed',
        preparing: 'Kitchen Preparing',
        packing: 'Freshly Packed',
        out_for_delivery: 'Rider On The Way',
        delivered: 'Delivered / Served',
      },
    },
    profile: {
      title: 'Guest Profile & Encrypted Vault',
      subtitle:
        'Your contact details, saved wallet preferences, reservations, and order history are protected client-side with AES-GCM 256-bit end-to-end encryption.',
      saveBtn: 'Encrypt & Save Profile',
    },
    chat: {
      title: 'Pavilion Concierge',
      placeholder: 'Ask about menu, timings, location...',
      whatsappHandoff: 'Chat on WhatsApp',
    },
    offline: {
      banner: 'Offline Mode — Encrypted local data active; new orders auto-sync online.',
    },
  },
  ur: {
    brandName: 'دی پویلین کیفے',
    nav: {
      home: 'ہوم',
      menu: 'مینیو',
      daily: 'ڈیلی اسپیشل',
      booking: 'ٹیبل بکنگ',
      track: 'آرڈر ٹریکنگ',
      reviews: 'ریویوز',
      profile: 'پروفائل',
    },
    hero: {
      kicker: 'سی بی جی اسپورٹس کمپلیکس · فیز 2 کینٹ، گوجرانوالہ',
      titleLine1: 'ایک شاندار',
      titleLine2: 'کافی اور کھانوں کا',
      titleLine3: 'لگژری تجربہ',
      noteHeading: 'لنچ، ڈنر اور اسپیشل کافی',
      noteBody:
        'آؤٹ ڈور گارڈن سٹنگ، فیملی ماحول، اسپیشل کافی، گرلڈ برگر اور شاہی بریانی — روزانہ شام 4:30 سے رات 1:00 بجے تک۔',
      orderCta: 'ابھی آرڈر کریں',
      bookCta: 'ٹیبل بک کریں',
      searchPlaceholder: 'برگر، بریانی، شیک یا چائے تلاش کریں...',
    },
    story: {
      title: 'معیار جو دل جیت لے',
      body: 'محمدی مسجد کے بالمقابل ڈی او ایچ ایس فیز 2 میں واقع، دی پویلین کیفے گوجرانوالہ کینٹ میں پرسکون لگژری ڈائننگ کا مرکز ہے۔ ہر اسپریسو شاٹ، ڈبل اسمیش برگر، زعفرانی بریانی اور بیلجین چاکلیٹ شیک تازہ اور خالص اجزاء سے تیار کیا جاتا ہے۔',
      highlights: [
        'آؤٹ ڈور گارڈن سٹنگ',
        'فیملی فرینڈلی لاؤنج',
        'کینٹ میں تیز ڈیلیوری',
        'لنچ اور ڈنر سروس',
      ],
    },
    featured: {
      subtitle: 'ہر نوالے اور گھونٹ میں لاجواب ذائقہ — خالص اور منتخب اجزاء سے تیار کردہ اسپیشل ڈشز۔',
      title: 'خاص ذوق کے لیے منتخب',
      viewAll: 'مکمل مینیو دیکھیں',
      dailyBannerTitle: 'آج کا شیف ڈیلی اسپیشل',
      dailyBannerAction: 'آج کا مینیو دیکھیں',
    },
    reviewsSection: {
      title: 'خوبصورت لمحات جو یاد رہ جائیں',
      ratingLine: '4.2 ★ ریٹنگ · 213 تصدیق شدہ مہمانوں کے ریویوز',
      writeHeading: 'اپنا تجربہ شیئر کریں',
      nameLabel: 'آپ کا نام',
      dishLabel: 'پسندیدہ ڈش یا مشروب',
      commentLabel: 'آپ کی رائے',
      submitBtn: 'ریویو شامل کریں',
    },
    bottomCta: {
      title: 'اپنی پسندیدہ ٹیبل اور کافی بک کریں',
      cta: 'ابھی بک کریں',
      whatsappCta: 'واٹس ایپ آرڈر',
    },
    booking: {
      title: 'ٹیبل ریزرویشن',
      subtitle:
        'سی بی جی اسپورٹس کمپلیکس میں کھلی فضا میں گارڈن سٹنگ یا فیملی انڈور لاؤنج بک کریں۔',
      zones: {
        outdoor: 'آؤٹ ڈور گارڈن سٹنگ',
        family_indoor: 'فیملی انڈور لاؤنج',
        private_lounge: 'پرائیویٹ سیلیبریشن ٹیبل',
      },
      guestName: 'مکمل نام',
      phone: 'موبائل / واٹس ایپ نمبر',
      date: 'تاریخ',
      timeSlot: 'شام کا وقت (4:30 PM – 1:00 AM)',
      guests: 'مہمانوں کی تعداد',
      occasion: 'کوئی خاص ہدایت (اختیاری)',
      submit: 'ٹیبل بکنگ کنفرم کریں',
      whatsappConfirm: 'واٹس ایپ پر کنفرم کریں',
    },
    cart: {
      title: 'آپ کا آرڈر بیگ',
      empty: 'آپ کا بیگ خالی ہے۔ اپنے پسندیدہ برگر، بریانی یا آئسڈ کافی شامل کریں۔',
      delivery: 'ہوم ڈیلیوری',
      dineIn: 'کیفے میں کھانا',
      pickup: 'خود پک اپ',
      subtotal: 'کل رقم',
      deliveryFee: 'کینٹ ڈیلیوری فیس',
      total: 'واجب الادا رقم',
      paymentMethod: 'محفوظ پیمنٹ گیٹ وے',
      placeOrder: 'آرڈر دیں اور لائیو ٹریک کریں',
      sendWhatsapp: 'واٹس ایپ پر آرڈر بھیجیں',
    },
    tracker: {
      title: 'لائیو آرڈر ٹریکنگ',
      subtitle: 'کچن سے ڈیلیوری تک ہر مرحلے کی براہِ راست اپڈیٹ اور الرٹس۔',
      advanceDemo: 'اگلا لائیو اسٹیٹس چیک کریں',
      stages: {
        received: 'آرڈر موصول ہو گیا',
        preparing: 'کچن میں تیاری جاری ہے',
        packing: 'تازہ پیکنگ مکمل',
        out_for_delivery: 'رائیڈر راستے میں ہے',
        delivered: 'آرڈر پہنچ گیا',
      },
    },
    profile: {
      title: 'کسٹمر پروفائل اور انکرپٹڈ والٹ',
      subtitle:
        'آپ کا فون نمبر، پتہ، پیمنٹ ترجیحات اور آرڈر ہسٹری AES-GCM 256-bit اینڈ ٹو اینڈ انکرپشن کے ساتھ محفوظ ہیں۔',
      saveBtn: 'پروفائل انکرپٹ اور محفوظ کریں',
    },
    chat: {
      title: 'پویلین اسسٹنٹ',
      placeholder: 'مینیو، اوقات یا لوکیشن کے بارے میں پوچھیں...',
      whatsappHandoff: 'واٹس ایپ پر بات کریں',
    },
    offline: {
      banner: 'آف لائن موڈ — محفوظ مقامی ڈیٹا فعال ہے؛ نیا آرڈر آن لائن ہوتے ہی سنک ہو جائے گا۔',
    },
  },
};

export function getCopy(lang: Language) {
  return COPY[lang];
}
