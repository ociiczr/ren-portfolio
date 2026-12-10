import React, { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ProjectsSection } from '../components/ProjectsSection';

export const ProjectsPage: React.FC = () => {
  const { lang } = useLanguage();

  useEffect(() => {
    document.title =
      lang === 'zh'
        ? '精選作品集（6 件專案）｜程政仁 Ren Cheng'
        : 'Case Studies (6 Works)｜Ren Cheng Portfolio';
  }, [lang]);

  return (
    <main className="pt-16 pb-10 sm:pt-20">
      <ProjectsSection />
    </main>
  );
};
