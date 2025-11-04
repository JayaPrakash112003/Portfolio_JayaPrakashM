import { Code, Database, Wrench, Globe } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function Skills() {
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

  const skillCategories = [
    {
      icon: Code,
      title: 'Backend Development',
      skills: ['Java', 'Spring Boot', 'Spring MVC', 'Hibernate', 'JDBC', 'REST APIs'],
      color: 'from-cyan-500 to-blue-500',
    },
    {
      icon: Globe,
      title: 'Frontend Development',
      skills: ['HTML', 'CSS', 'JavaScript', 'JSP', 'Responsive Design'],
      color: 'from-blue-500 to-violet-500',
    },
    {
      icon: Database,
      title: 'Database Management',
      skills: ['MySQL', 'Oracle SQL', 'Query Optimization', 'Database Design'],
      color: 'from-violet-500 to-fuchsia-500',
    },
    {
      icon: Wrench,
      title: 'Tools & Technologies',
      skills: ['Git', 'GitHub', 'Jira', 'Eclipse', 'IntelliJ IDEA', 'VS Code'],
      color: 'from-fuchsia-500 to-cyan-500',
    },
  ];

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center py-20 px-4"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div
          className={`transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">
            Technical Skills
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-12 rounded-full"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skillCategories.map((category, index) => (
              <div
                key={category.title}
                className={`transform transition-all duration-1000 delay-${index * 100}`}
                style={{
                  transitionDelay: `${index * 100}ms`,
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                }}
              >
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-500 h-full hover:shadow-xl hover:shadow-cyan-500/10 transform hover:scale-105">
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`p-3 rounded-lg bg-gradient-to-r ${category.color} bg-opacity-10`}
                    >
                      <category.icon className="text-cyan-400" size={24} />
                    </div>
                    <h3 className="text-xl font-semibold text-white">{category.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 bg-slate-700/50 text-slate-300 rounded-full text-sm hover:bg-cyan-500/20 hover:text-cyan-400 transition-all duration-300 border border-slate-600/50 hover:border-cyan-500/50"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
            <h3 className="text-xl font-semibold text-cyan-400 mb-4 text-center">
              Core Competencies
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {['Design Patterns', 'SOLID Principles', 'OAuth 2.0', 'JWT', 'Agile Methodology'].map(
                (competency) => (
                  <span
                    key={competency}
                    className="px-4 py-2 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 text-cyan-400 rounded-lg border border-cyan-500/30 hover:border-cyan-500 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20"
                  >
                    {competency}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
