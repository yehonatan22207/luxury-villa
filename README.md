# VILLA NORTH

אתר תדמית/המרה להשכרת וילה יוקרתית אחת בצפון הארץ.
נבנה עם Next.js (App Router) + TypeScript + Tailwind CSS, מוכן לפריסה ב-Vercel.

## מצב נוכחי

שלב 2: כל רכיבי האתר ודף הבית המלא בנויים, כולל:
Header, Hero, טופס בדיקת זמינות, הווילה במספרים, אודות, חדרים, מתקנים,
גלריה עם Lightbox, מחירים עם Modal, למה לבחור בנו, שאלות נפוצות, קריאה
לפעולה ו-Footer. אזור הביקורות בנוי אך מוסתר כברירת מחדל (אין ביקורות
אמיתיות עדיין).

כל התמונות בפרויקט הן **placeholders** שנוצרו אוטומטית — יש להחליף אותן
בתמונות אמיתיות של הווילה לפני עלייה לאוויר.

## איך להריץ (עם Node.js מותקן)

```
npm install
npm run dev
```

האתר ירוץ בכתובת http://localhost:3000

## איך לפרוס ל-Vercel בלי Terminal

1. העלה את כל הפרויקט ל-GitHub (למשל דרך גרירת הקבצים ב-GitHub Desktop,
   או דרך "Add file" באתר GitHub אם מעדיף קובץ-קובץ).
2. היכנס ל-Vercel → Import Project → בחר את הריפו.
3. Vercel יזהה אוטומטית שזהו פרויקט Next.js ויפרוס אותו.
4. הגדר את משתנה הסביבה `NEXT_PUBLIC_SITE_URL` תחת Project Settings →
   Environment Variables (ראה `.env.example`).

## מה עוד חסר / TODO

- טופס בדיקת הזמינות ומודל המחירים משתמשים כרגע בפעולת דמו מקומית בלבד.
  יש לחבר API אמיתי — נקודות החיבור מסומנות בקוד בהערות `// TODO`
  בתוך `components/sections/AvailabilityForm.tsx` ו-
  `components/sections/Pricing.tsx`.
- להחליף את כל התמונות ב-`public/images` בתמונות אמיתיות של הווילה.
- למלא את פרטי הקשר האמיתיים בפוטר ובכפתור הוואטסאפ
  (`lib/constants.ts` → `CONTACT_PLACEHOLDERS`).
- להוסיף ביקורות אמיתיות ולהפעיל את `components/sections/Reviews.tsx`
  (ראו הערה בקובץ עצמו).

## מבנה הפרויקט

```
app/                 עמודים, layout, metadata, sitemap, robots
components/layout/   Header, MobileMenu, Footer
components/sections/ כל חלקי דף הבית
components/ui/       רכיבים כלליים: Button, Modal, אייקונים וכו'
lib/                 טיפוסים, קבועים ותוכן, ולידציה
public/images/       תמונות (placeholders כרגע)
```
