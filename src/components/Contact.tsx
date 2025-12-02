import { Mail, Send } from 'lucide-react';
import { useEffect, useState } from 'react';

interface ContactProps {
  language: 'id' | 'en';
}

const Contact = ({ language }: ContactProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.1 }
    );

    const element = document.getElementById('contact');
    if (element) observer.observe(element);

    return () => element && observer.unobserve(element);
  }, []);

  const content = {
    id: {
      title: "Mari Bekerja Sama",
      subtitle: "Anda Punya Ide menarik? Mari kita wujudkan bersama!",
      namePlaceholder: "Nama Anda",
      emailPlaceholder: "Email Anda",
      messagePlaceholder: "Ceritakan tentang project Anda...",
      button: "Kirim Pesan",
      footer: "© 2024 Aan Kristian Sitinjak. All rights reserved."
    },
    en: {
      title: "Let's Work Together",
      subtitle: "Have an interesting project? Let's make it happen together!",
      namePlaceholder: "Your Name",
      emailPlaceholder: "Your Email",
      messagePlaceholder: "Tell me about your project...",
      button: "Send Message",
      footer: "© 2024 Aan Kristian Sitinjak. All rights reserved."
    }
  };

  return (
    <section 
      id="contact" 
      className="min-h-screen py-14 px-6 relative overflow-hidden"
      // 🔧 FIX: py-20 → py-14 (section naik & rapat dengan Languages)
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-cyan-400/20 to-transparent dark:from-cyan-300/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-blue-400/20 to-transparent dark:from-blue-300/20 rounded-full blur-3xl"></div>

      <div
        className={`max-w-4xl mx-auto relative z-10 transition-all duration-1000 transform ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        {/* HEADER */}
        <div className="text-center mb-12">
          <div className="inline-block p-4 bg-gradient-to-br from-cyan-400 to-blue-500 dark:from-cyan-300 dark:to-blue-400 rounded-full mb-6 shadow-xl">
            <Mail className="w-12 h-12 text-white" />
          </div>

          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-gray-700 dark:from-cyan-300 dark:to-blue-400 bg-clip-text text-transparent">
            {content[language].title}
          </h2>

          <p className="text-xl text-gray-600 dark:text-gray-400">
            {content[language].subtitle}
          </p>
        </div>

        {/* FORM */}
        <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-gray-200 dark:border-gray-700">
          <form
            className="space-y-6"
            action="https://formsubmit.co/kristiansitinjak270@gmail.com"
            method="POST"
          >
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_subject" value="Pesan Baru dari Portfolio!" />

            <input
              type="text"
              name="name"
              placeholder={content[language].namePlaceholder}
              className="w-full px-6 py-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 dark:focus:ring-cyan-400 text-gray-900 dark:text-white"
              required
            />

            <input
              type="email"
              name="email"
              placeholder={content[language].emailPlaceholder}
              className="w-full px-6 py-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 dark:focus:ring-cyan-400 text-gray-900 dark:text-white"
              required
            />

            <textarea
              name="message"
              rows={6}
              placeholder={content[language].messagePlaceholder}
              className="w-full px-6 py-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 dark:focus:ring-cyan-400 text-gray-900 dark:text-white resize-none"
              required
            ></textarea>

            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-500 dark:from-cyan-400 dark:to-blue-400 text-white font-semibold rounded-xl shadow-lg hover:shadow-cyan-500/50 dark:hover:shadow-cyan-400/50 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" />
              {content[language].button}
            </button>
          </form>
        </div>

        <footer className="mt-16 text-center text-gray-600 dark:text-gray-400 text-sm">
          {content[language].footer}
        </footer>
      </div>
    </section>
  );
};

export default Contact;
