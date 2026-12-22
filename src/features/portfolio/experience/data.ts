import type { Credential, EducationHistory, WorkExperience } from "./types";

export const WORKS: WorkExperience[] = [
  {
    id: "datacakra",
    imageUrl: "/assets/experiences/works/datacakra.png",
    title: "Full Stack Engineer",
    company: "Datacakra",
    employmentType: "Contracted to Bank BTN",
    date: "Oct 2025 - Present",
    location: "Jakarta, Indonesia",
    stack: [
      "TypeScript",
      "Next.js (SSR & CSR)",
      "React",
      "Express.js",
      "Tailwind CSS",
      "TanStack Query",
      "Zustand",
      "PostgreSQL",
      "Docker",
      "Go",
      "Jest",
      "REST API",
      "Microservices",
      "Git",
      "Jira",
    ],
    description:
      "Worked on Bank BTN mobile banking integrations through Datacakra, focusing on React WebViews, biometric SDK abstraction, and Express.js API adapters.",
    descriptionList: [],
    roles: [
      {
        title: "Full Stack Engineer",
        date: "Oct 2026 - Present",
        label: "Promoted",
        description:
          "Promoted after resolving roughly 300 backend and frontend defects from the BaaS platform's SIT backlog, around 60% of the total.",
        descriptionList: [
          "Worked with **Indosat Ooredoo Hutchison (IOH)** during UAT on **around five features**, agreeing on WebView behavior inside the partner app, including receipt downloads, beyond what the API contracts specified.",
          "Contributed **around 16 Open API endpoints** to the BaaS platform following **Bank Indonesia's SNAP**.",
          "Contributed **around 10 REST endpoints** to an **AS/400 core banking gateway** using **JT400**, and helped migrate its REST API from Node.js to **Go**.",
          "Worked with **four teams** to integrate services into the BaaS platform and resolve issues found during testing.",
        ],
      },
      {
        title: "Frontend Engineer",
        date: "Oct 2025 - Oct 2026",
        description:
          "Delivered most of the BaaS platform's 100+ screens for partner-app integration at Bank BTN, with React WebViews, a biometric SDK abstraction, and Express.js API adapters.",
        descriptionList: [
          "Built most of the BaaS WebView's **100+ screens**.",
          "Developed React-based mobile banking WebViews for direct third-party app integration.",
          "Developed a React abstraction layer for biometric SDKs to simplify vendor integration and ensure future-proof vendor integration.",
          "Built Express.js adapters to transform legacy banking strings into standardized RESTful API responses.",
        ],
      },
    ],
  },
  {
    id: "octoscript",
    imageUrl: "/assets/experiences/works/octoscript.png",
    title: "Frontend Developer",
    company: "Octoscript",
    employmentType: "Project Based",
    date: "Oct 2024 - Feb 2025",
    location: "Bandung, Indonesia",
    stack: [
      "TypeScript",
      "Next.js",
      "React",
      "Tailwind CSS",
      "TanStack Query",
      "Zustand",
      "Jest",
      "Git",
    ],
    description:
      "Twostrap.id has processed over 1,000 transactions and serves over 1,300 users. I led frontend development, using Next.js for search-friendly pages and a secure checkout.",
    descriptionList: [
      "Twostrap.id now serves **over 1,300 users**.",
      "Engineered Twostrap.id using Next.js with a hybrid rendering approach (SSR for SEO-critical pages and SPA for secure checkout flows).",
      "Implemented secure HttpOnly cookie authentication with cross-domain integration to effectively mitigate XSS risks, plus CSRF protection.",
      "Collaborated with the backend lead on API design and documented complex React components, ensuring maintainability and fast feature delivery.",
    ],
  },
  {
    id: "dicoding",
    imageUrl: "/assets/experiences/works/dicoding.png",
    title: "Fullstack Developer Mentor",
    company: "Dicoding Indonesia",
    employmentType: "Part-time",
    date: "Feb 2024 - Aug 2024",
    location: "Bandung, Indonesia",
    stack: [
      "TypeScript",
      "React",
      "Hapi",
      "MongoDB",
      "Go",
      "Jest",
      "Cypress",
      "REST API",
      "Git",
    ],
    description:
      "Mentored 23 students and received an average satisfaction score of 4.8/5. I supported three students who earned Best Capstone Project awards.",
    descriptionList: [
      "Mentored a class of **23** students, achieving an average student satisfaction rate of **4.8/5**.",
      "Awarded **'Best Mentor'** for **2** consecutive months, ranking in the **top two out of 20 mentors**.",
      "Supported **3** students in achieving **'Best Capstone Project'** awards through consistent technical feedback and guidance.",
    ],
  },
  {
    id: "neospectra",
    imageUrl: "/assets/experiences/works/neospectra.png",
    title: "Full Stack Developer",
    company: "LKP Neo Spectra English",
    employmentType: "Project Based",
    date: "Dec 2023 - Aug 2024",
    location: "Jatinangor, Indonesia",
    stack: [
      "TypeScript",
      "Next.js",
      "NestJS",
      "PostgreSQL",
      "Docker",
      "Jest",
      "REST API",
      "Playwright",
    ],
    description:
      "I built app.toeps.id end to end and integrated Duitku. The product reached 22,000+ users, and the integration automated 87% of over 20,000 transactions.",
    descriptionList: [
      "The platform reached **22,000+ users**, averaging **1,500+** new sign-ups per month.",
      "Integrated in-app payments through Duitku, which automated **87%** of over **20,000** transactions.",
      "Automated certificate generation, saving **2+ hours** of manual work daily, enabling instant PDF access.",
      "Built a Safari-specific listening flow, bypassing audio autoplay restrictions for seamless tests across all users.",
    ],
  },
  {
    id: "docheck",
    imageUrl: "/assets/experiences/works/wool.png",
    title: "Frontend Developer",
    company: "PT Docheck Bagi Indonesia",
    employmentType: "Intern",
    date: "Aug 2023 - Nov 2023",
    description:
      "Delivered Next.js work for wool.id on schedule and helped backend and QA resolve data issues.",
    descriptionList: [
      "Delivered tasks on time consistently.",
      "Participated in agile meetings such as sprint planning, standups, and retrospectives, following team workflows.",
      "Worked closely with backend and QA teams to resolve data issues and ensure bug-free releases.",
    ],
  },
  {
    id: "prabu2023",
    imageUrl: "/assets/experiences/works/prabu2023.jpeg",
    title: "Full Stack Developer",
    company: "Universitas Padjadjaran",
    employmentType: "Contract",
    date: "Jul 2023 - Sep 2023",
    description:
      "Moved mini-exam processing to the browser for Prabu 2023, reducing server load, and helped stress-test the Laravel app for thousands of concurrent users.",
    descriptionList: [
      "Built the client-side mini exam feature, reducing server load by offloading processing to the client-side.",
      "Collaborated with UNPAD devops to stress test the app, ensuring it could handle thousands concurrent users during peak times.",
    ],
  },
  {
    id: "neospectra-v1",
    imageUrl: "/assets/experiences/works/neospectra.png",
    title: "Full Stack Developer",
    company: "LKP Neo Spectra English",
    employmentType: "Project Based",
    date: "Feb 2023 - May 2023",
    description:
      "I built the first version of toeps.id with Laravel and Firebase. That version reached 20,000+ users.",
    descriptionList: [
      "Handled the frontend and backend of the app independently.",
      "Served **20,000+ users**. (Separately from the current version)",
    ],
  },
  {
    id: "bem-feb-unpad",
    imageUrl: "/assets/experiences/works/febunpad.jpeg",
    title: "Full Stack Developer",
    company: "BEM Kema FEB Unpad",
    employmentType: "Project Based",
    date: "Jun 2022 - Sep 2022",
    description:
      "Delivered a voting app for BEM Kema FEB Unpad's award event, used by around 200 users.",
    descriptionList: ["Used by around 200 total users."],
  },
];

