import { useState } from 'react';
import './InstructionsModal.css';

export default function InstructionsModal({
  isOpen,
  requireConfirmation = false,
  onClose,
  onConfirm,
}) {
  const [checks, setChecks] = useState({
    readAll: false,
    acceptTerms: false,
  });

  if (!isOpen) return null;

  const canProceed = checks.readAll && checks.acceptTerms;

  const handleCheck = (e) => {
    const { name, checked } = e.target;
    setChecks((prev) => ({ ...prev, [name]: checked }));
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="instructions-title"
      onClick={requireConfirmation ? undefined : onClose}
    >
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="modal-drag-handle" aria-hidden="true" />
        <div className="modal-header">
          <h2 id="instructions-title">INSTRUCTIONS</h2>
          {!requireConfirmation && (
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Close instructions"
            >
              ×
            </button>
          )}
        </div>

        <div className="modal-body">
          <ul className="inst-list">
            <li>
              The registration fee is{' '}
              <strong className="inst-strong">₹200 </strong>per team.
            </li>
            <li>
              Please enter your{' '}
              <strong className="inst-strong">
                correct Full Name, Email ID, and Phone Number
              </strong>
              . These details 
              <strong> cannot be changed </strong>later.
            </li>
            <li>
              All communication, resources, and admit cards will be sent to your
              registered Email ID.{' '}
              <strong className="inst-strong">
                Ensure your email is active and correct.
              </strong>
            </li>
            <li>
              <strong className="inst-strong">
                Squad Eligibility (Academic Year 2026):
              </strong>
              <ul className="inst-sublist">
                <li>
                  <strong className="inst-squad-name">Sparks Squad:</strong>{' '}
                  Class 6 &amp; 6, 6 &amp; 7, 6 &amp; 8, 7 &amp; 7, 7 &amp; 8, 8 &amp; 8
                </li>
                <li>
                  <strong className="inst-squad-name">Juniors Squad:</strong>{' '}
                  Class 9 &amp; 9, 9 &amp; 10, or 10 &amp; 10.
                </li>
                <li>
                  <strong className="inst-squad-name">Hauts Squad:</strong>{' '}
                  Class 11 &amp; 11, 11 &amp; 12, or 12 &amp; 12.
                </li>
              </ul>
            </li>
            <li>
              After clicking{' '}
              <strong className="inst-strong">&lsquo;Pay Now&rsquo;</strong>, you
              will be redirected to the payment portal. After a successful
              payment,{' '}
              <strong>DO NOT CLOSE OR REFRESH</strong> the
              window. Wait to be redirected back to the Success Page.
            </li>
            <li>
              If the payment is deducted but you do not receive a Roll Number
              within <strong className="inst-strong">1 hour</strong>, please
              email us immediately at{' '}
              <a href="mailto:technothlon.iitg@gmail.com">
                <strong>technothlon.iitg@gmail.com</strong>
              </a>
              .
            </li>
            <li>
              <strong className="inst-strong">Password Format:</strong> Your
              password will be a combination of both team members&rsquo; birth
              dates in DDMMYYYY format.
            </li>
            <li>
              If your online registration fails 2-3 times, please contact any{' '}
              <a className="inst-strong" href='https://technothlon.techniche.org.in/contactus'>Zonal Head</a> for 
              assistance.
            </li>
            <li className="inst-disclaimer-item">
              <strong className="inst-disclaimer-label">Disclaimer:</strong>{' '}
              Ensure all provided information is accurate. Any false information
              will result in immediate disqualification without refund.
            </li>
          </ul>

          {requireConfirmation && (
            <div className="modal-confirm-footer">
              <div className="modal-checks">
                <label className="agreement-item">
                  <input
                    type="checkbox"
                    name="readAll"
                    checked={checks.readAll}
                    onChange={handleCheck}
                  />
                  <span>
                    I have read the instructions carefully{' '}
                    <span className="req-star">*</span>
                  </span>
                </label>

                <label className="agreement-item">
                  <input
                    type="checkbox"
                    name="acceptTerms"
                    checked={checks.acceptTerms}
                    onChange={handleCheck}
                  />
                  <span>
                    I confirm my details will be accurate and cannot be changed
                    later <span className="req-star">*</span>
                  </span>
                </label>
              </div>

              <button
                type="button"
                className="modal-proceed-btn"
                disabled={!canProceed}
                onClick={onConfirm}
              >
                Agree & Proceed 
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
