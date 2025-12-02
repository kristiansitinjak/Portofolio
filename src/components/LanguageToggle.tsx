import { Languages } from 'lucide-react';

interface LanguageToggleProps {
  language: 'id' | 'en';
  toggleLanguage: () => void;
}

const LanguageToggle = ({ language, toggleLanguage }: LanguageToggleProps) => {
  return (
    <button
      onClick={toggleLanguage}
      className="fixed top-6 right-24 z-50 px-5 py-4 bg-white dark:bg-gray-800 rounded-full shadow-xl hover:shadow-2xl hover:shadow-cyan-500/30 dark:hover:shadow-cyan-400/30 transition-all duration-300 hover:scale-110 border border-gray-200 dark:border-gray-700 flex items-center gap-2"
      aria-label="Toggle language"
    >
      <Languages className="w-5 h-5 text-gray-700 dark:text-cyan-400" />
      <span className="text-sm font-semibold text-gray-700 dark:text-cyan-400">
        {language === 'id' ? 'ID' : 'EN'}
      </span>
    </button>
  );
};

export default LanguageToggle;
