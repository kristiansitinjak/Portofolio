import { Languages } from 'lucide-react';

interface LanguageToggleProps {
  language: 'id' | 'en';
  toggleLanguage: () => void;
}

const LanguageToggle = ({ language, toggleLanguage }: LanguageToggleProps) => {
  return (
    <button
      onClick={toggleLanguage}
      className="fixed top-6 right-20 z-50
                 p-2 rounded-full
                 bg-gray-900/40 dark:bg-gray-800/40
                 backdrop-blur-md
                 border border-white/10
                 hover:bg-gray-900/60 dark:hover:bg-gray-700/60
                 transition-all duration-200
                 flex items-center justify-center"
      aria-label="Toggle language"
    >
      <Languages className="w-4 h-4 text-white/80" />
    </button>
  );
};

export default LanguageToggle;
