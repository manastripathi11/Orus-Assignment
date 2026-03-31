import { useEffect, useState } from 'react';

const NAV_LINKS = [
  { href: '#pricing', label: 'Pricing' },
  { href: '#about', label: 'About' },
  { href: '#careers', label: 'Careers' },
  { href: '#blog', label: 'Blog' },
];

function LogoMark() {
  return (
    <div className="relative h-9 w-9">
      <span className="absolute left-0 top-0 h-[1.125rem] w-[1.125rem] rounded-[4px] bg-black transition-colors duration-300 dark:bg-white" />
      <span className="absolute bottom-0 right-0 h-[1.125rem] w-[1.125rem] rounded-[4px] bg-black transition-colors duration-300 dark:bg-white" />
    </div>
  );
}

function NightModeIcon({ isDarkMode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-[1.375rem] w-[1.375rem]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {isDarkMode ? (
        <>
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 2.5v2.2" />
          <path d="M12 19.3v2.2" />
          <path d="M4.93 4.93l1.56 1.56" />
          <path d="M17.51 17.51l1.56 1.56" />
          <path d="M2.5 12h2.2" />
          <path d="M19.3 12h2.2" />
          <path d="M4.93 19.07l1.56-1.56" />
          <path d="M17.51 6.49l1.56-1.56" />
        </>
      ) : (
        <path d="M20.5 14.1A8.5 8.5 0 0 1 9.9 3.5a8.8 8.8 0 1 0 10.6 10.6Z" />
      )}
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-[1.375rem] w-[1.375rem]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3.5 6.5h17" />
      <path d="M3.5 12h17" />
      <path d="M3.5 17.5h17" />
    </svg>
  );
}

function NavLinks({ className = '', linkClassName = '', onNavigate }) {
  return (
    <div className={className}>
      {NAV_LINKS.map((link) => (
        <a
          key={link.href}
          href={link.href}
          onClick={onNavigate}
          className={`transition-colors hover:text-black dark:hover:text-white ${linkClassName}`}
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}

function ActionButtons({ isDarkMode, onToggleDarkMode, compact = false, mobileMenuButton = null }) {
  const toggleSizeClass = compact ? 'h-[2.9rem] w-[2.9rem]' : 'h-[3.25rem] w-[3.25rem]';
  const ctaClassName = compact
    ? 'rounded-2xl bg-[#1f1f1f] px-7 py-2.5 text-[1.05rem] font-medium text-white transition-colors hover:bg-black dark:bg-white dark:text-[#111111] dark:hover:bg-[#f1f1f1]'
    : 'rounded-2xl bg-[#1f1f1f] px-8 py-3.5 text-[1.12rem] font-medium text-white transition-colors hover:bg-black dark:bg-white dark:text-[#111111] dark:hover:bg-[#f1f1f1]';

  return (
    <div className="flex shrink-0 items-center justify-end gap-4">
      {mobileMenuButton}
      <button
        type="button"
        aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        onClick={onToggleDarkMode}
        className={`inline-flex items-center justify-center rounded-2xl border border-borderSoft bg-white text-[#1f1f1f] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f4f4f4] dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:bg-white/15 ${toggleSizeClass}`}
      >
        <NightModeIcon isDarkMode={isDarkMode} />
      </button>
      <button type="button" className={ctaClassName}>
        Start Building
      </button>
    </div>
  );
}

function MobileMenuButton({ isMenuOpen, onToggle }) {
  return (
    <button
      type="button"
      aria-label="Open navigation menu"
      aria-expanded={isMenuOpen}
      onClick={onToggle}
      className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-borderSoft bg-white text-[#1f1f1f] transition-all duration-300 hover:bg-[#f4f4f4] md:hidden dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
    >
      <MenuIcon />
    </button>
  );
}

function MobileMenuPanel({ onNavigate, className }) {
  return (
    <div className={className}>
      <NavLinks
        onNavigate={onNavigate}
        className="flex flex-col gap-2 text-base text-[#7b7b7b] dark:text-slate-300"
        linkClassName="rounded-xl px-3 py-2 hover:bg-black/[0.04] dark:hover:bg-white/10"
      />
    </div>
  );
}

function Navbar({ isDarkMode, onToggleDarkMode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const closeMenuOnResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('resize', closeMenuOnResize);

    return () => window.removeEventListener('resize', closeMenuOnResize);
  }, []);

  const handleMenuToggle = () => {
    setIsMenuOpen((current) => !current);
  };

  const handleMenuClose = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className="border-b border-borderSoft bg-transparent transition-colors duration-300 dark:border-white/10">
        <nav className="mx-auto flex max-w-[82rem] items-center justify-between px-4 py-4 sm:px-5 md:px-7 md:py-5 lg:px-10">
          <div className="flex items-center gap-3 sm:gap-4 lg:min-w-[230px] lg:-translate-x-[105px]">
            <LogoMark />
            <span className="text-[1.6rem] font-medium tracking-[-0.04em] text-black transition-colors duration-300 dark:text-white sm:text-[1.75rem] lg:text-[2rem]">Notus</span>
          </div>

          <NavLinks className="hidden items-center gap-12 text-[1.08rem] text-[#7b7b7b] md:flex dark:text-slate-300" />

          <div className="hidden md:flex lg:min-w-[230px] lg:translate-x-[105px]">
            <ActionButtons isDarkMode={isDarkMode} onToggleDarkMode={onToggleDarkMode} />
          </div>

          <MobileMenuButton isMenuOpen={isMenuOpen} onToggle={handleMenuToggle} />
        </nav>

        {isMenuOpen ? (
          <MobileMenuPanel
            onNavigate={handleMenuClose}
            className="border-t border-borderSoft px-4 pb-4 pt-3 md:hidden dark:border-white/10"
          />
        ) : null}
      </header>

      <header
        className={`fixed z-50 transition-all duration-300 ${
          isScrolled
            ? 'pointer-events-auto left-4 right-4 top-[5px] translate-y-0 opacity-100 sm:left-5 sm:right-5 lg:left-[200px] lg:right-[200px]'
            : 'pointer-events-none left-4 right-4 top-[5px] -translate-y-6 opacity-0 sm:left-5 sm:right-5 lg:left-[200px] lg:right-[200px]'
        }`}
      >
        <nav className="relative flex items-center justify-between rounded-[10px] border-b border-black/5 bg-white/55 px-4 py-3 backdrop-blur-xl sm:px-5 md:px-7 lg:px-10 dark:border-white/10 dark:bg-black/45">
          <div className="flex shrink-0 items-center gap-4">
            <LogoMark />
            <span className="text-[1.6rem] font-medium tracking-[-0.04em] text-black transition-colors duration-300 sm:text-[1.75rem] lg:text-[2rem] dark:text-white">Notus</span>
          </div>

          <NavLinks className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-12 text-[1.08rem] text-[#7b7b7b] dark:text-slate-300 md:flex" />

          <div className="flex shrink-0 items-center justify-end gap-4">
            <div className="md:hidden">
              <MobileMenuButton isMenuOpen={isMenuOpen} onToggle={handleMenuToggle} />
            </div>
            <div className="hidden md:block">
              <ActionButtons isDarkMode={isDarkMode} onToggleDarkMode={onToggleDarkMode} compact />
            </div>
          </div>
        </nav>

        {isMenuOpen ? (
          <MobileMenuPanel
            onNavigate={handleMenuClose}
            className="mt-2 rounded-[10px] border border-black/5 bg-white/85 p-3 backdrop-blur-xl md:hidden dark:border-white/10 dark:bg-black/75"
          />
        ) : null}
      </header>
    </>
  );
}

export default Navbar;