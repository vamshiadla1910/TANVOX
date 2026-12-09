import { Section } from '../../../../components/shared/PageKit/PageKit';
import './IndustrySolutions.css';

export function IndustrySolutions({ solutions }) {
  return (
    <div className="tanvox-industries-industry-solutions">
      <Section tone="alt" eyebrow="What we build" title="Solutions for this industry">
        <ul className="tanvox-pg-list tanvox-pg-list-cols">
          {solutions.map((solution) => (
            <li key={solution}>{solution}</li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
