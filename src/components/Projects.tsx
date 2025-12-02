import { useEffect, useState } from 'react';

interface ProjectsProps {
  language: 'id' | 'en';
}

const Projects = ({ language }: ProjectsProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.2 }
    );

    const element = document.getElementById('projects');
    if (element) observer.observe(element);

    return () => element && observer.unobserve(element);
  }, []);

  const content = {
    id: {
      title: 'Proyek Saya',
      projects: [
        {
          title: 'Final-Project-1-Nauli-Farma',
          description:
            'Sistem manajemen apotek yang dibangun menggunakan React dan Next.js.',
          link: 'https://github.com/kristiansitinjak/Final-Project-1-Nauli-Farma',
          image: '/public/projects/img1.jpg'
        },
        {
          title: 'Website Himpunan Mahasiswa Teknologi Informasi',
          description:
            'Website resmi organisasi HIMATIF yang dibangun menggunakan Next.js.',
          link: 'https://github.com/AdrianoRafaelo/Himatif.git',
          image: '/public/projects/img2.jpg'
        },
        {
          title: 'Luminous Mobile Accessories',
          description:
            'Aplikasi mobile e-commerce sederhana untuk penjualan aksesoris.',
          link: 'https://github.com/kristiansitinjak/Mobile-accessories_shop-Luminous',
          image: '/public/projects/img3.jpg'
        }
      ]
    },

    en: {
      title: 'My Projects',
      projects: [
        {
          title: 'Portfolio Website',
          description: 'A responsive personal portfolio built with React.',
          link: '#',
          image: '/projects/img1.jpg'
        },
        {
          title: 'Event Management System',
          description: 'Web app for managing events and user participation.',
          link: '#',
          image: '/projects/img2.jpg'
        },
        {
          title: 'Mobile Attendance App',
          description: 'A mobile app for attendance tracking.',
          link: '#',
          image: '/projects/img3.jpg'
        }
      ]
    }
  };

  return (
    <section id="projects" className="min-h-screen py-20 px-6 relative overflow-hidden">

      <div
        className={`max-w-6xl mx-auto relative z-10 transition-all duration-1000
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
      `}
      >
        <h2 className="text-5xl font-bold mb-16 text-center 
            bg-gradient-to-r from-gray-900 to-gray-700 
            dark:from-cyan-300 dark:to-blue-400 
            bg-clip-text text-transparent"
        >
          {content[language].title}
        </h2>

        {/* GRID YANG RATA & TERKONTROL */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 place-items-center">
          {content[language].projects.map((project, index) => (
            <a
              key={index}
              href={project.link}
              target="_blank"
              className="w-full max-w-sm 
                h-[360px]                     /* 🟦 CARD DEFAULT SIZE */
                rounded-3xl overflow-hidden group
                transition-transform duration-500 hover:scale-[1.03]
                shadow-xl shadow-black/30 bg-[#0f1621]
                flex flex-col"
            >
              {/* IMAGE */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-40 object-cover"
              />

              {/* CARD TEXT */}
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-lg font-semibold text-white mb-2">
                  {project.title}
                </h3>

                <p className="text-sm text-gray-300 leading-relaxed flex-grow">
                  {project.description}
                </p>
              </div>

              {/* HOVER OVERLAY */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all"></div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
