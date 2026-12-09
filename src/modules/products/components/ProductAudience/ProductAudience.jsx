import { Section } from '../../../../components/shared/PageKit/PageKit';
import './ProductAudience.css';

export function ProductAudience({ items }) {
  return (
    <div className="tanvox-products-product-audience">
      <Section tone="alt" eyebrow="Who it is for" title="Built for">
        <div className="tanvox-pg-grid">
          {items.map((item) => (
            <div key={item} className="tanvox-pg-card">
              <p className="tanvox-products-product-audience-copy">{item}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
