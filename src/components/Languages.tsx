import { useEffect, useState } from "react";

interface LanguagesProps {
  language: "id" | "en";
}

const Languages = ({ language }: LanguagesProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.1 }
    );

    const element = document.getElementById("languages");
    if (element) observer.observe(element);

    return () => element && observer.unobserve(element);
  }, []);

  const content = {
    id: { title: "Teknologi & Tools" },
    en: { title: "Technology & Tools" },
  };

  const techIcons: Record<string, string> = {
    React: "/icons/React.png",
    JavaScript: "/icons/JavaScript.png",
    "Node.js": "/icons/Node.js.png",
    Python: "/icons/Python.png",
    HTML5: "/icons/HTML5.png",
    CSS3: "/icons/CSS3.png",
    Tailwind: "/icons/Tailwind.png",
    "Next.js": "/icons/Next.js.png",
    "React Native": "/icons/React Native.png",
    Flutter: "/icons/Flutter.png",
    MongoDB: "/icons/MongoDB.png",
    PostgreSQL: "/icons/PostgreSQL.png",
    Git: "/icons/Git.png",
    Figma: "/icons/Figma.png",
    Firebase: "/icons/Firebase.png",
  };

  const technologies = Object.keys(techIcons);
  const duplicatedList = [...technologies, ...technologies];

  return (
    <section
      id="languages"
      className="
        min-h-[60vh] 
        pt-28 pb-16 px-4 
        relative overflow-hidden 
        scroll-mt-24
        dark:bg-gray-900/20
      "
    >
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-br from-cyan-500/10 to-transparent dark:from-cyan-400/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-gradient-to-tl from-blue-500/10 to-transparent dark:from-blue-400/10 rounded-full blur-3xl"></div>

      <div
        className={`
          max-w-5xl mx-auto relative z-10 
          transition-all duration-1000
          ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
        `}
      >
        {/* TITLE */}
        <h2
          className="
            text-4xl font-bold mb-12 text-center 
            bg-gradient-to-r from-gray-900 to-gray-700 
            dark:from-cyan-300 dark:to-blue-400 
            bg-clip-text text-transparent
          "
        >
          {content[language].title}
        </h2>

        {/* SCROLLING ICONS */}
        <div className="overflow-hidden w-full">
          <div
            className="
              flex gap-4 w-max 
              animate-scroll-x 
              hover:[animation-play-state:paused]
            "
          >
            {duplicatedList.map((tech, index) => (
              <div
                key={index}
                className="
                  min-w-[130px] max-w-[130px] h-[130px]
                  group relative overflow-hidden rounded-2xl 
                  border border-gray-300 dark:border-cyan-900/40
                  bg-white/50 dark:bg-gray-800/30 backdrop-blur-sm 
                  p-5 transition-all duration-500
                  hover:border-cyan-500 dark:hover:border-cyan-400 
                  hover:shadow-lg hover:shadow-cyan-500/20 dark:hover:shadow-cyan-400/20 
                  cursor-pointer
                "
              >
                <div className="relative flex flex-col items-center justify-center gap-2">
                  <img
                    src={techIcons[tech]}
                    alt={tech}
                    className="w-10 h-10 object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                  <span
                    className="
                      text-base font-semibold text-gray-800 dark:text-gray-200 
                      text-center group-hover:text-cyan-600 dark:group-hover:text-cyan-300
                      transition-colors
                    "
                  >
                    {tech}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SCROLLING ANIMATION */}
        <style>
          {`
            @keyframes scroll-x {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .animate-scroll-x {
              animation: scroll-x 25s linear infinite;
            }
          `}
        </style>
      </div>
    </section>
  );
};

export default Languages;
