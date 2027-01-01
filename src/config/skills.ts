export interface Skill {
  /** Published name in SKILL.md. An alias keeps same-named skills distinct. */
  name: string;
  alias?: string;
  category: string;
  description: string;
  author: string;
  repo: `${string}/${string}`;
  original?: boolean;
  upstream?: { repo: `${string}/${string}`; path: string };
  requires?: string[];
}

// Public skills from my global setup, using the current distribution source.
export const skills: Skill[] = [
  {
    name: "agent-browser",
    category: "Tooling",
    description:
      "Navigate websites, fill out forms and capture screenshots from the command line.",
    author: "Vercel",
    repo: "vercel-labs/agent-browser",
  },
  {
    name: "animate-expo",
    category: "Mobile",
    description:
      "Choose springs, gestures and animation techniques for React Native and Expo.",
    author: "Emil Kowalski",
    repo: "emilkowalski/skills",
  },
  {
    name: "animation-vocabulary",
    category: "Design & Motion",
    description:
      "Find the name of a motion effect from a plain English description.",
    author: "Emil Kowalski",
    repo: "emilkowalski/skills",
  },
  {
    name: "apple-design",
    category: "Design & Motion",
    description:
      "Apply Apple’s interaction patterns to web interfaces, from gestures to spring animations.",
    author: "Emil Kowalski",
    repo: "emilkowalski/skills",
  },
  {
    name: "ask-emil",
    category: "Design & Motion",
    description:
      "Find the right skill in Emil’s collection for a design or animation task.",
    author: "Emil Kowalski",
    repo: "emilkowalski/skills",
  },
  {
    name: "ask-matt",
    category: "Engineering Workflows",
    description:
      "Choose how to take a feature from a spec to a single pull request or a stack.",
    author: "Fellipe Utaka",
    repo: "fellipeutaka/leon",
    upstream: {
      repo: "mattpocock/skills",
      path: "main/skills/engineering/ask-matt",
    },
  },
  {
    name: "ask-sonner",
    category: "Frontend",
    description:
      "Set up Sonner and manage loading, success and error toasts in React.",
    author: "Emil Kowalski",
    repo: "emilkowalski/skills",
  },
  {
    name: "break-ui",
    category: "Design & Motion",
    description:
      "Test layouts with missing data, long labels, unusual characters and empty states.",
    author: "Emil Kowalski",
    repo: "emilkowalski/skills",
  },
  {
    name: "cf-cli",
    category: "DevOps",
    description:
      "Find and run Cloudflare CLI commands to manage projects and resources.",
    author: "Cloudflare",
    repo: "cloudflare/skills",
  },
  {
    name: "choreograph",
    category: "Design & Motion",
    description:
      "Sequence several animations and decide which movements should overlap.",
    author: "Emil Kowalski",
    repo: "emilkowalski/skills",
  },
  {
    name: "clean-code",
    category: "Software Design",
    description:
      "Spot code smells and refactor complex functions into smaller, clearer units.",
    author: "Fellipe Utaka",
    repo: "fellipeutaka/leon",
    original: true,
  },
  {
    name: "cloudflare",
    category: "DevOps",
    description:
      "Choose Cloudflare services for compute, storage, networking and security.",
    author: "Cloudflare",
    repo: "cloudflare/skills",
  },
  {
    name: "code-review",
    category: "Engineering Workflows",
    description:
      "Review a diff against the project’s coding standards and the feature spec.",
    author: "Matt Pocock",
    repo: "mattpocock/skills",
  },
  {
    name: "codebase-design",
    category: "Software Design",
    description:
      "Design module boundaries that keep complicated behavior behind a small interface.",
    author: "Matt Pocock",
    repo: "mattpocock/skills",
  },
  {
    name: "commit-work",
    category: "Tooling",
    description:
      "Split changes into focused commits and write messages that explain each one.",
    author: "softaworks",
    repo: "softaworks/agent-toolkit",
  },
  {
    name: "council",
    category: "Engineering Workflows",
    description:
      "Compare independent code reviews from multiple models and check their findings.",
    author: "t3dotgg",
    repo: "t3dotgg/tstack",
  },
  {
    name: "design-patterns",
    category: "Software Design",
    description:
      "Choose a design pattern and apply it with TypeScript examples.",
    author: "Fellipe Utaka",
    repo: "fellipeutaka/leon",
    original: true,
  },
  {
    name: "diagnosing-bugs",
    category: "Engineering Workflows",
    description:
      "Reproduce a bug or slowdown and test possible causes one at a time.",
    author: "Matt Pocock",
    repo: "mattpocock/skills",
  },
  {
    name: "docs-lookup",
    category: "Tooling",
    description:
      "Check the project’s dependency versions and look up matching documentation, source code and examples.",
    author: "Fellipe Utaka",
    repo: "fellipeutaka/leon",
    original: true,
  },
  {
    name: "domain-modeling",
    category: "Software Design",
    description:
      "Agree on domain terms and record them in a glossary and decision records.",
    author: "Matt Pocock",
    repo: "mattpocock/skills",
  },
  {
    name: "emil-design-eng",
    category: "Design & Motion",
    description:
      "Decide when to animate an interaction and tune its timing, easing and feedback.",
    author: "Emil Kowalski",
    repo: "emilkowalski/skills",
  },
  {
    name: "fix-layout-shift",
    category: "Design & Motion",
    description:
      "Track down elements that jump when images, fonts or data load.",
    author: "Emil Kowalski",
    repo: "emilkowalski/skills",
  },
  {
    name: "gestures",
    category: "Design & Motion",
    description:
      "Make drag, swipe and dismissal gestures follow the finger and respond to interruptions.",
    author: "Emil Kowalski",
    repo: "emilkowalski/skills",
  },
  {
    name: "gh-stack",
    category: "Tooling",
    description:
      "Split work into a stack of branches and manage the pull requests with GitHub CLI.",
    author: "GitHub",
    repo: "github/gh-stack",
  },
  {
    name: "grill-me",
    category: "Productivity",
    description:
      "Start a focused interview about a plan. This shortcut calls grilling.",
    author: "Matt Pocock",
    repo: "mattpocock/skills",
    requires: ["grilling"],
  },
  {
    name: "grill-with-docs",
    category: "Engineering Workflows",
    description:
      "Use grilling and domain-modeling to turn an interview into a glossary and decision records.",
    author: "Matt Pocock",
    repo: "mattpocock/skills",
    requires: ["grilling", "domain-modeling"],
  },
  {
    name: "grilling",
    category: "Productivity",
    description:
      "Challenge assumptions behind a decision with follow-up questions.",
    author: "Matt Pocock",
    repo: "mattpocock/skills",
  },
  {
    name: "handoff",
    category: "Productivity",
    description: "Summarize a session so another agent can pick up the work.",
    author: "Matt Pocock",
    repo: "mattpocock/skills",
  },
  {
    name: "impeccable",
    category: "Design & Motion",
    description:
      "Review and refine layouts, typography, interaction states and accessibility.",
    author: "Paul Bakaus",
    repo: "pbakaus/impeccable",
  },
  {
    name: "implement",
    category: "Engineering Workflows",
    description:
      "Implement a ticket in isolation, get an independent review and track delivery on GitHub.",
    author: "Fellipe Utaka",
    repo: "fellipeutaka/leon",
    upstream: {
      repo: "mattpocock/skills",
      path: "main/skills/engineering/implement",
    },
  },
  {
    name: "implement-spec",
    category: "Engineering Workflows",
    description:
      "Coordinate work across tickets and verify the final integration pull request before closing the spec.",
    author: "Fellipe Utaka",
    repo: "fellipeutaka/leon",
    upstream: {
      repo: "mattpocock/skills",
      path: "main/skills/engineering/implement-spec",
    },
  },
  {
    name: "improve-animations",
    category: "Design & Motion",
    description:
      "Review existing animations and fix abrupt transitions, distracting movement and timing.",
    author: "Emil Kowalski",
    repo: "emilkowalski/skills",
  },
  {
    name: "improve-codebase-architecture",
    category: "Software Design",
    description:
      "Map opportunities to simplify module interfaces and explore them in a visual report.",
    author: "Matt Pocock",
    repo: "mattpocock/skills",
  },
  {
    name: "learn-taste",
    category: "Design & Motion",
    description:
      "Turn design feedback from a session into reusable project guidelines.",
    author: "Emil Kowalski",
    repo: "emilkowalski/skills",
  },
  {
    name: "mobile-native",
    category: "Mobile",
    description:
      "Improve touch targets, scrolling and browser behavior in mobile web apps.",
    author: "Emil Kowalski",
    repo: "emilkowalski/skills",
  },
  {
    name: "nub",
    category: "Tooling",
    description:
      "Run TypeScript, manage Node versions and work with packages and scripts using Nub.",
    author: "nubjs",
    repo: "nubjs/nub",
  },
  {
    name: "pick-ui-library",
    category: "Design & Motion",
    description:
      "Compare libraries for a specific UI task, from drawers to virtualized lists.",
    author: "Emil Kowalski",
    repo: "emilkowalski/skills",
  },
  {
    name: "pr",
    category: "Engineering Workflows",
    description:
      "Write a pull request description that explains the change and how to review it.",
    author: "Matt Pocock",
    repo: "mattpocock/skills",
  },
  {
    name: "prototype",
    category: "Engineering Workflows",
    description:
      "Build a throwaway prototype to test a design or logic decision.",
    author: "Matt Pocock",
    repo: "mattpocock/skills",
  },
  {
    name: "prototype",
    alias: "prototype-ui",
    category: "Design & Motion",
    description:
      "Compare UI variations in a visual picker. The alias keeps this separate from Matt Pocock’s prototype.",
    author: "Emil Kowalski",
    repo: "emilkowalski/skills",
  },
  {
    name: "prune-tests",
    category: "Engineering Workflows",
    description:
      "Identify tests that can pass even when the behavior they cover breaks.",
    author: "caldoai",
    repo: "caldoai/skills",
  },
  {
    name: "research",
    category: "Productivity",
    description:
      "Investigate a question using primary sources and save the findings in Markdown.",
    author: "Matt Pocock",
    repo: "mattpocock/skills",
  },
  {
    name: "retro",
    category: "Productivity",
    description:
      "Review a coding session and identify what to change next time.",
    author: "Matt Pocock",
    repo: "mattpocock/skills",
  },
  {
    name: "setup-matt-pocock-skills",
    category: "Engineering Workflows",
    description:
      "Connect the engineering workflow to an existing GitHub Project and configure ownership and status rules.",
    author: "Fellipe Utaka",
    repo: "fellipeutaka/leon",
    upstream: {
      repo: "mattpocock/skills",
      path: "main/skills/engineering/setup-matt-pocock-skills",
    },
  },
  {
    name: "sheet-design-guide",
    category: "Design & Motion",
    description:
      "Create and refine editable screens, graphics and prototypes in Sheet.",
    author: "DeepanshuMishraa",
    repo: "DeepanshuMishraa/sheet",
  },
  {
    name: "solid",
    category: "Software Design",
    description:
      "Recognize violations of the SOLID principles and work through refactoring examples.",
    author: "Fellipe Utaka",
    repo: "fellipeutaka/leon",
    original: true,
  },
  {
    name: "system-design",
    category: "Software Design",
    description:
      "Estimate load and plan storage, caching and recovery from failures.",
    author: "Fellipe Utaka",
    repo: "fellipeutaka/leon",
    original: true,
  },
  {
    name: "tdd",
    category: "Software Design",
    description:
      "Drive a feature or bug fix with a failing test, then implement and refactor.",
    author: "Matt Pocock",
    repo: "mattpocock/skills",
  },
  {
    name: "teach",
    category: "Productivity",
    description:
      "Learn a concept through examples and exercises in the current project.",
    author: "Matt Pocock",
    repo: "mattpocock/skills",
  },
  {
    name: "to-questionnaire",
    category: "Productivity",
    description:
      "Turn open decisions into a questionnaire someone else can answer.",
    author: "Matt Pocock",
    repo: "mattpocock/skills",
  },
  {
    name: "to-spec",
    category: "Engineering Workflows",
    description:
      "Write a product requirements document and track its owner and status on GitHub.",
    author: "Fellipe Utaka",
    repo: "fellipeutaka/leon",
    upstream: {
      repo: "mattpocock/skills",
      path: "main/skills/engineering/to-spec",
    },
  },
  {
    name: "to-tickets",
    category: "Engineering Workflows",
    description:
      "Break a spec into deliverable GitHub sub-issues with owners and blockers.",
    author: "Fellipe Utaka",
    repo: "fellipeutaka/leon",
    upstream: {
      repo: "mattpocock/skills",
      path: "main/skills/engineering/to-tickets",
    },
  },
  {
    name: "triage",
    category: "Engineering Workflows",
    description:
      "Verify incoming issues and pull requests and prepare a brief for implementation.",
    author: "Matt Pocock",
    repo: "mattpocock/skills",
  },
  {
    name: "ui-research",
    category: "Design & Motion",
    description:
      "Study how existing products handle an interaction before designing it.",
    author: "Emil Kowalski",
    repo: "emilkowalski/skills",
  },
  {
    name: "untangle-codebase",
    category: "Software Design",
    description:
      "Reorganize a codebase so an agent can follow a change across fewer files.",
    author: "caldoai",
    repo: "caldoai/skills",
  },
  {
    name: "wait-what",
    category: "Productivity",
    description:
      "Ask the agent to explain its last answer from a different angle.",
    author: "Matt Pocock",
    repo: "mattpocock/skills",
  },
  {
    name: "wayfinder",
    category: "Engineering Workflows",
    description:
      "Map a large project into decisions that can be resolved across several sessions.",
    author: "Matt Pocock",
    repo: "mattpocock/skills",
  },
  {
    name: "wizard",
    category: "Productivity",
    description:
      "Generate a guided shell script for setup steps that need human input.",
    author: "Matt Pocock",
    repo: "mattpocock/skills",
  },
  {
    name: "wrangler",
    category: "DevOps",
    description:
      "Run and troubleshoot Wrangler commands in existing Cloudflare projects.",
    author: "Cloudflare",
    repo: "cloudflare/skills",
  },
  {
    name: "write-swift",
    category: "Mobile",
    description:
      "Write modern Swift with value types, structured concurrency and clear APIs.",
    author: "Emil Kowalski",
    repo: "emilkowalski/skills",
  },
  {
    name: "writing-for-agents",
    category: "Productivity",
    description:
      "Write skill instructions and repository guides for coding agents.",
    author: "Matt Pocock",
    repo: "mattpocock/skills",
  },
];
