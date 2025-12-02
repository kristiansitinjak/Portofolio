import { useEffect, useState } from "react";

interface AboutProps {
  language: "id" | "en";
}

const About = ({ language }: AboutProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.1 }
    );

    const element = document.getElementById("about");
    if (element) observer.observe(element);
    return () => element && observer.unobserve(element);
  }, []);

  const content = {
    id: {
      title: "Tentang Saya",
      description:
        "Saya adalah seorang Web Developer dan UI Designer yang passionate dalam menciptakan pengalaman digital yang menarik dan fungsional...",
      passion: "Keahlian",
      passionText:
        "Saya memiliki keahlian dalam mengembangkan aplikasi web full-stack...",
      goal: "Tujuan",
      goalText:
        "Tujuan saya adalah terus berkembang sebagai developer dan designer..."
    },

    en: {
      title: "About Me",
      description:
        "I am a passionate Web Developer and UI Designer who creates engaging digital experiences...",
      passion: "Expertise",
      passionText:
        "I specialize in full-stack development using technologies like React, TypeScript, and Node.js...",
      goal: "Goal",
      goalText:
        "My goal is to keep improving while contributing to meaningful digital projects."
    }
  };

  return (
    <section
      id="about"
      className="min-h-[70vh] py-16 px-4 md:px-8 relative overflow-hidden"
    >
      {/* Background blur */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-bl from-cyan-400/20 to-transparent dark:from-cyan-300/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-blue-400/20 to-transparent dark:from-blue-300/20 rounded-full blur-3xl"></div>

      <div
        className={`max-w-6xl mx-auto relative z-10 transition-all duration-1000 transform ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-bold mb-8 text-center bg-gradient-to-r from-gray-900 to-gray-700 dark:from-cyan-300 dark:to-blue-400 bg-clip-text text-transparent">
          {content[language].title}
        </h2>

        {/* Main Card */}
        <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-3xl p-6 md:p-10 shadow-xl border border-gray-200 dark:border-gray-700">
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
            {content[language].description}
          </p>

          {/* Two Columns Slim Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {/* Passion */}
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-gray-900/50 dark:to-gray-800/50 p-5 rounded-2xl border border-cyan-200 dark:border-cyan-800">
              <h3 className="text-xl font-semibold mb-2 text-cyan-600 dark:text-cyan-400">
                {content[language].passion}
              </h3>
              <p className="text-gray-700 dark:text-gray-300 text-sm md:text-base">
                {content[language].passionText}
              </p>
            </div>

            {/* Goal */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-900/50 dark:to-gray-800/50 p-5 rounded-2xl border border-blue-200 dark:border-blue-800">
              <h3 className="text-xl font-semibold mb-2 text-blue-600 dark:text-blue-400">
                {content[language].goal}
              </h3>
              <p className="text-gray-700 dark:text-gray-300 text-sm md:text-base">
                {content[language].goalText}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
