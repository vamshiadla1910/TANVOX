import { useRef } from 'react';
import { Section, SiteLink } from '../../../../components/shared/PageKit/PageKit';
import { useSectionReveal } from '../../../../hooks/useSectionReveal';
import { PRODUCTS } from '../../data/productsData';
import './ProductsList.css';

export function ProductsList() {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <div ref={sectionRef} className="tanvox-products-products-list">
      <Section eyebrow="Our products" title="Four platforms, built and run by Tanvox">
        <div className="tanvox-pg-grid tanvox-pg-grid-2">
          {PRODUCTS.map((p) => (
            <article key={p.slug} className="tanvox-pg-card">
              {p.status && <span className="tanvox-pg-badge">{p.status}</span>}
              <h3>{p.name}</h3>
              <p>{p.line}</p>
              <div className="tanvox-pg-actions tanvox-products-products-list-actions">
                <SiteLink to={`/products/${p.slug}`} className="tanvox-pg-card-link">
                  Learn more →
                </SiteLink>
                {p.site && (
                  <a className="tanvox-pg-card-link" href={p.site.href} target="_blank" rel="noopener noreferrer">
                    Visit site ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </Section>
    </div>
  );
}
