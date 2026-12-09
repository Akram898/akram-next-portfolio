/* Content for /moataz-portfolio. Every fact comes from Moataz's CVs, his public GitHub
   (github.com/Moataz-Akram) or the public App Store listings. Rating counts were read
   from the App Store on 9 Dec 2026: refresh them (and `storeFactsDate`) now and then. */

export const moataz = {
  name: "Moataz Akram",
  role: "Senior iOS Software Engineer",
  location: "Egypt",
  email: "moatazakram0@gmail.com",
  linkedin: "https://www.linkedin.com/in/moatazakram/",
  github: "https://github.com/Moataz-Akram",
  url: "https://theakram.ai/moataz-portfolio",
  cv: "/moataz/Moataz_Akram_CV.pdf",
  cvWord: "/moataz/Moataz_Akram_CV.docx",
  storeFactsDate: "December 2026",
} as const;

export type AppId = "neo" | "my-vodafone-uk" | "mi-vodafone" | "ana-vodafone";

export type ShippedApp = {
  id: AppId;
  name: string;
  owner: string;
  market: string;
  category: string;
  icon: string;
  store: string;
  ratings: string;
  part: string;
};

export const apps: ShippedApp[] = [
  {
    id: "neo",
    name: "NEO",
    owner: "Saudi National Bank",
    market: "Saudi Arabia",
    category: "Digital banking",
    icon: "/moataz/neo.jpg",
    store: "https://apps.apple.com/sa/app/neo/id1667738004",
    ratings: "4,400+ ratings on the Saudi App Store",
    part: "I lead the iOS squad: I review its code, onboard new engineers and resolve production issues.",
  },
  {
    id: "my-vodafone-uk",
    name: "My Vodafone",
    owner: "Vodafone UK",
    market: "United Kingdom",
    category: "Telecom self-service",
    icon: "/moataz/my-vodafone-uk.jpg",
    store: "https://apps.apple.com/gb/app/my-vodafone-uk/id370901726",
    ratings: "850,000+ ratings on the UK App Store",
    part: "I implemented Server-Driven UI, led release activities and fixed production bugs.",
  },
  {
    id: "mi-vodafone",
    name: "Mi Vodafone",
    owner: "Vodafone Spain",
    market: "Spain",
    category: "Telecom self-service",
    icon: "/moataz/mi-vodafone.jpg",
    store: "https://apps.apple.com/es/app/mi-vodafone/id455655421",
    ratings: "41,000+ ratings on the Spanish App Store",
    part: "I built shared frameworks and reusable components for Vodafone's market apps, this one included.",
  },
  {
    id: "ana-vodafone",
    name: "Ana Vodafone",
    owner: "Vodafone Egypt",
    market: "Egypt",
    category: "Telecom self-service",
    icon: "/moataz/ana-vodafone.jpg",
    store: "https://apps.apple.com/eg/app/ana-vodafone/id437564823",
    ratings: "28,000+ ratings on the Egyptian App Store",
    part: "The same shared framework work, shipped in Vodafone's app for Egypt.",
  },
];

export const caseNotes = [
  {
    where: "My Vodafone UK",
    title: "Screens the server can change",
    body: "I implemented Server-Driven UI for My Vodafone UK. The server sends a description of a screen and the app draws it with native components, so a layout can change without a new App Store release.",
    proof: "Server-Driven UI",
  },
  {
    where: "NEO, Saudi National Bank",
    title: "Half the bugs, through better review",
    body: "As iOS squad lead I improved how the squad reviews code and the guidelines it reviews against. Bug rates fell by 50%.",
    proof: "50% fewer bugs",
  },
  {
    where: "Vodafone shared frameworks",
    title: "One migration, every framework",
    body: "I led the move to iOS 16 across all of our shared frameworks and the build pipeline, the code that several Vodafone market apps are built on.",
    proof: "iOS 16, all frameworks",
  },
  {
    where: "Vodafone shared frameworks",
    title: "Tests written with the code",
    body: "I wrote unit tests as I built and kept coverage above 80%. I also improved the Jenkins CI/CD pipeline and cleaned up dependencies in every iOS repository.",
    proof: "80%+ coverage",
  },
  {
    where: "My Vodafone UK and NEO",
    title: "Releases and production issues",
    body: "I led release activities for My Vodafone UK, and I investigate and fix production issues on NEO today. Both apps are live for paying customers, so a fix has to be right the first time.",
    proof: "Release lead",
  },
  {
    where: "Every team so far",
    title: "People, not only code",
    body: "I onboard new iOS engineers at Saudi National Bank, and at Vodafone I ran training sessions for interns and reviewed the team's code.",
    proof: "Onboarding and training",
  },
];

