import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { PROJECTS } from '../data/projects';

export type RouteMatch =
  | { kind: 'home' }
  | { kind: 'project'; slug: string }
  | { kind: 'not-found'; path: string };

interface RouterContextValue {
  pathname: string;
  route: RouteMatch;
  navigate: (to: string, options?: { sectionId?: string }) => void;
  navigateToSection: (sectionId: string) => void;
}

const RouterContext = createContext<RouterContextValue | undefined>(undefined);

function parseRoute(pathname: string): RouteMatch {
  const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  if (normalized === '' || normalized === '/') {
    return { kind: 'home' };
  }

  const projectPrefix = '/projects/';
  if (normalized.startsWith(projectPrefix)) {
    const slug = decodeURIComponent(normalized.slice(projectPrefix.length));
    const exists = PROJECTS.some((p) => p.slug === slug);
    if (exists) {
      return { kind: 'project', slug };
    }
  }

  return { kind: 'not-found', path: pathname };
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [pendingSection, setPendingSection] = useState<string | null>(null);

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const route = parseRoute(pathname);

  useEffect(() => {
    if (route.kind === 'home') {
      document.title = 'Vikas Choudhary — Student Developer & Aspiring Tech Entrepreneur';
    } else if (route.kind === 'project') {
      const project = PROJECTS.find((p) => p.slug === route.slug);
      document.title = project
        ? `${project.title} — Vikas Choudhary`
        : 'Project — Vikas Choudhary';
    } else {
      document.title = 'Page Not Found — Vikas Choudhary';
    }
  }, [route]);

  useEffect(() => {
    if (route.kind === 'home' && pendingSection) {
      const id = pendingSection;
      setPendingSection(null);
      window.requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }
  }, [route.kind, pendingSection]);

  const navigate = useCallback(
    (to: string, options?: { sectionId?: string }) => {
      if (typeof window === 'undefined') return;
      if (window.location.pathname !== to) {
        window.history.pushState({}, '', to);
        setPathname(to);
      }
      if (options?.sectionId) {
        if (window.location.pathname === '/' && to === '/') {
          const el = document.getElementById(options.sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            return;
          }
        }
        setPendingSection(options.sectionId);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  const navigateToSection = useCallback(
    (sectionId: string) => {
      if (pathname !== '/') {
        navigate('/', { sectionId });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [navigate, pathname]
  );

  return (
    <RouterContext.Provider value={{ pathname, route, navigate, navigateToSection }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}
