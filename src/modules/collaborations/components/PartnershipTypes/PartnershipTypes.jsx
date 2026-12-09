import { useRef } from 'react';
import { Section } from '../../../../components/shared/PageKit/PageKit';
import { useSectionReveal } from '../../../../hooks/useSectionReveal';
import { PARTNER_TYPES } from '../../data/collaborationsData';
import './PartnershipTypes.css';

export function PartnershipTypes() {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <div ref={sectionRef} className="tanvox-collaborations-partnership-types">
      <Section eyebrow="Who we partner with" title="Partnership types">
        <div className="tanvox-pg-grid tanvox-pg-grid-4">
          {PARTNER_TYPES.map((t) => (
            <div key={t} className="tanvox-pg-card">
              <h3>{t}</h3>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
