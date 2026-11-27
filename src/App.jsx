import { useMemo, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import { DesktopSidebar, MobileStepper } from './components/Stepper';
import InstructionsModal from './components/InstructionsModal';
import StudentStep from './components/StudentStep';
import TeamStep from './components/TeamStep';
import ReviewStep from './components/ReviewStep';
import PaymentStep from './components/PaymentStep';
import SuccessStep from './components/SuccessStep';
import { validateDob, validateMobile } from './utils/validation';
import './App.css';

const ALL_CLASSES = ['6', '7', '8', '9', '10', '11', '12'];

const SQUAD_RULES = [
  { name: 'Sparks', classes: ['6', '7', '8'] },
  { name: 'Juniors', classes: ['9', '10'] },
  { name: 'Hauts', classes: ['11', '12'] },
];

function getAllowedClassesForClass1(class1) {
  const rule = SQUAD_RULES.find((item) => item.classes.includes(class1));
  return rule ? rule.classes : ALL_CLASSES;
}

function getSquad(class1, class2) {
  const rule = SQUAD_RULES.find((item) => item.classes.includes(class1));
  if (!rule) {
    return {
      squad: '',
      error: 'Please select a valid class for Student 1 first.',
    };
  }
  if (class2 && !rule.classes.includes(class2)) {
    return {
      squad: '',
      error: `Student 2 must be in Class ${rule.classes.join(' or ')} to match ${rule.name} Squad.`,
    };
  }
  return { squad: rule.name, error: '' };
}

const COUNTRIES = ['India', 'Nepal', 'Bhutan', 'Bangladesh', 'Other'];
const STATES = [
  'Assam',
  'Bihar',
  'Delhi',
  'Gujarat',
  'Karnataka',
  'Maharashtra',
  'Rajasthan',
  'Tamil Nadu',
  'Uttar Pradesh',
  'West Bengal',
];
const CITIES = [
  'Guwahati',
  'Bengaluru',
  'Chennai',
  'Delhi',
  'Hyderabad',
  'Jaipur',
  'Kolkata',
  'Mumbai',
  'Patna',
  'Pune',
];

function getInitialSchoolState() {
  const params = new URLSearchParams(window.location.search);
  const sharedSchool = params.get('school') || '';
  const school1 = sharedSchool || params.get('school1') || '';
  const school2 = sharedSchool || params.get('school2') || '';

  return {
    school1,
    school2,
    lockSchool1: Boolean(params.get('school') || params.get('school1')),
    lockSchool2: Boolean(params.get('school') || params.get('school2')),
  };
}

export default function App() {
  const initialSchools = useMemo(() => getInitialSchoolState(), []);

  const [currentStep, setCurrentStep] = useState(1);
  const [stepDirection, setStepDirection] = useState('forward');
  const [showInstructions, setShowInstructions] = useState(true);
  const [hasAcceptedInstructions, setHasAcceptedInstructions] = useState(false);
  const [showValidation, setShowValidation] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState('idle'); // 'idle' | 'processing' | 'failed' | 'success'
  const [rollNumber] = useState('TCH-000000');

  const [team, setTeam] = useState({
    name1: '',
    dob1: '',
    code1: '+91',
    contact1: '',
    email1: '',
    confirmEmail1: '',
    school1: initialSchools.school1,
    class1: '',
    name2: '',
    dob2: '',
    code2: '+91',
    contact2: '',
    email2: '',
    confirmEmail2: '',
    school2: initialSchools.school2,
    class2: '',
    squad: '',
    language: '',
    country: 'India',
    state: '',
    city: '',
    view: '',
  });

  const [agreements, setAgreements] = useState({
    readInstructions: false,
    confirmDetails: false,
  });


  // handle contact & class details
  const handleInput = (e) => {
    const { name, value } = e.target;
    const nextValue =
      name === 'contact1' || name === 'contact2'
        ? value.replace(/\D/g, '').slice(0, 10)
        : value;

    setTeam((prev) => {
      if (name === 'class1') {
        const allowed = getAllowedClassesForClass1(nextValue);
        const nextClass2 = allowed.includes(prev.class2) ? prev.class2 : '';
        const { squad } = getSquad(nextValue, nextClass2);
        return {
          ...prev,
          class1: nextValue,
          class2: nextClass2,
          squad,
        };
      }

      if (name === 'class2') {
        const { squad } = getSquad(prev.class1, nextValue);
        return {
          ...prev,
          class2: nextValue,
          squad,
        };
      }

      return { ...prev, [name]: nextValue };
    });
  };

  // handle school  details 
  const handleSchool1Change = (e) => {
    if (initialSchools.lockSchool1) return;
    setTeam((prev) => ({ ...prev, school1: e.target.value }));
  };

  // handle school  details 

  const handleSchool2Change = (e) => {
    if (initialSchools.lockSchool2) return;
    setTeam((prev) => ({ ...prev, school2: e.target.value }));
  };


  const handleAgreementChange = (e) => {
    const { name, checked } = e.target;
    setAgreements((prev) => ({ ...prev, [name]: checked }));
  };

  const squadResult = getSquad(team.class1, team.class2);

  //checking student validity
  const isStudentValid = (n) => {
    const email = team[`email${n}`].trim();
    const confirmEmail = team[`confirmEmail${n}`].trim();
    const squadValid = n === 2 ? !squadResult.error : true;
    return Boolean(
      team[`name${n}`].trim() &&
        !validateDob(team[`dob${n}`]) &&
        !validateMobile(team[`contact${n}`]) &&
        email &&
        confirmEmail &&
        email === confirmEmail &&
        team[`school${n}`].trim() &&
        team[`class${n}`] &&
        squadValid
    );
  };

  //checking team validity 
  const isTeamValid = Boolean(
    team.squad &&
      team.language &&
      team.country.trim() &&
      team.state.trim() &&
      team.city.trim() &&
      team.view
  );

  const isPayEnabled =
    agreements.readInstructions && agreements.confirmDetails;

  const handleNext = (e) => {
    e.preventDefault();

    if (currentStep === 1 && !isStudentValid(1)) {
      setShowValidation(true);
      return;
    }
    if (currentStep === 2 && !isStudentValid(2)) {
      setShowValidation(true);
      return;
    }
    if (currentStep === 3 && !isTeamValid) {
      setShowValidation(true);
      return;
    }
    if (currentStep === 4 && !isPayEnabled) {
      return;
    }

    if (currentStep < 5) {
      setShowValidation(false);
      setStepDirection('forward');
      setCurrentStep((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (currentStep === 5 && paymentStatus !== 'success') {
      handlePayment();
    }
  };

  const handleBack = () => {
    setShowValidation(false);
    setStepDirection('back');
    if (currentStep === 5 && paymentStatus === 'failed') {
      setPaymentStatus('idle');
      setCurrentStep(4);
      return;
    }
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleEditStep = (step) => {
    setShowValidation(false);
    setStepDirection('back');
    setCurrentStep(step);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePayment = () => {
    setPaymentStatus('processing');
    // Hook your backend payment/registration API call here.
    setTimeout(() => {
      setPaymentStatus('success');
    }, 500);
  };

  const handleLogoClick = () => {
    window.location.href = 'https://technothlon.techniche.org.in';
  };

  const primaryButtonLabel = (() => {
    if (currentStep === 3) return 'Review registration';
    if (currentStep === 4) return 'Continue to payment';
    if (currentStep === 5) {
      if (paymentStatus === 'processing') return 'Processing...';
      if (paymentStatus === 'failed') return 'Retry payment ₹200';
      if (paymentStatus === 'success') return 'Return to website';
      return 'Pay ₹200';
    }
    return 'Continue';
  })();

  const handleConfirmInstructions = () => {
    setHasAcceptedInstructions(true);
    setShowInstructions(false);
    setAgreements((prev) => ({ ...prev, readInstructions: true }));
  };

  const isSuccess = paymentStatus === 'success';

  return (
    <div className="reg-page">
      <Header onLogoClick={handleLogoClick} />

      <main className="reg-main">
        <div className="reg-card">
          <DesktopSidebar
            currentStep={currentStep}
            isSuccess={isSuccess}
            onOpenInstructions={() => setShowInstructions(true)}
          />

          <MobileStepper
            currentStep={currentStep}
            isSuccess={isSuccess}
            onOpenInstructions={() => setShowInstructions(true)}
          />

          <form className="reg-form-panel" onSubmit={handleNext}>
            <div
              key={`${currentStep}-${isSuccess ? 'done' : 'form'}`}
              className={`step-transition is-${stepDirection}`}
            >
              {currentStep === 1 && (
                <StudentStep
                  studentNumber={1}
                  team={team}
                  onChange={handleInput}
                  onSchoolChange={handleSchool1Change}
                  isSchoolLocked={initialSchools.lockSchool1}
                  showValidation={showValidation}
                />
              )}

              {currentStep === 2 && (
                <StudentStep
                  studentNumber={2}
                  team={team}
                  onChange={handleInput}
                  onSchoolChange={handleSchool2Change}
                  isSchoolLocked={initialSchools.lockSchool2}
                  showValidation={showValidation}
                  allowedClasses={getAllowedClassesForClass1(team.class1)}
                  squadError={squadResult.error}
                />
              )}

              {currentStep === 3 && (
                <TeamStep
                  team={team}
                  onChange={handleInput}
                  countries={COUNTRIES}
                  states={STATES}
                  cities={CITIES}
                />
              )}

              {currentStep === 4 && (
                <ReviewStep
                  team={team}
                  agreements={agreements}
                  onAgreementChange={handleAgreementChange}
                  onEditStep={handleEditStep}
                />
              )}

              {currentStep === 5 && !isSuccess && (
                <PaymentStep team={team} paymentStatus={paymentStatus} />
              )}

              {currentStep === 5 && isSuccess && (
                <SuccessStep team={team} rollNumber={rollNumber} />
              )}
            </div>

            <div
              className={`reg-actions ${currentStep === 1 || isSuccess ? 'is-end-only' : ''}`}
            >
              {currentStep > 1 && !isSuccess && (
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={handleBack}
                  disabled={paymentStatus === 'processing'}
                >
                  {currentStep === 5 && paymentStatus === 'failed'
                    ? 'Back to review'
                    : 'Back'}
                </button>
              )}

              {isSuccess ? (
                <button
                  type="button"
                  className="btn-primary"
                  onClick={handleLogoClick}
                >
                  {primaryButtonLabel}
                </button>
              ) : (
                <button
                  type="submit"
                  className="btn-primary"
                  disabled={
                    (currentStep === 4 && !isPayEnabled) ||
                    paymentStatus === 'processing'
                  }
                >
                  {primaryButtonLabel}
                </button>
              )}
            </div>
          </form>
        </div>
      </main>

      <Footer />

      <InstructionsModal
        isOpen={showInstructions}
        requireConfirmation={!hasAcceptedInstructions}
        onClose={() => setShowInstructions(false)}
        onConfirm={handleConfirmInstructions}
      />
    </div>
  );
}
