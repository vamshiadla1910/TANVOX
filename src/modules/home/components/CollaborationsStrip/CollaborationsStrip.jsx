import { Button } from '../../../../components/common/Button/Button';
import { Chips } from '../../../../components/shared/PageKit/PageKit';
import '../../../../components/shared/PageKit/PageKit.css';

/**
 * Homepage "Collaborations strip" (dev document, recommended order #7).
 * TODO(content owner): swap the chips for real partner / client logos once you can show them.
 */
export function CollaborationsStrip() {
  return (
    <section className="tanvox-pg-strip" id="collaborations">
      <div className="tanvox-pg-container">
        <span className="tanvox-pg-eyebrow">(06) Collaborations</span>
        <div className="tanvox-pg-strip-row">
          <div>
            <h2 className="tanvox-pg-h2">Build with Tanvox</h2>
            <p style={{ marginTop: 12 }}>We work with organizations that want to deliver better technology together.</p>
          </div>
          <Button to="/collaborations" variant="ghost">
            Partner with us
          </Button>
        </div>
        <div style={{ marginTop: 24 }}>
          <Chips items={['Government organizations', 'Enterprise solution providers', 'Cybersecurity firms', 'AI and data analytics companies']} />
        </div>
      </div>
    </section>
  );
}
