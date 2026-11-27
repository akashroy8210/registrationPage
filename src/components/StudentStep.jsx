import FloatingField from './FloatingField';
import { getTodayIsoDate, validateDob, validateMobile } from '../utils/validation';
import './StudentStep.css';

const DEFAULT_CLASSES = ['6', '7', '8', '9', '10', '11', '12'];

export default function StudentStep({
  studentNumber,
  team,
  onChange,
  onSchoolChange,
  isSchoolLocked,
  showValidation,
  allowedClasses = DEFAULT_CLASSES,
  squadError = '',
}) {
  const n = studentNumber;
  const nameKey = `name${n}`;
  const dobKey = `dob${n}`;
  const codeKey = `code${n}`;
  const contactKey = `contact${n}`;
  const emailKey = `email${n}`;
  const confirmEmailKey = `confirmEmail${n}`;
  const schoolKey = `school${n}`;
  const classKey = `class${n}`;

  const dobValue = team[dobKey];
  const rawDobError = validateDob(dobValue);
  const showDobError =
    (Boolean(dobValue) || showValidation) && Boolean(rawDobError);
  const dobError = showDobError ? rawDobError : '';

  const mobileValue = team[contactKey];
  const rawMobileError = validateMobile(mobileValue);
  const showMobileError =
    (mobileValue.length > 0 || showValidation) && Boolean(rawMobileError);
  const mobileError = showMobileError ? rawMobileError : '';

  const email = team[emailKey].trim();
  const confirmEmail = team[confirmEmailKey].trim();
  const hasConfirmInput = confirmEmail.length > 0;
  const emailsMatch = email.length > 0 && email === confirmEmail;
  const emailMismatch =
    (hasConfirmInput && email !== confirmEmail) ||
    (showValidation && (!email || !confirmEmail || email !== confirmEmail));

  return (
    <div className="step-content">
      <div className="form-section">
        <h3 className="form-section-heading">STUDENT INFORMATION {n}</h3>
        <div className="form-grid-2">
          <FloatingField label="Full name" htmlFor={nameKey}>
            <input
              type="text"
              id={nameKey}
              name={nameKey}
              autoComplete="off"
              placeholder="Enter full name"
              required
              value={team[nameKey]}
              onChange={onChange}
            />
          </FloatingField>

          <div className="field-group">
            <FloatingField
              label="Date of birth"
              htmlFor={dobKey}
              error={Boolean(dobError)}
            >
              <input
                type="date"
                id={dobKey}
                name={dobKey}
                max={getTodayIsoDate()}
                required
                aria-invalid={Boolean(dobError)}
                value={dobValue}
                onChange={onChange}
              />
            </FloatingField>
            {dobError && (
              <p className="field-error" role="alert">
                {dobError}
              </p>
            )}
          </div>

          <div className="field-group">
            <div className="phone-row">
              <FloatingField
                label="Code"
                htmlFor={codeKey}
                className="phone-code"
              >
                <input
                  type="text"
                  id={codeKey}
                  name={codeKey}
                  autoComplete="off"
                  value={team[codeKey]}
                  onChange={onChange}
                  aria-label="Country code"
                />
              </FloatingField>

              <FloatingField
                label="Mobile number"
                htmlFor={contactKey}
                className="phone-number"
                error={Boolean(mobileError)}
              >
                <input
                  type="tel"
                  inputMode="numeric"
                  id={contactKey}
                  name={contactKey}
                  autoComplete="off"
                  placeholder="9876543210"
                  maxLength={10}
                  required
                  aria-invalid={Boolean(mobileError)}
                  value={mobileValue}
                  onChange={onChange}
                />
              </FloatingField>
            </div>
            {mobileError && (
              <p className="field-error" role="alert">
                {mobileError}
              </p>
            )}
          </div>

          <FloatingField label="Email address" htmlFor={emailKey}>
            <input
              type="email"
              id={emailKey}
              name={emailKey}
              autoComplete="off"
              placeholder="name@example.com"
              required
              value={team[emailKey]}
              onChange={onChange}
            />
          </FloatingField>

          <div className="confirm-email-row">
            <FloatingField
              label="Confirm email address"
              htmlFor={confirmEmailKey}
              error={emailMismatch}
            >
              <input
                type="email"
                id={confirmEmailKey}
                name={confirmEmailKey}
                autoComplete="off"
                placeholder="Re-enter email"
                required
                aria-invalid={emailMismatch}
                value={team[confirmEmailKey]}
                onChange={onChange}
                onPaste={(e) => e.preventDefault()}
              />
            </FloatingField>

            {hasConfirmInput && (
              <div className="email-status" aria-live="polite">
                {!emailsMatch && (
                  <span className="status-error">
                    Email addresses do not match.
                  </span>
                )}
                {emailsMatch && (
                  <span className="status-success">✓ Emails match</span>
                )}
              </div>
            )}
          </div>

          <FloatingField
            label="School name"
            htmlFor={schoolKey}
            readOnly={isSchoolLocked}
          >
            <input
              type="text"
              id={schoolKey}
              name={schoolKey}
              autoComplete="off"
              placeholder="Enter school name"
              required
              value={team[schoolKey]}
              onChange={onSchoolChange}
              readOnly={isSchoolLocked}
            />
          </FloatingField>

          <div className="field-group">
            <FloatingField
              label="Class"
              htmlFor={classKey}
              error={Boolean(showValidation && squadError)}
            >
              <select
                id={classKey}
                name={classKey}
                required
                aria-invalid={Boolean(showValidation && squadError)}
                value={team[classKey]}
                onChange={onChange}
              >
                <option value="" disabled>
                  Select Class
                </option>
                {allowedClasses.map((cls) => (
                  <option key={cls} value={cls}>
                    Class {cls}
                  </option>
                ))}
              </select>
            </FloatingField>
            {n === 2 && squadError && (
              <p className="field-error" role="alert">
                {squadError}
              </p>
            )}
            {n === 2 && !squadError && team.squad && (
              <p className="helper">
                Auto-assigned: <strong>{team.squad} Squad</strong> (Classes{' '}
                {allowedClasses.join(', ')})
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
