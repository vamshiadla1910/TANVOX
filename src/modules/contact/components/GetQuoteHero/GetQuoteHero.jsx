import { PageHero } from '../../../../components/shared/PageKit/PageKit';
import './GetQuoteHero.css';

export function GetQuoteHero() {
  return (
    <div className="tanvox-contact-get-quote-hero tanvox-module-hero">
      <PageHero
        eyebrow="Start Project"
        title="Tell us about your project"
        lead="Four short steps. We review your answers and come back with questions or a proposal."
      />
    </div>
  );
}
