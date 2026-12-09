import { usePageMeta } from '../../../../hooks/usePageMeta';
import { PageHero } from '../../../../components/shared/PageKit/PageKit';
import './ProductDetailHero.css';

export function ProductDetailHero({ product }) {
  usePageMeta(product.searchTitle, product.searchDescription);
  const actions = [{ label: 'Request a demo', to: `/contact?topic=demo-${product.slug}` }];

  return (
    <div className="tanvox-products-product-detail-hero tanvox-module-hero">
      <PageHero
        eyebrow={product.status ? `Product · ${product.status}` : 'Product'}
        title={product.name}
        lead={product.promise}
        crumbs={[{ label: 'Products', to: '/products' }, { label: product.name }]}
        actions={actions}
      />
    </div>
  );
}
