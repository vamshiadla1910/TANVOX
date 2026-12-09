import { usePageMeta } from '../../../hooks/usePageMeta';
import { Chips, CtaBand, PageHero, Section, SiteLink } from '../../../components/shared/PageKit/PageKit';
import { ALSO_SERVING, CROSS_INDUSTRY, INDUSTRIES, RETAIL_TILE } from '../data/industriesData';

export function Industries() {
  usePageMeta(
    'Industries we serve | Tanvox Technologies',
    'Software, AI and cloud for fintech, education, healthcare, real estate, enterprise and startups.'
  );

  return (
    <div className="tanvox-pg-page">
      <PageHero
        eyebrow="Industries"
        title="Technology shaped by your industry"
        lead="We learn your rules, workflows and users before we choose the tools."
        actions={[{ label: 'Start Project', to: '/get-a-quote' }]}
      />

      <Section eyebrow="Where we work" title="Industries we serve">
        <div className="tanvox-pg-grid">
          {INDUSTRIES.map((ind) => (
            <SiteLink key={ind.slug} to={`/industries/${ind.slug}`} className="tanvox-pg-card">
              <small>Industry</small>
              <h3>{ind.name}</h3>
              <p>{ind.short}</p>
              <span className="tanvox-pg-card-link">Open industry →</span>
            </SiteLink>
          ))}
          {/* Retail stays a tile (no page) until there is a project to show. */}
          <SiteLink to="/contact" className="tanvox-pg-card">
            <small>Industry</small>
            <h3>{RETAIL_TILE.name}</h3>
            <p>{RETAIL_TILE.short}</p>
            <span className="tanvox-pg-card-link">Talk to us →</span>
          </SiteLink>
          <SiteLink to="/contact" className="tanvox-pg-card">
            <small>Your sector</small>
            <h3>Don&apos;t see your industry?</h3>
            <p>Tell us about your sector and we will tell you honestly whether we are a fit.</p>
            <span className="tanvox-pg-card-link">Talk to us →</span>
          </SiteLink>
        </div>
      </Section>

      <Section tone="alt" eyebrow="Also serving" title="More sectors">
        <Chips items={ALSO_SERVING} />
      </Section>

      <Section eyebrow="Across every industry" title="Capabilities that travel with us">
        <div className="tanvox-pg-grid">
          {CROSS_INDUSTRY.map((c) => (
            <div key={c.title} className="tanvox-pg-card">
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand title="Tell us about your sector" primary={{ label: 'Start Project', to: '/get-a-quote' }} secondary={{ label: 'Contact us', to: '/contact' }} />
    </div>
  );
}
