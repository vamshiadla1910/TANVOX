import { useRef } from 'react';
import { Button } from '../../../../components/common/Button/Button';
import { Section } from '../../../../components/shared/PageKit/PageKit';
import { useSectionReveal } from '../../../../hooks/useSectionReveal';
import { SITE_META } from '../../../../data/siteData';
import { OPEN_ROLES } from '../../data/careersData';
import './OpenRoles.css';

export function OpenRoles({ onApply }) {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <div ref={sectionRef} className="tanvox-careers-open-roles">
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
                <Button variant="ghost" magnetic={false} onClick={() => onApply(r.title)}>
                  Apply
                </Button>
              </div>
            ))}
          </div>
        ) : (
          <p className="tanvox-pg-lead tanvox-careers-open-roles-empty">
            We have no open roles right now, but we are always glad to meet good engineers.{' '}
            <a className="tanvox-careers-open-roles-mail" href={`mailto:${SITE_META.email}?subject=CV`}>
              Send us your CV
            </a>
            .
          </p>
        )}
      </Section>
    </div>
  );
}
