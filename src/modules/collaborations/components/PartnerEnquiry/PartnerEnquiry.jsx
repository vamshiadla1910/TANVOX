import { useRef } from 'react';
import { FormKit } from '../../../../components/shared/PageKit/FormKit';
import { Section } from '../../../../components/shared/PageKit/PageKit';
import { useSectionReveal } from '../../../../hooks/useSectionReveal';
import { PARTNER_FORM_FIELDS, PARTNER_FORM_SUCCESS } from '../../data/collaborationsData';
import './PartnerEnquiry.css';

export function PartnerEnquiry() {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <div ref={sectionRef} className="tanvox-collaborations-partner-enquiry">
      <Section id="partner-form" eyebrow="Partner with us" title="Tell us about your organization">
        <div className="tanvox-collaborations-partner-enquiry-form">
          <FormKit
            kind="partner"
            submitLabel="Become a partner"
            steps={[{ title: 'Partner enquiry', fields: PARTNER_FORM_FIELDS }]}
            success={PARTNER_FORM_SUCCESS}
          />
        </div>
      </Section>
    </div>
  );
}
