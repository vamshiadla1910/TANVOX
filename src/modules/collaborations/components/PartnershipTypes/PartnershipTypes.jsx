import { Section } from '../../../../components/shared/PageKit/PageKit';
import { PARTNER_TYPES } from '../../data/collaborationsData';
import './PartnershipTypes.css';

export function PartnershipTypes() {
  return (
    <div className="tanvox-collaborations-partnership-types">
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
