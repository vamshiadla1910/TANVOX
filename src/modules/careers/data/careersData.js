export const WHY_WORK_HERE = [
  { title: 'Meaningful projects', text: 'Work that solves real business problems.' },
  { title: 'A collaborative culture', text: 'People first, with innovation, collaboration and integrity.' },
  { title: 'Continuous learning', text: 'Time and support to build future-ready skills.' },
  { title: 'New technology', text: 'Hands-on work with AI, cloud and modern engineering practices.' },
  { title: 'Mentorship and growth', text: 'Guidance and a path to advance.' },
  // TODO(content owner): add "Flexibility and balance" once you can describe the options you actually offer.
];

export const CAREER_AREAS = [
  'Software development',
  'Cloud',
  'DevOps',
  'AI and machine learning',
  'Cybersecurity',
  'Data analytics and BI',
  'QA and testing',
  'UI/UX',
  'Managed IT',
];

/**
 * TODO(content owner): confirm each role is open before publishing, and set real
 * location / type for each. Set OPEN_ROLES to [] to show the "send us your CV" state.
 */
export const OPEN_ROLES = [
  { title: 'Full Stack Engineer', location: 'Hyderabad', type: 'Full-time' },
  { title: 'MERN Stack Engineer', location: 'Hyderabad', type: 'Full-time' },
  { title: 'Cloud Solutions Architect', location: 'Hyderabad', type: 'Full-time' },
  { title: 'DevOps and Platform Engineer', location: 'Hyderabad', type: 'Full-time' },
  { title: 'Automation QA Engineer', location: 'Hyderabad', type: 'Full-time' },
];

export const CAREER_FORM_FIELDS = [
  { name: 'name', label: 'Full name', required: true, half: true, autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', required: true, half: true, autoComplete: 'email' },
  { name: 'phone', label: 'Phone', type: 'tel', required: true, half: true, autoComplete: 'tel' },
  {
    name: 'role',
    label: 'Role you are applying for',
    type: 'select',
    required: true,
    half: true,
    options: [...OPEN_ROLES.map((r) => r.title), 'General application'],
  },
  { name: 'experience', label: 'Years of experience', required: true, half: true },
  { name: 'link', label: 'LinkedIn or portfolio link', type: 'url', half: true, placeholder: 'https://' },
  { name: 'cv', label: 'Upload your CV (PDF, up to 5 MB)', type: 'file', accept: '.pdf', maxMb: 5, required: true },
  { name: 'consent', label: 'I agree to the privacy policy', type: 'checkbox', required: true },
];

export const CAREER_FORM_SUCCESS = {
  title: 'Thank you.',
  text: 'We have received your application and will be in touch if there is a match.',
};
