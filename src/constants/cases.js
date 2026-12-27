import agriCover from "../assets/projects/cover_agri.webp";
import agriMap from "../assets/projects/agro01.png";
import agriPlan from "../assets/projects/agri03.png";
import agriFigma from "../assets/projects/agro02.png";
import maryCover from "../assets/projects/maryville-cover.jpg";
import maryCard from "../assets/projects/maryville-card.jpg";
import maryCourse from "../assets/projects/maryville-course.jpg";
import maryComponents from "../assets/projects/maryville-components.jpg";
import maryPublishing from "../assets/projects/maryville-publishing.jpg";
import farmersCard from "../assets/projects/micro01.png";
import farmersCover from "../assets/projects/micro03.webp";
import farmersPlan from "../assets/projects/micro02.png";
import farmersTeams from "../assets/projects/micro04.png";
import fordCard from "../assets/projects/ford.webp";
import fordCover from "../assets/projects/gifford.webp";
import minoCover from "../assets/projects/home-mino.png";
import minoStoryboard from "../assets/projects/Storyboard_minotaur.jpg";
import minoStyle from "../assets/projects/style_minotaur.jpg";
import minoQuiz from "../assets/projects/mino2.jpg";
import minoStoryline from "../assets/projects/storyline.jpg";
import uxCover from "../assets/projects/mockup.webp";
import uxPersona from "../assets/projects/persona.png";
import uxPriorities from "../assets/projects/chart.png";
import uxOutcomes from "../assets/projects/sum.jpg";
import uxPlan from "../assets/projects/01.png";
import uxModule from "../assets/projects/02.png";
import systemicCover from "../assets/projects/systemic.webp";
import systemicVideo from "../assets/projects/systemicvideos.mp4";
import schoolCover from "../assets/projects/projectb.webp";
import schoolVideo from "../assets/projects/video.mp4";
import balaCover from "../assets/projects/bala01.jpg";
import balaEvent from "../assets/projects/bala02.jpg";
import commaVideo from "../assets/projects/comma.mp4";

