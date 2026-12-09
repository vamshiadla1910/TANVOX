import { usePageMeta } from '../../../hooks/usePageMeta';
import { FormKit } from '../../../components/shared/PageKit/FormKit';
import { PageHero, Section } from '../../../components/shared/PageKit/PageKit';

const PARTNER_TYPES = ['Government organizations', 'Enterprise solution providers', 'Cybersecurity firms', 'AI and data analytics companies'];

// TODO(content owner): keep only the resources that exist today.
const PARTNER_GETS = [
  { title: 'Sales enablement', text: 'Pitch decks, battlecards and co-branded material.' },
  { title: 'Product documentation', text: 'Integration guides, and API references and sandbox access when available.' },
  { title: 'Technical training', text: 'Instructor-led sessions and code labs.' },
  { title: 'Solution architecture support', text: 'Help designing and validating integrations.' },
  { title: 'Marketing support', text: 'Campaign playbooks, brand assets and co-marketing guidance.' },
  { title: 'Business development', text: 'Lead sharing, target-account mapping and introductions.' },
  { title: 'Joint webinars', text: 'Co-hosted webinars and product demonstrations.' },
];

export function Collaborations() {
  usePageMeta(
    'Partner with Tanvox Technologies',
    'Solution providers, security firms and analytics companies: build and sell together with Tanvox.'
  );

  return (
    <div className="tanvox-pg-page">
      <PageHero
        eyebrow="Collaborations"
        title="Build with Tanvox"
        lead="We work with organizations that want to deliver better technology together."
        actions={[{ label: 'Become a partner', to: '/collaborations#partner-form' }]}
      />

      <Section eyebrow="Who we partner with" title="Partnership types">
        <div className="tanvox-pg-grid tanvox-pg-grid-4">
          {PARTNER_TYPES.map((t) => (
            <div key={t} className="tanvox-pg-card">
              <h3>{t}</h3>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="alt" eyebrow="What partners can expect" title="What partners get">
        <div className="tanvox-pg-grid">
          {PARTNER_GETS.map((g) => (
            <div key={g.title} className="tanvox-pg-card">
              <h3>{g.title}</h3>
              <p>{g.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="partner-form" eyebrow="Partner with us" title="Tell us about your organization">
        <div style={{ maxWidth: 820 }}>
          <FormKit
            kind="partner"
            submitLabel="Become a partner"
            steps={[
              {
                title: 'Partner enquiry',
                fields: [
                  { name: 'company', label: 'Company name', required: true, half: true, autoComplete: 'organization' },
                  { name: 'name', label: 'Your name', required: true, half: true, autoComplete: 'name' },
                  { name: 'email', label: 'Work email', type: 'email', required: true, autoComplete: 'email' },
                  { name: 'type', label: 'Type of partnership', type: 'select', required: true, options: [...PARTNER_TYPES, 'Technology', 'Academic', 'Reseller', 'Other'] },
                  { name: 'message', label: 'Message', type: 'textarea', required: true, maxLength: 1000 },
                  { name: 'consent', label: 'I agree to the privacy policy', type: 'checkbox', required: true },
                ],
              },
            ]}
            success={{ title: 'Thank you.', text: 'Our partnerships team will be in touch.' }}
          />
        </div>
      </Section>
    </div>
  );
}
