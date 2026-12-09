import { PageHero } from '../../../../components/shared/PageKit/PageKit';
import './ContactHero.css';

export function ContactHero() {
  return (
    <div className="tanvox-contact-contact-hero tanvox-module-hero">
      <PageHero
        eyebrow="Contact"
        title="Let’s talk about what you want to build"
        lead="Tell us about your project, partnership or support request."
      />
    </div>
  );
}
