/**
 * The BROOKLYN logo — on the showroom wall: «BROOKLYN» in a high-contrast serif capitals with a small italic «Shop»
 * tucked under the end. Live text (Cormorant Garamond) so it stays sharp and takes currentColor.
 */
export function Wordmark({ className = "", shop = true }: { className?: string; shop?: boolean }) {
  return (
    <span className={`logo ${className}`} role="img" aria-label="Brooklyn Shop">
      <span className="logo-w">Brooklyn</span>
      {shop && <span className="logo-s">Shop</span>}
    </span>
  );
}
