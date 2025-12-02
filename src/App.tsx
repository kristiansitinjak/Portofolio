import { useState, useEffect } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';     
import Projects from './components/Projects';
import Languages from './components/Languages';
import Contact from './components/Contact';
import Navigation from './components/Navigation';
import ThemeToggle from './components/ThemeToggle';
import LanguageToggle from './components/LanguageToggle';

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [language, setLanguage] = useState<'id' | 'en'>('id');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleLanguage = () => {
    setLanguage(prev => (prev === 'id' ? 'en' : 'id'));
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-500">
      <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      <LanguageToggle language={language} toggleLanguage={toggleLanguage} />

      {/* HERO */}
      <div id="hero">
        <Hero language={language} />
      </div>

      {/* ABOUT */}
      <div id="about">
        <About language={language} />
      </div>

      {/* SKILLS — tetap ada */}
      <div id="skills">
        <Skills language={language} />
      </div>

      {/* PROJECTS — section baru */}
      <div id="projects">
        <Projects language={language} />
      </div>

      {/* LANGUAGES */}
      <div id="languages">
        <Languages language={language} />
      </div>

      {/* CONTACT */}
      <div id="contact">
        <Contact language={language} />
      </div>

      <Navigation />
    </div>
  );
}

export default App;
