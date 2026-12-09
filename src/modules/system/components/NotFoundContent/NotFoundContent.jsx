import { Button } from '../../../../components/common/Button/Button';
import { NOT_FOUND_ACTIONS, NOT_FOUND_CODE, NOT_FOUND_LEAD, NOT_FOUND_TITLE } from '../../data/notFoundData';
import './NotFoundContent.css';

export function NotFoundContent() {
  return (
    <div className="tanvox-pg-notfound tanvox-module-hero">
      <div>
        <div className="tanvox-pg-notfound-code" aria-hidden="true">{NOT_FOUND_CODE}</div>
        <h1 className="tanvox-pg-h2">{NOT_FOUND_TITLE}</h1>
        <p className="tanvox-pg-lead tanvox-system-not-found-content-lead">{NOT_FOUND_LEAD}</p>
        <div className="tanvox-pg-actions tanvox-pg-actions-center">
          {NOT_FOUND_ACTIONS.map((action) => (
            <Button key={action.label} to={action.to} variant={action.variant}>
              {action.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
