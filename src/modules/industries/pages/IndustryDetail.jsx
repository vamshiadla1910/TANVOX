import { useParams } from 'react-router-dom';
import { getIndustry } from '../data/industriesData';
import { IndustryDetailHero } from '../components/IndustryDetailHero/IndustryDetailHero';
import { IndustryChallenges } from '../components/IndustryChallenges/IndustryChallenges';
import { IndustrySolutions } from '../components/IndustrySolutions/IndustrySolutions';
import { IndustryProof } from '../components/IndustryProof/IndustryProof';
import { IndustryDetailCta } from '../components/IndustryDetailCta/IndustryDetailCta';
import NotFound from '../../system/pages/NotFound';
import './IndustryDetail.css';

export function IndustryDetail() {
  const { slug } = useParams();
  const ind = getIndustry(slug);
  if (!ind) return <NotFound />;

  return (
    <div className="tanvox-pg-page tanvox-industries-page-industry-detail-page">
      <IndustryDetailHero industry={ind} />
      <IndustryChallenges challenges={ind.challenges} />
      <IndustrySolutions solutions={ind.build} />
      <IndustryProof industry={ind} />
      <IndustryDetailCta title={ind.cta} />
    </div>
  );
}
