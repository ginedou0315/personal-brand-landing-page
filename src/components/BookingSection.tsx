import { ArrowUpRight, CalendarDays, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { bookingCopy, type Language } from "@/lib/portfolio-copy";
import { KALENDARIA_URL } from "@/lib/site-assets";

const EMAIL = "ginelle.doubek@gmail.com";

/** Embeds the KalenDaria booking app (Google Apps Script) on the contact page. */
export function BookingSection({ lang }: { lang: Language }) {
  const b = bookingCopy[lang];
  const url = KALENDARIA_URL.startsWith("https://") ? KALENDARIA_URL : "";

  return (
    <section id="book" className="scroll-mt-24 border-t border-border">
      <div className="page-width section-space">
        <p className="section-kicker">{b.kicker}</p>
        <h2 className="section-heading">{b.title}</h2>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground">{b.text}</p>

        {url ? (
          <>
            <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card shadow-[0_24px_55px_-38px_color-mix(in_oklab,var(--color-primary)_65%,transparent)]">
              <iframe
                src={url}
                title={b.frameTitle}
                loading="lazy"
                className="block h-[860px] w-full sm:h-[780px]"
              />
            </div>
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              {b.openInNewTab}
              <ArrowUpRight className="size-4" />
            </a>
          </>
        ) : (
          <div className="mt-8 flex flex-col items-start gap-4 rounded-2xl border border-dashed border-border bg-card p-6 sm:flex-row sm:items-center">
            <CalendarDays className="size-6 shrink-0 text-primary" />
            <p className="text-sm">{b.comingSoon}</p>
            <Button asChild variant="outline" size="sm" className="sm:ml-auto">
              <a href={`mailto:${EMAIL}`}>
                <Mail />
                {b.emailInstead}
              </a>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
