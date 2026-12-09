import { usePageMeta } from '../../../hooks/usePageMeta';
import { NotFoundContent } from '../components/NotFoundContent/NotFoundContent';
import './NotFound.css';

export default function NotFound() {
  usePageMeta('Page not found | Tanvox Technologies');

  return (
    <div className="tanvox-pg-page tanvox-system-page-not-found-page">
      <NotFoundContent />
    </div>
  );
}
