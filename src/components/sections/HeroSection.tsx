import { useRef } from 'react';
import type { MouseEvent } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Download, GraduationCap, MapPin, Sparkles, User } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { useRouter } from '../../context/RouterContext';

export function HeroSection() {
  const { navigateToSection } = useRouter();
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll parallax: text, portrait and blobs drift at different speeds.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const blobY = useTransform(scrollYProgress, [0, 1], [0, -48]);

  // 3D tilt on the portrait card, following the mouse.
  const tiltX = useSpring(useMotionValue(0), { stiffness: 180, damping: 20 });
  const tiltY = useSpring(useMotionValue(0), { stiffness: 180, damping: 20 });
  function handleTilt(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    tiltY.set(px * 10);
    tiltX.set(py * -10);
  }
  function resetTilt() {
    tiltX.set(0);
    tiltY.set(0);
  }

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      {/* Drifting ambient blobs */}
      <motion.div style={{ y: blobY }} aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="animate-blob absolute -top-24 right-[8%] h-72 w-72 rounded-full bg-zinc-900/[0.07] blur-3xl dark:bg-white/[0.09]" />
        <div className="animate-blob-late absolute bottom-[-6rem] left-[4%] h-80 w-80 rounded-full bg-zinc-900/[0.05] blur-3xl dark:bg-white/[0.06]" />
      </motion.div>
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Narrative */}
          <motion.div style={{ y: textY }} className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 flex flex-wrap items-center gap-2.5"
            >
              <span className="liquid-glass-subtle inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-zinc-700 opacity-50 dark:bg-zinc-300" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-zinc-900 dark:bg-white" />
                </span>
                {PROFILE.availabilityBadge}
              </span>

              <span className="liquid-glass-subtle inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {PROFILE.location}
              </span>
            </motion.div>

            <motion.h1
              id="hero-heading"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.07, delayChildren: 0.08 } },
              }}
              className="text-4xl font-semibold tracking-[-0.035em] text-zinc-950 dark:text-white sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]"
            >
              {PROFILE.heroHeading.split(' ').map((word, i) => (
                <span key={i} className="inline-block overflow-hidden pb-1 -mb-1 align-bottom">
                  <motion.span
                    className="inline-block"
                    variants={{
                      hidden: { opacity: 0, y: '110%', rotate: 3 },
                      visible: {
                        opacity: 1,
                        y: '0%',
                        rotate: 0,
                        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
                      },
                    }}
                  >
                    {word}
                    {i < PROFILE.heroHeading.split(' ').length - 1 ? '\u00A0' : ''}
                  </motion.span>
                </span>
              ))}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-xl"
            >
              {PROFILE.heroSubheading}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base"
            >
              {PROFILE.heroIntro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                onClick={() => navigateToSection('projects')}
                className="group inline-flex items-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-zinc-950/15 transition-all hover:-translate-y-0.5 hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:bg-white dark:text-zinc-950 dark:shadow-white/10 dark:hover:bg-zinc-200 dark:focus-visible:outline-white"
              >
                <span>View My Projects</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                onClick={() => navigateToSection('contact')}
                className="liquid-glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-zinc-900 transition-all hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:text-white dark:focus-visible:outline-white"
              >
                <span>Let&apos;s Connect</span>
              </motion.button>

              <motion.a
                href="/resume.pdf"
                download
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                className="liquid-glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-zinc-900 transition-all hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:text-white dark:focus-visible:outline-white"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Resume</span>
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Portrait & Identity Card */}
          <motion.div
            style={{ y: portraitY, rotateX: tiltX, rotateY: tiltY, transformPerspective: 900 }}
            onMouseMove={handleTilt}
            onMouseLeave={resetTilt}
            className="lg:col-span-5"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            >
            <div className="liquid-glass shine animate-float-slow group relative overflow-hidden rounded-[2rem] p-4 sm:p-5">
              {/* Profile Portrait Frame */}
              <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-[1.45rem] border border-zinc-900/10 bg-zinc-100/80 dark:border-white/10 dark:bg-white/[0.04]">
                {PROFILE.profileImageUrl ? (
                  <img
                    src={PROFILE.profileImageUrl}
                    alt={PROFILE.profileImageAlt}
                    className="h-full w-full object-cover object-[50%_55%] transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
                  />
                ) : (
                  <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <div className="micro-grid absolute inset-0 opacity-75" />
                    <div className="relative z-10 flex flex-col items-center">
                      <div className="liquid-glass-subtle mb-4 flex h-20 w-20 items-center justify-center rounded-full">
                        <User className="h-8 w-8 text-zinc-700 dark:text-zinc-300" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                        Profile Photo Placeholder
                      </span>
                      <p className="mt-2 max-w-[220px] text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                        Add your photo at <code className="text-zinc-700 dark:text-zinc-300">public/images/profile.jpg</code> and link it in{' '}
                        <code className="text-zinc-700 dark:text-zinc-300">src/data/profile.ts</code>.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Authentic Identity Spec Strip */}
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                <div className="liquid-glass-subtle rounded-2xl px-3.5 py-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Education</span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-zinc-900 dark:text-zinc-100">
                    {PROFILE.education}
                  </p>
                </div>

                <div className="liquid-glass-subtle rounded-2xl px-3.5 py-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Focus</span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-zinc-900 dark:text-zinc-100">
                    Android · Web · AI · UI/UX
                  </p>
                </div>
              </div>
            </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
