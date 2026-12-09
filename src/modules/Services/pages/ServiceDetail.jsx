import { useParams } from 'react-router-dom';
import { usePageMeta } from '../../../hooks/usePageMeta';
import { Accordion, Chips, CtaBand, PageHero, Section, SiteLink } from '../../../components/shared/PageKit/PageKit';
import { getService, SERVICE_DETAILS } from '../data/serviceDetailsData';
import NotFound from '../../system/pages/NotFound';

function ServiceDetailInner({ service }) {
  usePageMeta(service.searchTitle, service.searchDescription);
  const related = service.related.map((slug) => SERVICE_DETAILS.find((s) => s.slug === slug)).filter(Boolean);

  return (
    <div className="tanvox-pg-page">
      <PageHero
        eyebrow="Service"
        title={service.h1}
        lead={service.summary}
        crumbs={[{ label: 'Services', to: '/services' }, { label: service.title }]}
        actions={[
          { label: 'Start Project', to: '/get-a-quote' },
          { label: 'Talk to us', to: '/contact', variant: 'ghost' },
        ]}
      />

      <Section eyebrow="The challenge" title="Where teams get stuck">
        <p className="tanvox-pg-lead" style={{ marginTop: 0 }}>{service.challenge}</p>
      </Section>

      <Section tone="alt" eyebrow="What we deliver" title="Capabilities">
        <ul className="tanvox-pg-list tanvox-pg-list-cols">
          {service.deliver.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </Section>

      <Section eyebrow="Deliverables" title="What you get, and what we need">
        <div className="tanvox-pg-split">
          <div className="tanvox-pg-panel">
            <h3>What you get</h3>
            <ul className="tanvox-pg-list">
              {service.youGet.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
          <div className="tanvox-pg-panel">
            <h3>What we need from you</h3>
            <ul className="tanvox-pg-list">
              {service.weNeed.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="alt" eyebrow="How it runs" title="Our delivery steps">
        <ol className="tanvox-pg-steps">
          {service.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </Section>

      {service.stack.length > 0 && (
        <Section eyebrow="Stack" title="Tools we use here">
          <Chips items={service.stack} />
        </Section>
      )}

      <Section tone="alt" eyebrow="FAQ" title="Common questions">
        <Accordion items={service.faqs} />
      </Section>

      <Section eyebrow="Related" title="Neighbouring services">
        <div className="tanvox-pg-grid tanvox-pg-grid-2">
          {related.map((r) => (
            <SiteLink key={r.slug} to={`/services/${r.slug}`} className="tanvox-pg-card">
              <small>Service</small>
              <h3>{r.title}</h3>
              <p>{r.summary}</p>
              <span className="tanvox-pg-card-link">View service →</span>
            </SiteLink>
          ))}
        </div>
      </Section>

      <CtaBand title="Ready to talk about this?" text="Tell us about your project and we will reply with questions or a proposal." secondary={{ label: 'Contact us', to: '/contact' }} />
    </div>
  );
}

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getService(slug);
  if (!service) return <NotFound />;
  return <ServiceDetailInner service={service} />;
}
