import { ArrowUpRight, CalendarDays, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { bookingCopy, type Language } from "@/lib/portfolio-copy";
import { KALENDARIA_URL } from "@/lib/site-assets";

const EMAIL = "ginelle.doubek@gmail.com";
const bookingUrl = KALENDARIA_URL.startsWith("https://") ? KALENDARIA_URL : "";

/** "Book a call" and "Email me" buttons for the side panel and the phone menu. */
export function QuickContact({ lang, onBook }: { lang: Language; onBook: () => void }) {
  const b = bookingCopy[lang];
  return (
    <div className="quick-contact">
      <p className="quick-contact-title">{b.quickContact}</p>
      {bookingUrl && (
        <Button
          size="sm"
          className="h-auto w-full justify-start whitespace-normal py-2 text-left"
          aria-haspopup="dialog"
          onClick={onBook}
        >
          <CalendarDays />
          {b.bookShort}
        </Button>
      )}
      <Button
        asChild
        size="sm"
        variant="outline"
        className="h-auto w-full justify-start whitespace-normal py-2 text-left"
      >
        <a href={`mailto:${EMAIL}`}>
          <Mail />
          {b.emailMe}
        </a>
      </Button>
    </div>
  );
}

/**
 * KalenDaria in a drawer, so visitors can book from any page. It lives in the page
 * shell (not in the phone menu) so it stays open when the menu closes.
 */
export function BookingDrawer({
  lang,
  open,
  onOpenChange,
}: {
  lang: Language;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const b = bookingCopy[lang];
  if (!bookingUrl) return null;
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="flex w-full flex-col gap-0 p-0 sm:max-w-xl">
        <SheetHeader className="border-b border-border px-5 py-4 pr-12 text-left">
          <SheetTitle>{b.title}</SheetTitle>
          <SheetDescription>{b.panelText}</SheetDescription>
        </SheetHeader>
        {open && (
          <iframe src={bookingUrl} title={b.frameTitle} className="block w-full flex-1 bg-white" />
        )}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border px-5 py-3 text-sm">
          <a
            href={bookingUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 underline-offset-4 hover:underline"
          >
            {b.openInNewTab}
            <ArrowUpRight className="size-4" />
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center gap-1 underline-offset-4 hover:underline"
          >
            <Mail className="size-4" />
            {b.emailMe}
          </a>
        </div>
      </SheetContent>
    </Sheet>
  );
}
