import { useRef } from 'react';
import { Section } from '../../../../components/shared/PageKit/PageKit';
import { useSectionReveal } from '../../../../hooks/useSectionReveal';
import './ProductWebsite.css';

export function ProductWebsite({ site }) {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <div ref={sectionRef} className="tanvox-products-product-website">
      <Section>
        <a className="tanvox-pg-card-link" href={site.href} target="_blank" rel="noopener noreferrer">
          {site.label} ↗
        </a>
      </Section>
    </div>
  );
}
