import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div
          className={`transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 animate-fade-in">
            Jaya Prakash M
          </h1>
          <div className="h-1 w-32 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-2xl md:text-3xl text-cyan-400 mb-8 font-semibold">
            Java Full Stack Developer
          </p>
          <p className="text-lg text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            Building scalable web applications with Java, Spring Boot, and modern technologies
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <a
              href="https://github.com/JayaPrakash112003"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/20"
            >
              <Github size={20} />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/m-jayaprakash"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/20"
            >
              <Linkedin size={20} />
              <span>LinkedIn</span>
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-slate-300">
            <div className="flex items-center gap-2 hover:text-cyan-400 transition-colors duration-300">
              <MapPin size={18} />
              <span>Chennai, India</span>
            </div>
            <div className="flex items-center gap-2 hover:text-cyan-400 transition-colors duration-300">
              <Mail size={18} />
              <span>jayaprakash7658@gmail.com</span>
            </div>
            <div className="flex items-center gap-2 hover:text-cyan-400 transition-colors duration-300">
              <Phone size={18} />
              <span>+91 9585854806</span>
            </div>
          </div>
        </div>

        <div className="mt-16 animate-bounce">
          <div className="w-6 h-10 border-2 border-slate-400 rounded-full mx-auto flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-cyan-400 rounded-full animate-scroll"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
