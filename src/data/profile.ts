export const profile = {
  name: "Oscar Romero Barbosa",
  shortName: "Oscar Romero",
  role: "Software Engineer",
  location: "Puerto Rico",
  email: "oromero2812@outlook.com",
  github: "https://github.com/ORomero227",
  linkedin: "https://www.linkedin.com/in/oscar-romero-barbosa/",
  cv: "/CV-OscarRomero.pdf",
  summary:
    "I like taking products from idea to production, across web, mobile and backend. By day I work on banking software; on my own I build things like TimeTunes, which turns any date into a playlist.",
  story:
    "I got into programming almost by accident. I wanted to study something closer to hardware, but my first programming logic class hooked me: I realized I could use technology to bring my creativity to life. Outside of work, you'll usually find me doing the same thing: programming.",
};

export const experience = [
  {
    company: "Utreee IT Advanced Solutions",
    role: "Software Developer",
    location: "Puerto Rico",
    start: "Jul 2025",
    end: "Present",
    current: true,
    summary: "I work on banking software end to end: a React Native mobile app, a customer web portal, an Angular back-office and the Java/Spring Boot backend behind them. I also handle deployments.",
    highlights: [
      "Lead developer of a digital banking platform: mobile app, back-office and core.",
      "Built the React Native mobile app end to end, and the card, check and transfer features in the Java/Spring Boot core.",
      "Also built a customer web portal, payroll and rebate management products, and own their deployments.",
    ],
  },
  {
    company: "Freelance",
    role: "Software Developer",
    start: "Jul 2024",
    end: "Sep 2024",
    current: false,
    highlights: [
      "Built features for a C# desktop app with SQL Server and supported internal systems on Odoo ERP.",
    ],
  },
  {
    company: "Involve LLC",
    role: "Front-End Intern",
    start: "Mar 2024",
    end: "Apr 2024",
    current: false,
    highlights: [
      "Redesigned UI/UX for Laravel-based web apps, improving usability, responsiveness, performance and accessibility.",
    ],
  },
  {
    company: "Raytheon UAS University Innovation Project",
    role: "Software Developer",
    start: "Jan 2024",
    end: "Mar 2024",
    current: false,
    highlights: [
      "Developed Python scripts for automation and control logic in autonomous systems.",
      "Worked in Linux environments using shell scripting for task automation.",
    ],
  },
];

export const education = [
  {
    kind: "Certification",
    title: "AWS Certified Cloud Practitioner",
    institution: "Amazon Web Services",
    date: "Oct 2026",
    status: "Certified",
    credentialUrl: "https://www.credly.com/badges/a13d8df0-2ce0-43c9-a177-353b27c572b6/public_url",
  },
  {
    kind: "Degree",
    title: "B.S. in Computer Science",
    institution: "Inter American University of Puerto Rico — Bayamón",
    date: "Aug 2020 – May 2024",
    status: "Completed",
  },
  {
    kind: "Certificate",
    title: "Google Cybersecurity Professional Certificate",
    institution: "Coursera — Google",
    date: "Aug 2024",
    status: "Completed",
    credentialUrl: "https://www.credly.com/badges/2bb90a6e-e891-4192-b487-f1727e7a723b/public_url",
    description:
      "Linux, SIEM tools and IDS; identifying and mitigating risks, threats and vulnerabilities.",
  },
];

export const skills = [
  { category: "Languages", items: ["Java", "TypeScript", "PHP", "SQL"] },
  { category: "Backend", items: ["Spring Boot", "Node.js", "Express", "Laravel", "REST APIs"] },
  { category: "Frontend", items: ["React", "Angular", "Astro", "Tailwind"] },
  { category: "Mobile", items: ["React Native (Expo)", "Android (Kotlin)"] },
  { category: "Data & Cloud", items: ["PostgreSQL", "SQL Server", "MySQL", "Redis", "AWS", "Docker", "Nginx", "Linux"] },
];

/** Formats a date like "March 3, 2024" */
export const formatDate = (d: Date) =>
  d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

/** Status pill for a project, derived from its data. */
export const projectStatus = (data: { liveUrl?: string; projectType: string }) => {
  if (data.liveUrl) return { label: "Live", tone: "pill-green" };
  if (/mobile/i.test(data.projectType)) return { label: "Android", tone: "pill-blue" };
  return { label: "Source on GitHub", tone: "" };
};
