import React, { useEffect, useState, useRef } from 'react';
import { skills } from '../data/mock';
import { Code2, Server, Database } from 'lucide-react';

const Skills = () => {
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

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Frontend':
        return <Code2 size={28} />;
      case 'Backend':
        return <Server size={28} />;
      case 'Database & Tools':
        return <Database size={28} />;
      default:
        return <Code2 size={28} />;
    }
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-20 md:py-32"
      style={{ backgroundColor: 'var(--bg-primary)' }}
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
              <span style={{ color: 'var(--accent-cyan)' }}>02.</span> Skills & Technologies
            </h2>
            <div
              className="h-1 w-20 rounded"
              style={{ backgroundColor: 'var(--accent-cyan)' }}
            />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {skills.map((skillGroup, groupIndex) => (
              <div
                key={skillGroup.id}
                className="rounded-lg p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-color)',
                  transitionDelay: `${groupIndex * 100}ms`
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--accent-cyan)';
                  e.currentTarget.style.boxShadow = '0 0 20px var(--shadow-hover)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-color)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div className="mb-4 flex items-center gap-3">
                  <div style={{ color: 'var(--accent-cyan)' }}>
                    {getCategoryIcon(skillGroup.category)}
                  </div>
                  <h3
                    className="text-xl font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {skillGroup.category}
                  </h3>
                </div>

                <div className="space-y-4">
                  {skillGroup.technologies.map((tech, techIndex) => (
                    <div key={techIndex}>
                      <div className="flex justify-between mb-2">
                        <span
                          className="text-sm font-medium"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {tech.name}
                        </span>
                        <span
                          className="text-sm font-mono"
                          style={{ color: 'var(--accent-cyan)' }}
                        >
                          {tech.level}%
                        </span>
                      </div>
                      <div
                        className="h-2 rounded-full overflow-hidden"
                        style={{ backgroundColor: 'var(--border-color)' }}
                      >
                        <div
                          className="h-full rounded-full transition-all duration-1000"
                          style={{
                            width: isVisible ? `${tech.level}%` : '0%',
                            backgroundColor: 'var(--accent-cyan)',
                            transitionDelay: `${(groupIndex * 100) + (techIndex * 50)}ms`
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
