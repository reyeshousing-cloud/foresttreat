import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, ShoppingBag, Menu, X, IceCreamCone } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/menu', label: 'Menu' },
  { to: '/story', label: 'Our Story' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { totalItems, favorites, setIsCartOpen, setIsFavoritesOpen, setIsSearchOpen } = useStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-40 w-full px-3 sm:px-6 lg:px-10 pt-3 pb-2 pointer-events-none">
      <div
        className={`mx-auto max-w-[1360px] pointer-events-auto rounded-full bg-[#490D25] text-[#FFFCEB] transition-shadow duration-300 ${
          scrolled ? 'shadow-[0_14px_38px_rgba(53,7,25,0.28)]' : 'shadow-[0_8px_24px_rgba(53,7,25,0.14)]'
        }`}
      >
        <div className="flex items-center justify-between gap-4 px-3 sm:px-5 py-2.5">
          {/* Left Zone: Desktop Nav Links with Signature Pink Pill Indicator */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.to);

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={`relative px-4 py-1.5 text-sm font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#FFE52B] ${
                    isActive
                      ? 'text-[#350719]'
                      : 'text-[#FFFCEB]/90 hover:text-[#FFE52B]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#F7A6BC]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Mobile Hamburger Button (left on mobile) */}
          <div className="flex lg:hidden items-center">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="w-10 h-10 rounded-full bg-[#350719] text-[#FFFCEB] flex items-center justify-center hover:bg-[#F7A6BC] hover:text-[#350719] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Center Zone: Prominent Brand Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-2 text-[#FFFCEB] hover:text-[#FFE52B] transition-colors whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-[#FFE52B] rounded-full px-2 py-1"
          >
            <IceCreamCone className="w-5 h-5 text-[#F7A6BC] group-hover:rotate-12 transition-transform" />
            <span className="font-display-condensed not-italic text-xl sm:text-2xl tracking-tight font-extrabold">
              Forest Treats &amp; Scoops
            </span>
          </Link>

          {/* Right Zone: Search + Circular Yellow Action Icons */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search flavours and menu"
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium text-[#FFFCEB]/90 hover:text-[#FFE52B] hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
            >
              <Search className="w-4 h-4" />
              <span className="hidden xl:inline">Search</span>
            </button>

            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search menu"
              className="sm:hidden w-9 h-9 rounded-full bg-[#FFE52B] text-[#350719] flex items-center justify-center hover:scale-105 transition-transform shadow-sm"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsFavoritesOpen(true)}
              aria-label={`Saved flavours (${favorites.length})`}
              className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FFE52B] text-[#350719] flex items-center justify-center hover:bg-[#F7A6BC] hover:scale-105 transition-all shadow-sm"
            >
              <Heart className="w-4 h-4 fill-current" />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#F7A6BC] text-[#350719] text-[10px] font-bold flex items-center justify-center border border-[#490D25] tabular-nums">
                  {favorites.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Open scoop tray (${totalItems} items)`}
              className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FFE52B] text-[#350719] flex items-center justify-center hover:bg-[#F7A6BC] hover:scale-105 transition-all shadow-sm"
            >
              <ShoppingBag className="w-4 h-4" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#350719] text-[#FFE52B] text-[10px] font-bold flex items-center justify-center border border-[#FFE52B] tabular-nums">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Responsive Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="lg:hidden overflow-hidden border-t border-white/10"
            >
              <nav className="flex flex-col gap-1.5 px-4 py-4" aria-label="Mobile navigation">
                {NAV_LINKS.map((item) => {
                  const isActive =
                    item.to === '/'
                      ? location.pathname === '/'
                      : location.pathname.startsWith(item.to);
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className={`px-4 py-2.5 rounded-full text-sm font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#F7A6BC] text-[#350719]'
                          : 'text-[#FFFCEB] hover:bg-white/10'
                      }`}
                    >
                      {item.label}
                    </NavLink>
                  );
                })}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
