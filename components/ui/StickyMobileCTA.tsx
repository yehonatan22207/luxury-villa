import Button from "./Button";

export default function StickyMobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/30 bg-background/95 p-3 backdrop-blur lg:hidden">
      <Button href="#availability" className="w-full">
        בדיקת זמינות
      </Button>
    </div>
  );
}