export const experience = [
  {
    dates: "Jan 2025 to now",
    title: "Senior iOS Software Engineer, iOS squad lead",
    company: "CME, for Saudi National Bank",
    points: [
      "Lead the iOS squad for NEO, the bank's digital banking app.",
      "Cut bug rates by 50% with a better code review process and guidelines.",
      "Resolve production issues and onboard new iOS engineers.",
    ],
  },
  {
    dates: "Dec 2022 to Jan 2025",
    title: "Senior iOS Software Engineer",
    company: "Vodafone Intelligent Solutions (VOIS)",
    points: [
      "Implemented Server-Driven UI for My Vodafone UK.",
      "Led release activities and fixed production bugs.",
      "Reviewed the team's code and ran training sessions for interns.",
    ],
  },
  {
    dates: "Jul 2021 to Nov 2022",
    title: "iOS Software Engineer",
    company: "Vodafone Intelligent Solutions (VOIS)",
    points: [
      "Built shared frameworks and reusable components for Vodafone markets.",
      "Led the migration to iOS 16 across all frameworks and the pipeline.",
      "Kept unit test coverage above 80% and improved the Jenkins CI/CD pipeline.",
    ],
  },
  {
    dates: "Oct 2020 to Jun 2021",
    title: "Native Mobile Application Development, 9-month program",
    company: "Information Technology Institute (ITI), Ismailia",
    points: ["Training in native iOS and Android development, after a first degree in civil engineering."],
  },
];

export const sideProjects = [
  {
    name: "Vocabulary MVP",
    year: "2026",
    repo: "https://github.com/Moataz-Akram/VocabularyMVP",
    summary:
      "A vocabulary app with a pronunciation coach: hold the mic, say the word, and on-device speech recognition tells you if you got it right. It works offline.",
    points: [
      "SwiftUI and SwiftData, MVVM with @Observable view models",
      "A 21-step onboarding driven by one array of steps, so adding a question is a one-line change",
      "XCTest unit tests for onboarding, networking, the feed view model and the data store",
      "VoiceOver labels, Dynamic Type and reduced-motion support",
      "No third-party dependencies",
    ],
    stack: ["SwiftUI", "SwiftData", "AVFoundation", "Speech", "XCTest"],
    snippetLabel: "Project layout",
    snippet: `VocabularyMVP/
  App/              entry point, RootView
  DesignSystem/     theme tokens, haptics, controls
  Core/
    Models/         Word, WordCollection
    Networking/     APIClient, WordRepository
    Services/       Speech, Pronunciation
    Stores/         InteractionsStore
  Features/
    Onboarding/     step array + coordinator
    Feed/           pager, cards, view model
    SavedWords/     collections, search
    Profile/        voice, liked and saved words
VocabularyMVPTests/ XCTest unit tests`,
  },
  {
    name: "BugIt",
    year: "2024",
    repo: "https://github.com/Moataz-Akram/BugItPackage",
    summary:
      "A Swift package that lets testers file a bug from inside an app. It uploads the screenshot and writes the report to a Google Sheet.",
    points: [
      "Distributed with Swift Package Manager, iOS 15 and later",
      "async/await throughout",
      "Google Sign-In, Google Sheets and Firebase Storage",
      "The network layer sits behind a protocol, ready for Notion or Jira",
    ],
    stack: ["Swift Package Manager", "async/await", "SwiftUI", "Firebase"],
    snippetLabel: "Using the package",
    snippet: `import BugItPackage

let bug = Bug(title: "Crash on login",
              description: "Steps to reproduce",
              image: screenshot)

try await BugItManager.shared.uploadBug(bug: bug)`,
  },
];

