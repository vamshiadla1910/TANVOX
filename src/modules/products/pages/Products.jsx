import { usePageMeta } from '../../../hooks/usePageMeta';
import { Chips, CtaBand, PageHero, Section, SiteLink } from '../../../components/shared/PageKit/PageKit';
import { CUSTOM_PRODUCT_OFFER, PRODUCTS } from '../data/productsData';

export function Products() {
  usePageMeta(
    'Products by Tanvox: learning, marketing, rental and business platforms',
    'TXpathwing, Uniflue, Rennto and TXhub: products built and run by Tanvox Technologies.'
  );

  return (
    <div className="tanvox-pg-page">
      <PageHero
        eyebrow="Products"
        title="Products we build and own"
        lead="We run what we build, so our clients get engineers who know products from the inside."
      />

      <Section eyebrow="Our products" title="Four platforms, built and run by Tanvox">
        <div className="tanvox-pg-grid tanvox-pg-grid-2">
          {PRODUCTS.map((p) => (
            <article key={p.slug} className="tanvox-pg-card">
              {p.status && <span className="tanvox-pg-badge">{p.status}</span>}
              <h3>{p.name}</h3>
              <p>{p.line}</p>
              <div className="tanvox-pg-actions" style={{ marginTop: 8 }}>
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

      <Section tone="alt" eyebrow="Custom products" title="Want a product like these?" lead="We take SaaS ideas from discovery to launch and beyond.">
        <Chips items={CUSTOM_PRODUCT_OFFER} />
      </Section>

      <CtaBand primary={{ label: 'Start Project', to: '/get-a-quote' }} secondary={{ label: 'Contact us', to: '/contact' }} />
    </div>
  );
}
