import { Link } from 'react-router-dom';
import { BRAND } from '@/constants';

/**
 * Logo — brand mark linking to the home page.
 */
export function Logo() {
  return (
    <Link
      to="/"
      aria-label={`${BRAND.fullName} — ${BRAND.tagline}`}
      className="group inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#FA6E00] to-[#E63E00] text-sm font-extrabold tracking-tight text-white shadow-glow transition-transform duration-300 group-hover:scale-105">
        {BRAND.name}
      </span>
      <span className="bg-gradient-to-r from-[#FA6E00] via-[#FD6F00] to-[#E63E00] bg-clip-text text-xl font-extrabold tracking-wide text-transparent">
        HAMZA
      </span>
    </Link>
  );
}