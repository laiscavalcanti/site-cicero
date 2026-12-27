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
  skill1,
  skill2,
  skill3,
  skill4,
  clap,
  tea,
} from "../assets";
import { cases } from "./cases";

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
    title: "eLearning Development",
    detail: "Storyline, Rise, H5P",
    icon: skill4,
  },
  {
    title: "Curriculum & Onboarding",
    detail: "ADDIE, Agile, blended learning",
    icon: skill3,
  },
  {
    title: "Storyboards & Scripts",
    detail: "Built with your experts",
    icon: skill2,
  },
  {
    title: "AI-Assisted Course Design",
    detail: "Claude, HTML, Python, xAPI",
    icon: skill1,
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
    title: "Associate Instructional Designer",
    company_name: "Playlist (Mindbody)",
    icon: clap,
    iconBg: "#333333",
    date: "Nov 2024 → Present",
    href_link: "https://www.mindbodyonline.com/",
    description:
      "Build and update eLearning paths for wellness customers. Vibe code learning content with Claude (AI) and xAPI. Manage enrollments and data for the Learning Center.",
  },
  {
    title: "Senior Instructional Designer",
    company_name: "Maryville University (freelance)",
    icon: clap,
    iconBg: "#333333",
    date: "Apr 2024 → Nov 2024",
    href_link: "https://www.maryville.edu/",
    description:
      "Automated learning scripts for graduate Business courses with Claude. Built an HTML style guide and a Canvas publishing structure with Python.",
  },
  {
    title: "Instructional Designer",
    company_name: "Ford Motor Company (via Percepta)",
    icon: clap,
    iconBg: "#333333",
    date: "Nov 2023 → Nov 2024",
    href_link: "https://www.ford.com/",
    description:
      "Designed technical training and a week-long blended onboarding for about 90 new hires in Latin America.",
  },
  {
    title: "Instructional Designer",
    company_name: "Advanced Problem Solving (freelance)",
    icon: clap,
    iconBg: "#333333",
    date: "Nov 2023 → Oct 2024",
    description:
      "Technical training for first responders, firefighters and healthcare professionals.",
  },
  {
    title: "Senior Training Manager",
    company_name: "Sodexo (freelance)",
    icon: clap,
    iconBg: "#333333",
    date: "Feb 2024 → Aug 2024",
    description:
      "Trained facilities-management trainers across Latin America. Built Salesforce eLearning and guides.",
  },
  {
    title: "Instructional Designer",
    company_name: "Ashoka (freelance)",
    icon: clap,
    iconBg: "#333333",
    date: "Aug 2023 → Jan 2024",
    description:
      "Redesigned the onboarding curriculum and the structure of the L&D intranet.",
  },
  {
    title: "Instructional Designer",
    company_name: "Ceape Brazil (freelance)",
    icon: clap,
    iconBg: "#333333",
    date: "Sep 2023 → Dec 2023",
    description:
      "Redesigned new-hire onboarding. Storyboarded and scripted financial-education courses.",
  },
  {
    title: "Instructional Designer",
    company_name: "Systemic Bilingual",
    icon: clap,
    iconBg: "#333333",
    date: "May 2021 → Nov 2023",
    href_link: "https://www.systemic.com.br/",
    description:
      "Designed and revised bilingual eLearning for primary and secondary schools.",
  },
  {
    title: "Instructional Designer",
    company_name: "School2You (part-time)",
    icon: clap,
    iconBg: "#333333",
    date: "Sep 2022 → May 2023",
    href_link: "https://school2you.com/",
    description:
      "Built online courses for grades 6 to 12 with the Director of Curriculum.",
  },
  {
    title: "Head Teacher",
    company_name: "Instituto Brasileiro de Línguas",
    icon: tea,
    iconBg: "#333333",
    date: "Nov 2017 → May 2021",
    href_link: "https://ibl-idiomas.com.br/",
    description:
      "Led and coached the teaching staff. Designed eLearning activities.",
  },
];

// Project cards on the home page, in the order of constants/cases.js
const projects = cases.map(({ path, name, description, card }) => ({
  id: path,
  name,
  description,
  image: card,
  demo: path,
}));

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
