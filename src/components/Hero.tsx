import {
  Code,
  Mic,
  PenLine,
  Instagram,
  Linkedin,
  MessageCircle,
  Download,
  Globe,
  Layout,
  Monitor,
  Languages,
  Sun,
  Moon,
} from "lucide-react";

interface HeroProps {
  language: "id" | "en";
  toggleLanguage: () => void;
  theme: "dark" | "light";
  toggleTheme: () => void;
}

const Hero = ({ language, toggleLanguage, theme, toggleTheme }: HeroProps) => {
  const content = {
    id: {
      greeting: "Halo, nama saya",
      subtitle: "Saya seorang Creative Developer berbasis di Indonesia.",
    },
    en: {
      greeting: "Hello, my name is",
      subtitle: "I am a Creative Developer currently based in Indonesia.",
    },
  };

  return (
    <section className="relative min-h-screen flex flex-col md:flex-row items-center justify-between px-6 md:px-20 lg:px-32 gap-12">

      {/* === LANGUAGE & THEME TOGGLE === */}
      <div className="absolute top-6 right-6 flex items-center gap-3">

        {/* Language Button */}
        <button
          onClick={toggleLanguage}
          className="p-2 rounded-full bg-gray-900/40 dark:bg-gray-800/40
                     backdrop-blur-md border border-white/10
                     hover:bg-gray-900/60 dark:hover:bg-gray-700/60
                     transition-all duration-200 flex items-center justify-center"
          aria-label="Toggle language"
        >
          <Languages className="w-4 h-4 text-white/80" />
        </button>

        {/* Theme Button */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full bg-gray-900/40 dark:bg-gray-800/40
                     backdrop-blur-md border border-white/10
                     hover:bg-gray-900/60 dark:hover:bg-gray-700/60
                     transition-all duration-200 flex items-center justify-center"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? (
            <Sun className="w-4 h-4 text-yellow-300" />
          ) : (
            <Moon className="w-4 h-4 text-blue-300" />
          )}
        </button>

      </div>

      {/* LEFT SIDE TEXT */}
      <div className="flex-1 text-left">
        <h2 className="text-2xl md:text-3xl font-light text-gray-500 dark:text-gray-300 mb-2">
          {content[language].greeting}
        </h2>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white leading-tight">
          Aan Kristian <br /> Sitinjak
        </h1>

        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mt-6">
          {content[language].subtitle}
        </p>

        {/* BADGES */}
        <div className="flex flex-wrap gap-4 mt-8">

          <div className="flex items-center gap-2 px-5 py-2 bg-gray-100 dark:bg-gray-800 rounded-full shadow-sm">
            <Globe className="w-5 h-5 text-purple-500" />
            <span className="text-gray-700 dark:text-gray-200 font-medium">
              Web Developer
            </span>
          </div>

          <div className="flex items-center gap-2 px-5 py-2 bg-gray-100 dark:bg-gray-800 rounded-full shadow-sm">
            <Layout className="w-5 h-5 text-purple-500" />
            <span className="text-gray-700 dark:text-gray-200 font-medium">
              UI/UX Designer
            </span>
          </div>

          <div className="flex items-center gap-2 px-5 py-2 bg-gray-100 dark:bg-gray-800 rounded-full shadow-sm">
            <Monitor className="w-5 h-5 text-purple-500" />
            <span className="text-gray-700 dark:text-gray-200 font-medium">
              Frontend Developer
            </span>
          </div>

        </div>

        {/* SOCIAL ICONS */}
        <div className="flex gap-6 mt-10">
          <a
            href="https://www.instagram.com/aanstjk/"
            target="_blank"
            className="p-4 bg-white dark:bg-gray-800 rounded-full shadow hover:scale-110 transition"
          >
            <Instagram className="w-6 h-6 text-gray-700 dark:text-gray-200" />
          </a>

          <a
            href="https://www.linkedin.com/in/aan-kristian-sitinjak-909ba62ab/"
            target="_blank"
            className="p-4 bg-white dark:bg-gray-800 rounded-full shadow hover:scale-110 transition"
          >
            <Linkedin className="w-6 h-6 text-gray-700 dark:text-gray-200" />
          </a>

          <a
            href="https://wa.me/085373346395"
            target="_blank"
            className="p-4 bg-white dark:bg-gray-800 rounded-full shadow hover:scale-110 transition"
          >
            <MessageCircle className="w-6 h-6 text-gray-700 dark:text-gray-200" />
          </a>

          <a
            href="https://drive.google.com/file/d/1axXeH311kpyj2misXKpiDZd5qax5K5wq/view?usp=drive_link"
            download
            className="p-4 bg-purple-600 rounded-full shadow hover:scale-110 transition"
          >
            <Download className="w-6 h-6 text-white" />
          </a>
        </div>
      </div>

      {/* RIGHT SIDE PHOTO */}
      <div className="flex-1 flex justify-center md:justify-end">
        <div
          className="w-72 h-72 md:w-96 md:h-96 rounded-3xl overflow-hidden 
          shadow-[0_40px_40px_rgba(0,0,0,0.35)] 
          dark:shadow-[0_20px_40px_rgba(0,0,0,0.55)] 
          transition-all duration-500"
        >
          <img
            src="/foto.jpg"
            alt="Foto Profil"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
