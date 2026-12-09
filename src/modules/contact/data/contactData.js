export const CONTACT_SERVICES = [
  'AI and Agents',
  'AI Security',
  'Software and SaaS',
  'Enterprise Platforms',
  'Cloud, DevOps and FinOps',
  'Managed Services and AMC',
  'Not sure',
];

export const CONTACT_INQUIRY = [
  'General inquiry',
  'Sales and partnership',
  'Project consultation',
  'Support request',
  'Careers',
  'Other',
];

export const CONTACT_FORM_FIELDS = [
  { name: 'name', label: 'Full name', required: true, half: true, autoComplete: 'name' },
  { name: 'company', label: 'Company name', half: true, autoComplete: 'organization' },
  { name: 'email', label: 'Email address', type: 'email', required: true, half: true, autoComplete: 'email' },
  { name: 'phone', label: 'Phone number', type: 'tel', half: true, autoComplete: 'tel' },
  { name: 'service', label: 'Service of interest', type: 'select', required: true, half: true, options: CONTACT_SERVICES },
  { name: 'inquiry', label: 'Inquiry type', type: 'select', required: true, half: true, options: CONTACT_INQUIRY },
  { name: 'message', label: 'Message', type: 'textarea', required: true, maxLength: 1000 },
  { name: 'consent', label: 'I agree to the privacy policy', type: 'checkbox', required: true },
];

export const CONTACT_FORM_SUCCESS = {
  title: 'Thank you.',
  text: 'We have your message and will reply as soon as we can.',
};
