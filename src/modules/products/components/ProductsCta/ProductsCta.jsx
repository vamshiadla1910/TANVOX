import { useRef } from 'react';
import { CtaBand } from '../../../../components/shared/PageKit/PageKit';
import { useSectionReveal } from '../../../../hooks/useSectionReveal';
import './ProductsCta.css';

export function ProductsCta() {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <div ref={sectionRef} className="tanvox-products-products-cta">
      <CtaBand />
    </div>
  );
}
