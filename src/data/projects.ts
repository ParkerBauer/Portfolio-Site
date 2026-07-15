import type { Project } from "./projects.types";

export const projects: Project[] = [
  {
    name: "TutorLink",
    slug: "tutorlink",
    description: "Tutoring and scheduling platform connecting students with tutors.",
    status: "Coming Soon",
    type: "website",
    thumbnail: null,
    summary:
      "TutorLink is a scheduling platform for booking, managing, and tracking tutoring sessions. Students browse tutors by subject and availability; tutors manage their calendar and session history in one place.",
    media: [],
    liveUrl: null, // -> https://tutorlink.bauerwebdesigns.com once deployed
    demo: null,
  },
  {
    name: "MyLooks",
    slug: "mylooks",
    description: "AI-powered styling and virtual fitting.",
    status: "Coming Soon",
    type: "website",
    thumbnail: null,
    summary:
      "MyLooks uses AI to suggest outfits and preview how clothing fits, helping users build a wardrobe that matches their style. Upload a photo, get styling recommendations, and visualize fits before buying.",
    media: [],
    liveUrl: null, // -> https://mylooks.bauerwebdesigns.com once deployed
    demo: null,
  },
  {
    name: "SnakeAI",
    slug: "snake-ai",
    description: "An AI agent that learns to play Snake.",
    status: "Coming Soon",
    type: "demo",
    thumbnail: null,
    summary:
      "SnakeAI trains a reinforcement-learning agent to play the classic Snake game, improving its score over successive generations. Watch it go from random flailing to efficient board-filling runs.",
    media: [],
    liveUrl: null,
    demo: {
      demoVideoUrl: null, // tier (a): drop in a gameplay capture later
      demoVideoPoster: null,
      interactiveSlug: null, // tier (b): set to "snake-ai" when the island is ready
      codeSnippet: {
        language: "python",
        code: [
          "# SnakeAI — agent step (placeholder excerpt)",
          "state = env.reset()",
          "while not done:",
          "    action = agent.act(state)      # epsilon-greedy policy",
          "    state, reward, done = env.step(action)",
          "    agent.remember(state, action, reward)",
          "agent.train()                       # replay + backprop",
        ].join("\n"),
      },
      repoUrl: "https://github.com/parkerbauer/snake-ai", // placeholder — update to real repo
    },
  },
];

export function isLive(p: Project): boolean {
  return p.status === "Live" && !!p.liveUrl;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
