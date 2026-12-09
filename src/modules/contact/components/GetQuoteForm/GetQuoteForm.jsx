import { FormKit } from '../../../../components/shared/PageKit/FormKit';
import { Section } from '../../../../components/shared/PageKit/PageKit';
import { QUOTE_FORM_SUCCESS, QUOTE_STEPS } from '../../data/getQuoteData';
import './GetQuoteForm.css';

export function GetQuoteForm() {
  return (
    <div className="tanvox-contact-get-quote-form">
      <Section>
        <div className="tanvox-contact-get-quote-form-inner">
          <FormKit
            kind="start-project"
            steps={QUOTE_STEPS}
            submitLabel="Submit request"
            success={QUOTE_FORM_SUCCESS}
          />
        </div>
      </Section>
    </div>
  );
}
