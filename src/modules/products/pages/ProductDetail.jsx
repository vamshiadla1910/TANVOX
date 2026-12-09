import { useParams } from 'react-router-dom';
import { getProduct } from '../data/productsData';
import { ProductDetailHero } from '../components/ProductDetailHero/ProductDetailHero';
import { ProductWebsite } from '../components/ProductWebsite/ProductWebsite';
import { ProductAudience } from '../components/ProductAudience/ProductAudience';
import { ProductFeatures } from '../components/ProductFeatures/ProductFeatures';
import { ProductHowItWorks } from '../components/ProductHowItWorks/ProductHowItWorks';
import { ProductDetailCta } from '../components/ProductDetailCta/ProductDetailCta';
import NotFound from '../../system/pages/NotFound';
import './ProductDetail.css';

export function ProductDetail() {
  const { slug } = useParams();
  const p = getProduct(slug);
  if (!p) return <NotFound />;

  return (
    <div className="tanvox-pg-page tanvox-products-page-product-detail-page">
      <ProductDetailHero product={p} />

      {p.site && <ProductWebsite site={p.site} />}

      {p.forWho.length > 0 && <ProductAudience items={p.forWho} />}

      <ProductFeatures features={p.features} />
      <ProductHowItWorks steps={p.how} hood={p.hood} />
      <ProductDetailCta product={p} />
    </div>
  );
}
