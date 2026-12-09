import { useParams } from 'react-router-dom';
import { usePageMeta } from '../../../hooks/usePageMeta';
import { CtaBand, PageHero, Section } from '../../../components/shared/PageKit/PageKit';
import { getProduct } from '../data/productsData';
import NotFound from '../../system/pages/NotFound';

function ProductInner({ p }) {
  usePageMeta(p.searchTitle, p.searchDescription);
  const actions = [{ label: 'Request a demo', to: `/contact?topic=demo-${p.slug}` }];
  return (
    <div className="tanvox-pg-page">
      <PageHero
        eyebrow={p.status ? `Product · ${p.status}` : 'Product'}
        title={p.name}
        lead={p.promise}
        crumbs={[{ label: 'Products', to: '/products' }, { label: p.name }]}
        actions={actions}
      />

      {p.site && (
        <Section>
          <a className="tanvox-pg-card-link" href={p.site.href} target="_blank" rel="noopener noreferrer">
            {p.site.label} ↗
          </a>
        </Section>
      )}

      {p.forWho.length > 0 && (
        <Section tone="alt" eyebrow="Who it is for" title="Built for">
          <div className="tanvox-pg-grid">
            {p.forWho.map((w) => (
              <div key={w} className="tanvox-pg-card">
                <p style={{ color: 'var(--text)' }}>{w}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      <Section eyebrow="What it does" title="Key features">
        <ul className="tanvox-pg-list tanvox-pg-list-cols">
          {p.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </Section>

      <Section tone="alt" eyebrow="How it works" title="Three steps">
        <ol className="tanvox-pg-steps" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
          {p.how.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        {p.hood && <p className="tanvox-pg-lead">Under the hood: {p.hood}</p>}
      </Section>

      <CtaBand
        title={`See ${p.name} in action`}
        text="Tell us a little about your needs and we will arrange a demo."
        primary={{ label: 'Request a demo', to: `/contact?topic=demo-${p.slug}` }}
        secondary={{ label: 'All products', to: '/products' }}
      />
    </div>
  );
}

export function ProductDetail() {
  const { slug } = useParams();
  const p = getProduct(slug);
  if (!p) return <NotFound />;
  return <ProductInner p={p} />;
}
