import { useRef } from 'react';
import { FormKit } from '../../../../components/shared/PageKit/FormKit';
import { Section } from '../../../../components/shared/PageKit/PageKit';
import { useSectionReveal } from '../../../../hooks/useSectionReveal';
import { CAREER_FORM_FIELDS, CAREER_FORM_SUCCESS } from '../../data/careersData';
import './CareerApplication.css';

export function CareerApplication({ role }) {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <div ref={sectionRef} className="tanvox-careers-career-application">
      <Section id="apply" tone="alt" eyebrow="Apply" title="Application form">
        <div className="tanvox-careers-career-application-form">
          <FormKit
            key={role}
            kind="career-application"
            initial={{ role }}
            submitLabel="Submit application"
            steps={[{ title: 'Application', fields: CAREER_FORM_FIELDS }]}
            success={CAREER_FORM_SUCCESS}
          />
        </div>
      </Section>
    </div>
  );
}
