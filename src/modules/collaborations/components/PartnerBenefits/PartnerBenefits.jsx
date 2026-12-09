import { useRef } from 'react';
import { Section } from '../../../../components/shared/PageKit/PageKit';
import { useSectionReveal } from '../../../../hooks/useSectionReveal';
import { PARTNER_GETS } from '../../data/collaborationsData';
import './PartnerBenefits.css';

export function PartnerBenefits() {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <div ref={sectionRef} className="tanvox-collaborations-partner-benefits">
      <Section tone="alt" eyebrow="What partners can expect" title="What partners get">
        <div className="tanvox-pg-grid">
          {PARTNER_GETS.map((g) => (
            <div key={g.title} className="tanvox-pg-card">
              <h3>{g.title}</h3>
              <p>{g.text}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
