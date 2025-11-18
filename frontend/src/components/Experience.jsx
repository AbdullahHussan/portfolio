import React, { useEffect, useState, useRef } from 'react';
import { experience } from '../data/mock';
import { Briefcase, GraduationCap } from 'lucide-react';

const Experience = () => {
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
      id="experience"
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
              <span style={{ color: 'var(--accent-cyan)' }}>04.</span> Experience & Education
            </h2>
            <div
              className="h-1 w-20 rounded"
              style={{ backgroundColor: 'var(--accent-cyan)' }}
            />
          </div>

          <div className="space-y-6">
            {experience.map((item, index) => (
              <div
                key={item.id}
                className="rounded-lg p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-color)',
                  transitionDelay: `${index * 100}ms`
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
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div
                    className="p-3 rounded-lg"
                    style={{
                      backgroundColor: 'var(--bg-primary)',
                      color: 'var(--accent-cyan)',
                      border: '1px solid var(--border-color)'
                    }}
                  >
                    {item.type === 'education' ? (
                      <GraduationCap size={24} />
                    ) : (
                      <Briefcase size={24} />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <h3
                        className="text-xl font-bold"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {item.title}
                      </h3>
                      <span
                        className="text-sm font-mono px-3 py-1 rounded-full"
                        style={{
                          backgroundColor: 'var(--bg-primary)',
                          color: 'var(--accent-cyan)',
                          border: '1px solid var(--border-color)'
                        }}
                      >
                        {item.period}
                      </span>
                    </div>
                    <div className="mb-3">
                      <p
                        className="text-md font-medium"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {item.organization}
                      </p>
                      <p
                        className="text-sm"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {item.location}
                      </p>
                    </div>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
