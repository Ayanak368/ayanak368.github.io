// All the text on the site lives here. Edit this file to update your portfolio.

export const profile = {
  name: 'Ayana K',
  role: 'Software developer',
  intro:
    'I build backends in Python with FastAPI and Django, and connect them to React frontends.',
  about:
    "I'm an MCA graduate in Kerala with project experience across the stack, from database and API to the interface people use. I'm available for freelance work, from a single API to a complete web app.",
  availableFor: 'Freelance web projects',
  location: 'Based in Kerala, India',
  tools: ['Python', 'FastAPI', 'Django', 'React', 'MySQL', 'MongoDB'],
  email: 'ayanak2603@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ayanak03',
  github: 'https://github.com/Ayanak368',
}

export const skills = [
  {
    title: 'Backend development',
    icon: 'server',
    text: 'REST APIs, authentication, CRUD operations and database integration.',
    items: ['Python', 'FastAPI', 'Django', 'Django REST Framework'],
  },
  {
    title: 'Frontend development',
    icon: 'window',
    text: 'Responsive interfaces connected to backend APIs.',
    items: ['React', 'Next.js', 'JavaScript', 'Tailwind CSS', 'HTML', 'CSS'],
  },
  {
    title: 'Databases',
    icon: 'database',
    text: 'Relational and document databases, used in my academic projects.',
    items: ['SQL', 'MySQL', 'MongoDB'],
  },
  {
    title: 'Tools',
    icon: 'tools',
    text: 'What I use to write, test and share code.',
    items: ['Git', 'GitHub', 'VS Code', 'Postman'],
  },
]

// image: a screenshot in the public folder, e.g. './cms.png'. While empty, the card shows
// code from the project instead (cover: a name from covers.js).
// links: any number of { label, url } entries. Leave the list empty if there is nothing to link to.
export const projects = [
  {
    title: 'Complaint Management System',
    image: '',
    cover: 'complaint',
    type: 'Full stack',
    text: 'Users submit and track complaints. Admins reply, set priority and update status, with JWT login and email notifications.',
    stack: ['FastAPI', 'SQLAlchemy', 'MySQL', 'React', 'Tailwind CSS'],
    links: [
      { label: 'View on GitHub', url: 'https://github.com/Ayanak368/complaint_management-system' },
    ],
  },
  {
    title: 'Employee Management System',
    image: '',
    cover: 'employee',
    type: 'Full stack',
    text: 'Separate dashboards for HR, managers and employees, covering employee records, departments and task assignment.',
    stack: ['Django REST Framework', 'MySQL', 'React', 'JWT'],
    links: [
      { label: 'View on GitHub', url: 'https://github.com/Ayanak368/employee-management-system' },
    ],
  },
  {
    title: 'On-Demand Service Provider System',
    image: '',
    cover: 'ondemand',
    type: 'Full stack',
    text: 'A service booking platform for customers, workers and admins, with map location, Razorpay integration, ratings and complaint tracking.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    links: [
      { label: 'View on GitHub', url: 'https://github.com/Ayanak368/on-demand-service' },
    ],
  },
  {
    title: 'Clothing Rental Platform',
    image: '',
    cover: 'rental',
    type: 'Full stack',
    text: 'Customers check availability and book clothing and accessories. Owners manage products and bookings from their own dashboard.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    links: [
      { label: 'View on GitHub', url: 'https://github.com/Ayanak368/rental-frontend' },
    ],
  },
  {
    title: 'E-commerce Admin Dashboard',
    image: '',
    cover: 'shop',
    type: 'Frontend',
    text: 'An admin interface for products, orders, customers and analytics, with sales charts, product search and editing.',
    stack: ['React', 'Recharts', 'React Hook Form', 'Tailwind CSS'],
    links: [
      { label: 'View on GitHub', url: 'https://github.com/Ayanak368/react-ecommerce-dashboard' },
    ],
  },
]

export const experience = {
  title: 'Software Developer Intern',
  place: 'MarketBytes WebWorks Pvt. Ltd., InfoPark, Cherthala',
  dates: 'October 2026 to present',
  text: 'Part of the team building a gamified learning platform for Kerala PSC exams.',
  points: [
    'Build backend features and REST APIs with Python and FastAPI, including database integration.',
    'Work on AI-powered question processing and automated question categorization.',
    'Develop workflows for student assessments, learning levels and question management.',
    'Collaborate with frontend and backend developers to integrate modules and add features.',
  ],
}

export const education = [
  {
    title: 'Master of Computer Applications',
    place: 'APJ Abdul Kalam Technological University, Kerala',
    dates: '2024 to 2026',
  },
  {
    title: 'Bachelor of Computer Applications',
    place: 'University of Calicut, Kerala',
    dates: '2021 to 2024',
  },
]

export const certificates = [
  {
    title: 'AWS Cloud Practitioner Essentials',
    place: 'Course completion, AWS Training & Certification',
    dates: 'December 2026',
  },
  {
    title: 'Database Management System',
    place: 'NPTEL Elite certificate, IIT Kharagpur',
    dates: 'July to September 2025',
  },
]
