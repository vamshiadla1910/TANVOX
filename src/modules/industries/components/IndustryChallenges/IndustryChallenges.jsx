import { Section } from '../../../../components/shared/PageKit/PageKit';
import './IndustryChallenges.css';

export function IndustryChallenges({ challenges }) {
  return (
    <div className="tanvox-industries-industry-challenges">
      <Section eyebrow="Challenges" title="Problems typical in this sector">
        <div className="tanvox-pg-grid">
          {challenges.map((c) => (
            <div key={c} className="tanvox-pg-card">
              <p className="tanvox-industries-industry-challenges-copy">{c}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
