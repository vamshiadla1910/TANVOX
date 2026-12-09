import { PageHero } from '../../../../components/shared/PageKit/PageKit';
import './ProductsHero.css';

export function ProductsHero() {
  return (
    <div className="tanvox-products-products-hero tanvox-module-hero">
      <PageHero
        eyebrow="Products"
        title="Products we build and own"
        lead="We run what we build, so our clients get engineers who know products from the inside."
      />
    </div>
  );
}
