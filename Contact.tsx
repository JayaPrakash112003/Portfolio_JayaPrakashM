import { Mail, Phone, MapPin, Github, Linkedin } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function Contact() {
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

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'jayaprakash7658@gmail.com',
      href: 'mailto:jayaprakash7658@gmail.com',
      color: 'from-cyan-500 to-blue-500',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 9585854806',
      href: 'tel:+919585854806',
      color: 'from-blue-500 to-violet-500',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Chennai, India',
      href: null,
      color: 'from-violet-500 to-fuchsia-500',
    },
  ];

  const socialLinks = [
    {
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com/JayaPrakash112003',
      color: 'hover:text-slate-300',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/m-jayaprakash',
      color: 'hover:text-blue-400',
    },
  ];

  return (
    <section
      id="contact"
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
            Get In Touch
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-slate-300 text-center mb-12 max-w-2xl mx-auto">
            I'm always open to discussing new projects, opportunities, or collaborations.
            Feel free to reach out!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {contactInfo.map((item, index) => (
              <div
                key={item.label}
                className="transform transition-all duration-1000"
                style={{
                  transitionDelay: `${index * 100}ms`,
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                }}
              >
                {item.href ? (
                  <a
                    href={item.href}
                    className="block bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-xl hover:shadow-cyan-500/10 transform hover:scale-105 h-full"
                  >
                    <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${item.color} bg-opacity-10 mb-4`}>
                      <item.icon className="text-cyan-400" size={24} />
                    </div>
                    <h3 className="text-white font-semibold mb-2">{item.label}</h3>
                    <p className="text-slate-300 text-sm break-words">{item.value}</p>
                  </a>
                ) : (
                  <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-500 h-full">
                    <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${item.color} bg-opacity-10 mb-4`}>
                      <item.icon className="text-cyan-400" size={24} />
                    </div>
                    <h3 className="text-white font-semibold mb-2">{item.label}</h3>
                    <p className="text-slate-300 text-sm">{item.value}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700/50 text-center">
            <h3 className="text-xl font-semibold text-white mb-6">Connect With Me</h3>
            <div className="flex justify-center gap-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-2 px-6 py-3 bg-slate-700/50 text-slate-300 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg ${social.color} border border-slate-600/50 hover:border-cyan-500/50`}
                >
                  <social.icon size={20} />
                  <span className="font-medium">{social.label}</span>
                </a>
              ))}
            </div>
          </div>

          <footer className="mt-16 pt-8 border-t border-slate-700/50 text-center">
            <p className="text-slate-400">
              © 2025 Jaya Prakash M. All Rights Reserved.
            </p>
          </footer>
        </div>
      </div>
    </section>
  );
}