export const earlierWork = [
  { name: "Sports app", detail: "UIKit and Core Data, 2021", repo: "https://github.com/Moataz-Akram/Sports-app" },
  {
    name: "The Forecast",
    detail: "Android weather app in Kotlin with MVVM, Room and Retrofit, in English, Arabic and French, 2021",
    repo: "https://github.com/Moataz-Akram/The-Forecast",
  },
  { name: "To-Do List", detail: "Objective-C, 2021", repo: "https://github.com/Moataz-Akram/To-Do-List" },
];

/* Facts are from his LinkedIn post of 2 Aug 2026: the pipeline, the change and the numbers are his. */
export const aiWork = {
  intro: "I work with Claude Code and GitHub Copilot, and I build AI agents for my own tasks. This is one I measured.",
  name: "An agent that reads 93% less",
  year: "2026",
  href: "https://www.linkedin.com/posts/moatazakram_ai-automation-aiagents-activity-7489768135055585281-XpZc",
  summary:
    "One of my automated tasks was burning tokens and taking too long. It searched through an MCP connector, so the model read every raw result before a Python script filtered them down.",
  points: [
    "I moved one step: download the raw results to disk through the API, then run the same filter",
    "The agent now reads only the filtered items and does its reasoning on those",
    "Same script and same logic, with one step outside the model's context",
    "93% fewer tokens and less processing time on average over four runs, between 92% and 97% each",
  ],
  stack: ["AI agents", "MCP", "Python", "Context and token cost"],
  snippetLabel: "The same task, before and after",
  snippet: `before
  search (MCP connector)
    -> raw results into the model
    -> filter.py
    -> reasoning
  items the model read, four runs: 711

after
  search (API) -> disk
    -> filter.py
    -> filtered items into the model
    -> reasoning
  items the model read, four runs: 47

93% fewer tokens, 93% less time`,
};

export const toolbox = [
  {
    group: "iOS",
    items: ["Swift", "SwiftUI", "UIKit", "Objective-C", "Swift Concurrency", "Core Data", "SwiftData", "AVFoundation", "Accessibility"],
  },
  {
    group: "Architecture",
    items: ["MVVM", "Clean Architecture", "Server-Driven UI", "VIPER, MVP, MVC", "Design patterns", "Reusable frameworks"],
  },
  {
    group: "Testing and quality",
    items: ["Unit testing with XCTest", "UI testing with XCUITest", "80%+ coverage", "SonarQube", "Code review"],
  },
  {
    group: "Delivery",
    items: ["CI/CD with Jenkins", "GitLab and GitHub", "Azure DevOps", "Swift Package Manager", "App Store releases", "Jira"],
  },
  {
    group: "Integration",
    items: ["REST APIs and JSON", "WebSocket", "GraphQL"],
  },
  {
    group: "Ways of working",
    items: ["Agile: Scrum, SAFe, Kanban", "Squad leadership", "Production support", "Onboarding and mentoring"],
  },
  {
    group: "AI",
    items: ["Claude Code", "GitHub Copilot", "AI agents and agentic workflows", "MCP connectors", "Context and token optimization"],
  },
];

export const education = [
  { what: "Master of Business Administration (MBA), in progress", where: "Arab Academy for Science, Technology and Maritime Transport", when: "2024 to now" },
  { what: "Native Mobile Application Development, 9-month program", where: "Information Technology Institute (ITI), Ismailia", when: "2020 to 2021" },
  { what: "Bachelor of Engineering, Civil Engineering, Very Good with honour", where: "Fayoum University", when: "2011 to 2016" },
];

export const languages = ["Arabic, native", "English, full professional proficiency"];
