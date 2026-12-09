import { useRef } from 'react';
import { CtaBand } from '../../../../components/shared/PageKit/PageKit';
import { useSectionReveal } from '../../../../hooks/useSectionReveal';
import './IndustryDetailCta.css';

export function IndustryDetailCta({ title }) {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <div ref={sectionRef} className="tanvox-industries-industry-detail-cta">
      <CtaBand
        title={title}
        primary={{ label: 'Start Project', to: '/get-a-quote' }}
        secondary={{ label: 'Contact us', to: '/contact' }}
      />
    </div>
  );
}
