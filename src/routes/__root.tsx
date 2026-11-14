import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { AppLink } from "@/components/app-link";
import { ThemeProvider, THEME_INIT_SCRIPT } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { CurrencyProvider } from "@/contexts/currency-context";
import { LanguageProvider } from "@/contexts/language-context";
import { WhatsAppButton } from "@/components/home/whatsapp-button";
import { AIAssistant } from "@/components/home/ai-assistant";
import { AuthProvider } from "@/hooks/use-auth";
import { COMPANY } from "@/constants/company";

function NotFoundComponent() {
  return (
    <div id="main-content" className="flex min-h-screen flex-col items-center justify-center bg-velvana-ivory px-6 text-center">
      <p className="text-xs font-medium uppercase tracking-[0.4em] text-velvana-muted">Page not found</p>
      <h2 className="mt-4 text-6xl font-medium tracking-tight text-velvana-charcoal">404</h2>
      <p className="mt-4 max-w-md text-sm text-velvana-muted">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <AppLink
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-velvana-forest px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-velvana-forest-dark"
      >
        Return home
      </AppLink>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div id="main-content" className="flex min-h-screen flex-col items-center justify-center bg-velvana-ivory px-6 text-center">
      <p className="text-xs font-medium uppercase tracking-[0.4em] text-velvana-muted">Something went wrong</p>
      <h2 className="mt-4 text-3xl font-medium tracking-tight text-velvana-charcoal sm:text-4xl">
        We couldn&apos;t load this page.
      </h2>
      <p className="mt-4 max-w-md text-sm text-velvana-muted">
        It seems something unexpected happened. Please try again or return home.
      </p>
      <div className="mt-8 flex gap-4">
        <button
          onClick={() => {
            void router.invalidate();
            reset();
          }}
          className="rounded-full bg-velvana-forest px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-velvana-forest-dark"
        >
          Try again
        </button>
        <a
          href="/"
          className="rounded-full border border-velvana-charcoal/20 px-6 py-3 text-sm text-velvana-charcoal transition-colors hover:border-velvana-charcoal"
        >
          Go home
        </a>
      </div>
    </div>
  );
}

const jsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: COMPANY.name,
  description: COMPANY.slogan,
  url: "https://velvanaescapes.com",
  email: COMPANY.email,
  telephone: COMPANY.phone,
  address: { "@type": "PostalAddress", addressLocality: COMPANY.address, addressCountry: "KE" },
  sameAs: [COMPANY.instagram],
})
  .replace(/</g, "\\u003c")
  .replace(/>/g, "\\u003e")
  .replace(/&/g, "\\u0026");

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Velvana Escapes" },
      { name: "description", content: COMPANY.slogan },
      { name: "keywords", content: "luxury travel, African escapes, safari experiences, coastal Kenya, curated travel, premium travel, Velvana Escapes" },
      { name: "author", content: COMPANY.name },
      { property: "og:site_name", content: COMPANY.name },
      { property: "og:locale", content: "en_US" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Manrope:wght@400;500;600;700&display=swap",
      },
    ],
    scripts: [
      { children: THEME_INIT_SCRIPT },
      { type: "application/ld+json", children: jsonLd },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-black"
        >
          Skip to content
        </a>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light">
        <AuthProvider>
          <LanguageProvider>
            <CurrencyProvider>
              {/* Required: nested routes render here. */}
              <Outlet />
              <WhatsAppButton />
              <AIAssistant />
              <Toaster />
            </CurrencyProvider>
          </LanguageProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
