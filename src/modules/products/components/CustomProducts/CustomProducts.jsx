import { useRef } from 'react';
import { Chips, Section } from '../../../../components/shared/PageKit/PageKit';
import { useSectionReveal } from '../../../../hooks/useSectionReveal';
import { CUSTOM_PRODUCT_OFFER } from '../../data/productsData';
import './CustomProducts.css';

export function CustomProducts() {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <div ref={sectionRef} className="tanvox-products-custom-products">
      <Section tone="alt" eyebrow="Custom products" title="Want a product like these?" lead="We take SaaS ideas from discovery to launch and beyond.">
        <Chips items={CUSTOM_PRODUCT_OFFER} />
      </Section>
    </div>
  );
}
