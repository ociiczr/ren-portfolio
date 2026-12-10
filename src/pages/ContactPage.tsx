import React, { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ContactSection } from '../components/ContactSection';

export const ContactPage: React.FC = () => {
  const { lang } = useLanguage();

  useEffect(() => {
    document.title =
      lang === 'zh'
        ? '聯絡我｜程政仁 Ren Cheng'
        : 'Contact｜Ren Cheng Portfolio';
  }, [lang]);

  return (
    <main className="pt-16 pb-10 sm:pt-20">
      <ContactSection />
    </main>
  );
};
