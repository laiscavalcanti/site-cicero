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
  clap,
  tea,
  projectb,
  systemic,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
    link: "0, 500",
  },
  {
    id: "projects",
    title: "Projects",
    link: "0, 700",
  },
  {
    id: "contact",
    title: "Contact",
    link: "0, 900",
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
    name: "Rails",
    icon: rubyrails,
  },
  {
    name: "graphql",
    icon: graphql,
  },
  {
    name: "postgresql",
    icon: postgresql,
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
    title: "e-Learning Designer",
    company_name: "School 2You",
    icon: clap,
    iconBg: "#333333",
    date: "Sept 2022 → Current",
    href_link: "https://school2you.com/",
    description:
      "Designed online open courses for 6th to 12th grade student. Partnered with Director of Curriculum to revise content.",
  },
  {
    title: "LXD and Editorial Production",
    company_name: "Systemic Bilingual",
    icon: clap,
    iconBg: "#333333",
    date: "May 2021 → Current",
    href_link: "https://www.systemic.com.br/",
    description:
      "Partnered with SME’s to revise curriculum for elementary schools. Designed e-learning solutions to improve students’ experience.",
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
    id: "project-2",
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
    id: "project-3",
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
