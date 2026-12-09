import { useRef } from 'react';
import { Section } from '../../../../components/shared/PageKit/PageKit';
import { useSectionReveal } from '../../../../hooks/useSectionReveal';
import './ProductHowItWorks.css';

export function ProductHowItWorks({ steps, hood }) {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <div ref={sectionRef} className="tanvox-products-product-how-it-works">
      <Section tone="alt" eyebrow="How it works" title="Three steps">
        <ol className="tanvox-pg-steps tanvox-products-product-how-it-works-steps">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        {hood && <p className="tanvox-pg-lead">Under the hood: {hood}</p>}
      </Section>
    </div>
  );
}
