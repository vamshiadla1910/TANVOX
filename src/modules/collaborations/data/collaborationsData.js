export const PARTNER_TYPES = [
  'Government organizations',
  'Enterprise solution providers',
  'Cybersecurity firms',
  'AI and data analytics companies',
];

// TODO(content owner): keep only the resources that exist today.
export const PARTNER_GETS = [
  { title: 'Sales enablement', text: 'Pitch decks, battlecards and co-branded material.' },
  { title: 'Product documentation', text: 'Integration guides, and API references and sandbox access when available.' },
  { title: 'Technical training', text: 'Instructor-led sessions and code labs.' },
  { title: 'Solution architecture support', text: 'Help designing and validating integrations.' },
  { title: 'Marketing support', text: 'Campaign playbooks, brand assets and co-marketing guidance.' },
  { title: 'Business development', text: 'Lead sharing, target-account mapping and introductions.' },
  { title: 'Joint webinars', text: 'Co-hosted webinars and product demonstrations.' },
];

export const PARTNER_FORM_FIELDS = [
  { name: 'company', label: 'Company name', required: true, half: true, autoComplete: 'organization' },
  { name: 'name', label: 'Your name', required: true, half: true, autoComplete: 'name' },
  { name: 'email', label: 'Work email', type: 'email', required: true, autoComplete: 'email' },
  { name: 'type', label: 'Type of partnership', type: 'select', required: true, options: [...PARTNER_TYPES, 'Technology', 'Academic', 'Reseller', 'Other'] },
  { name: 'message', label: 'Message', type: 'textarea', required: true, maxLength: 1000 },
  { name: 'consent', label: 'I agree to the privacy policy', type: 'checkbox', required: true },
];

export const PARTNER_FORM_SUCCESS = {
  title: 'Thank you.',
  text: 'Our partnerships team will be in touch.',
};
