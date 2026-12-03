/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ContactFooter } from './components/ContactFooter';
import { CvModal } from './components/CvModal';
import { EmailModal } from './components/EmailModal';
import { ExperienceEducationSection } from './components/ExperienceEducationSection';
import { HeroSection } from './components/HeroSection';
import { MarqueeRibbon } from './components/MarqueeRibbon';
import { Navbar } from './components/Navbar';
import { PrintableCV } from './components/PrintableCV';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectItem } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [emailModalOpen, setEmailModalOpen] = useState(false);

  return (
    <div id="top" className="min-h-screen bg-[#FAFAFA] text-[#09090B]">
      <Navbar />

      <main>
        <HeroSection onOpenCvModal={() => setCvModalOpen(true)} />
        <MarqueeRibbon />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ExperienceEducationSection />
        <SkillsSection />
      </main>

      <ContactFooter
        onOpenCvModal={() => setCvModalOpen(true)}
        onOpenEmailModal={() => setEmailModalOpen(true)}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CvModal
        open={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
      />

      <EmailModal
        open={emailModalOpen}
        onClose={() => setEmailModalOpen(false)}
      />

      <PrintableCV />
    </div>
  );
}
