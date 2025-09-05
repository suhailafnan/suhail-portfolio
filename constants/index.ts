import { RxGithubLogo, RxLinkedinLogo, RxTwitterLogo } from "react-icons/rx";

// Define a type for a single skill object for type safety
interface Skill {
  skill_name: string;
  image: string;
  width: number;
  height: number;
}

export const SKILL_DATA: Skill[] = [
  {
    skill_name: "HTML",
    image: "html.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "CSS",
    image: "css.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "JavaScript",
    image: "js.png",
    width: 65,
    height: 65,
  },
  {
    skill_name: "Tailwind CSS",
    image: "tailwind.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "React",
    image: "react.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Redux",
    image: "redux.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "TypeScript",
    image: "ts.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Next.js 14",
    image: "next.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Node.js",
    image: "node.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "MongoDB",
    image: "mongodb.png",
    width: 40,
    height: 40,
  },
];

export const SOCIALS = [
  {
    name: "GitHub",
    icon: RxGithubLogo,
    link: "https://github.com/suhailafnan",
  },
  {
    name: "LinkedIn",
    icon: RxLinkedinLogo,
    link: "https://www.linkedin.com/in/suhail-afnan-0a7467269/",
  },
  {
    name: "Twitter",
    icon: RxTwitterLogo,
    link: "https://x.com/0xsuhaill",
  },
] as const;

export const FRONTEND_SKILL: Skill[] = [
  {
    skill_name: "HTML",
    image: "html.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "CSS",
    image: "css.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "JavaScript",
    image: "js.png",
    width: 65,
    height: 65,
  },
  {
    skill_name: "Tailwind CSS",
    image: "tailwind.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "React",
    image: "react.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Next.js 14",
    image: "next.png",
    width: 80,
    height: 80,
  },
];

export const BACKEND_SKILL: Skill[] = [
  {
    skill_name: "Solidity",
    image: "Solidity.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Node.js",
    image: "node.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Express.js",
    image: "express.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "MongoDB",
    image: "mongodb.png",
    width: 40,
    height: 40,
  },
];

// Applying the 'Skill[]' type here fixes the "type 'never'" error
export const FULLSTACK_SKILL: Skill[] = [];

// Applying the 'Skill[]' type here as well for consistency and future use
export const OTHER_SKILL: Skill[] = [];

export const PROJECTS = [
  {
    title: "🛒 GigFlow – Decentralized Freelance Marketplace",
    image: "/projects/gigflow.png",
    link: "https://github.com/suhailafnan/gigflow",
  },
  {
    title: "Decentralized Peer Review & Research Protocol (BNB Chain)",
    image: "/projects/opendotsciimage.png",
    link: "https://github.com/suhailafnan/BNBopenDotSci",
  },
] as const;

export const FOOTER_DATA = [
  {
    title: "Community",
    data: [
      {
        name: "GitHub",
        icon: RxGithubLogo,
        link: "https://github.com/suhailafnan",
      },
    ],
  },
  {
    title: "Social Media",
    data: [
      {
        name: "Linkedin",
        icon: RxLinkedinLogo,
        link: "https://www.linkedin.com/in/suhail-afnan-0a7467269/",
      },
    ],
  },
  {
    title: "About",
    data: [
      {
        name: "Contact Me",
        icon: null,
        link: "suhailafnan00@gmail.com",
      },
    ],
  },
] as const;

export const NAV_LINKS = [
  {
    title: "About me",
    link: "#about-me",
  },
  {
    title: "Skills",
    link: "#skills",
  },
  {
    title: "Projects",
    link: "#projects",
  },
] as const;
