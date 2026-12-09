import { useRef } from 'react';
import { Section } from '../../../../components/shared/PageKit/PageKit';
import { useSectionReveal } from '../../../../hooks/useSectionReveal';
import { CROSS_INDUSTRY } from '../../data/industriesData';
import './CrossIndustryCapabilities.css';

export function CrossIndustryCapabilities() {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <div ref={sectionRef} className="tanvox-industries-cross-industry-capabilities">
      <Section eyebrow="Across every industry" title="Capabilities that travel with us">
        <div className="tanvox-pg-grid">
          {CROSS_INDUSTRY.map((c) => (
            <div key={c.title} className="tanvox-pg-card">
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
