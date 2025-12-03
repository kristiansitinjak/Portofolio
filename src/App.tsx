import { useState, useEffect } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Languages from './components/Languages';
import Contact from './components/Contact';
import Navigation from './components/Navigation';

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

      {/* NAVIGATION FIXED */}
      <Navigation />

      {/* HERO */}
      <div id="hero">
        <Hero
          language={language}
          theme={theme}
          toggleLanguage={toggleLanguage}
          toggleTheme={toggleTheme}
        />
      </div>

      {/* ABOUT */}
      <div id="about">
        <About language={language} />
      </div>

      {/* SKILLS */}
      <div id="skills">
        <Skills language={language} />
      </div>

      {/* PROJECTS */}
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

    </div>
  );
}

export default App;
