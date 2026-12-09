import { useRef } from 'react';
import { Section } from '../../../../components/shared/PageKit/PageKit';
import { useSectionReveal } from '../../../../hooks/useSectionReveal';
import { WHY_WORK_HERE } from '../../data/careersData';
import './WhyWorkHere.css';

export function WhyWorkHere() {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <div ref={sectionRef} className="tanvox-careers-why-work-here">
      <Section eyebrow="Why Tanvox" title="Why work here">
        <div className="tanvox-pg-grid">
          {WHY_WORK_HERE.map((w) => (
            <div key={w.title} className="tanvox-pg-card">
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
