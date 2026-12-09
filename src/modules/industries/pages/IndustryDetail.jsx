import { useParams } from 'react-router-dom';
import { usePageMeta } from '../../../hooks/usePageMeta';
import { CtaBand, PageHero, Section, SiteLink } from '../../../components/shared/PageKit/PageKit';
import { getIndustry } from '../data/industriesData';
import NotFound from '../../system/pages/NotFound';

function IndustryInner({ ind }) {
  usePageMeta(ind.searchTitle, ind.searchDescription);
  return (
    <div className="tanvox-pg-page">
      <PageHero
        eyebrow={ind.name}
        title={ind.h1}
        lead={ind.summary}
        crumbs={[{ label: 'Industries', to: '/industries' }, { label: ind.name }]}
        actions={[{ label: 'Start Project', to: '/get-a-quote' }]}
      />

      <Section eyebrow="Challenges" title="Problems typical in this sector">
        <div className="tanvox-pg-grid">
          {ind.challenges.map((c) => (
            <div key={c} className="tanvox-pg-card">
              <p style={{ color: 'var(--text)' }}>{c}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="alt" eyebrow="What we build" title="Solutions for this industry">
        <ul className="tanvox-pg-list tanvox-pg-list-cols">
          {ind.build.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </Section>

      <Section eyebrow="Proof" title="Related work">
        <div className="tanvox-pg-grid tanvox-pg-grid-4">
          {ind.proof.map((p) => {
            const to = ind.proofLinks?.[p];
            return to ? (
              <SiteLink key={p} to={to} className="tanvox-pg-card">
                <h3>{p}</h3>
                <span className="tanvox-pg-card-link">View product →</span>
              </SiteLink>
            ) : (
              <div key={p} className="tanvox-pg-card">
                <h3>{p}</h3>
              </div>
            );
          })}
        </div>
      </Section>

      <CtaBand title={ind.cta} primary={{ label: 'Start Project', to: '/get-a-quote' }} secondary={{ label: 'Contact us', to: '/contact' }} />
    </div>
  );
}

export function IndustryDetail() {
  const { slug } = useParams();
  const ind = getIndustry(slug);
  if (!ind) return <NotFound />;
  return <IndustryInner ind={ind} />;
}
