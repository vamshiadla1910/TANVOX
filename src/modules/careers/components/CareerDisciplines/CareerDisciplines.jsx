import { Chips, Section } from '../../../../components/shared/PageKit/PageKit';
import { CAREER_AREAS } from '../../data/careersData';
import './CareerDisciplines.css';

export function CareerDisciplines() {
  return (
    <div className="tanvox-careers-career-disciplines">
      <Section tone="alt" eyebrow="Where you could work" title="Disciplines">
        <Chips items={CAREER_AREAS} />
      </Section>
    </div>
  );
}
