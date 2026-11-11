import { forwardRef, type AnchorHTMLAttributes } from "react";
import { Link } from "@tanstack/react-router";

type AppLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: string };

/**
 * Internal link that takes a plain href string (path plus optional ?query and #hash),
 * as the original site's pages did. External, mailto/tel and hash-only links render a plain <a>.
 */
export const AppLink = forwardRef<HTMLAnchorElement, AppLinkProps>(function AppLink(
  { href, children, ...props },
  ref,
) {
  if (!href.startsWith("/")) {
    return (
      <a ref={ref} href={href} {...props}>
        {children}
      </a>
    );
  }
  const url = new URL(href, "http://local");
  const search = Object.fromEntries(url.searchParams.entries());
  const hash = url.hash ? url.hash.slice(1) : undefined;
  return (
    <Link
      ref={ref}
      // Ported pages build paths at runtime; matching happens against the route tree.
      to={url.pathname as never}
      search={(Object.keys(search).length ? search : undefined) as never}
      {...(hash ? { hash } : {})}
      {...(props as Record<string, unknown>)}
    >
      {children}
    </Link>
  );
});
