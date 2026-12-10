/**
 * Validation rules, limits, and option definitions for the NaiviSense
 * Book a Demo form. Pure helpers reused by UI and submission layers.
 */
export const DEMO_FORM_LIMITS = {
  fullNameMin: 2,
  fullNameMax: 80,
  emailMax: 120,
  organizationMax: 120,
  messageMax: 600,
};

export const DEMO_ROLE_OPTIONS = [
  { value: 'parent_caregiver', label: 'Parent / Caregiver' },
  { value: 'therapist', label: 'Therapist' },
  { value: 'clinical_professional', label: 'Clinical Professional' },
  { value: 'centre_administrator', label: 'Centre Administrator' },
  { value: 'other', label: 'Other' },
];

export const DEMO_INTEREST_OPTIONS = [
  { value: 'general_overview', label: 'General Product Overview' },
  { value: 'child_profiles', label: 'Child Profiles' },
  { value: 'assessments', label: 'Assessments' },
  { value: 'clinical_insights', label: 'Clinical Insights' },
  { value: 'therapist_planning', label: 'Therapist Planning' },
  { value: 'home_activities', label: 'Home Activities' },
  { value: 'progress_tracking', label: 'Progress Tracking' },
];

const EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const VALID_ROLE_VALUES = new Set(DEMO_ROLE_OPTIONS.map((item) => item.value));
const VALID_INTEREST_VALUES = new Set(DEMO_INTEREST_OPTIONS.map((item) => item.value));

export function normalizeDemoFormValues(raw = {}) {
  return {
    fullName: typeof raw.fullName === 'string' ? raw.fullName.trim() : '',
    email: typeof raw.email === 'string' ? raw.email.trim().toLowerCase() : '',
    organization: typeof raw.organization === 'string' ? raw.organization.trim() : '',
    role: typeof raw.role === 'string' ? raw.role.trim() : '',
    areaOfInterest:
      typeof raw.areaOfInterest === 'string' ? raw.areaOfInterest.trim() : '',
    message: typeof raw.message === 'string' ? raw.message.trim() : '',
  };
}

export function validateDemoField(fieldName, rawValues) {
  const values = normalizeDemoFormValues(rawValues);

  switch (fieldName) {
    case 'fullName': {
      if (!values.fullName) return 'Please enter your full name.';
      if (values.fullName.length < DEMO_FORM_LIMITS.fullNameMin) {
        return `Full name must be at least ${DEMO_FORM_LIMITS.fullNameMin} characters.`;
      }
      if (values.fullName.length > DEMO_FORM_LIMITS.fullNameMax) {
        return `Full name cannot exceed ${DEMO_FORM_LIMITS.fullNameMax} characters.`;
      }
      return '';
    }
    case 'email': {
      if (!values.email) return 'Please enter your email address.';
      if (values.email.length > DEMO_FORM_LIMITS.emailMax) {
        return `Email cannot exceed ${DEMO_FORM_LIMITS.emailMax} characters.`;
      }
      if (!EMAIL_PATTERN.test(values.email)) {
        return 'Please enter a valid email address (e.g. name@example.com).';
      }
      return '';
    }
    case 'organization': {
      if (values.organization.length > DEMO_FORM_LIMITS.organizationMax) {
        return `Organization name cannot exceed ${DEMO_FORM_LIMITS.organizationMax} characters.`;
      }
      return '';
    }
    case 'role': {
      if (!values.role || !VALID_ROLE_VALUES.has(values.role)) {
        return 'Please select your role.';
      }
      return '';
    }
    case 'areaOfInterest': {
      if (!values.areaOfInterest || !VALID_INTEREST_VALUES.has(values.areaOfInterest)) {
        return 'Please select what you would like to explore.';
      }
      return '';
    }
    case 'message': {
      if (values.message.length > DEMO_FORM_LIMITS.messageMax) {
        return `Additional message cannot exceed ${DEMO_FORM_LIMITS.messageMax} characters.`;
      }
      return '';
    }
    default:
      return '';
  }
}

export function validateDemoForm(rawValues) {
  const sanitizedValues = normalizeDemoFormValues(rawValues);
  const fields = [
    'fullName',
    'email',
    'organization',
    'role',
    'areaOfInterest',
    'message',
  ];

  const errors = {};
  for (const field of fields) {
    const message = validateDemoField(field, sanitizedValues);
    if (message) {
      errors[field] = message;
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitizedValues,
  };
}
