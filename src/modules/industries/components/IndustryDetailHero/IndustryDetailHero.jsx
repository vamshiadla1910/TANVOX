import { usePageMeta } from '../../../../hooks/usePageMeta';
import { PageHero } from '../../../../components/shared/PageKit/PageKit';
import './IndustryDetailHero.css';

export function IndustryDetailHero({ industry }) {
  usePageMeta(industry.searchTitle, industry.searchDescription);

  return (
    <div className="tanvox-industries-industry-detail-hero tanvox-module-hero">
      <PageHero
        eyebrow={industry.name}
        title={industry.h1}
        lead={industry.summary}
        crumbs={[{ label: 'Industries', to: '/industries' }, { label: industry.name }]}
        actions={[{ label: 'Start Project', to: '/get-a-quote' }]}
      />
    </div>
  );
}
