import { useState } from 'react';
import { usePageMeta } from '../../../hooks/usePageMeta';
import { Button } from '../../../components/common/Button/Button';
import { FormKit } from '../../../components/shared/PageKit/FormKit';
import { Chips, PageHero, Section } from '../../../components/shared/PageKit/PageKit';
import { SITE_META } from '../../../data/siteData';

const WHY = [
  { title: 'Meaningful projects', text: 'Work that solves real business problems.' },
  { title: 'A collaborative culture', text: 'People first, with innovation, collaboration and integrity.' },
  { title: 'Continuous learning', text: 'Time and support to build future-ready skills.' },
  { title: 'New technology', text: 'Hands-on work with AI, cloud and modern engineering practices.' },
  { title: 'Mentorship and growth', text: 'Guidance and a path to advance.' },
  // TODO(content owner): add "Flexibility and balance" once you can describe the options you actually offer.
];

const AREAS = ['Software development', 'Cloud', 'DevOps', 'AI and machine learning', 'Cybersecurity', 'Data analytics and BI', 'QA and testing', 'UI/UX', 'Managed IT'];

/**
 * TODO(content owner): confirm each role is open before publishing, and set real
 * location / type for each. Set OPEN_ROLES to [] to show the "send us your CV" state.
 */
const OPEN_ROLES = [
  { title: 'Full Stack Engineer', location: 'Hyderabad', type: 'Full-time' },
  { title: 'MERN Stack Engineer', location: 'Hyderabad', type: 'Full-time' },
  { title: 'Cloud Solutions Architect', location: 'Hyderabad', type: 'Full-time' },
  { title: 'DevOps and Platform Engineer', location: 'Hyderabad', type: 'Full-time' },
  { title: 'Automation QA Engineer', location: 'Hyderabad', type: 'Full-time' },
];

export function Careers() {
  usePageMeta(
    'Careers at Tanvox Technologies | Hyderabad',
    'Join a team building AI, cloud and enterprise software. See open roles in engineering, cloud, DevOps and QA.'
  );
  const [role, setRole] = useState('');

  const apply = (title) => {
    setRole(title);
    document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const fields = [
    { name: 'name', label: 'Full name', required: true, half: true, autoComplete: 'name' },
    { name: 'email', label: 'Email', type: 'email', required: true, half: true, autoComplete: 'email' },
    { name: 'phone', label: 'Phone', type: 'tel', required: true, half: true, autoComplete: 'tel' },
    {
      name: 'role',
      label: 'Role you are applying for',
      type: 'select',
      required: true,
      half: true,
      options: [...OPEN_ROLES.map((r) => r.title), 'General application'],
    },
    { name: 'experience', label: 'Years of experience', required: true, half: true },
    { name: 'link', label: 'LinkedIn or portfolio link', type: 'url', half: true, placeholder: 'https://' },
    { name: 'cv', label: 'Upload your CV (PDF, up to 5 MB)', type: 'file', accept: '.pdf', maxMb: 5, required: true },
    { name: 'consent', label: 'I agree to the privacy policy', type: 'checkbox', required: true },
  ];

  return (
    <div className="tanvox-pg-page">
      <PageHero
        eyebrow="Careers"
        title="Build the next generation of intelligent software with us"
        lead="Grow your skills on meaningful projects with people who care about engineering."
        actions={[{ label: 'View open roles', to: '/careers#roles' }]}
      />

      <Section eyebrow="Why Tanvox" title="Why work here">
        <div className="tanvox-pg-grid">
          {WHY.map((w) => (
            <div key={w.title} className="tanvox-pg-card">
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="alt" eyebrow="Where you could work" title="Disciplines">
        <Chips items={AREAS} />
      </Section>

      <Section id="roles" eyebrow="Open roles" title="Current openings">
        {OPEN_ROLES.length > 0 ? (
          <div className="tanvox-pg-role-list">
            {OPEN_ROLES.map((r) => (
              <div key={r.title} className="tanvox-pg-role">
                <div>
                  <h3>{r.title}</h3>
                  <p>
                    {r.location} · {r.type}
                  </p>
                </div>
                <Button variant="ghost" magnetic={false} onClick={() => apply(r.title)}>
                  Apply
                </Button>
              </div>
            ))}
          </div>
        ) : (
          <p className="tanvox-pg-lead" style={{ marginTop: 0 }}>
            We have no open roles right now, but we are always glad to meet good engineers.{' '}
            <a href={`mailto:${SITE_META.email}?subject=CV`} style={{ textDecoration: 'underline' }}>
              Send us your CV
            </a>
            .
          </p>
        )}
      </Section>

      <Section id="apply" tone="alt" eyebrow="Apply" title="Application form">
        <div style={{ maxWidth: 820 }}>
          <FormKit
            key={role}
            kind="career-application"
            initial={{ role }}
            submitLabel="Submit application"
            steps={[{ title: 'Application', fields }]}
            success={{ title: 'Thank you.', text: 'We have received your application and will be in touch if there is a match.' }}
          />
        </div>
      </Section>
    </div>
  );
}
