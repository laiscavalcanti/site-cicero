import {
  frontend,
  backend,
  ux,
  prototyping,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  git,
  figma,
  docker,
  postgresql,
  rubyrails,
  graphql,
  mockup,
  leaderboard,
  math,
  movie,
  nyeusi,
  space,
  coverhunt,
  dcc,
  kelhel,
  microverse,
  skill1,
  skill2,
  skill3,
  skill4,
} from '../assets';

export const navLinks = [
  {
    id: 'about',
    title: 'About',
  },
  {
    id: 'projects',
    title: 'Projects',
  },
  {
    id: 'contact',
    title: 'Contact',
  },
];

const services = [
  {
    title: 'Instructional Design',
    icon: skill3,
  },
  {
    title: 'E-learning Development',
    icon: skill4,
  },
  {
    title: 'Visual Design',
    icon: skill1,
  },
  {
    title: 'Storyboards and Mockups',
    icon: skill2,
  },
  
];

const technologies = [
  {
    name: 'HTML 5',
    icon: html,
  },
  {
    name: 'CSS 3',
    icon: css,
  },
  {
    name: 'JavaScript',
    icon: javascript,
  },
  {
    name: 'TypeScript',
    icon: typescript,
  },
  {
    name: 'React JS',
    icon: reactjs,
  },
  {
    name: 'Redux Toolkit',
    icon: redux,
  },
  {
    name: 'Tailwind CSS',
    icon: tailwind,
  },
  {
    name: 'Node JS',
    icon: nodejs,
  },
  {
    name: 'Rails',
    icon: rubyrails,
  },
  {
    name: 'graphql',
    icon: graphql,
  },
  {
    name: 'postgresql',
    icon: postgresql,
  },
  {
    name: 'git',
    icon: git,
  },
  {
    name: 'figma',
    icon: figma,
  },
  {
    name: 'docker',
    icon: docker,
  },
];

const experiences = [
  {
    title: 'Designer Instructional',
    company_name: 'School 2You',
    icon: coverhunt,
    iconBg: '#333333',
    date: 'Sept 2022 → Current',
    href_link: 'https://school2you.com/',
  },
  {
    title: 'Designer Instructional',
    company_name: 'Systemic Bilingual',
    icon: microverse,
    iconBg: '#333333',
    date: 'May 2021 → Current',
    href_link: 'https://www.systemic.com.br/',
  },
  {
    title: 'Teacher English',
    company_name: 'Instituto Brasileiro de Línguas (IBL)',
    icon: kelhel,
    iconBg: '#333333',
    date: 'Sep. 2017 → May 2021',
    href_link: 'https://ibl-idiomas.com.br/',
  },
];

const projects = [
  {
    id: 'project-1',
    name: 'PROJECT',
    description: 'Curriculum and Learning Experience Design for a UX course',
    tags: [
      {
        name: 'react',
        color: 'blue-text-gradient',
      },
      {
        name: 'mongodb',
        color: 'green-text-gradient',
      },
      {
        name: 'tailwind',
        color: 'pink-text-gradient',
      },
    ],
    image: mockup,
    repo: 'https://github.com/shaqdeff/KomiKult',
    demo: 'https://shaqdeff.github.io/KomiKult/',
  },
  
  


];

export const contactsx = [
  {
    id: 'linkedin',
    title: 'LINKEDIN',
    icon:'',
    link: '',
  },
  {
    id: 'whatsapp',
    title: 'WHATSAPP',
    icon:'',
    link: '',
  },
  {
    id: 'notion',
    title: 'NOTION',
    icon:'',
    link: '',
  },
  {
    id: 'email',
    title: 'EMAIL',
    icon:'',
    link: '',
  },
];

export { services, technologies, experiences, projects };
