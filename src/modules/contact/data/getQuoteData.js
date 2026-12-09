export const QUOTE_SERVICES = [
  'AI and Agents',
  'AI Security and Cybersecurity',
  'Software and SaaS Engineering',
  'Enterprise Platforms',
  'Cloud, DevOps and FinOps',
  'Managed Services and AMC',
  'Not sure',
];

export const QUOTE_PROJECT_TYPES = [
  'New product',
  'Upgrade of an existing system',
  'AI feature or agent',
  'Cloud migration',
  'Cloud cost reduction',
  'Support contract',
  'Not sure',
];

export const QUOTE_INDUSTRIES = [
  'Financial Services and FinTech',
  'Education and EdTech',
  'Healthcare and Professional Services',
  'Real Estate and Rental',
  'Enterprise and Corporate',
  'Startups and Technology Companies',
  'Retail and E-commerce',
  'Other',
];

// TODO(content owner): replace with budget ranges you are comfortable with.
export const QUOTE_BUDGETS = ['Under ₹5 lakh', '₹5–15 lakh', '₹15–50 lakh', 'Above ₹50 lakh', 'Not sure yet'];

export const QUOTE_TIMELINES = [
  'As soon as possible',
  'Within 1 to 3 months',
  '3 to 6 months',
  'More than 6 months',
  'Not sure yet',
];

export const QUOTE_STEPS = [
  {
    title: 'About you',
    fields: [
      { name: 'name', label: 'Full name', required: true, half: true, autoComplete: 'name' },
      { name: 'email', label: 'Work email', type: 'email', required: true, half: true, autoComplete: 'email' },
      { name: 'phone', label: 'Phone or WhatsApp', type: 'tel', required: true, half: true, autoComplete: 'tel' },
      { name: 'company', label: 'Company', half: true, autoComplete: 'organization' },
      { name: 'role', label: 'Your role' },
    ],
  },
  {
    title: 'Your project',
    fields: [
      { name: 'service', label: 'Service needed', type: 'select', required: true, options: QUOTE_SERVICES },
      { name: 'projectType', label: 'What do you need?', type: 'select', required: true, options: QUOTE_PROJECT_TYPES },
      { name: 'industry', label: 'Industry', type: 'select', options: QUOTE_INDUSTRIES },
      { name: 'description', label: 'Describe the project in a few lines', type: 'textarea', required: true, maxLength: 1000 },
      { name: 'attachment', label: 'Attach a document (optional, up to 10 MB)', type: 'file', maxMb: 10 },
    ],
  },
  {
    title: 'Scope',
    fields: [
      { name: 'platforms', label: 'Platforms', type: 'select', options: ['Web', 'Android', 'iOS', 'Web and mobile'], half: true },
      { name: 'existing', label: 'Do you have an existing system?', type: 'select', options: ['Yes', 'No'], half: true },
      { name: 'integrations', label: 'Systems it must connect to', help: 'Optional' },
      { name: 'timeline', label: 'Target timeline', type: 'select', required: true, options: QUOTE_TIMELINES },
    ],
  },
  {
    title: 'Budget and contact',
    fields: [
      { name: 'budget', label: 'Budget range', type: 'select', required: true, options: QUOTE_BUDGETS },
      { name: 'contactMethod', label: 'Best way to reach you', type: 'select', options: ['Email', 'Phone call', 'WhatsApp'], half: true },
      { name: 'bestTime', label: 'Best time', half: true, placeholder: 'e.g. weekdays after 3 pm' },
      { name: 'consent', label: 'I agree to the privacy policy', type: 'checkbox', required: true },
    ],
  },
];

export const QUOTE_FORM_SUCCESS = {
  title: 'Thank you, {name}.',
  text: 'Here is what happens next: 1. We review your request. 2. We call or write to clarify. 3. We send a proposal.',
};
