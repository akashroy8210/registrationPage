import './ReviewStep.css';

function formatDate(dateStr) {
  if (!dateStr) return '—';
  const ddmmyyyy = /^(\d{2})\s*\/\s*(\d{2})\s*\/\s*(\d{4})$/.exec(dateStr.trim());
  const parsed = ddmmyyyy
    ? new Date(Number(ddmmyyyy[3]), Number(ddmmyyyy[2]) - 1, Number(ddmmyyyy[1]))
    : new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function StudentSummaryCard({ title, student, onEdit }) {
  return (
    <div className="summary-card">
      <div className="summary-card-header">
        <h3>{title}</h3>
        <button type="button" className="edit-link" onClick={onEdit}>
          Edit
        </button>
      </div>
      <dl className="summary-grid">
        <div>
          <dt>Name</dt>
          <dd>{student.name || '—'}</dd>
        </div>
        <div>
          <dt>Date of birth</dt>
          <dd>{formatDate(student.dob)}</dd>
        </div>
        <div>
          <dt>Mobile</dt>
          <dd>
            {student.code} {student.contact || '—'}
          </dd>
        </div>
        <div>
          <dt>Class</dt>
          <dd>{student.className ? `Class ${student.className}` : '—'}</dd>
        </div>
        <div className="summary-span-email">
          <dt>Email</dt>
          <dd>{student.email || '—'}</dd>
        </div>
        <div className="summary-span-school">
          <dt>School</dt>
          <dd>{student.school || '—'}</dd>
        </div>
      </dl>
    </div>
  );
}

export default function ReviewStep({
  team,
  agreements,
  onAgreementChange,
  onEditStep,
}) {
  const locationParts = [team.city, team.state, team.country].filter(Boolean);

  return (
    <div className="step-content">
      <h2 className="form-section-heading">Review your registration</h2>

      <div className="review-cards">
        <StudentSummaryCard
          title="Student 1"
          student={{
            name: team.name1,
            dob: team.dob1,
            code: team.code1,
            contact: team.contact1,
            className: team.class1,
            email: team.email1,
            school: team.school1,
          }}
          onEdit={() => onEditStep(1)}
        />

        <StudentSummaryCard
          title="Student 2"
          student={{
            name: team.name2,
            dob: team.dob2,
            code: team.code2,
            contact: team.contact2,
            className: team.class2,
            email: team.email2,
            school: team.school2,
          }}
          onEdit={() => onEditStep(2)}
        />

        <div className="summary-card">
          <div className="summary-card-header">
            <h3>Team</h3>
            <button
              type="button"
              className="edit-link"
              onClick={() => onEditStep(3)}
            >
              Edit
            </button>
          </div>
          <dl className="summary-grid">
            <div>
              <dt>Squad</dt>
              <dd>{team.squad ? `${team.squad} Squad` : '—'}</dd>
            </div>
            <div>
              <dt>Language</dt>
              <dd>{team.language || '—'}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{locationParts.join(', ') || '—'}</dd>
            </div>
            <div>
              <dt>Referral</dt>
              <dd>{team.view || '—'}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="review-fee-row">
        <span>Registration fee</span>
        <strong>₹200</strong>
      </div>

      <div className="agreements-list">
        <label className="agreement-item">
          <input
            type="checkbox"
            name="readInstructions"
            checked={agreements.readInstructions}
            onChange={onAgreementChange}
          />
          <span>
            I have read the instructions carefully.{' '}
            <span className="req-star">*</span>
          </span>
        </label>

        <label className="agreement-item">
          <input
            type="checkbox"
            name="confirmDetails"
            checked={agreements.confirmDetails}
            onChange={onAgreementChange}
          />
          <span>
            I confirm that my details are correct and understand that certain
            details cannot be changed later.{' '}
            <span className="req-star">*</span>
          </span>
        </label>
      </div>
    </div>
  );
}

