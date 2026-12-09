import { usePageMeta } from '../../../hooks/usePageMeta';
import { GetQuoteHero } from '../components/GetQuoteHero/GetQuoteHero';
import { GetQuoteForm } from '../components/GetQuoteForm/GetQuoteForm';
import './GetQuote.css';

/** "Start Project" page: the 4-step project enquiry from the page-wise content (section 9.2). */
export function GetQuote() {
  usePageMeta(
    'Start a project | Tanvox Technologies',
    'Tell us about your project in four short steps and receive a proposal from the Tanvox team.'
  );

  return (
    <div className="tanvox-pg-page tanvox-contact-page-get-quote-page">
      <GetQuoteHero />
      <GetQuoteForm />
    </div>
  );
}
