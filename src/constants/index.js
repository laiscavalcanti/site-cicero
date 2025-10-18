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
  graphql,
  mockup,
  skill1,
  skill2,
  skill3,
  skill4,
  clap,
  tea,
  projectb,
  systemic,
  mino1,
  bala01,
  comma2,
  ford,
  cover_agri,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "E-learning Development",
    icon: skill4,
  },
  {
    title: "Curriculum Design",
    icon: skill3,
  },
  {
    title: "Visual Design",
    icon: skill1,
  },
  {
    title: "Storyboards and Mockups",
    icon: skill2,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },

  {
    name: "graphql",
    icon: graphql,
  },

  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "Instructional Designer",
    company_name: "Mindbody",
    icon: clap,
    iconBg: "#333333",
    date: "Oct 2024 → Current",
    href_link: "https://school2you.com/",
    description:
      "Colaborated with experts to develop eLearning Paths for customers in the wellness industry and managed the company's Learning Center.",
  },
  {
    title: "Instructional Designer",
    company_name: "Ford LATAM",
    icon: clap,
    iconBg: "#333333",
    date: "Oct 2023 → Nov 2024 ",
    href_link: "https://school2you.com/",
    description:
      "Crafted technical content and elearning paths for inside areas of the company. Colaborated with experts to develop New Hires Onboarding Curriculum.",
  },
  {
    title: "Instructional Designer",
    company_name: "Systemic Bilingual",
    icon: clap,
    iconBg: "#333333",
    date: "May 2021 → Nov 2023",
    href_link: "https://www.systemic.com.br/",
    description:
      "Partnered with SME’s to revise curriculum for elementary schools. Designed e-learning solutions to improve students’ experience.",
  },
  {
    title: "Instructional Designer",
    company_name: "School2You",
    icon: tea,
    iconBg: "#333333",
    date: "Sept 2022 → May 2023",
    href_link: "https://ibl-idiomas.com.br/",
    description:
      "Designed online open courses for 6th to 12th grade student. Partnered with Director of Curriculum to revise content.",
  },
  {
    title: "Head Instructor",
    company_name: "Instituto Brasileiro de Línguas (IBL)",
    icon: tea,
    iconBg: "#333333",
    date: "Sep. 2017 → May 2021",
    href_link: "https://ibl-idiomas.com.br/",
    description:
      "Selected and coached new instructors for language schools. Designed Curriculum and teaching assessments.",
  },
];

const projects = [
  {
    id: "project-1",
    name: "AI & Rural Insurance",
    description:
      "An AI Learning Design Experience",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: cover_agri,
    repo: "/agritech",
    demo: "/agritech",
  },
  {
    id: "project-2",
    name: "LXD Automobile Co.",
    description: "Grammar and Literature Freelance Lessons",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: ford,
    repo: "/automobile",
    demo: "/automobile",
  },
  {
    id: "project-3",
    name: "ARTICULATE STORYLINE",
    description:
      "The Quest of the Minotaur - An Interactive Mythological Adventure",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: mino1,
    repo: "/minotaur",
    demo: "/minotaur",
  },
    {
    id: "project-4",
    name: "Systemic Bilingual",
    description:
      "I have been working as a Instructional Designer and Content Reviewer for one of Brazil's most recognized bilingual teaching franchises",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: systemic,
    repo: "/systemic-bilingual",
    demo: "/systemic-bilingual",
  },
  {
    id: "project-5",
    name: "Curriculum Design",
    description: "Curriculum and Learning Experience Design for a UX course",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: mockup,
    repo: "/learning-experience-design",
    demo: "/learning-experience-design",
  },
  {
    id: "project-6",
    name: "Bala de Prata",
    description:
      "A novel about the challenges of schooling and personalized learning.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: bala01,
    repo: "/bala-de-prata",
    demo: "/bala-de-prata",
  },
    {
    id: "project-7",
    name: "Canva Online",
    description:
      "Online open education plataform “School2you” based in Argyle, Texas.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: projectb,
    repo: "/canva-online",
    demo: "/canva-online",
  },
  {
    id: "project-8",
    name: "Freelance Trainer",
    description: "Grammar and Literature Freelance Lessons",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: comma2,
    repo: "/comma",
    demo: "/comma",
  },
  
];

export const contactsx = [
  {
    id: "linkedin",
    title: "LINKEDIN",
    icon: "",
    link: "",
  },
  {
    id: "whatsapp",
    title: "WHATSAPP",
    icon: "",
    link: "",
  },
  {
    id: "notion",
    title: "NOTION",
    icon: "",
    link: "",
  },
  {
    id: "email",
    title: "EMAIL",
    icon: "",
    link: "",
  },
];

export { services, technologies, experiences, projects };
