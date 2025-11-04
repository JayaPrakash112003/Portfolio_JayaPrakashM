import { Download, FileText } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'JayaPrakash_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center py-20 px-4"
    >
      <div className="max-w-4xl mx-auto">
        <div
          className={`transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">
            About Me
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-12 rounded-full"></div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-xl hover:shadow-cyan-500/10">
            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              I'm a results-driven Java Full Stack Developer with 1 year of experience designing,
              developing, and maintaining scalable web applications using Java, Spring Boot, JSP,
              and MySQL. I'm skilled in both front-end and back-end development and passionate about
              delivering clean, efficient, and secure solutions using RESTful APIs, OOP concepts,
              and Agile practices.
            </p>

            <div className="border-t border-slate-700 my-6"></div>

            <h3 className="text-2xl font-semibold text-cyan-400 mb-4">Technical Expertise</h3>
            <p className="text-slate-300 text-lg leading-relaxed">
              I am proficient in Java Full Stack Development using Spring Boot, Spring MVC,
              Hibernate, and JDBC. My skill set includes front-end technologies such as HTML, CSS,
              and JavaScript, and database management with MySQL and Oracle SQL. I have a solid
              understanding of REST APIs, design patterns, and SOLID principles, with hands-on
              experience using Git, GitHub, Jira, Eclipse, IntelliJ IDEA, and Visual Studio Code.
            </p>

            <div className="mt-8 flex justify-center">
              <button
                onClick={handleDownloadResume}
                className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/50"
              >
                <FileText size={20} />
                <span>View Resume</span>
                <Download size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
