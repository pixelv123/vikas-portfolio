import { motion } from 'framer-motion';
import { AboutSection } from '../components/sections/AboutSection';
import { ContactSection } from '../components/sections/ContactSection';
import { HeroSection } from '../components/sections/HeroSection';
import { JourneySection } from '../components/sections/JourneySection';
import { NotesSection } from '../components/sections/NotesSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { SkillsSection } from '../components/sections/SkillsSection';
import { WhatIBuildSection } from '../components/sections/WhatIBuildSection';

export function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.32 }}
    >
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <WhatIBuildSection />
      <JourneySection />
      <NotesSection />
      <ContactSection />
    </motion.div>
  );
}
