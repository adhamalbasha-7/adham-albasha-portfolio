import { ProjectCaseStudy, SkillGroup, JourneyItem } from '../types/portfolio';
import akfTenderScreenshot from '../assets/projects/akf-tender.png';
import bloodDonationScreenshot from '../assets/projects/blood-donation-network.png';
import mysteryRoomScreenshot from '../assets/projects/mystery-room.jpg';
import b4fHubScreenshot from '../assets/projects/b4f-hub.png';
import eventBookingScreenshot from '../assets/projects/event-booking.jpg';

export const profileData = {
  name: 'Adham Albasha',
  role: 'Full Stack Developer',
  tagline: 'Building web applications with React, TypeScript, Node.js, and NestJS.',
  location: 'Salamiyah, Syria',
  github: 'https://github.com/adhamalbasha-7',
  linkedin: 'https://www.linkedin.com/in/adham-albasha-072834261/',
  bio: [
    'I hold a BSc in Automatic Control & Computer Engineering from the University of Homs (2017–2024) and am pursuing an MSc in Web Science at the Syrian Virtual University (2025–2027, expected).',
    'I completed the Bytes4Future Full Stack Developer training program in 2026 and applied what I learned across individual projects and collaborative team projects.'
  ],
  quickFacts: [
    { label: 'Role', value: 'Full Stack Developer' },
    { label: 'Location', value: 'Salamiyah, Syria' },
    { label: 'MSc in Web Science', value: '2025–2027 (Expected)' },
    { label: 'BSc in Automatic Control & Computer Engineering', value: 'University of Homs' }
  ]
};

