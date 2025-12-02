import { ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';

const Navigation = () => {
  const [currentSection, setCurrentSection] = useState(0);
  const sections = ['hero', 'about', 'achievements', 'skills', 'languages', 'contact'];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = sections.indexOf(entry.target.id);
            if (index !== -1) {
              setCurrentSection(index);
            }
          }
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach((section) => {
      const element = document.getElementById(section);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToNext = () => {
    const nextIndex = Math.min(currentSection + 1, sections.length - 1);
    const nextSection = document.getElementById(sections[nextIndex]);
    nextSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg px-6 py-3 rounded-full shadow-2xl border border-gray-200 dark:border-gray-700">
        <div className="flex gap-2">
          {sections.map((section, index) => (
            <button
              key={section}
              onClick={() => {
                const element = document.getElementById(section);
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentSection
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-500 dark:from-cyan-400 dark:to-blue-400 w-8'
                  : 'bg-gray-300 dark:bg-gray-600 hover:bg-cyan-400 dark:hover:bg-cyan-300'
              }`}
              aria-label={`Go to ${section}`}
            />
          ))}
        </div>

        {currentSection < sections.length - 1 && (
          <button
            onClick={scrollToNext}
            className="p-2 bg-gradient-to-r from-cyan-500 to-blue-500 dark:from-cyan-400 dark:to-blue-400 text-white rounded-full hover:scale-110 transition-transform duration-300 shadow-lg animate-bounce"
            aria-label="Scroll to next section"
          >
            <ChevronDown className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};

export default Navigation;
