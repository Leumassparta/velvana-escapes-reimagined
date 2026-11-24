
import { AppLink as Link } from "@/components/app-link";
import { COMPANY } from "@/constants/company";
import { VelvanaLogo } from "@/components/brand/velvana-logo";
import { SocialIcons } from "@/components/ui/social-icons";
import { useLanguage } from "@/contexts/language-context";

const links = [
  { labelKey: "nav.escapes", href: "/escapes" },
  { labelKey: "nav.experiences", href: "/experiences" },
  { labelKey: "nav.destinations", href: "/destinations" },
  { labelKey: "nav.ourStory", href: "/about" },
];

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-velvana-ink px-6 py-16 text-white sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex flex-col leading-none">
              <VelvanaLogo light />
            </Link>

            <p className="mt-7 max-w-sm text-sm leading-relaxed text-white/50">
              Curating premium travel experiences for those who seek something
              beyond the ordinary.
            </p>

            <p className="mt-8 break-words text-xs uppercase tracking-[0.3em] text-white/30">
              {t("footer.tagline")}
            </p>

            <div className="mt-8">
              <SocialIcons size={22} className="flex-wrap" />
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="mb-6 text-xs uppercase tracking-[0.3em] text-white/30">
              {t("nav.destinations")}
            </p>

            <div className="flex flex-col gap-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="w-fit text-sm text-white/60 transition-colors hover:text-white"
                >
                  {t(link.labelKey)}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="mb-6 text-xs uppercase tracking-[0.3em] text-white/30">
              {t("nav.contact")}
            </p>

            <div className="flex flex-col gap-4">
              <a
                href="mailto:hello@velvanaescapes.com"
                className="w-fit text-sm text-white/60 transition-colors hover:text-white"
              >
                hello@velvanaescapes.com
              </a>

              <a
                href="tel:+254792404738"
                className="w-fit text-sm text-white/60 transition-colors hover:text-white"
              >
                +254 792 404 738
              </a>

              <a
                href={COMPANY.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-fit items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"
              >
                Instagram
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  <path d="M18 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </a>

              <Link
                href="/contact"
                className="w-fit text-sm text-white/60 transition-colors hover:text-white"
              >
                {t("nav.contact")}
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-7 text-xs text-white/30 sm:flex-row sm:items-center sm:justify-between">
          <p>{t("footer.copyright", { year: new Date().getFullYear() })}</p>

          <div className="flex gap-6">
            <Link href="/privacy" className="transition-colors hover:text-white">
              {t("footer.privacy")}
            </Link>

            <Link href="/terms" className="transition-colors hover:text-white">
              {t("footer.terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}