export const projectsData: ProjectCaseStudy[] = [
  {
    id: 'akf-tender-platform',
    slug: 'akf-tender-supplier-management-platform',
    title: 'AKF Tender & Supplier Management Platform',
    subtitle: 'A team final project for tender and supplier management workflows across web and mobile.',
    cardLabel: 'TEAM PROJECT',
    projectType: 'Team Final Project',
    filterGroup: 'Team Project',
    myRole: 'Frontend Development',
    cardContribution: 'Frontend development within a team using an AI-assisted Vibe Coding workflow.',
    shortDescription: 'A team final project for tender and supplier management workflows across web and mobile.',
    workflowNote: 'AI-Assisted Vibe Coding Workflow',
    context: 'Team Final Project • Frontend Development',
    summary:
      'A team final project for tender and supplier management workflows across web and mobile, developed with an AI-assisted Vibe Coding workflow.',
    contributionDetails: [
      'Frontend development within a team using an AI-assisted Vibe Coding workflow.'
    ],
    keyFeatures: [
      {
        title: 'Frontend Development',
        description: 'Frontend development within a team using an AI-assisted Vibe Coding workflow.'
      },
      {
        title: 'Tender & Supplier Workflows',
        description: 'Supports tender and supplier management workflows across web and mobile.'
      }
    ],
    techStack: ['Next.js', 'React', 'React Native', 'NestJS', 'PostgreSQL', 'Prisma'],
    projectFacts: [
      { label: 'Type', value: 'Team Final Project' },
      { label: 'My Role', value: 'Frontend Development' },
      { label: 'Workflow', value: 'AI-Assisted Vibe Coding' }
    ],
    repoUrl: 'https://github.com/majedhmoud/b4f-akf-tender-supplier-management/tree/main',
    screenshot: akfTenderScreenshot
  },
  {
    id: 'blood-donation-network',
    slug: 'blood-donation-network',
    title: 'Blood Donation Network',
    subtitle: 'A web application connecting blood donors and donation requests.',
    cardLabel: 'TEAM PROJECT',
    projectType: 'Team Project',
    filterGroup: 'Team Project',
    myRole: 'Backend Contributor — Requests Module',
    cardContribution: 'Backend development focused on the Requests Module.',
    shortDescription: 'A web application connecting blood donors and donation requests.',
    context: 'Team Project • Backend Contributor — Requests Module',
    summary:
      'A web application connecting blood donors and donation requests, with backend development focused on the Requests Module.',
    contributionDetails: [
      'Backend development focused on the Requests Module.'
    ],
    keyFeatures: [
      {
        title: 'Requests Module',
        description: 'Backend development focused on the Requests Module.'
      },
      {
        title: 'Donor & Request Coordination',
        description: 'Connects blood donors and donation requests within a team application.'
      }
    ],
    techStack: ['React', 'TypeScript', 'NestJS', 'PostgreSQL', 'Prisma'],
    projectFacts: [
      { label: 'Type', value: 'Team Project' },
      { label: 'My Role', value: 'Backend Contributor — Requests Module' },
      { label: 'Focus', value: 'Requests Module' }
    ],
    repoUrl: 'https://github.com/adhamalbasha-7/blood-donation-network',
    screenshot: bloodDonationScreenshot
  },
  {
    id: 'mystery-room',
    slug: 'mystery-room',
    title: 'Mystery Room',
    subtitle: 'An interactive multi-stage puzzle and question experience with hints, clues, and progress tracking.',
    cardLabel: 'TEAM PROJECT',
    projectType: 'Team Project',
    filterGroup: 'Team Project',
    myRole: 'Frontend Contributor — Stage & Question UI',
    cardContribution: 'Frontend components for stages and questions, including answer options, submission, hints, clues, progress, status, and results.',
    shortDescription: 'An interactive multi-stage puzzle and question experience with hints, clues, and progress tracking.',
    context: 'Team Project • Frontend Contributor — Stage & Question UI',
    summary:
      'An interactive multi-stage puzzle and question experience with hints, clues, and progress tracking.',
    contributionDetails: [
      'Frontend components for stages and questions, including answer options, submission, hints, clues, progress, status, and results.'
    ],
    keyFeatures: [
      {
        title: 'Stage & Question UI',
        description: 'Frontend components for stages and questions, including answer options, submission, hints, clues, progress, status, and results.'
      }
    ],
    techStack: ['React', 'TypeScript', 'Frontend UI'],
    projectFacts: [
      { label: 'Type', value: 'Team Project' },
      { label: 'My Role', value: 'Frontend Contributor — Stage & Question UI' },
      { label: 'Scope', value: 'Stages, Questions & Progress UI' }
    ],
    repoUrl: 'https://github.com/adhamalbasha-7/mystery-room-b4f',
    screenshot: mysteryRoomScreenshot
  },
  {
    id: 'b4f-hub',
    slug: 'b4f-hub',
    title: 'B4F Hub',
    subtitle: 'An individual web hub supporting posts, opportunities, search, and filtering through REST API integration.',
    cardLabel: 'INDIVIDUAL PROJECT',
    projectType: 'Individual Project',
    filterGroup: 'Individual Project',
    myRole: 'Individual Project',
    shortDescription: 'An individual web hub supporting posts, opportunities, search, and filtering through REST API integration.',
    context: 'Individual Project',
    summary:
      'An individual web hub supporting posts, opportunities, search, and filtering through REST API integration.',
    contributionDetails: [
      'Developed as an individual project supporting posts, opportunities, search, and filtering through REST API integration.'
    ],
    keyFeatures: [
      {
        title: 'Posts, Opportunities, Search & Filtering',
        description: 'Supports posts, opportunities, search, and filtering through REST API integration.'
      }
    ],
    techStack: ['React', 'TypeScript', 'REST APIs'],
    projectFacts: [
      { label: 'Type', value: 'Individual Project' },
      { label: 'Integration', value: 'REST APIs' },
      { label: 'Stack', value: 'React & TypeScript' }
    ],
    repoUrl: 'https://github.com/adhamalbasha-7/b4f-hub',
    screenshot: b4fHubScreenshot
  },
  {
    id: 'event-booking',
    slug: 'event-booking',
    title: 'Event Booking',
    subtitle: 'An event booking application supporting the creation, search, and cancellation of bookings.',
    cardLabel: 'TEAM PROJECT',
    projectType: 'Team Project',
    filterGroup: 'Team Project',
    myRole: 'Team Contributor — Booking Logic',
    cardContribution: 'Booking logic for creating, searching, and cancelling bookings.',
    shortDescription: 'An event booking application supporting the creation, search, and cancellation of bookings.',
    context: 'Team Project • Team Contributor — Booking Logic',
    summary:
      'An event booking application supporting the creation, search, and cancellation of bookings.',
    contributionDetails: [
      'Booking logic for creating, searching, and cancelling bookings.'
    ],
    keyFeatures: [
      {
        title: 'Booking Logic',
        description: 'Booking logic for creating, searching, and cancelling bookings.'
      }
    ],
    techStack: ['React', 'NestJS', 'Redux Toolkit'],
    projectFacts: [
      { label: 'Type', value: 'Team Project' },
      { label: 'My Role', value: 'Team Contributor — Booking Logic' },
      { label: 'Stack', value: 'React, NestJS & Redux Toolkit' }
    ],
    repoUrl: 'https://github.com/adhamalbasha-7/Event-Booking-system-mini-project-B4F-Chorot8-2026',
    screenshot: eventBookingScreenshot
  }
];

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    description: '',
    items: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'TypeScript',
      'React',
      'Redux Toolkit',
      'Bootstrap',
      'React Native',
      'Expo'
    ]
  },
  {
    title: 'Backend',
    description: '',
    items: [
      'Node.js',
      'Express.js',
      'NestJS',
      'REST APIs'
    ]
  },
  {
    title: 'Databases',
    description: '',
    items: [
      'PostgreSQL',
      'Prisma',
      'MongoDB'
    ]
  },
  {
    title: 'Tools',
    description: '',
    items: [
      'Git',
      'GitHub'
    ]
  },
  {
    title: 'Engineering Foundations',
    description: '',
    items: [
      'Data Structures and Algorithms',
      'Automatic Control and Computer Engineering',
      'Web Science Foundations'
    ]
  }
];

export const journeyData: JourneyItem[] = [
  {
    id: 'msc-web-science',
    title: 'MSc in Web Science',
    organization: 'Syrian Virtual University',
    period: '2025–2027 (Expected)',
    category: 'Education',
    description: 'Graduate studies in Web Science at the Syrian Virtual University (2025–2027, expected).'
  },
  {
    id: 'bytes4future-2026',
    title: 'Full Stack Developer Program',
    organization: 'Bytes4Future',
    period: '2026',
    category: 'Training',
    description: 'Practical Full Stack Developer training program in 2026 covering frontend, backend, databases, and modern web development.'
  },
  {
    id: 'orbit-2026',
    title: 'Web Basics / Front-End Volunteer Experience',
    organization: 'Orbit',
    period: '2026',
    category: 'Volunteer Experience',
    description: 'Web Basics / Front-End volunteer experience in 2026.'
  },
  {
    id: 'bsc-homs-2017-2024',
    title: 'BSc in Automatic Control & Computer Engineering',
    organization: 'University of Homs',
    period: '2017–2024',
    category: 'Education',
    description: 'BSc in Automatic Control & Computer Engineering from the University of Homs (2017–2024).'
  }
];
