import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { NAV_ITEMS } from '@/constants';
import { cn } from '@/utils/cn';

interface MobileDrawerProps {
  onClose: () => void;
}

function isItemActive(itemPath: string, pathname: string, hash: string): boolean {
  if (itemPath === '/') return pathname === '/' && !hash;
  if (itemPath.startsWith('/#')) return pathname === '/' && hash === itemPath.slice(1);
  return pathname === itemPath || pathname.startsWith(`${itemPath}/`);
}

/**
 * MobileDrawer — animated full-screen navigation drawer for mobile.
 * Rendered inside an AnimatePresence parent for enter/exit transitions.
 */
export function MobileDrawer({ onClose }: MobileDrawerProps) {
  const location = useLocation();

  return (
    <motion.div
      id="mobile-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 top-16 z-40 bg-background/95 backdrop-blur-xl md:hidden"
    >
      <nav aria-label="Mobile navigation" className="container-page py-8">
        <ul className="flex flex-col gap-2">
          {NAV_ITEMS.map((item, index) => {
            const active = isItemActive(item.path, location.pathname, location.hash);
            return (
              <motion.li
                key={item.path}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25, delay: index * 0.05 }}
              >
                <Link
                  to={item.path}
                  onClick={onClose}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'block rounded-lg px-4 py-3 text-lg font-medium transition-colors',
                    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
                    active
                      ? 'bg-primary/15 text-primary'
                      : 'text-text-secondary hover:bg-surface hover:text-text-primary',
                  )}
                >
                  {item.label}
                </Link>
              </motion.li>
            );
          })}
        </ul>

        <div className="mt-6 border-t border-border pt-6">
          <Link
            to="/contact"
            onClick={onClose}
            className="flex w-full items-center justify-center rounded-lg bg-primary px-6 py-3.5 text-base font-semibold text-white shadow-glow transition-colors hover:bg-[#e46400]"
          >
            Hire Me
          </Link>
        </div>
      </nav>
    </motion.div>
  );
}