import { Section } from '../../../../components/shared/PageKit/PageKit';
import './ProductWebsite.css';

export function ProductWebsite({ site }) {
  return (
    <div className="tanvox-products-product-website">
      <Section>
        <a className="tanvox-pg-card-link" href={site.href} target="_blank" rel="noopener noreferrer">
          {site.label} ↗
        </a>
      </Section>
    </div>
  );
}
