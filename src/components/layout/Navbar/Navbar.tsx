import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '@/constants';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { cn } from '@/utils/cn';
import { Logo } from './Logo';
import { MobileDrawer } from './MobileDrawer';

function isNavItemActive(itemPath: string, pathname: string, hash: string): boolean {
  if (itemPath === '/') return pathname === '/' && !hash;
  if (itemPath.startsWith('/#')) {
    const targetHash = itemPath.slice(1);
    return pathname === '/' && hash === targetHash;
  }
  return pathname === itemPath || pathname.startsWith(`${itemPath}/`);
}

/**
 * Navbar — sticky navigation with transparent → blurred transition.
 * Mirrors the editorial layout: brand left, clean links center, orange CTA right.
 */
export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const scrollY = useScrollPosition();
  const location = useLocation();

  useEffect(() => {
    setIsScrolled(scrollY > 24);
  }, [scrollY]);

  // Close the mobile drawer on route or hash change.
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname, location.hash]);

  // Lock body scroll while the drawer is open.
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        isScrolled
          ? 'border-b border-border bg-background/90 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <nav
        aria-label="Main navigation"
        className="container-page flex h-16 items-center justify-between gap-4 md:h-20"
      >
        <Logo />

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-1 md:flex lg:gap-2">
          {NAV_ITEMS.map((item) => {
            const active = isNavItemActive(item.path, location.pathname, location.hash);
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'rounded-lg px-3.5 py-2 text-sm font-medium transition-colors lg:px-4',
                    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
                    active
                      ? 'font-semibold text-primary'
                      : 'text-text-muted hover:text-text-primary',
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right CTA + Mobile toggle */}
        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition-all duration-200 hover:scale-[1.02] hover:bg-[#e46400] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:inline-flex"
          >
            Hire Me
          </Link>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-text-primary transition-colors hover:bg-surface md:hidden"
          >
            {isOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isOpen && <MobileDrawer onClose={() => setIsOpen(false)} />}
      </AnimatePresence>
    </header>
  );
}