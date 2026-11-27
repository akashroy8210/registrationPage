import './PaymentStep.css';

export default function PaymentStep({ team, paymentStatus }) {
  const centre = [team.city, team.state].filter(Boolean).join(', ');
  const isFailed = paymentStatus === 'failed';

  return (
    <div className="step-content">
      <h2 className="form-section-heading">Payment</h2>

      {isFailed && (
        <div className="error-banner" role="alert">
          <strong>Payment failed.</strong> Your team is not registered yet and
          you have not been charged by this attempt. Please try again.
        </div>
      )}

      <div className="summary-card payment-summary-card">
        <h3 className="payment-card-title">Payment summary</h3>
        <div className="payment-line">
          <span>Team registration fee</span>
          <span>₹200</span>
        </div>
        <div className="payment-line">
          <span>Participants</span>
          <span>2 students</span>
        </div>
        <div className="payment-total-line">
          <span>Total payable</span>
          <strong>₹200</strong>
        </div>
      </div>

      {!isFailed && (
        <div className="summary-card">
          <h3 className="payment-card-title">Registering</h3>
          <dl className="summary-grid summary-grid-2">
            <div>
              <dt>Student 1</dt>
              <dd>
                {team.name1 || '—'} · Class {team.class1 || '—'}
              </dd>
            </div>
            <div>
              <dt>Student 2</dt>
              <dd>
                {team.name2 || '—'} · Class {team.class2 || '—'}
              </dd>
            </div>
            <div>
              <dt>Squad</dt>
              <dd>
                {team.squad ? `${team.squad} Squad` : '—'} ·{' '}
                {team.language || '—'}
              </dd>
            </div>
            <div>
              <dt>Centre</dt>
              <dd>{centre || '—'}</dd>
            </div>
          </dl>
        </div>
      )}

      <div className="notice-box">
        <strong>Important:</strong> After clicking ‘Pay Now’, you will be redirected to the payment portal. After a successful payment, DO NOT CLOSE OR REFRESH the window. Wait to be redirected back to the Success Page.
If the payment is deducted but you do not receive a Roll Number within 1 hour, please email us immediately at technothlon.iitg@gmail.com.
      </div>
    </div>
  );
}

