import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';

interface NavbarProps {
  onBookTrial: () => void;
}

const NAV_LINKS = [
  { label: 'Why Us', href: '#why-us' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Success', href: '#member-success' },
  { label: 'Macros', href: '#macro-calculator' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Location', href: '#gym-location' },
];

export function Navbar({ onBookTrial }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#09090B]/80 backdrop-blur-xl border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto h-14 sm:h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-8">
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#top"
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white uppercase whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF00] rounded-sm"
          >
            {GYM_INFO.brand}
          </a>
          <span className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 font-mono text-[10px] tracking-wider uppercase text-zinc-300">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF00] beacon-dot" aria-hidden="true" />
            24/7 Open
          </span>
        </div>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 px-2 py-1 rounded-full bg-white/[0.04] border border-white/[0.08]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3.5 py-1.5 rounded-full text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/[0.08] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF00]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onBookTrial}
            className="min-h-[42px] px-4 sm:px-5 py-2 bg-[#C8FF00] text-[#09090B] font-bold text-xs sm:text-sm tracking-wide rounded-full hover:bg-[#D9FF4D] hover:shadow-[0_6px_24px_rgba(200,255,0,0.28)] active:scale-[0.97] transition-[background-color,box-shadow,transform] duration-150 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
          >
            <span>Book Free Trial</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden min-h-[42px] min-w-[42px] inline-flex items-center justify-center rounded-full bg-white/[0.06] border border-white/10 text-zinc-200 hover:text-[#C8FF00] hover:border-[#C8FF00]/50 active:scale-[0.96] transition-[color,border-color,transform] duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF00]"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-white/[0.08] bg-[#09090B]/95 backdrop-blur-xl px-4 py-3"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] px-3.5 py-2.5 rounded-lg bg-white/[0.04] border border-white/[0.07] text-sm font-medium text-zinc-200 hover:text-[#C8FF00] hover:border-[#C8FF00]/40 flex items-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF00]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}