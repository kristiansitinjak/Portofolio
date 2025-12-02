import { Sun, Moon } from 'lucide-react';

interface ThemeToggleProps {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

const ThemeToggle = ({ theme, toggleTheme }: ThemeToggleProps) => {
  return (
    <button
      onClick={toggleTheme}
      className="fixed top-6 right-6 z-50 p-4 bg-white dark:bg-gray-800 rounded-full shadow-xl hover:shadow-2xl hover:shadow-cyan-500/30 dark:hover:shadow-cyan-400/30 transition-all duration-300 hover:scale-110 border border-gray-200 dark:border-gray-700"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? (
        <Sun className="w-6 h-6 text-cyan-400 animate-spin-slow" />
      ) : (
        <Moon className="w-6 h-6 text-gray-700" />
      )}
    </button>
  );
};

export default ThemeToggle;
