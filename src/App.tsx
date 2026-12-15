import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { CustomCursor } from './components/ui/CustomCursor';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { RouterProvider, useRouter } from './context/RouterContext';
import { ThemeProvider } from './context/ThemeContext';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';

function PortfolioShell() {
  const { route } = useRouter();

  return (
    <div className="ambient-field relative min-h-screen overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-zinc-950 focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-white dark:focus:bg-white dark:focus:text-zinc-950"
      >
        Skip to content
      </a>

      <ScrollProgress />
      <CustomCursor />
      <Navbar />

      <main id="main-content" className="relative z-10">
        <AnimatePresence mode="wait">
          {route.kind === 'home' && <HomePage key="home" />}
          {route.kind === 'project' && (
            <ProjectDetailPage key={`project-${route.slug}`} slug={route.slug} />
          )}
          {route.kind === 'not-found' && (
            <NotFoundPage key="not-found" path={route.path} />
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <RouterProvider>
        <MotionConfig reducedMotion="user">
          <PortfolioShell />
        </MotionConfig>
      </RouterProvider>
    </ThemeProvider>
  );
}
