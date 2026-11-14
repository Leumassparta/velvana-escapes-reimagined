
import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "@tanstack/react-router";
import { AppLink as Link } from "@/components/app-link";
import { AccountButton } from "@/components/navigation/account-button";
import { Search, X, Menu } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { VelvanaLogo } from "@/components/brand/velvana-logo";
import { CurrencySelector } from "@/components/ui/currency-selector";
import { LanguageSelector } from "@/components/ui/language-selector";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useLanguage } from "@/contexts/language-context";

const searchItems = [
  { title: "Home", href: "/", category: "Page" },
  { title: "About Us", href: "/about", category: "Page" },
  { title: "Destinations", href: "/destinations", category: "Page" },
  { title: "Escapes", href: "/escapes", category: "Page" },
  { title: "Experiences", href: "/experiences", category: "Page" },
  { title: "Gallery", href: "/gallery", category: "Page" },
  { title: "Blog", href: "/blog", category: "Page" },
  { title: "Contact", href: "/contact", category: "Page" },
  { title: "Booking", href: "/booking", category: "Page" },
  { title: "Masai Mara", href: "/destinations/masai-mara", category: "Destination" },
  { title: "Diani Beach", href: "/destinations/diani-beach", category: "Destination" },
  { title: "Mount Kenya", href: "/destinations/mount-kenya", category: "Destination" },
  { title: "Lamu Old Town", href: "/destinations/lamu-old-town", category: "Destination" },
  { title: "Serengeti", href: "/destinations/serengeti", category: "Destination" },
  { title: "Spitzkoppe", href: "/destinations/spitzkoppe", category: "Destination" },
  { title: "Camargue", href: "/destinations/camargue", category: "Destination" },
  { title: "Limmernsee", href: "/destinations/limmernsee", category: "Destination" },
  { title: "Foroglio", href: "/destinations/foroglio", category: "Destination" },
  { title: "Kalandula Falls", href: "/destinations/kalandula-falls", category: "Destination" },
  { title: "Tundavala", href: "/destinations/tundavala", category: "Destination" },
  { title: "IJlst", href: "/destinations/ijlst", category: "Destination" },
];

