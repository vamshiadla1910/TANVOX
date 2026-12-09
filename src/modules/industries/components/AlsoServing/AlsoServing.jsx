import { Chips, Section } from '../../../../components/shared/PageKit/PageKit';
import { ALSO_SERVING } from '../../data/industriesData';
import './AlsoServing.css';

export function AlsoServing() {
  return (
    <div className="tanvox-industries-also-serving">
      <Section tone="alt" eyebrow="Also serving" title="More sectors">
        <Chips items={ALSO_SERVING} />
      </Section>
    </div>
  );
}
