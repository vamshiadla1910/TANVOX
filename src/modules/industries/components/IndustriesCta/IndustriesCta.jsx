import { CtaBand } from '../../../../components/shared/PageKit/PageKit';
import './IndustriesCta.css';

export function IndustriesCta() {
  return (
    <div className="tanvox-industries-industries-cta">
      <CtaBand
        title="Tell us about your sector"
        primary={{ label: 'Start Project', to: '/get-a-quote' }}
        secondary={{ label: 'Contact us', to: '/contact' }}
      />
    </div>
  );
}
