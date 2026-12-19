import { useEffect, useState } from 'react';
import { ArrowUpRight, Home, Menu, Moon, Sun, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Conocimientos', href: '#conocimientos' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Estudios', href: '#estudios' },
  { label: 'Sobre mí', href: '#sobre-mi' },
] as const;

const MENU_ID = 'mobile-menu';

export const Navbar = () => {
  const [open, setOpen] = useState(false);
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
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/85 backdrop-blur-md">
      <nav
        className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8"
        aria-label="Navegación principal"
      >
        <a
          href="#inicio"
          aria-label="Inicio"
          title="Inicio"
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-line text-muted transition-colors duration-200 hover:border-line-hover hover:text-fg"
        >
          <Home className="h-4 w-4" strokeWidth={1.5} />
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-1.5 text-[13px] text-muted transition-colors duration-200 hover:bg-surface-hover hover:text-fg"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-line text-muted transition-colors duration-200 hover:border-line-hover hover:text-fg"
            aria-pressed={theme === 'light'}
            aria-label={
              theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'
            }
            title={
              theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'
            }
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
            Hablemos
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.5}
            />
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-line text-muted transition-colors duration-200 hover:border-line-hover hover:text-fg md:hidden"
            aria-expanded={open}
            aria-controls={MENU_ID}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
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
        <div id={MENU_ID} className="border-t border-line bg-canvas md:hidden">
          <ul className="px-5 py-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-line py-3 text-sm text-muted transition-colors hover:text-fg"
                >
                  {link.label}
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </a>
              </li>
            ))}
          </ul>
          <div className="px-5 pb-5 pt-2">
            <a
              href="#contacto"
              onClick={() => setOpen(false)}
              className="flex h-9 items-center justify-center rounded-md bg-fg text-[13px] font-medium text-canvas"
            >
              Hablemos
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
