import { ReactNode } from "react";
import styles from "./credits.module.css";

/**
 * External link to a publisher's site. Intentionally omits rel="noreferrer" so
 * the publisher can see that visitors came from Choo Choo Games; rel="noopener"
 * still guards against window.opener access.
 */
function PublisherLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    // eslint-disable-next-line react/jsx-no-target-blank
    <a href={href} target="_blank" rel="noopener">
      {children}
    </a>
  );
}

/** Neon Comet Games logo, linking to the map's purchase page when given. */
export function NeonCometGamesLogo({ purchaseUrl }: { purchaseUrl?: string }) {
  // Rendered as a CSS mask so the single-color SVG takes the theme text color.
  const maskImage = "url(/static/ncg_logo.svg)";
  const logo = (
    <span
      role="img"
      aria-label="Neon Comet Games"
      className={styles.logo}
      style={{ maskImage, WebkitMaskImage: maskImage }}
    />
  );
  return (
    <span className={styles.logoContainer}>
      {purchaseUrl ? (
        <PublisherLink href={purchaseUrl}>{logo}</PublisherLink>
      ) : (
        logo
      )}
    </span>
  );
}

/**
 * Map info bullet crediting Neon Comet Games. Children are the credit sentence;
 * a link to the map's purchase page follows it.
 */
export function NeonCometGamesNote({
  children,
  purchaseUrl,
}: {
  children: ReactNode;
  purchaseUrl: string;
}) {
  return (
    <>
      {children}{" "}
      <PublisherLink href={purchaseUrl}>
        Available for purchase at {new URL(purchaseUrl).hostname}
      </PublisherLink>
      .
    </>
  );
}