// Each case study is content only; pages/CaseStudy.jsx draws the page.
// The order here is the order of the project cards and of "See Next Project".
// `name`, `description` and `card` are for the home page card.
export const cases = [
  {
    path: "/agritech",
    name: "AI & Rural Insurance",
    description: "Storyline onboarding for 165 new hires, rated 4.95.",
    card: agriCover,
    title: "AI & Rural Insurance Onboarding",
    summary:
      "A 40-minute Storyline course that teaches new hires to help farmers claim a government insurance subsidy.",
    results: ["165 new hires", "6 modules", "4.95 feedback score"],
    cover: agriCover,
    coverAlt: "Farmer checking crop data on a tablet",
    facts: {
      Audience: "New employees of an agricultural insurer in Brazil",
      Role: "Curriculum design, instructional design, eLearning development",
      Tools: "Articulate Storyline, Figma, HeyGen, Camtasia, Mural, AI text-to-speech",
      Methods: "ADDIE, Bloom’s Taxonomy, scenario-based learning, micro-assessment",
    },
    sections: [
      {
        heading: "The need",
        text: ["New hires had to guide farmers through Brazil’s Rural Insurance Premium Subsidy Program (PSR), a process with many steps, deadlines and reasons for denial."],
      },
      {
        heading: "What I did",
        text: ["I studied the client’s material and the Ministry of Agriculture’s official documents, then mapped the whole process before meeting the subject matter expert."],
        images: [[agriMap, "Process map of the rural insurance subsidy program"]],
      },
      {
        text: ["From the map I wrote the learning objectives, assessments and minimum passing grade."],
        images: [[agriPlan, "Curriculum plan with goals, tools, evaluation and minimum grade"]],
      },
      {
        text: ["I prototyped the storyboard in Figma and built the course in Storyline, with AI-generated video and narration."],
        images: [[agriFigma, "Course storyboard in Figma"]],
      },
    ],
    link: ["Watch a sample on YouTube", "https://youtu.be/Jk7QjmKWAxE"],
  },
  {
    path: "/maryville",
    name: "Maryville University",
    description: "Graduate Business courses built with Claude, HTML, Python and Canvas.",
    card: maryCard,
    title: "AI-Assisted Course Design for Maryville University",
    summary:
      "Learning scripts, a style guide and a Canvas publishing structure for graduate Business courses, built with Claude.",
    cover: maryCover,
    coverAlt: "Vibe coding postgraduate Business courses with Claude, HTML, Python and Canvas",
    facts: {
      Audience: "Graduate Business students",
      Role: "Senior Instructional Designer (freelance, 2024)",
      Tools: "Claude, HTML, Python, Canvas",
    },
    sections: [
      {
        heading: "The need",
        text: ["Online course pages needed a consistent look and structure, and a practical way to get finished content into Canvas."],
        images: [[maryCourse, "One of the graduate Business courses, built in Canvas"]],
      },
      {
        heading: "What I did",
        text: ["I designed and automated the learning scripts with Claude. Then I vibe coded an HTML style guide with reusable parts: callouts, comparison panels, practice blocks, learning journals and module summaries."],
        images: [[maryComponents, "Reusable course page components from the style guide"]],
      },
      {
        text: ["With Claude and Python, I built the structure that moves finished pages into Canvas, module by module."],
        images: [[maryPublishing, "Course pages listed in Canvas next to a Python example"]],
        note: "The code shown is illustrative.",
      },
      {
        heading: "The result",
        text: ["One system for every page, with interactive elements that work inside Canvas."],
      },
    ],
    link: ["Watch the 1-minute video", "https://youtu.be/wLqofT_8SmE"],
  },
  {
    path: "/microlearning",
    name: "Farmers Insurance",
    description: "A 3-minute animated video with 87% engagement.",
    card: farmersCard,
    title: "Microlearning for Farmers Insurance",
    summary:
      "“How’s Your ‘T’?”, a three-minute animated video that gets employees to think across functions.",
    results: ["87% engagement", "94% completion", "4.8/5 satisfaction"],
    cover: farmersCover,
    coverAlt: "Opening of the animated video “How’s Your T?”",
    facts: {
      Audience: "Farmers Insurance employees",
      Role: "Instructional design, script, animation",
      Tools: "Figma, Animaker, Camtasia, AI text-to-speech",
      Methods: "ADDIE, Bloom’s Taxonomy, storytelling, micro-assessment",
    },
    sections: [
      {
        heading: "The need",
        text: ["Farmers wanted a short asset that would lead employees to take one concrete, cross-functional action."],
      },
      {
        heading: "What I did",
        text: ["I scripted and animated a video on the “T-diagram”: depth of expertise on one line, breadth of skills on the other. The narrator is inspired by Professor Burke, the character from Farmers’ ads."],
        images: [[farmersPlan, "Plan with learning outcome, strategy, tools and metrics"]],
      },
      {
        text: ["I launched it in a Microsoft Teams channel instead of the LMS or email, so people could react and discuss. A T-diagram PDF let them map their own skills."],
        images: [[farmersTeams, "Launch post in the Teams channel"]],
      },
      {
        heading: "The result",
        text: ["Engagement was three times higher than for LMS announcements, and 240 employees downloaded the T-diagram."],
      },
    ],
    link: ["Watch the video on YouTube", "https://youtu.be/oIdGzkXxan4"],
  },
  {
    path: "/automobile",
    name: "Ford Onboarding",
    description: "Week-long blended training for about 90 new hires.",
    card: fordCard,
    title: "Preventing Call Escalations: Onboarding for Ford",
    summary:
      "A week-long blended program that teaches customer experience agents to resolve issues before they become legal cases.",
    results: ["About 90 new hires in one year", "5 days", "1 hour a day"],
    cover: fordCover,
    coverAlt: "Animated preview of the training slides",
    facts: {
      Audience: "New customer experience agents in Latin America",
      Role: "Curriculum design, eLearning design, onsite training",
      Tools: "PowerPoint, Audacity",
      Methods: "ADDIE, progressive role-play, formative and summative evaluation",
    },
    sections: [
      {
        heading: "The need",
        text: ["Working through Percepta, I met with subject matter experts and identified a pressing issue: calls that agents could resolve were being escalated to legal."],
      },
      {
        heading: "What I did",
        text: ["I built five daily sessions around real customer calls. Agents write one service script and improve it all week."],
        list: [
          ["Day 1, listen", "Identify the problem and the customer’s emotions in a recorded call."],
          ["Day 2, acknowledge", "Write phrases that recognize the customer’s frustration."],
          ["Day 3, act", "Use close-ended questions to bring the call to a proper close."],
          ["Day 4, review", "Discuss what an agent did well and badly in a real transcript."],
          ["Day 5, practice", "Role-play a full call and leave with a development plan."],
        ],
      },
      {
        heading: "The result",
        text: ["The training was repeated and improved with each new group, and its handouts became reference documents for agents in their first months."],
      },
    ],
  },
  {
    path: "/minotaur",
    name: "Storyline Game",
    description: "The Quest of the Minotaur, a game-based lesson.",
    card: minoCover,
    title: "The Quest of the Minotaur",
    summary:
      "A game-based Storyline lesson on Greek mythology. Learners cross a maze and answer questions to defeat the Minotaur.",
    cover: minoCover,
    coverAlt: "Start screen of The Quest of the Minotaur",
    facts: {
      Audience: "6th to 12th grade students",
      Role: "Personal project: storyboard, visual design, development",
      Tools: "Articulate Storyline, Figma, AI text-to-speech",
    },
    sections: [
      {
        heading: "Storyboard and style guide",
        text: ["I planned the story, questions and screens in Figma, and set colors, fonts and character states before building."],
        images: [
          [minoStoryboard, "Storyboard of the game in Figma"],
          [minoStyle, "Style guide with colors, fonts and characters"],
        ],
      },
      {
        heading: "Practice with feedback",
        text: ["Learners answer multiple choice, drag and drop, data entry and hotspot questions. Each answer gets its own feedback."],
        images: [[minoQuiz, "Question screens from the game"]],
      },
      {
        heading: "Build in Storyline",
        text: ["I built the questions with custom layers instead of templates, and used triggers for the game rules: touch a wall and Theseus goes back to the start."],
        images: [[minoStoryline, "The maze being built in Articulate Storyline"]],
      },
    ],
  },
  {
    path: "/learning-experience-design",
    name: "UX Curriculum",
    description: "A 10-hour UX bootcamp for career changers.",
    card: uxCover,
    title: "Curriculum for a UX Bootcamp",
    summary:
      "A 10-hour course that takes career changers from zero to a first UX project in their portfolio.",
    cover: uxCover,
    coverAlt: "Course page shown on a laptop",
    facts: {
      Audience: "Career changers and career starters in UX",
      Role: "Curriculum design, instructional design",
      Methods: "Backward Design, ABCD objectives, Bloom’s Taxonomy",
    },
    sections: [
      {
        heading: "The need",
        text: ["Career changers have little time and need something to show employers. With UX designer Laís Sousa as subject matter expert, I built a persona to guide every decision."],
        images: [[uxPersona, "Persona of a career changer"]],
      },
      {
        heading: "What I did",
        text: ["Using Backward Design, I separated what learners must master from what is only good to know. Then I wrote one outcome statement and five measurable course outcomes."],
        images: [
          [uxPriorities, "Content priorities, from worth knowing to enduring understanding"],
          [uxOutcomes, "Learning outcome statement and five course outcomes"],
        ],
      },
      {
        text: ["Each video, reading, quiz and activity is mapped to an outcome."],
        images: [
          [uxPlan, "Course plan with outcomes, persona and assessment"],
          [uxModule, "Outline of module 1"],
        ],
      },
      {
        heading: "Assessment",
        text: ["Learners publish a complete project on Behance and share it with the group. The instructor gives written feedback instead of a grade, because good designs can differ."],
      },
    ],
  },
  {
    path: "/systemic-bilingual",
    name: "Systemic Bilingual",
    description: "Bilingual eLearning for schools in Brazil.",
    card: systemicCover,
    title: "Bilingual eLearning for Systemic Bilingual",
    summary:
      "Classroom and online material for one of Brazil’s best-known bilingual teaching franchises.",
    cover: systemicCover,
    coverAlt: "Student with headphones using a tablet",
    facts: {
      Audience: "Primary and secondary school students",
      Role: "Instructional Designer, 2021 to 2023",
      Tools: "Canva, Adobe Creative Cloud, Issuu, H5P",
    },
    sections: [
      {
        heading: "What I did",
        text: ["I designed classroom and online activities with subject matter experts, and revised written material to match Brazil’s national curriculum (BNCC)."],
        video: systemicVideo,
      },
    ],
  },
  {
    path: "/canva-online",
    name: "School2You",
    description: "Online courses for a US education platform.",
    card: schoolCover,
    title: "Online Courses for School2You",
    summary: "Open online courses for a US education platform based in Argyle, Texas.",
    cover: schoolCover,
    coverAlt: "Two people looking at an online course on a laptop",
    facts: {
      Audience: "6th to 12th grade students",
      Role: "Instructional Designer, 2022 to 2023",
      Tools: "Canva, Adobe Creative Cloud, Issuu, H5P",
    },
    sections: [
      {
        heading: "What I did",
        text: ["I built the courses, designed the visuals and revised content with the Director of Curriculum."],
        video: schoolVideo,
      },
    ],
  },
  {
    path: "/bala-de-prata",
    name: "Bala de Prata",
    description: "My first novel, about growing up in school.",
    card: balaCover,
    title: "Bala de Prata, a Novel about Schooling",
    summary:
      "My first novel (“Silver Bullet”, 2025) follows a ninth grader learning to handle new responsibilities.",
    results: ["Around 300 copies sold in two months"],
    cover: balaCover,
    coverAlt: "The book Bala de Prata",
    sections: [
      {
        heading: "Why a novel",
        text: ["After years as a teacher, manager and instructional designer, I wanted to write about education for students and families, not only for educators."],
      },
      {
        heading: "What it explores",
        list: [
          ["Personalized learning", "How can crowded public schools reach very different students?"],
          ["Curriculum pressure", "What do teachers leave out when the official curriculum doesn’t fit the year?"],
          ["Family involvement", "How does life at home shape learning?"],
        ],
        images: [[balaEvent, "Audience at a Bala de Prata book event"]],
      },
    ],
  },
];

// Reachable by its address only; not on the home page.
export const unlistedCases = [
  {
    path: "/comma",
    title: "Hello, Comma! Grammar Lessons for High School",
    summary: "A video lesson on commas for students preparing for Brazil’s national exam (ENEM).",
    facts: {
      Audience: "High school students, ages 15 to 17",
      Role: "Curriculum design, eLearning design, graphic design",
      Tools: "Canva, Blackboard",
    },
    sections: [
      {
        heading: "What I did",
        text: ["“Olá, Vírgula” is part of a module used on the LMS of a school network in Brasília. Each video lesson comes with a PDF booklet."],
        video: commaVideo,
      },
    ],
  },
];
