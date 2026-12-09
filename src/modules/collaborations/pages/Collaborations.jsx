import { usePageMeta } from '../../../hooks/usePageMeta';
import { CollaborationsHero } from '../components/CollaborationsHero/CollaborationsHero';
import { PartnershipTypes } from '../components/PartnershipTypes/PartnershipTypes';
import { PartnerBenefits } from '../components/PartnerBenefits/PartnerBenefits';
import { PartnerEnquiry } from '../components/PartnerEnquiry/PartnerEnquiry';
import './Collaborations.css';

export function Collaborations() {
  usePageMeta(
    'Partner with Tanvox Technologies',
    'Solution providers, security firms and analytics companies: build and sell together with Tanvox.'
  );

  return (
    <div className="tanvox-pg-page tanvox-collaborations-page-collaborations-page">
      <CollaborationsHero />
      <PartnershipTypes />
      <PartnerBenefits />
      <PartnerEnquiry />
    </div>
  );
}
