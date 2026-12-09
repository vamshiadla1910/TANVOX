import { useRef } from 'react';
import { Chips, Section } from '../../../../components/shared/PageKit/PageKit';
import { useSectionReveal } from '../../../../hooks/useSectionReveal';
import { ALSO_SERVING } from '../../data/industriesData';
import './AlsoServing.css';

export function AlsoServing() {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <div ref={sectionRef} className="tanvox-industries-also-serving">
      <Section tone="alt" eyebrow="Also serving" title="More sectors">
        <Chips items={ALSO_SERVING} />
      </Section>
    </div>
  );
}
