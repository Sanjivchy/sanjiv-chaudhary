const CAREER_START = new Date("2021-06-01");

export const yearsOfExperience = Math.floor(
  (Date.now() - CAREER_START.getTime()) / (1000 * 60 * 60 * 24 * 365.25),
);

export const site = {
  name: "Sanjiv Chaudhary",
  role: "Senior Frontend Engineer",
  url: "https://chaudharysanjiv.com.np",
  location: "Kathmandu, Nepal",
  timeZone: "Asia/Kathmandu",
  email: "sanjivchaudhary416@gmail.com",
  resume: "/Sanjiv-Chaudhary.pdf",
  available: true,
  socials: {
    github: "https://github.com/Sanjivchy",
    gitlab: "https://gitlab.com/sanjivchaudhary416",
    linkedin: "https://www.linkedin.com/in/sanjiv-chaudhary-10866b198/",
  },
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
