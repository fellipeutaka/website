import { getExtracted } from "next-intl/server";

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
export async function getSkills(): Promise<Skill[]> {
  const t = await getExtracted();
  return [
    {
      name: "agent-browser",
      category: t("Tooling"),
      description: t(
        "Navigate websites, fill out forms and capture screenshots from the command line."
      ),
      author: "Vercel",
      repo: "vercel-labs/agent-browser",
    },
    {
      name: "animate-expo",
      category: t("Mobile"),
      description: t(
        "Choose springs, gestures and animation techniques for React Native and Expo."
      ),
      author: "Emil Kowalski",
      repo: "emilkowalski/skills",
    },
    {
      name: "animation-vocabulary",
      category: t("Design & Motion"),
      description: t(
        "Find the name of a motion effect from a plain English description."
      ),
      author: "Emil Kowalski",
      repo: "emilkowalski/skills",
    },
    {
      name: "apple-design",
      category: t("Design & Motion"),
      description: t(
        "Apply Apple’s interaction patterns to web interfaces, from gestures to spring animations."
      ),
      author: "Emil Kowalski",
      repo: "emilkowalski/skills",
    },
    {
      name: "ask-emil",
      category: t("Design & Motion"),
      description: t(
        "Find the right skill in Emil’s collection for a design or animation task."
      ),
      author: "Emil Kowalski",
      repo: "emilkowalski/skills",
    },
    {
      name: "ask-matt",
      category: t("Engineering Workflows"),
      description: t(
        "Choose how to take a feature from a spec to a single pull request or a stack."
      ),
      author: "Fellipe Utaka",
      repo: "fellipeutaka/leon",
      upstream: {
        repo: "mattpocock/skills",
        path: "main/skills/engineering/ask-matt",
      },
    },
    {
      name: "ask-sonner",
      category: t("Frontend"),
      description: t(
        "Set up Sonner and manage loading, success and error toasts in React."
      ),
      author: "Emil Kowalski",
      repo: "emilkowalski/skills",
    },
    {
      name: "break-ui",
      category: t("Design & Motion"),
      description: t(
        "Test layouts with missing data, long labels, unusual characters and empty states."
      ),
      author: "Emil Kowalski",
      repo: "emilkowalski/skills",
    },
    {
      name: "cf-cli",
      category: t("DevOps"),
      description: t(
        "Find and run Cloudflare CLI commands to manage projects and resources."
      ),
      author: "Cloudflare",
      repo: "cloudflare/skills",
    },
    {
      name: "choreograph",
      category: t("Design & Motion"),
      description: t(
        "Sequence several animations and decide which movements should overlap."
      ),
      author: "Emil Kowalski",
      repo: "emilkowalski/skills",
    },
    {
      name: "clean-code",
      category: t("Software Design"),
      description: t(
        "Spot code smells and refactor complex functions into smaller, clearer units."
      ),
      author: "Fellipe Utaka",
      repo: "fellipeutaka/leon",
      original: true,
    },
    {
      name: "cloudflare",
      category: t("DevOps"),
      description: t(
        "Choose Cloudflare services for compute, storage, networking and security."
      ),
      author: "Cloudflare",
      repo: "cloudflare/skills",
    },
    {
      name: "code-review",
      category: t("Engineering Workflows"),
      description: t(
        "Review a diff against the project’s coding standards and the feature spec."
      ),
      author: "Matt Pocock",
      repo: "mattpocock/skills",
    },
    {
      name: "codebase-design",
      category: t("Software Design"),
      description: t(
        "Design module boundaries that keep complicated behavior behind a small interface."
      ),
      author: "Matt Pocock",
      repo: "mattpocock/skills",
    },
    {
      name: "commit-work",
      category: t("Tooling"),
      description: t(
        "Split changes into focused commits and write messages that explain each one."
      ),
      author: "softaworks",
      repo: "softaworks/agent-toolkit",
    },
    {
      name: "council",
      category: t("Engineering Workflows"),
      description: t(
        "Compare independent code reviews from multiple models and check their findings."
      ),
      author: "t3dotgg",
      repo: "t3dotgg/tstack",
    },
    {
      name: "design-patterns",
      category: t("Software Design"),
      description: t(
        "Choose a design pattern and apply it with TypeScript examples."
      ),
      author: "Fellipe Utaka",
      repo: "fellipeutaka/leon",
      original: true,
    },
    {
      name: "diagnosing-bugs",
      category: t("Engineering Workflows"),
      description: t(
        "Reproduce a bug or slowdown and test possible causes one at a time."
      ),
      author: "Matt Pocock",
      repo: "mattpocock/skills",
    },
    {
      name: "docs-lookup",
      category: t("Tooling"),
      description: t(
        "Check the project’s dependency versions and look up matching documentation, source code and examples."
      ),
      author: "Fellipe Utaka",
      repo: "fellipeutaka/leon",
      original: true,
    },
    {
      name: "domain-modeling",
      category: t("Software Design"),
      description: t(
        "Agree on domain terms and record them in a glossary and decision records."
      ),
      author: "Matt Pocock",
      repo: "mattpocock/skills",
    },
    {
      name: "emil-design-eng",
      category: t("Design & Motion"),
      description: t(
        "Decide when to animate an interaction and tune its timing, easing and feedback."
      ),
      author: "Emil Kowalski",
      repo: "emilkowalski/skills",
    },
    {
      name: "fix-layout-shift",
      category: t("Design & Motion"),
      description: t(
        "Track down elements that jump when images, fonts or data load."
      ),
      author: "Emil Kowalski",
      repo: "emilkowalski/skills",
    },
    {
      name: "gestures",
      category: t("Design & Motion"),
      description: t(
        "Make drag, swipe and dismissal gestures follow the finger and respond to interruptions."
      ),
      author: "Emil Kowalski",
      repo: "emilkowalski/skills",
    },
    {
      name: "gh-stack",
      category: t("Tooling"),
      description: t(
        "Split work into a stack of branches and manage the pull requests with GitHub CLI."
      ),
      author: "GitHub",
      repo: "github/gh-stack",
    },
    {
      name: "grill-me",
      category: t("Productivity"),
      description: t(
        "Start a focused interview about a plan. This shortcut calls grilling."
      ),
      author: "Matt Pocock",
      repo: "mattpocock/skills",
      requires: ["grilling"],
    },
    {
      name: "grill-with-docs",
      category: t("Engineering Workflows"),
      description: t(
        "Use grilling and domain-modeling to turn an interview into a glossary and decision records."
      ),
      author: "Matt Pocock",
      repo: "mattpocock/skills",
      requires: ["grilling", "domain-modeling"],
    },
    {
      name: "grilling",
      category: t("Productivity"),
      description: t(
        "Challenge assumptions behind a decision with follow-up questions."
      ),
      author: "Matt Pocock",
      repo: "mattpocock/skills",
    },
    {
      name: "handoff",
      category: t("Productivity"),
      description: t(
        "Summarize a session so another agent can pick up the work."
      ),
      author: "Matt Pocock",
      repo: "mattpocock/skills",
    },
    {
      name: "impeccable",
      category: t("Design & Motion"),
      description: t(
        "Review and refine layouts, typography, interaction states and accessibility."
      ),
      author: "Paul Bakaus",
      repo: "pbakaus/impeccable",
    },
    {
      name: "implement",
      category: t("Engineering Workflows"),
      description: t(
        "Implement a ticket in isolation, get an independent review and track delivery on GitHub."
      ),
      author: "Fellipe Utaka",
      repo: "fellipeutaka/leon",
      upstream: {
        repo: "mattpocock/skills",
        path: "main/skills/engineering/implement",
      },
    },
    {
      name: "implement-spec",
      category: t("Engineering Workflows"),
      description: t(
        "Coordinate work across tickets and verify the final integration pull request before closing the spec."
      ),
      author: "Fellipe Utaka",
      repo: "fellipeutaka/leon",
      upstream: {
        repo: "mattpocock/skills",
        path: "main/skills/engineering/implement-spec",
      },
    },
    {
      name: "improve-animations",
      category: t("Design & Motion"),
      description: t(
        "Review existing animations and fix abrupt transitions, distracting movement and timing."
      ),
      author: "Emil Kowalski",
      repo: "emilkowalski/skills",
    },
    {
      name: "improve-codebase-architecture",
      category: t("Software Design"),
      description: t(
        "Map opportunities to simplify module interfaces and explore them in a visual report."
      ),
      author: "Matt Pocock",
      repo: "mattpocock/skills",
    },
    {
      name: "learn-taste",
      category: t("Design & Motion"),
      description: t(
        "Turn design feedback from a session into reusable project guidelines."
      ),
      author: "Emil Kowalski",
      repo: "emilkowalski/skills",
    },
    {
      name: "mobile-native",
      category: t("Mobile"),
      description: t(
        "Improve touch targets, scrolling and browser behavior in mobile web apps."
      ),
      author: "Emil Kowalski",
      repo: "emilkowalski/skills",
    },
    {
      name: "nub",
      category: t("Tooling"),
      description: t(
        "Run TypeScript, manage Node versions and work with packages and scripts using Nub."
      ),
      author: "nubjs",
      repo: "nubjs/nub",
    },
    {
      name: "pick-ui-library",
      category: t("Design & Motion"),
      description: t(
        "Compare libraries for a specific UI task, from drawers to virtualized lists."
      ),
      author: "Emil Kowalski",
      repo: "emilkowalski/skills",
    },
    {
      name: "pr",
      category: t("Engineering Workflows"),
      description: t(
        "Write a pull request description that explains the change and how to review it."
      ),
      author: "Matt Pocock",
      repo: "mattpocock/skills",
    },
    {
      name: "prototype",
      category: t("Engineering Workflows"),
      description: t(
        "Build a throwaway prototype to test a design or logic decision."
      ),
      author: "Matt Pocock",
      repo: "mattpocock/skills",
    },
    {
      name: "prototype",
      alias: "prototype-ui",
      category: t("Design & Motion"),
      description: t(
        "Compare UI variations in a visual picker. The alias keeps this separate from Matt Pocock’s prototype."
      ),
      author: "Emil Kowalski",
      repo: "emilkowalski/skills",
    },
    {
      name: "prune-tests",
      category: t("Engineering Workflows"),
      description: t(
        "Identify tests that can pass even when the behavior they cover breaks."
      ),
      author: "caldoai",
      repo: "caldoai/skills",
    },
    {
      name: "research",
      category: t("Productivity"),
      description: t(
        "Investigate a question using primary sources and save the findings in Markdown."
      ),
      author: "Matt Pocock",
      repo: "mattpocock/skills",
    },
    {
      name: "retro",
      category: t("Productivity"),
      description: t(
        "Review a coding session and identify what to change next time."
      ),
      author: "Matt Pocock",
      repo: "mattpocock/skills",
    },
    {
      name: "setup-matt-pocock-skills",
      category: t("Engineering Workflows"),
      description: t(
        "Connect the engineering workflow to an existing GitHub Project and configure ownership and status rules."
      ),
      author: "Fellipe Utaka",
      repo: "fellipeutaka/leon",
      upstream: {
        repo: "mattpocock/skills",
        path: "main/skills/engineering/setup-matt-pocock-skills",
      },
    },
    {
      name: "sheet-design-guide",
      category: t("Design & Motion"),
      description: t(
        "Create and refine editable screens, graphics and prototypes in Sheet."
      ),
      author: "DeepanshuMishraa",
      repo: "DeepanshuMishraa/sheet",
    },
    {
      name: "solid",
      category: t("Software Design"),
      description: t(
        "Recognize violations of the SOLID principles and work through refactoring examples."
      ),
      author: "Fellipe Utaka",
      repo: "fellipeutaka/leon",
      original: true,
    },
    {
      name: "system-design",
      category: t("Software Design"),
      description: t(
        "Estimate load and plan storage, caching and recovery from failures."
      ),
      author: "Fellipe Utaka",
      repo: "fellipeutaka/leon",
      original: true,
    },
    {
      name: "tdd",
      category: t("Software Design"),
      description: t(
        "Drive a feature or bug fix with a failing test, then implement and refactor."
      ),
      author: "Matt Pocock",
      repo: "mattpocock/skills",
    },
    {
      name: "teach",
      category: t("Productivity"),
      description: t(
        "Learn a concept through examples and exercises in the current project."
      ),
      author: "Matt Pocock",
      repo: "mattpocock/skills",
    },
    {
      name: "to-questionnaire",
      category: t("Productivity"),
      description: t(
        "Turn open decisions into a questionnaire someone else can answer."
      ),
      author: "Matt Pocock",
      repo: "mattpocock/skills",
    },
    {
      name: "to-spec",
      category: t("Engineering Workflows"),
      description: t(
        "Write a product requirements document and track its owner and status on GitHub."
      ),
      author: "Fellipe Utaka",
      repo: "fellipeutaka/leon",
      upstream: {
        repo: "mattpocock/skills",
        path: "main/skills/engineering/to-spec",
      },
    },
    {
      name: "to-tickets",
      category: t("Engineering Workflows"),
      description: t(
        "Break a spec into deliverable GitHub sub-issues with owners and blockers."
      ),
      author: "Fellipe Utaka",
      repo: "fellipeutaka/leon",
      upstream: {
        repo: "mattpocock/skills",
        path: "main/skills/engineering/to-tickets",
      },
    },
    {
      name: "triage",
      category: t("Engineering Workflows"),
      description: t(
        "Verify incoming issues and pull requests and prepare a brief for implementation."
      ),
      author: "Matt Pocock",
      repo: "mattpocock/skills",
    },
    {
      name: "ui-research",
      category: t("Design & Motion"),
      description: t(
        "Study how existing products handle an interaction before designing it."
      ),
      author: "Emil Kowalski",
      repo: "emilkowalski/skills",
    },
    {
      name: "untangle-codebase",
      category: t("Software Design"),
      description: t(
        "Reorganize a codebase so an agent can follow a change across fewer files."
      ),
      author: "caldoai",
      repo: "caldoai/skills",
    },
    {
      name: "wait-what",
      category: t("Productivity"),
      description: t(
        "Ask the agent to explain its last answer from a different angle."
      ),
      author: "Matt Pocock",
      repo: "mattpocock/skills",
    },
    {
      name: "wayfinder",
      category: t("Engineering Workflows"),
      description: t(
        "Map a large project into decisions that can be resolved across several sessions."
      ),
      author: "Matt Pocock",
      repo: "mattpocock/skills",
    },
    {
      name: "wizard",
      category: t("Productivity"),
      description: t(
        "Generate a guided shell script for setup steps that need human input."
      ),
      author: "Matt Pocock",
      repo: "mattpocock/skills",
    },
    {
      name: "wrangler",
      category: t("DevOps"),
      description: t(
        "Run and troubleshoot Wrangler commands in existing Cloudflare projects."
      ),
      author: "Cloudflare",
      repo: "cloudflare/skills",
    },
    {
      name: "write-swift",
      category: t("Mobile"),
      description: t(
        "Write modern Swift with value types, structured concurrency and clear APIs."
      ),
      author: "Emil Kowalski",
      repo: "emilkowalski/skills",
    },
    {
      name: "writing-for-agents",
      category: t("Productivity"),
      description: t(
        "Write skill instructions and repository guides for coding agents."
      ),
      author: "Matt Pocock",
      repo: "mattpocock/skills",
    },
  ];
}
