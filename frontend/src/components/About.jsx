import React, { useEffect, useState, useRef } from 'react';
import { personalInfo, softSkills } from '../data/mock';
import { CheckCircle2 } from 'lucide-react';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 md:py-32"
      style={{ backgroundColor: 'var(--bg-secondary)' }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="mb-12">
            <h2
              className="text-3xl md:text-4xl font-bold mb-4"
              style={{ color: 'var(--text-primary)' }}
            >
              <span style={{ color: 'var(--accent-cyan)' }}>01.</span> About Me
            </h2>
            <div
              className="h-1 w-20 rounded"
              style={{ backgroundColor: 'var(--accent-cyan)' }}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Bio */}
            <div>
              <p
                className="text-lg leading-relaxed mb-6"
                style={{ color: 'var(--text-muted)' }}
              >
                {personalInfo.bio}
              </p>

              <div className="mb-6">
                <h3
                  className="text-xl font-semibold mb-4"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Soft Skills
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {softSkills.map((skill, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2"
                      style={{
                        transitionDelay: `${index * 100}ms`
                      }}
                    >
                      <CheckCircle2
                        size={20}
                        style={{ color: 'var(--accent-cyan)', flexShrink: 0 }}
                      />
                      <span style={{ color: 'var(--text-secondary)' }}>
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Image/Visual */}
            <div className="flex justify-center md:justify-end">
              <div className="relative group">
                <div
                  className="absolute inset-0 rounded-lg transition-all duration-300 group-hover:translate-x-2 group-hover:translate-y-2"
                  style={{
                    border: '2px solid var(--accent-cyan)',
                    zIndex: 0
                  }}
                />
                <div
                  className="relative rounded-lg overflow-hidden transition-all duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1"
                  style={{
                    width: '300px',
                    height: '350px',
                    backgroundColor: 'var(--bg-surface)',
                    border: '2px solid var(--border-color)'
                  }}
                >
                  <div className="w-full h-full flex items-center justify-center">
                    <div
                      className="text-center p-8"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <div className="mb-4">
                        <div
                          className="w-32 h-32 mx-auto rounded-full flex items-center justify-center text-5xl font-bold"
                          style={{
                            backgroundColor: 'var(--accent-cyan)',
                            color: 'var(--bg-primary)'
                          }}
                        >
                          {personalInfo.name.split(' ').map(n => n[0]).join('')}
                        </div>
                      </div>
                      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                        Professional Developer
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
