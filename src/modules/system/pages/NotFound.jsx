import { usePageMeta } from '../../../hooks/usePageMeta';
import { Button } from '../../../components/common/Button/Button';

export default function NotFound() {
  usePageMeta('Page not found | Tanvox Technologies');
  return (
    <div className="tanvox-pg-page tanvox-pg-notfound">
      <div>
        <div className="tanvox-pg-notfound-code" aria-hidden="true">404</div>
        <h1 className="tanvox-pg-h2">This page has moved or does not exist</h1>
        <p className="tanvox-pg-lead" style={{ marginInline: 'auto' }}>Try one of these pages.</p>
        <div className="tanvox-pg-actions tanvox-pg-actions-center">
          <Button to="/services" variant="primary">Services</Button>
          <Button to="/products" variant="ghost">Products</Button>
          <Button to="/contact" variant="ghost">Contact</Button>
        </div>
      </div>
    </div>
  );
}
