import { useRef } from 'react';
import { Chips, Section } from '../../../../components/shared/PageKit/PageKit';
import { useSectionReveal } from '../../../../hooks/useSectionReveal';
import { CAREER_AREAS } from '../../data/careersData';
import './CareerDisciplines.css';

export function CareerDisciplines() {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <div ref={sectionRef} className="tanvox-careers-career-disciplines">
      <Section tone="alt" eyebrow="Where you could work" title="Disciplines">
        <Chips items={CAREER_AREAS} />
      </Section>
    </div>
  );
}
