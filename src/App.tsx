import { useState } from 'react';
import { AboutEducationSection } from './components/AboutEducationSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { ResumeSection } from './components/ResumeSection';
import { SkillsSection } from './components/SkillsSection';
import type { ProjectItem } from './data/portfolioData';
import { downloadPlaceholderResumePdf } from './utils/generatePlaceholderPdf';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [downloadNotice, setDownloadNotice] = useState(false);

  const handleDownloadResume = () => {
    downloadPlaceholderResumePdf();
    setDownloadNotice(true);
    setTimeout(() => setDownloadNotice(false), 3200);
  };

  return (
    <div className="min-h-screen text-slate-100 selection:bg-purple-500/30 selection:text-white">
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      <main>
        <HeroSection
          onOpenResume={() => setIsResumeOpen(true)}
          onDownloadResume={handleDownloadResume}
        />

        <AboutEducationSection />

        <SkillsSection />

        <ProjectsSection onSelectProject={setSelectedProject} />

        <AchievementsSection />

        <ResumeSection
          onOpenResume={() => setIsResumeOpen(true)}
          onDownloadResume={handleDownloadResume}
        />

        <ContactSection />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        onDownloadResume={handleDownloadResume}
      />

      {downloadNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-xl border border-purple-500/40 bg-[#0D142B] px-4 py-3 text-xs font-medium text-purple-100 shadow-xl"
        >
          Placeholder resume PDF downloaded.
        </div>
      )}
    </div>
  );
}
