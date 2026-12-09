import { useMotion } from '../../../app/providers/MotionProvider';
import { Button } from '../../common/Button/Button';
import './PageKit.css';

/** Anchor that uses the site's curtain navigation. */
export function SiteLink({ to, children, className = '', onClick, ...rest }) {
  const { navigateWithCurtain } = useMotion();
  const handle = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    onClick?.(e);
    navigateWithCurtain(to);
  };
  return (
    <a href={to} className={className} onClick={handle} {...rest}>
      {children}
    </a>
  );
}

export function PageHero({ eyebrow, title, lead, crumbs = [], actions = [] }) {
  return (
    <section className="tanvox-pg-hero">
      <div className="tanvox-pg-container">
        {crumbs.length > 0 && (
          <nav className="tanvox-pg-crumbs" aria-label="Breadcrumb">
            <SiteLink to="/">Home</SiteLink>
            {crumbs.map((c) => (
              <span key={c.label}>
                <i aria-hidden="true">/</i>
                {c.to ? <SiteLink to={c.to}>{c.label}</SiteLink> : <b aria-current="page">{c.label}</b>}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && <span className="tanvox-pg-eyebrow">{eyebrow}</span>}
        <h1 className="tanvox-pg-h1">{title}</h1>
        {lead && <p className="tanvox-pg-lead">{lead}</p>}
        {actions.length > 0 && (
          <div className="tanvox-pg-actions">
            {actions.map((a) => (
              <Button key={a.label} to={a.to} variant={a.variant || 'primary'} arrow={a.variant !== 'ghost'}>
                {a.label}
              </Button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function Section({ id, eyebrow, title, lead, tone = 'dark', children }) {
  return (
    <section id={id} className={`tanvox-pg-section tanvox-pg-tone-${tone}`}>
      <div className="tanvox-pg-container">
        {(eyebrow || title || lead) && (
          <header className="tanvox-pg-head">
            {eyebrow && <span className="tanvox-pg-eyebrow">{eyebrow}</span>}
            {title && <h2 className="tanvox-pg-h2">{title}</h2>}
            {lead && <p className="tanvox-pg-lead">{lead}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}

export function CtaBand({
  title = 'Have a project in mind?',
  text = 'Tell us what you want to build and we will point you to the right starting place.',
  primary = { label: 'Start Project', to: '/get-a-quote' },
  secondary,
}) {
  return (
    <section className="tanvox-pg-cta">
      <div className="tanvox-pg-container tanvox-pg-cta-inner">
        <h2 className="tanvox-pg-h2">{title}</h2>
        <p className="tanvox-pg-lead">{text}</p>
        <div className="tanvox-pg-actions tanvox-pg-actions-center">
          <Button to={primary.to} variant="primary" arrow>
            {primary.label}
          </Button>
          {secondary && (
            <Button to={secondary.to} variant="ghost">
              {secondary.label}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

export function Accordion({ items }) {
  return (
    <div className="tanvox-pg-accordion">
      {items.map((item) => (
        <details key={item.q}>
          <summary>{item.q}</summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Chips({ items }) {
  return (
    <ul className="tanvox-pg-chips">
      {items.map((c) => (
        <li key={c}>{c}</li>
      ))}
    </ul>
  );
}
