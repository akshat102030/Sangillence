import { useRef, useState } from 'react';
import { Send, ShieldCheck } from 'lucide-react';
import { submitDemoRequest } from '../../../services/demoRequestService';
import {
  DEMO_FORM_LIMITS,
  DEMO_INTEREST_OPTIONS,
  DEMO_ROLE_OPTIONS,
  validateDemoField,
  validateDemoForm,
} from '../../../utils/demoFormValidation';
import { GlassButton, GlassDivider } from '../../ui';
import DemoFormField from './DemoFormField';
import DemoSubmissionStatus from './DemoSubmissionStatus';

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  organization: '',
  role: '',
  areaOfInterest: '',
  message: '',
};

const FIELD_ORDER = [
  'fullName',
  'email',
  'organization',
  'role',
  'areaOfInterest',
  'message',
];

/**
 * Modular Book a Demo request form handling client validation,
 * field-error focus, duplicate submission locks, and truthful submission outcomes.
 */
function DemoRequestForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [submissionResult, setSubmissionResult] = useState(null);

  const submittingLockRef = useRef(false);
  const fieldRefs = useRef({});

  const isSubmitting = status === 'submitting';

  const setFieldRef = (name) => (node) => {
    fieldRefs.current[name] = node;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);

    if (errors[name]) {
      const nextFieldError = validateDemoField(name, nextValues);
      setErrors((prev) => {
        const updated = { ...prev };
        if (nextFieldError) {
          updated[name] = nextFieldError;
        } else {
          delete updated[name];
        }
        return updated;
      });
    }

    if (status === 'error' || status === 'unavailable') {
      setStatus('idle');
      setSubmissionResult(null);
    }
  };

  const focusFirstInvalid = (fieldErrors) => {
    for (const fieldName of FIELD_ORDER) {
      if (fieldErrors[fieldName] && fieldRefs.current[fieldName]) {
        fieldRefs.current[fieldName].focus();
        break;
      }
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submittingLockRef.current) return;

    const { isValid, errors: validationErrors, sanitizedValues } =
      validateDemoForm(values);

    if (!isValid) {
      setErrors(validationErrors);
      focusFirstInvalid(validationErrors);
      return;
    }

    setErrors({});
    submittingLockRef.current = true;
    setStatus('submitting');
    setSubmissionResult(null);

    try {
      const result = await submitDemoRequest(sanitizedValues);
      setSubmissionResult(result);

      if (result.ok) {
        setStatus('success');
      } else {
        if (result.fieldErrors) {
          setErrors(result.fieldErrors);
          focusFirstInvalid(result.fieldErrors);
        }
        setStatus(result.status === 'unavailable' ? 'unavailable' : 'error');
      }
    } finally {
      submittingLockRef.current = false;
    }
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setStatus('idle');
    setSubmissionResult(null);
  };

  if (status === 'success') {
    return (
      <DemoSubmissionStatus
        state={status}
        result={submissionResult}
        onReset={handleReset}
      />
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <DemoFormField
          ref={setFieldRef('fullName')}
          id="demo-full-name"
          name="fullName"
          label="Full Name"
          type="text"
          value={values.fullName}
          onChange={handleChange}
          error={errors.fullName}
          required
          disabled={isSubmitting}
          maxLength={DEMO_FORM_LIMITS.fullNameMax}
          autoComplete="name"
          placeholder="Your full name"
        />

        <DemoFormField
          ref={setFieldRef('email')}
          id="demo-email"
          name="email"
          label="Work Email"
          type="email"
          value={values.email}
          onChange={handleChange}
          error={errors.email}
          required
          disabled={isSubmitting}
          maxLength={DEMO_FORM_LIMITS.emailMax}
          autoComplete="email"
          placeholder="you@organization.com"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <DemoFormField
          ref={setFieldRef('organization')}
          id="demo-organization"
          name="organization"
          label="Organization / Centre"
          type="text"
          value={values.organization}
          onChange={handleChange}
          error={errors.organization}
          disabled={isSubmitting}
          maxLength={DEMO_FORM_LIMITS.organizationMax}
          autoComplete="organization"
          placeholder="Clinic, centre, or family"
        />

        <DemoFormField
          ref={setFieldRef('role')}
          id="demo-role"
          name="role"
          label="Your Role"
          as="select"
          value={values.role}
          onChange={handleChange}
          error={errors.role}
          required
          disabled={isSubmitting}
          options={DEMO_ROLE_OPTIONS}
          placeholder="Select your role"
        />
      </div>

      <DemoFormField
        ref={setFieldRef('areaOfInterest')}
        id="demo-interest"
        name="areaOfInterest"
        label="Area of Interest"
        as="select"
        value={values.areaOfInterest}
        onChange={handleChange}
        error={errors.areaOfInterest}
        required
        disabled={isSubmitting}
        options={DEMO_INTEREST_OPTIONS}
        placeholder="What would you like to explore?"
      />

      <DemoFormField
        ref={setFieldRef('message')}
        id="demo-message"
        name="message"
        label="Additional Context"
        as="textarea"
        rows={3}
        value={values.message}
        onChange={handleChange}
        error={errors.message}
        disabled={isSubmitting}
        maxLength={DEMO_FORM_LIMITS.messageMax}
        placeholder="Share general questions or what workflows you would like to walk through..."
        hint="Privacy reminder: Please do not share children's names, medical histories, or clinical reports."
      />

      {/* Privacy & Data Minimization Notice */}
      <div className="flex items-start gap-2.5 p-3 rounded-[var(--sg-radius-md)] bg-[var(--sg-brand-tint)] border border-[var(--sg-border-subtle)]">
        <ShieldCheck
          size={16}
          className="shrink-0 mt-0.5 text-[var(--sg-accent-blue)]"
          aria-hidden="true"
        />
        <p className="text-[length:var(--sg-text-caption-size)] leading-[var(--sg-leading-caption)] text-[var(--sg-text-secondary)]">
          Contact details are used solely to respond to your NaiviSense demonstration
          inquiry. Do not include personal child or clinical information.
        </p>
      </div>

      <DemoSubmissionStatus
        state={status}
        result={submissionResult}
        onReset={handleReset}
      />

      <GlassDivider spacing="none" />

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <GlassButton
          type="submit"
          variant="primary"
          size="large"
          disabled={isSubmitting}
          leftIcon={<Send size={16} />}
        >
          {isSubmitting ? 'Submitting...' : 'Request Demo'}
        </GlassButton>

        <span className="text-[length:var(--sg-text-caption-size)] text-[var(--sg-text-muted)]">
          Required fields marked with *
        </span>
      </div>
    </form>
  );
}

export default DemoRequestForm;
