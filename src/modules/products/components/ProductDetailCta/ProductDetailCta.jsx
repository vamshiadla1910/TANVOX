import { CtaBand } from '../../../../components/shared/PageKit/PageKit';
import './ProductDetailCta.css';

export function ProductDetailCta({ product }) {
  return (
    <div className="tanvox-products-product-detail-cta">
      <CtaBand
        title={`See ${product.name} in action`}
        text="Tell us a little about your needs and we will arrange a demo."
        primary={{ label: 'Request a demo', to: `/contact?topic=demo-${product.slug}` }}
        secondary={{ label: 'All products', to: '/products' }}
      />
    </div>
  );
}
