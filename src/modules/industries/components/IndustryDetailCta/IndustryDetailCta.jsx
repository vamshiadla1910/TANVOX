import { CtaBand } from '../../../../components/shared/PageKit/PageKit';
import './IndustryDetailCta.css';

export function IndustryDetailCta({ title }) {
  return (
    <div className="tanvox-industries-industry-detail-cta">
      <CtaBand
        title={title}
        primary={{ label: 'Start Project', to: '/get-a-quote' }}
        secondary={{ label: 'Contact us', to: '/contact' }}
      />
    </div>
  );
}
