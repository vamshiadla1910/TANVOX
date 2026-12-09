import { useRef } from 'react';
import { Section, SiteLink } from '../../../../components/shared/PageKit/PageKit';
import { useSectionReveal } from '../../../../hooks/useSectionReveal';
import { INDUSTRIES, RETAIL_TILE } from '../../data/industriesData';
import './IndustriesGrid.css';

export function IndustriesGrid() {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <div ref={sectionRef} className="tanvox-industries-industries-grid">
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
    </div>
  );
}
