import { useEffect, useState } from "react";

interface SkillsProps {
  language: "id" | "en";
}

const Skills = ({ language }: SkillsProps) => {
  const [isVisible, setIsVisible] = useState(false);

  /* ===== ANIMATION TRIGGER ===== */
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.1 }
    );

    const el = document.getElementById("skills");
    if (el) observer.observe(el);
    return () => el && observer.unobserve(el);
  }, []);

  /* ===== CONTENT DATA ===== */
  const content = {
    id: {
      title: "Pengalaman Saya",
      skills: [
        {
          icon: "/experience/1.png",
          title: "Mahasiswa Institut Teknologi Del",
          items: [
            "Saya adalah mahasiswa aktif di Institut Teknologi Del, jurusan Teknik Informatika. Saya memiliki ketertarikan dalam teknologi, pemrograman, dan pengembangan perangkat lunak, serta terus meningkatkan kemampuan melalui proyek dan pembelajaran mandiri."
          ],
        },
        {
          icon: "/experience/2.png",
          title: "Wakil Ketua Sarana & Sosial HIMATIF",
          items: [
            "Sebagai Wakil Ketua Sarana dan Sosial di HIMATIF, saya berperan dalam mengelola kegiatan sosial, pengembangan fasilitas, serta mendukung kebutuhan anggota. Saya juga berkontribusi dalam merancang program yang memperkuat komunitas mahasiswa."
          ],
        },
        {
          icon: "/experience/3.png",
          title: "Mobile Development",
          items: [
            "Saya memiliki pengalaman dalam pengembangan aplikasi mobile menggunakan React Native dan Flutter. Beberapa aplikasi telah saya rilis pada perangkat Android, termasuk aplikasi Luminous."
          ],
        },
        {
          icon: "/experience/2.png",
          title: "Web Development",
          items: [
            "Saya memiliki pengalaman dalam pengembangan website menggunakan React, TypeScript, dan Next.js. Saya turut mengembangkan website untuk Himpunan Mahasiswa Teknologi Informasi."
          ],
        },
        {
          icon: "/experience/4.png",
          title: "Web Development (Professional Project)",
          items: [
            "Saya telah mengerjakan proyek website profesional, termasuk sistem manajemen untuk Apotek Nauli Farma menggunakan React, Next.js, dan teknologi modern lainnya."
          ],
        },
      ],
    },

    /* ======================= ENGLISH VERSION ======================= */
    en: {
      title: "My Experience",
      skills: [
        {
          icon: "/experience/1.png",
          title: "Student at Del Institute of Technology",
          items: [
            "I am an active student at the Del Institute of Technology majoring in Informatics Engineering. I have a strong passion for technology, programming, and software development, continuously improving my skills through projects and self-learning."
          ],
        },
        {
          icon: "/experience/2.png",
          title: "Vice Head of Facilities & Social Affairs — HIMATIF",
          items: [
            "As the Vice Head of Facilities and Social Affairs in HIMATIF, I help manage social programs, facility development, and support student activity needs. I contribute to planning initiatives that strengthen our student community."
          ],
        },
        {
          icon: "/experience/3.png",
          title: "Mobile Development",
          items: [
            "I have experience developing mobile applications using React Native and Flutter. Some of the apps I built have been published for Android devices, including an app called Luminous."
          ],
        },
        {
          icon: "/experience/2.png",
          title: "Web Development",
          items: [
            "I have experience developing websites using React, TypeScript, and Next.js. I have helped build the official website for the Informatics Student Association."
          ],
        },
        {
          icon: "/experience/4.png",
          title: "Web Development (Professional Project)",
          items: [
            "I developed a professional web-based management system for Nauli Farma Pharmacy, using modern technologies such as React and Next.js."
          ],
        },
      ],
    },
  };

  const data = content[language].skills;

  return (
    <section
      id="skills"
      className="min-h-screen py-20 px-6 relative overflow-hidden"
    >
      <div
        className={`max-w-5xl mx-auto relative z-10 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        {/* Title */}
        <h2 className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-gray-900 to-gray-700 
                       dark:from-cyan-300 dark:to-blue-400 bg-clip-text text-transparent">
          {content[language].title}
        </h2>

        {/* TIMELINE WRAPPER */}
        <div className="relative mx-auto">

          {/* Vertical Line Center */}
          <div className="hidden md:block absolute left-1/2 top-0 -translate-x-1/2 w-[3px] h-full 
                          bg-gray-300 dark:bg-gray-700 rounded-full opacity-70" />

          {data.map((item, i) => {
            const isLeft = i % 2 === 0;

            return (
              <div key={i} className="relative w-full flex items-center my-14">
                
                {/* Connector */}
                <div
                  className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-10 h-[3px] 
                              bg-gray-300 dark:bg-gray-700 opacity-70 rounded-full 
                              ${isLeft ? "left-1/2" : "right-1/2"}`}
                />

                {/* Center Node */}
                <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 
                                w-7 h-7 rounded-full bg-cyan-400 dark:bg-cyan-500 
                                border-[5px] border-white/50 dark:border-gray-900/40 shadow-md" />

                {/* CARD */}
                <div
                  className={`
                    w-full sm:w-[90%] md:w-[45%] p-8 rounded-3xl
                    shadow-xl backdrop-blur-xl
                    bg-white/85 dark:bg-gray-800/60
                    border border-gray-200/40 dark:border-gray-700/40
                    transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl
                    ${isLeft ? "md:mr-auto md:ml-12" : "md:ml-auto md:mr-12"}
                  `}
                >
                  {/* ICON + TITLE */}
                  <div className="flex items-center gap-5 mb-6">

                    {/* ICON — Soft Stroke, Auto Contrast */}
                    <div
                      className="
                        w-20 h-20 min-w-20 min-h-20 rounded-full overflow-hidden 
                        flex items-center justify-center
                        border-[3px] border-gray-700/20 dark:border-white/20 
                        shadow-lg bg-gray-100/40 dark:bg-gray-700/30 backdrop-blur-sm
                      "
                    >
                      <img
                        src={item.icon}
                        alt={item.title}
                        className="w-full h-full object-cover rounded-full"
                      />
                    </div>

                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {item.title}
                    </h3>
                  </div>

                  {/* LIST */}
                  <div className="flex flex-col gap-2">
                    {item.items.map((skill, idx) => (
                      <p
                        key={idx}
                        className="text-gray-700 dark:text-gray-300 text-base font-medium"
                      >
                        • {skill}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
