import { useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { FormKit } from '../../../../components/shared/PageKit/FormKit';
import { Section, SiteLink } from '../../../../components/shared/PageKit/PageKit';
import { useSectionReveal } from '../../../../hooks/useSectionReveal';
import { SITE_META } from '../../../../data/siteData';
import { CONTACT_FORM_FIELDS, CONTACT_FORM_SUCCESS } from '../../data/contactData';
import './ContactMain.css';

export function ContactMain() {
  const { search } = useLocation();
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  const topic = new URLSearchParams(search).get('topic') || '';
  const demo = topic.startsWith('demo-') ? topic.slice(5) : '';

  const initial = demo
    ? { inquiry: 'Sales and partnership', message: `I would like a demo of ${demo.replace(/^./, (c) => c.toUpperCase())}.` }
    : {};

  return (
    <div ref={sectionRef} className="tanvox-contact-contact-main">
      <Section>
        <div className="tanvox-pg-contact">
          <FormKit
            key={topic}
            kind="contact"
            initial={initial}
            submitLabel="Send message"
            steps={[{ title: 'Contact', fields: CONTACT_FORM_FIELDS }]}
            success={CONTACT_FORM_SUCCESS}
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
                <dd><SiteLink to="/get-a-quote" className="tanvox-contact-contact-main-link">Start a project →</SiteLink></dd>
              </div>
            </dl>
          </aside>
        </div>
      </Section>
    </div>
  );
}
