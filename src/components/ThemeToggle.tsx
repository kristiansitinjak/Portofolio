import { Sun, Moon } from 'lucide-react';

interface ThemeToggleProps {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

const ThemeToggle = ({ theme, toggleTheme }: ThemeToggleProps) => {
  return (
    <button
      onClick={toggleTheme}
      className="fixed top-6 right-6 z-50
                 p-2 rounded-full
                 bg-gray-900/40 dark:bg-gray-800/40
                 backdrop-blur-md
                 border border-white/10
                 hover:bg-gray-900/60 dark:hover:bg-gray-700/60
                 transition-all duration-200
                 flex items-center justify-center"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? (
        <Sun className="w-4 h-4 text-yellow-300" />
      ) : (
        <Moon className="w-4 h-4 text-blue-300" />
      )}
    </button>
  );
};

export default ThemeToggle;
