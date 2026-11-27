import './SuccessStep.css';

export default function SuccessStep({ team, rollNumber }) {
  const centre = [team.city, team.state, team.country].filter(Boolean).join(', ');

  return (
    <div className="step-content success-step">
      <div className="success-header">
        <span className="success-badge" aria-hidden="true">
          ✓
        </span>
        <h2 className="step-page-title">Registration successful</h2>
      </div>

      <div className="roll-number-box">
        <span className="roll-caption">Team roll number (sample)</span>
        <strong className="roll-value">{rollNumber}</strong>
      </div>

      <div className="summary-card">
        <dl className="summary-grid summary-grid-2">
          <div>
            <dt>Student 1</dt>
            <dd>{team.name1 || '—'}</dd>
          </div>
          <div>
            <dt>Student 2</dt>
            <dd>{team.name2 || '—'}</dd>
          </div>
          <div>
            <dt>Squad</dt>
            <dd>{team.squad ? `${team.squad} Squad` : '—'}</dd>
          </div>
          <div>
            <dt>Language</dt>
            <dd>{team.language || '—'}</dd>
          </div>
          <div>
            <dt>Centre</dt>
            <dd>{centre || '—'}</dd>
          </div>
          <div>
            <dt>Payment</dt>
            <dd className="paid-status">₹200 paid ✓</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

