import type {
  AmenityItem,
  FaqItem,
  NavLink,
  PricingPackage,
  RoomItem,
} from "./types";

export const SITE_NAME = "VILLA NORTH";

export const NAV_LINKS: NavLink[] = [
  { label: "הבית", href: "#hero" },
  { label: "הווילה", href: "#about" },
  { label: "חדרים", href: "#rooms" },
  { label: "מתקנים", href: "#amenities" },
  { label: "גלריה", href: "#gallery" },
  { label: "מחירים", href: "#pricing" },
  { label: "שאלות נפוצות", href: "#faq" },
  { label: "יצירת קשר", href: "#footer" },
];

export const VILLA_STATS = [
  { label: "אורחים", value: "עד 30" },
  { label: "חדרי שינה", value: "8" },
  { label: "מקלחות ושירותים פרטיים", value: "8" },
  { label: "בריכה פרטית", value: "1" },
  { label: "ג'קוזי", value: "1" },
  { label: "נוף", value: "פתוח" },
];

export const ROOMS: RoomItem[] = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  title: `סוויטה ${i + 1}`,
  features: [
    "חדר שינה פרטי",
    "מקלחת ושירותים פרטיים",
    "עיצוב יוקרתי ונקי",
  ],
  image: `/images/room-${i + 1}.jpg`,
}));

export const AMENITIES: AmenityItem[] = [
  {
    id: "pool",
    title: "בריכת שחייה פרטית",
    description: "בריכה פרטית לשימוש בלעדי של הקבוצה.",
    icon: "pool",
  },
  {
    id: "jacuzzi",
    title: "ג'קוזי",
    description: "פינת רוגע ופינוק לאורחי הווילה.",
    icon: "jacuzzi",
  },
  {
    id: "view",
    title: "נוף צפוני",
    description: "נוף פתוח ומרשים אל הסביבה.",
    icon: "view",
  },
  {
    id: "rooms",
    title: "8 חדרים פרטיים",
    description: "שמונה סוויטות מעוצבות, כל אחת בפרטיות מלאה.",
    icon: "rooms",
  },
  {
    id: "bath",
    title: "מקלחת ושירותים בכל חדר",
    description: "בכל חדר שירותים ומקלחת צמודים.",
    icon: "bath",
  },
  {
    id: "guests",
    title: "אירוח עד 30 אורחים",
    description: "מרחב המתאים לקבוצות גדולות ומשפחות מורחבות.",
    icon: "guests",
  },
  {
    id: "group",
    title: "מרחבים משותפים לקבוצות",
    description: "אזורים משותפים המזמנים את כל הקבוצה יחד.",
    icon: "group",
  },
];

export const PRICING_PACKAGES: PricingPackage[] = [
  { id: "day", name: "יום אחד", price: 10999, unit: "ליום" },
  {
    id: "three-days",
    name: "3 ימים",
    price: 25999,
    unit: "ל-3 ימים",
    highlight: true,
  },
  { id: "week", name: "שבוע", price: 45999, unit: "לשבוע" },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "לכמה אורחים הווילה מתאימה?",
    answer: "הווילה מתאימה לעד 30 אורחים.",
  },
  {
    question: "כמה חדרים יש בווילה?",
    answer: "בווילה 8 חדרי שינה.",
  },
  {
    question: "האם בכל חדר יש מקלחת ושירותים?",
    answer: "כן, בכל חדר יש מקלחת ושירותים פרטיים.",
  },
  {
    question: "האם יש בריכה וג'קוזי?",
    answer: "כן, בווילה בריכת שחייה פרטית וג'קוזי.",
  },
  {
    question: "כיצד בודקים זמינות?",
    answer:
      "ניתן למלא את טופס בדיקת הזמינות באתר עם תאריכי ההגעה והעזיבה, ונחזור אליכם.",
  },
  {
    question: "האם ניתן להזמין אונליין?",
    answer: "יש ליצור קשר לקבלת פרטים מלאים.",
  },
  {
    question: "מה כוללים המחירים?",
    answer: "יש ליצור קשר לקבלת פרטים מלאים.",
  },
  {
    question: "מה מדיניות הביטול?",
    answer: "יש ליצור קשר לקבלת פרטים מלאים.",
  },
];

export const GALLERY_IMAGES = [
  { id: 1, src: "/images/gallery-1.jpg", alt: "וילה יוקרתית בצפון - תמונה כללית" },
  { id: 2, src: "/images/gallery-2.jpg", alt: "בריכת שחייה פרטית בווילה" },
  { id: 3, src: "/images/gallery-3.jpg", alt: "ג'קוזי בווילה" },
  { id: 4, src: "/images/gallery-4.jpg", alt: "נוף מהווילה בצפון הארץ" },
  { id: 5, src: "/images/gallery-5.jpg", alt: "מרחב פנימי בווילה" },
  { id: 6, src: "/images/gallery-6.jpg", alt: "סביבת הווילה בצפון" },
];

export const CONTACT_PLACEHOLDERS = {
  phone: "[PHONE]",
  whatsapp: "[WHATSAPP]",
  email: "[EMAIL]",
  region: "אזור בצפון הארץ",
};