export const EDUCATIONS: EducationHistory[] = [
  {
    imageUrl: "/assets/experiences/educations/unpad.png",
    title: "Bachelor of Computer Science",
    institute: "Universitas Padjadjaran",
    date: "2020 - 2024",
    detail: "CGPA 3.90/4.00",
  },
  {
    imageUrl: "/assets/experiences/educations/kampus-merdeka.jpeg",
    title: "Front-End Web and Back-End Developer at Dicoding",
    institute: "MSIB Kampus Merdeka",
    date: "2023",
  },
  {
    imageUrl: "/assets/experiences/educations/sman5.png",
    title: "High School Graduate",
    institute: "SMAN 5 Bandung",
    date: "2017 - 2020",
  },
];

export const CREDENTIALS: Credential[] = [
  {
    title: "Front-End Development Libraries",
    issuer: "freeCodeCamp",
    date: "2023",
    href: "https://www.freecodecamp.org/certification/nabilfikrisp/front-end-development-libraries",
  },
  {
    title: "Menjadi React Web Developer Expert",
    issuer: "Dicoding Indonesia",
    date: "2023",
    href: "https://www.dicoding.com/certificates/L4FQQ6VN4PO1",
  },
  {
    title: "Full Stack Open Grade 5",
    issuer: "University of Helsinki",
    date: "2024",
    href: "https://studies.cs.helsinki.fi/stats/api/certificate/fullstackopen/en/01db7b62f1d96d2c6605f6a16cbd9021",
  },
];
