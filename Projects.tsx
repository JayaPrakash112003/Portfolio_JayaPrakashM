import { ExternalLink, Shield, Zap, Database } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function Projects() {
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

  const features = [
    {
      icon: Shield,
      text: 'Secure authentication and authorization system',
    },
    {
      icon: Database,
      text: 'Optimized database queries for faster performance',
    },
    {
      icon: Zap,
      text: 'Multi-threading and efficient exception handling',
    },
  ];

  const technologies = [
    'Java',
    'Spring Boot',
    'JSP',
    'MySQL',
    'HTML',
    'CSS',
    'JavaScript',
  ];

  return (
    <section
      id="projects"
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
            Featured Project
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-12 rounded-full"></div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-xl hover:shadow-cyan-500/10">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-3xl font-bold text-white mb-2">
                  Medical Insurance Management System
                </h3>
                <p className="text-slate-400">Full Stack Web Application</p>
              </div>
              <ExternalLink className="text-cyan-400 flex-shrink-0" size={24} />
            </div>

            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              Developed a comprehensive web-based system to manage insurance policies and customer
              data. The application streamlines policy management, customer registration, and claim
              processing with a focus on security and performance.
            </p>

            <div className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 group"
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateX(0)' : 'translateX(-20px)',
                    transition: `all 0.5s ease-out ${index * 100}ms`,
                  }}
                >
                  <div className="p-2 bg-cyan-500/10 rounded-lg group-hover:bg-cyan-500/20 transition-colors duration-300">
                    <feature.icon className="text-cyan-400" size={20} />
                  </div>
                  <p className="text-slate-300 leading-relaxed mt-1 group-hover:text-white transition-colors duration-300">
                    {feature.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-700 pt-6">
              <h4 className="text-cyan-400 font-semibold mb-3">Technologies Used</h4>
              <div className="flex flex-wrap gap-2">
                {technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 bg-slate-700/50 text-slate-300 rounded-lg text-sm hover:bg-cyan-500/20 hover:text-cyan-400 transition-all duration-300 border border-slate-600/50 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 bg-slate-900/50 rounded-lg p-4 border border-slate-700/50">
              <h4 className="text-white font-semibold mb-2">Key Achievements</h4>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 mt-1">▸</span>
                  <span>Enhanced performance through optimized database interactions</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 mt-1">▸</span>
                  <span>Implemented secure authentication and data validation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 mt-1">▸</span>
                  <span>Reduced response time by 20% through query optimization</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
