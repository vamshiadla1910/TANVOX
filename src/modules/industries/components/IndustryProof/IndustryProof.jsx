import { useRef } from 'react';
import { Section, SiteLink } from '../../../../components/shared/PageKit/PageKit';
import { useSectionReveal } from '../../../../hooks/useSectionReveal';
import './IndustryProof.css';

export function IndustryProof({ industry }) {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <div ref={sectionRef} className="tanvox-industries-industry-proof">
      <Section eyebrow="Proof" title="Related work">
        <div className="tanvox-pg-grid tanvox-pg-grid-4">
          {industry.proof.map((proof) => {
            const to = industry.proofLinks?.[proof];
            return to ? (
              <SiteLink key={proof} to={to} className="tanvox-pg-card">
                <h3>{proof}</h3>
                <span className="tanvox-pg-card-link">View product →</span>
              </SiteLink>
            ) : (
              <div key={proof} className="tanvox-pg-card">
                <h3>{proof}</h3>
              </div>
            );
          })}
        </div>
      </Section>
    </div>
  );
}
