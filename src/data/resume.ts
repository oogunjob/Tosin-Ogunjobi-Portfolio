export const DATA = {
  name: "Tosin Ogunjobi",
  initials: "TO",
  url: "https://www.tosinogunjobi.com",
  location: "Seattle, WA",
  locationLink: "https://www.google.com/maps/place/Seattle",
  description:
    "Tosin Ogunjobi is a software engineer at Microsoft who builds backend services, APIs, mobile products, and Bitcoin software. Based in Seattle, WA.",
  focus: "Distributed systems, APIs, AI, security, fintech, Bitcoin, mobile",
  summary: [
    "I'm a software engineer with a strong foundation in system design and experience building scalable, production-grade applications and services. My work spans mobile development, backend services, and cloud infrastructure, with hands-on experience in real-time data, authentication, subscriptions, monitoring, and AI-powered features.",
    "At Microsoft I've shipped Transcript Translations and Audio Descriptions in Microsoft Stream, and agentic experiences within Office AI. In my own time I build cross-platform iOS and Android products, integrate LLM APIs, and contribute to open source, with a focus on advancing Bitcoin through practical, security-focused software.",
  ],
  avatarUrl: "/tosin.jpg",
  skills: [
    "System Design",
    "Python",
    "Java",
    "C++",
    "Swift",
    "React",
    "TypeScript",
    "Go",
    "C#",
    "SQL",
    "Kotlin",
    "AWS",
    "Docker",
    "LLM APIs",
    "Redis",
    "Git",
    "OAuth/JWT"
  ],
  contact: {
    email: "oogunjob@gmail.com",
    social: [
      { name: "LinkedIn", icon: "/social/linkedin.svg", handle: "oluwatosin-ogunjobi", url: "https://www.linkedin.com/in/oluwatosin-ogunjobi/" },
      { name: "YouTube", icon: "/social/youtube.svg", handle: "@tosinxogunjobi", url: "https://www.youtube.com/@tosinxogunjobi" },
      { name: "X", icon: "/social/x.svg", handle: "@tosinxogunjobi", url: "https://x.com/tosinxogunjobi" },
      { name: "Instagram", icon: "/social/instagram.svg", handle: "@tosinxogunjobi", url: "https://www.instagram.com/tosinxogunjobi/" },
      { name: "GitHub", icon: "/social/github.svg", handle: "oogunjob", url: "https://github.com/oogunjob" },
    ],
  },
  work: [
    {
      company: "Microsoft",
      href: "https://www.linkedin.com/company/microsoft/",
      badges: [],
      location: "Redmond, WA",
      title: "Software Engineer",
      logoUrl: "/microsoft.png",
      start: "August 2022",
      end: "Present",
      contributions: [
        "Built agentic, AI-powered experiences in Office AI with Microsoft Copilot Studio, letting customers automate workflows and work with intelligent agents at enterprise scale.",
        "Worked on Microsoft Stream, an enterprise video platform used by hundreds of global organizations and universities, supporting features relied on by millions of monthly active users.",
        "Contributed to the launch of Audio Descriptions, improving video accessibility for visually impaired users across enterprise video.",
        "Helped launch Transcript Translations, which translates video transcripts into 120+ languages and opened up new enterprise adoption for Stream.",
      ]
    },
    {
      company: "Microsoft",
      href: "https://www.linkedin.com/company/microsoft/",
      badges: [],
      location: "Redmond, WA",
      title: "Software Engineer Intern",
      logoUrl: "/microsoft.png",
      start: "May 2021",
      end: "August 2021",
      contributions: [
        "Led a 12-week project to design and build an FFmpeg-based filter that streamlined Azure Cognitive Services for Stream's automatic transcription.",
        "Architected a C++ to C# interop layer so the filter could run inside the existing C# codebase.",
        "Worked with senior engineers on an efficient, reliable pipeline for applying the filter during transcription.",
        "Integrated Azure Cognitive Services into the workflow, contributing to a roughly 10% cut in transcription costs.",
      ]
    },
    {
      company: "Microsoft",
      href: "https://www.linkedin.com/company/microsoft/",
      badges: [],
      location: "Redmond, WA",
      title: "Explore Intern",
      logoUrl: "/microsoft.png",
      start: "May 2020",
      end: "August 2020",
      contributions: [
        "Built a student-focused video platform on Microsoft Stream with two other interns, using TypeScript and React, to support online learning during the pandemic.",
        "Developed video chaptering, in-video note taking, and interactive quizzes.",
        "Took on project management, gathering stakeholder feedback and steering the project toward what users needed.",
        "Ran user testing through surveys and focus groups, and partnered with designers on the UI in Figma.",
      ]
    }
  ],
  // Milestones shown as blocks in the hero chain, oldest first
  chain: [
    { year: "2014", title: "Lutheran High School North", detail: "High school in St. Louis, 2014 to 2018.", logo: "/lutherannorth.png", href: "#education" },
    { year: "2018", title: "Purdue University", detail: "B.S. in Computer Engineering, 2018 to 2022.", logo: "/purdue.webp", href: "#education" },
    { year: "2020", title: "Explore Intern, Microsoft", detail: "Built a student-focused video platform on Microsoft Stream.", logo: "/microsoft.png", href: "#work" },
    { year: "2021", title: "Software Engineer Intern, Microsoft", detail: "Built an FFmpeg filter that helped cut transcription costs by roughly 10%.", logo: "/microsoft.png", href: "#work" },
    { year: "2022", title: "Software Engineer, Microsoft", detail: "Joined full time and went on to help launch translations in 120+ languages.", logo: "/microsoft.png", href: "#work" },
    { year: "2025", title: "Odyssey", detail: "Released a Bitcoin learning app for iOS and Android.", logo: "/projects/odyssey.png", app: true, href: "#projects" },
    { year: "2025", title: "HRZN", detail: "Started an open-source Bitcoin wallet.", logo: "/projects/hrzn.png", app: true, href: "#projects" },
    { year: "2026", title: "Compass", detail: "Launched a Bitcoin personal finance app for desktop and mobile.", logo: "/projects/compass.png", app: true, href: "#projects" },
  ],
  education: [
    {
      school: "Purdue University",
      href: "https://www.purdue.edu/",
      degree: "Bachelor of Science, Computer Engineering",
      logoUrl: "/purdue.webp",
      start: "August 2018",
      end: "May 2022",
    },
    {
      school: "Lutheran High School North",
      href: "https://www.lhsnstl.org/",
      degree: "High School Diploma",
      logoUrl: "/lutherannorth.png",
      start: "August 2014",
      end: "May 2018",
    },
  ],
  projects: [
    {
      title: "Compass",
      kind: "Bitcoin personal finance app for desktop and mobile",
      logo: "/projects/compass.png",
      href: "https://compassbtc.app/",
      dates: "May 2026 - Present",
      active: true,
      description:
        "A privacy-first finance app for Bitcoiners that tracks net worth, spending, and goals in sats, encrypted on your device. The app is closed source, but its security-critical core is open for anyone to audit.",
      technologies: ["TypeScript", "React Native", "Expo", "Tauri"],
      links: [
        { type: "Website", href: "https://compassbtc.app/" },
        { type: "App Store", href: "https://apps.apple.com/app/compass-bitcoin-finance-app/id6776933441" },
        { type: "Google Play", href: "https://play.google.com/store/apps/details?id=com.hrznbtc.compass" },
        { type: "Open-source core", href: "https://github.com/HRZN-BTC/compass-core" },
      ],
    },
    {
      title: "Odyssey",
      kind: "Bitcoin learning app for iOS and Android",
      logo: "/projects/odyssey.png",
      href: "https://www.odysseybtc.app/",
      dates: "August 2025 - Present",
      active: true,
      description:
        "A Bitcoin learning app that teaches the basics through gamified quests, quizzes, and streaks, with live price tracking and no jargon.",
      technologies: [
        "React Native",
        "Expo",
        "TypeScript",
        "Postgres",
        "CSS",
        "Supabase",
        "Sentry",
        "AWS",
      ],
      links: [
        {
          type: "Website",
          href: "https://www.odysseybtc.app/",
        },
        {
          type: "App Store",
          href: "https://apps.apple.com/us/app/odyssey-your-bitcoin-journey/id6749882142",
        },
        {
          type: "Google Play",
          href: "https://play.google.com/store/apps/details?id=com.odyssey.odysseybtcapp",
        },
        {
          type: "Source",
          href: "https://github.com/oogunjob/Odyssey-Bitcoin-Mobile-App",
        },
      ],
    },
    {
      title: "HRZN",
      kind: "Open-source Bitcoin wallet",
      logo: "/projects/hrzn.png",
      href: "https://github.com/oogunjob/HRZN-Mobile-App",
      dates: "December 2025 - Present",
      active: true,
      description:
        "An open-source wallet for storing and sending Bitcoin, built to be easy to use with a focus on privacy and security.",
      technologies: [
        "React Native",
        "Expo",
        "TypeScript",
        "Postgres",
        "CSS",
        "Supabase",
        "Sentry",
        "AWS",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/oogunjob/HRZN-Mobile-App",
        },
      ],
    },
    {
      title: "MIXX Mobile App",
      href: "https://github.com/oogunjob/MIXX-Mobile-App",
      dates: "August 2024 - May 2025",
      active: false,
      description:
        "A mobile app delivering personalized hip-hop, R&B, cultural news, and music discovery with AI-powered features to help users discover new artists worldwide.",
      technologies: [
        "React Native",
        "Expo",
        "TypeScript",
        "CSS",
        "Supabase",
        "AWS",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/oogunjob/MIXX-Mobile-App",
        },
      ],
    },
    {
      title: "Music-Lineup-IO",
      href: "https://github.com/oogunjob/Music-Lineup-IO",
      dates: "February 2024 - March 2024",
      active: false,
      description:
        "A free graphic creator that presents your favorite musical artists and songs in NBA All-Star themed cards that you can share with friends, inspired by Instafest.",
      technologies: [
        "Next.js",
        "TailwindCSS",
        "Spotify API",
        "Apple Music API",
        "TypeScript",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/oogunjob/Music-Lineup-IO",
        },
      ],
    },
    {
      title: "STM32F091-Fruit-Ninja-Clone",
      href: "https://github.com/oogunjob/STM32F091-Fruit-Ninja-Clone",
      dates: "May 2022",
      active: false,
      description:
        "A real-time game implementation for the STM32F091 microcontroller featuring touchscreen input, sprite rendering, collision detection, and game mechanics. Developed as a senior class project for ECE 262.",
      technologies: [
        "C",
        "STM32",
        "Embedded Systems",
        "Touchscreen Interface",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/oogunjob/STM32F091-Fruit-Ninja-Clone",
        },
      ],
    },
    {
      title: "FX-Signal-Copier-Telegram-Bot",
      href: "https://github.com/oogunjob/FX-Signal-Copier-Telegram-Bot",
      dates: "October 2022 - February 2023",
      active: false,
      description:
        "A Telegram bot that automatically enters trades from trading signals directly into MT4 accounts with calculated trade information and risk management.",
      technologies: [
        "Python",
        "Heroku",
        "Telegram Bot API",
        "MT4 Integration",
        "Forex Trading",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/oogunjob/FX-Signal-Copier-Telegram-Bot",
        },
      ],
    },
    {
      title: "Lantern: Free Accounting Software for Small Businesses",
      href: "https://github.com/oogunjob/Lantern-Client",
      dates: "January 2022 - May 2022",
      active: false,
      description:
        "A free, open source web application that gives small businesses the ability to track and account for all income and cash flow along with providing computed detailed reports and financial analytics.",
      technologies: [
        "TypeScript",
        "React",
        "Express.js",
        "CSS",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/oogunjob/Lantern-Client",
        },
      ],
    }
  ],
} as const;
