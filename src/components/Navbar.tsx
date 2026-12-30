import { useEffect, useState } from 'react';
import { ArrowUpRight, Home, Languages, Menu, Moon, Sun, X } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import { getPortfolioContent } from '../data/portfolioData';

const MENU_ID = 'mobile-menu';
const SECTION_IDS = ['#conocimientos', '#proyectos', '#estudios', '#sobre-mi'];

export const Navbar = () => {
  const { lang, toggleLang } = useLanguage();
  const { nav } = getPortfolioContent(lang);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('');
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    return localStorage.getItem('theme') === 'light' ? 'light' : 'dark';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'light' ? '#fafafa' : '#000000');
    }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      if (y < 180) {
        setActiveHref('');
        return;
      }

      const probe = y + window.innerHeight * 0.35;
      let current = '';
      for (const id of SECTION_IDS) {
        const el = document.querySelector<HTMLElement>(id);
        if (el && el.offsetTop <= probe) {
          current = id;
        }
      }
      setActiveHref(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter,box-shadow] duration-300 ${
        scrolled || open
          ? 'border-line/70 bg-canvas/55 backdrop-blur-xl shadow-[0_8px_32px_-12px_rgba(0,0,0,0.45)]'
          : 'border-transparent bg-transparent backdrop-blur-none'
      }`}
    >
      <nav
        className={`mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 transition-[height] duration-300 sm:px-8 ${
          scrolled ? 'h-13' : 'h-16'
        }`}
        aria-label={nav.ariaLabel}
      >
        <a
          href="#inicio"
          aria-label={nav.home}
          title={nav.home}
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-line/80 bg-surface/40 text-muted backdrop-blur-sm transition-colors duration-200 hover:border-line-hover hover:text-fg"
        >
          <Home className="h-4 w-4" strokeWidth={1.5} />
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {nav.links.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative rounded-md px-3 py-1.5 text-[13px] transition-all duration-200 ${
                  isActive
                    ? 'bg-surface/80 font-medium text-fg shadow-[inset_0_0_0_1px_var(--color-line)]'
                    : 'text-muted hover:bg-surface/50 hover:text-fg'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line/80 bg-surface/40 px-2.5 font-mono text-[11px] font-medium text-muted backdrop-blur-sm transition-colors duration-200 hover:border-line-hover hover:text-fg"
            aria-label={nav.switchLanguage}
            title={nav.switchLanguage}
          >
            <Languages className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>{lang.toUpperCase()}</span>
          </button>

          <button
            type="button"
            onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-line/80 bg-surface/40 text-muted backdrop-blur-sm transition-colors duration-200 hover:border-line-hover hover:text-fg"
            aria-pressed={theme === 'light'}
            aria-label={theme === 'dark' ? nav.switchToLight : nav.switchToDark}
            title={theme === 'dark' ? nav.switchToLight : nav.switchToDark}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Moon className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>

          <a
            href="#contacto"
            className="group hidden h-8 items-center gap-1.5 rounded-md bg-fg px-3 text-[13px] font-medium text-canvas transition-opacity duration-200 hover:opacity-90 md:inline-flex"
          >
            {nav.cta}
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.5}
            />
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-line/80 bg-surface/40 text-muted backdrop-blur-sm transition-colors duration-200 hover:border-line-hover hover:text-fg md:hidden"
            aria-expanded={open}
            aria-controls={MENU_ID}
            aria-label={open ? nav.closeMenu : nav.openMenu}
          >
            {open ? (
              <X className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id={MENU_ID}
          className="border-t border-line/70 bg-canvas/80 backdrop-blur-xl md:hidden"
        >
          <ul className="px-5 py-2">
            {nav.links.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between border-b border-line/70 py-3 text-sm transition-colors ${
                      isActive ? 'font-medium text-fg' : 'text-muted hover:text-fg'
                    }`}
                  >
                    {link.label}
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="px-5 pb-5 pt-2">
            <a
              href="#contacto"
              onClick={() => setOpen(false)}
              className="flex h-9 items-center justify-center rounded-md bg-fg text-[13px] font-medium text-canvas"
            >
              {nav.cta}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