export function Navbar() {
  const navigate = useNavigate();
  const pathname = useLocation({ select: (l) => l.pathname });
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
        setQuery("");
      }
    }
    if (searchOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [searchOpen]);

  const filteredItems = query
    ? searchItems.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.category.toLowerCase().includes(query.toLowerCase())
      )
    : searchItems;

  const handleSearch = (href: string) => {
    void navigate({ to: href as never });
    setSearchOpen(false);
    setQuery("");
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-velvana-green/10 bg-background/95 backdrop-blur-xl"
          : "bg-velvana-ink/40 backdrop-blur-md"
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center"
        >
          <VelvanaLogo light={!scrolled} />
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          <div className="flex items-center gap-8">
            {[
              { label: t("nav.destinations"), href: "/destinations", prominent: true },
              { label: t("nav.experiences"), href: "/experiences", prominent: true },
              { label: t("nav.services"), href: "/services", prominent: false },
              { label: t("nav.gallery"), href: "/gallery", prominent: false },
              { label: t("nav.about"), href: "/about", prominent: false },
              { label: t("nav.contact"), href: "/contact", prominent: false },
            ].map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-sm font-medium transition-colors duration-300 ${
                    isActive
                      ? scrolled
                        ? "text-velvana-green"
                        : "text-velvana-gold"
                      : item.prominent
                        ? scrolled
                          ? "text-velvana-charcoal/80 hover:text-velvana-green"
                          : "text-white hover:text-velvana-gold"
                        : scrolled
                          ? "text-velvana-charcoal/70 hover:text-velvana-charcoal"
                          : "text-white/80 hover:text-white"
                  }`}
                >
                  {item.label}
                  {(isActive || item.prominent) && (
                    <span
                      className={`absolute -bottom-1 left-0 h-0.5 rounded-full transition-all duration-300 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      } ${
                        scrolled ? "bg-velvana-forest" : "bg-velvana-gold"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle light={!scrolled} />
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
                scrolled
                  ? "text-velvana-charcoal/70 hover:bg-velvana-green/5 hover:text-velvana-charcoal"
                  : "text-white/80 hover:bg-white/10 hover:text-white"
              }`}
              aria-label="Search"
            >
              <Search size={18} />
            </button>

            <CurrencySelector variant="display" />

            <LanguageSelector variant="compact" />

            <AccountButton light={!scrolled} />

            <Link
              href="/booking"
              className="whitespace-nowrap rounded-full bg-velvana-forest px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:bg-velvana-forest-dark hover:shadow-lg"
            >
              {t("nav.booking")}
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle light={!scrolled} />
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className={`flex h-10 w-10 items-center justify-center ${
              scrolled ? "text-velvana-charcoal/70" : "text-white/80"
            }`}
            aria-label="Search"
          >
            <Search size={20} />
          </button>
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((open) => !open)}
            className={`flex h-10 w-10 items-center justify-center ${
              scrolled ? "text-velvana-charcoal" : "text-white"
            }`}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-b border-white/10 bg-velvana-ink/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col px-6 py-6">
              {[
                { label: t("nav.destinations"), href: "/destinations", prominent: true },
                { label: t("nav.experiences"), href: "/experiences", prominent: true },
                { label: t("nav.services"), href: "/services", prominent: false },
                { label: t("nav.gallery"), href: "/gallery", prominent: false },
                { label: t("nav.about"), href: "/about", prominent: false },
                { label: t("nav.contact"), href: "/contact", prominent: false },
              ].map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`border-b border-white/10 py-4 text-base font-medium transition-colors ${
                      isActive
                        ? "text-velvana-gold"
                        : item.prominent
                          ? "text-white/90 hover:text-velvana-gold"
                          : "text-white/70 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="mt-5">
                <CurrencySelector variant="display" className="w-full" />
              </div>

              <div className="mt-3">
                <LanguageSelector variant="compact" className="w-full" />
              </div>

              <AccountButton mobile onNavigate={() => setMobileOpen(false)} />

              <Link
                href="/booking"
                onClick={() => setMobileOpen(false)}
                className="mt-5 rounded-full bg-card px-5 py-3.5 text-center text-sm font-medium text-velvana-green"
              >
                {t("nav.booking")}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mx-auto mt-24 max-w-2xl px-6"
              ref={searchRef}
            >
              <div className="overflow-hidden rounded-2xl bg-card shadow-2xl">
                <div className="flex items-center gap-4 border-b border-velvana-charcoal/5 px-6 py-4">
                  <Search size={20} className="text-velvana-muted" />
                  <input
                    autoFocus
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search escapes, experiences, pages..."
                    className="flex-1 bg-transparent text-base text-velvana-charcoal outline-none placeholder:text-velvana-muted"
                  />
                  <button
                    onClick={() => {
                      setSearchOpen(false);
                      setQuery("");
                    }}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-velvana-muted transition-colors hover:bg-velvana-green/5 hover:text-velvana-charcoal"
                  >
                    <X size={18} />
                  </button>
                </div>
                <div className="max-h-80 overflow-y-auto px-4 py-3">
                  {filteredItems.length === 0 ? (
                    <p className="py-6 text-center text-sm text-velvana-muted">
                      No results found for &quot;{query}&quot;
                    </p>
                  ) : (
                    <div className="space-y-1">
                      {filteredItems.map((item) => (
                        <button
                          key={item.title + item.href}
                          onClick={() => handleSearch(item.href)}
                          className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left transition-colors hover:bg-velvana-green/5"
                        >
                          <div>
                            <p className="text-sm font-medium text-velvana-charcoal">
                              {item.title}
                            </p>
                            <p className="text-xs text-velvana-muted">
                              {item.category}
                            </p>
                          </div>
                          <span className="text-xs text-velvana-muted">→</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
