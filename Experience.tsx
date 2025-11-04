import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function Experience() {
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

  const achievements = [
    'Developed and deployed enterprise web applications using Java, Spring Boot, and Spring MVC',
    'Designed and implemented RESTful APIs with OAuth 2.0 and JWT for secure data access',
    'Improved SQL query performance, reducing API response time by 20%',
    'Created dynamic web pages using HTML, CSS, and JavaScript',
    'Collaborated in Agile teams using Jira and GitHub for version control',
  ];

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center py-20 px-4"
    >
      <div className="max-w-4xl mx-auto w-full">
        <div
          className={`transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">
            Professional Experience
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-12 rounded-full"></div>

          <div className="relative">
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 to-blue-500 transform md:-translate-x-1/2"></div>

            <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-xl hover:shadow-cyan-500/10 ml-6 md:ml-0">
              <div className="absolute left-0 md:left-1/2 top-8 w-4 h-4 bg-cyan-500 rounded-full border-4 border-slate-900 transform -translate-x-[1.4rem] md:-translate-x-1/2 animate-pulse"></div>

              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1">Java Developer</h3>
                  <div className="flex items-center gap-2 text-cyan-400 font-semibold mb-2">
                    <Briefcase size={18} />
                    <span>Kurinji Infotech (Software Engineer)</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 mb-6 text-slate-300">
                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  <span>June 2025 – Present</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={16} />
                  <span>Chennai, India</span>
                </div>
              </div>

              <div className="space-y-3">
                {achievements.map((achievement, index) => (
                  <div
                    key={index}
                    className="flex gap-3 items-start group"
                    style={{
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible ? 'translateX(0)' : 'translateX(-20px)',
                      transition: `all 0.5s ease-out ${index * 100}ms`,
                    }}
                  >
                    <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0 group-hover:scale-150 transition-transform duration-300"></div>
                    <p className="text-slate-300 leading-relaxed group-hover:text-white transition-colors duration-300">
                      {achievement}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50 ml-6 md:ml-0">
              <h3 className="text-xl font-semibold text-cyan-400 mb-4">Education</h3>
              <div className="space-y-2">
                <p className="text-white font-semibold text-lg">
                  Bachelor of Engineering (Electronics)
                </p>
                <p className="text-slate-300">Panimalar Engineering College, Chennai</p>
                <div className="flex flex-wrap gap-4 text-slate-300">
                  <span>CGPA: 8.5 / 10</span>
                  <span>•</span>
                  <span>Completed: 2024</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
