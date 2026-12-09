import { useLocation } from 'react-router-dom';
import { usePageMeta } from '../../../hooks/usePageMeta';
import { FormKit } from '../../../components/shared/PageKit/FormKit';
import { PageHero, Section, SiteLink } from '../../../components/shared/PageKit/PageKit';
import { SITE_META } from '../../../data/siteData';

const SERVICES = ['AI and Agents', 'AI Security', 'Software and SaaS', 'Enterprise Platforms', 'Cloud, DevOps and FinOps', 'Managed Services and AMC', 'Not sure'];
const INQUIRY = ['General inquiry', 'Sales and partnership', 'Project consultation', 'Support request', 'Careers', 'Other'];

export function Contact() {
  usePageMeta(
    'Contact Tanvox Technologies | Hyderabad',
    'Talk to Tanvox about a project, partnership or support request. Based in Madhapur, Hyderabad.'
  );
  const { search } = useLocation();
  const topic = new URLSearchParams(search).get('topic') || '';
  const demo = topic.startsWith('demo-') ? topic.slice(5) : '';

  const initial = demo
    ? { inquiry: 'Sales and partnership', message: `I would like a demo of ${demo.replace(/^./, (c) => c.toUpperCase())}.` }
    : {};

  return (
    <div className="tanvox-pg-page">
      <PageHero
        eyebrow="Contact"
        title="Let’s talk about what you want to build"
        lead="Tell us about your project, partnership or support request."
      />

      <Section>
        <div className="tanvox-pg-contact">
          <FormKit
            key={topic}
            kind="contact"
            initial={initial}
            submitLabel="Send message"
            steps={[
              {
                title: 'Contact',
                fields: [
                  { name: 'name', label: 'Full name', required: true, half: true, autoComplete: 'name' },
                  { name: 'company', label: 'Company name', half: true, autoComplete: 'organization' },
                  { name: 'email', label: 'Email address', type: 'email', required: true, half: true, autoComplete: 'email' },
                  { name: 'phone', label: 'Phone number', type: 'tel', half: true, autoComplete: 'tel' },
                  { name: 'service', label: 'Service of interest', type: 'select', required: true, half: true, options: SERVICES },
                  { name: 'inquiry', label: 'Inquiry type', type: 'select', required: true, half: true, options: INQUIRY },
                  { name: 'message', label: 'Message', type: 'textarea', required: true, maxLength: 1000 },
                  { name: 'consent', label: 'I agree to the privacy policy', type: 'checkbox', required: true },
                ],
              },
            ]}
            success={{ title: 'Thank you.', text: 'We have your message and will reply as soon as we can.' }}
          />

          <aside>
            <dl className="tanvox-pg-details">
              <div>
                <dt>Email</dt>
                <dd><a href={`mailto:${SITE_META.email}`}>{SITE_META.email}</a></dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd><a href={SITE_META.phoneHref}>{SITE_META.phone}</a></dd>
              </div>
              <div>
                <dt>Office</dt>
                <dd>{SITE_META.address}</dd>
              </div>
              <div>
                <dt>Why contact Tanvox</dt>
                <dd>Expert consultation · Solutions customized to you · End-to-end project support · Your information stays confidential</dd>
              </div>
              <div>
                <dt>Ready to scope a project?</dt>
                <dd><SiteLink to="/get-a-quote" style={{ textDecoration: 'underline' }}>Start a project →</SiteLink></dd>
              </div>
            </dl>
          </aside>
        </div>
      </Section>

      <Section tone="alt" eyebrow="Find us" title="Madhapur, Hyderabad">
        <iframe className="tanvox-pg-map" title="Tanvox Technologies office location" src={SITE_META.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        <div className="tanvox-pg-actions">
          <a className="tanvox-pg-card-link" href={SITE_META.mapLink} target="_blank" rel="noopener noreferrer">
            Get directions ↗
          </a>
        </div>
      </Section>
    </div>
  );
}
