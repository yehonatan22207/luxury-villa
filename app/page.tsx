import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import VillaStats from "@/components/sections/VillaStats";
import About from "@/components/sections/About";
import Rooms from "@/components/sections/Rooms";
import Amenities from "@/components/sections/Amenities";
import Gallery from "@/components/sections/Gallery";
import Pricing from "@/components/sections/Pricing";
import WhyUs from "@/components/sections/WhyUs";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";

// אזור בדיקת הזמינות (components/sections/AvailabilityForm.tsx) מוטמע כעת
// בתוך ה-Hero (כרטיס בצד ימין), ולא כסקשן נפרד בהמשך העמוד.
// אזור הביקורות (components/sections/Reviews.tsx) קיים בפרויקט אך מוסתר כברירת
// מחדל, כי אין ביקורות אמיתיות. ראו הערה בתוך הקובץ להפעלה עתידית.

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "VILLA NORTH",
  description:
    "וילה יוקרתית לעד 30 אורחים בצפון הארץ, עם 8 סוויטות פרטיות, בריכה, ג'קוזי ונוף בלתי נשכח.",
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "בריכת שחייה פרטית" },
    { "@type": "LocationFeatureSpecification", name: "ג'קוזי" },
    { "@type": "LocationFeatureSpecification", name: "8 חדרי שינה" },
    { "@type": "LocationFeatureSpecification", name: "מקלחת ושירותים בכל חדר" },
  ],
  priceRange: "10999-45999 ILS",
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <VillaStats />
        <About />
        <Rooms />
        <Amenities />
        <Gallery />
        <Pricing />
        <WhyUs />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
