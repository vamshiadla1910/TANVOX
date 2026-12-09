import { Section } from '../../../../components/shared/PageKit/PageKit';
import './ProductFeatures.css';

export function ProductFeatures({ features }) {
  return (
    <div className="tanvox-products-product-features">
      <Section eyebrow="What it does" title="Key features">
        <ul className="tanvox-pg-list tanvox-pg-list-cols">
          {features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
