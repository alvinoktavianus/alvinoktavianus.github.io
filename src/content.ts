export const site = {
  name: "Alvin Oktavianus",
  monogram: "AO",
  url: "https://alvinoktavianus.com",
  title: "Alvin Oktavianus, Head of Engineering (Cloud)",
  emailUser: "hello",
  emailDomain: "alvinoktavianus.com",
  linkedin: "https://www.linkedin.com/in/alvinoktavianus",
  // Search-result description, kept under 160 characters.
  description:
    "Head of Engineering (Cloud) at PARKEE in Jakarta, leading 15+ engineers across backend, frontend, Android, iOS and QA. Before and after results, measured.",
} as const;

export const nav = [
  { label: "Results", href: "#work" },
  { label: "People", href: "#people" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

export const hero = {
  headline: "I turn how a business actually runs into systems that run it.",
  subline:
    "Head of Engineering (Cloud) at PARKEE in Jakarta, leading 15+ engineers across backend, frontend, Android, iOS and QA. I start with how the business runs today, find where time and money leak, then design the system and the routine that fix it.",
  primaryCta: "Get in touch",
  secondaryCta: "See the results",
} as const;

export const numbers = {
  title: "PARKEE today",
  rows: [
    { label: "Users", value: "1.5M" },
    {
      label: "Transaction value",
      value: "IDR 2 trillion",
      note: "a year, about USD 110M",
    },
    { label: "Transactions on systems I built", value: "~1M a month", noWrap: true },
    { label: "Parking locations", value: "700+" },
  ],
} as const;

export type Compare = {
  title: string;
  before: number;
  now: number;
  beforeLabel: string;
  nowLabel: string;
};

export type Row = { term: string; text: string };

export type ResultItem = {
  id: string;
  org: string;
  stack?: string;
  title: string;
  intro?: string;
  rows?: readonly Row[];
  rowTermWidth?: number;
  compares?: readonly Compare[];
  extra?: { title: string; rows: readonly (Row & { emphasis?: boolean })[] };
  timeline?: readonly Row[];
};

export const results = {
  title: "Results",
  note: "Before and after, measured. Bars are drawn to scale.",
  items: [
    {
      id: "cost",
      org: "PARKEE",
      title: "Operating cost down by up to 35%",
      intro: "I cut waste in three places.",
      rows: [
        {
          term: "Off after hours",
          text: "Test environments shut down outside working hours. They used to run around the clock with nobody using them.",
        },
        {
          term: "−20% analytics bill",
          text: "A bug called an analytics SDK's identify method over and over, and the bill grew with every call. Fixing it cut that bill by 20%.",
        },
        {
          term: "4 nodes since 2024",
          text: "Clean code kept the cluster small while the business grew. It has run on 4 Kubernetes nodes (4 vCPU, 32 GB each) since 2024, for about IDR 15 million a month. Our busiest service peaks at 50 requests per second on 3 pods.",
        },
      ],
      rowTermWidth: 140,
      compares: [
        {
          title: "Operating cost, indexed",
          before: 100,
          now: 65,
          beforeLabel: "100",
          nowLabel: "65",
        },
      ],
    },
    {
      id: "testing",
      org: "PARKEE",
      title: "Testing per release down from 5 working days to 3",
      intro:
        "I made automated tests a required part of every release. Manual QA moved to writing the automation, so regression checks stopped waiting on someone to click through the app.",
      compares: [
        {
          title: "Testing, per release",
          before: 5,
          now: 3,
          beforeLabel: "5 days",
          nowLabel: "3 days",
        },
      ],
    },
    {
      id: "music",
      org: "Music distribution company",
      stack: "Java, Spring Boot, React, Kubernetes",
      title: "Releases down from 1 hour to 15 minutes, royalty runs from 7 days to 1",
      intro:
        "Releases were done by hand, one title at a time. I designed the system and the steps the team follows around it. Once releases ran on it, I moved the monthly royalty calculation onto the same system.",
      compares: [
        {
          title: "Release, per album or single",
          before: 60,
          now: 15,
          beforeLabel: "1 hour",
          nowLabel: "15 min",
        },
        {
          title: "Royalty run, once a month",
          before: 7,
          now: 1,
          beforeLabel: "7 days",
          nowLabel: "1 day",
        },
      ],
      extra: {
        title: "Infrastructure, same monthly budget",
        rows: [
          {
            term: "Before",
            text: "One VM with 4 vCPU and 16 GB of RAM. It ran out of memory often.",
          },
          {
            term: "Now",
            text: "Kubernetes, managed PostgreSQL, managed Redis, a load balancer, and a backup VM for the legacy apps. It now serves 5 requests per second and stays up.",
            emphasis: true,
          },
        ],
      },
    },
    {
      id: "apple",
      org: "PARKEE",
      title: "Recognized by Apple Indonesia",
      timeline: [
        {
          term: "Dec 2025",
          text: "The PARKEE iOS app reached number one in its App Store category, and Apple got in touch.",
        },
        {
          term: "Sep 2026",
          text: "Apple invited our iOS lead to present how PARKEE is built on Apple frameworks.",
        },
      ],
    },
  ],
} satisfies { title: string; note: string; items: readonly ResultItem[] };

export const people = {
  title: "People",
  lead: "I watch how people work and where they get stuck, then match them to the role and scope that fits. Two people I have worked with:",
  stories: [
    {
      tag: "Fresh graduate",
      text: "I guided them from their first job until they joined Traveloka. They now work abroad.",
    },
    {
      tag: "Manual QA",
      text: "Moved from manual QA to test automation within a year, on a career path we planned together.",
    },
  ],
  closing: "I also wrote an engineering career path and proposed it to our CTO.",
  howTitle: "How I work",
  how: [
    {
      term: "Honesty",
      text: "I'm honest about cost and effort, with clients and with my team. One example: a client's infrastructure budget stayed at IDR 4 million a month, and all of it went into their system.",
    },
    {
      term: "Connections",
      text: "I've built a wide professional network across industries, and I bring it to the company I work for. One lunch I set up put our CTO in front of the CEO of a national general insurer to talk about parking insurance.",
    },
  ],
} as const;

export const experience = {
  title: "Experience",
  company: "PARKEE",
  companyMeta: "PT Inovasi Anak Indonesia, Sep 2019 to now",
  roles: [
    {
      period: "Apr 2023 to now",
      title: "Head of Engineering (Cloud)",
      text: "Lead backend, frontend, Android, iOS and QA. Set goals for each team lead and plan engineering's part in the business with the CTO.",
    },
    {
      period: "Apr 2022 to Mar 2023",
      title: "Engineering Manager",
      text: "Chose the stack, set goals with each engineer and coached them on hard and soft skills.",
    },
    {
      period: "Sep 2019 to Apr 2022",
      title: "Development Team Lead",
      text: "Moved the core backend from a monolith to services, and set up CI for the web and mobile apps. Also led backend engineering until Jul 2020.",
    },
  ],
  before:
    "Before PARKEE: software engineer at Style Theory (Scala) and Moka (Java, React), 2017 to 2019. Computer Science, Binus University.",
  recognitionTitle: "Recognition",
  recognition: ["Best Team Player, PARKEE, 2021", "DCMF Certificate Mentor"],
  toolsTitle: "Tools I use most",
  tools:
    "Kotlin, Java, Spring Boot, PostgreSQL, Valkey, Kubernetes, Docker, Jenkins, Next.js, Sentry",
} as const;

export const contact = {
  title: "Get in touch",
  text: "I'm not looking for a new role right now. If you're building something interesting, or you want to talk about systems and teams, I'm happy to hear from you.",
  emailMe: "Email me",
  copy: "Copy email",
  copied: "Email copied",
  linkedin: "LinkedIn",
} as const;

export const footer = {
  left: "© 2026 Alvin Oktavianus",
  right: "Jakarta, UTC+7",
} as const;
