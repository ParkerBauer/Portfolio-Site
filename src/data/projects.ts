import type { Project } from "./projects.types";

export const projects: Project[] = [
  {
    name: "TutorLink",
    slug: "tutorlink",
    description: "Peer-to-peer tutoring platform connecting students with tutors.",
    status: "Coming Soon",
    type: "website",
    thumbnail: null,
    summary:
      "TutorLink connects students with tutors for one-on-one help: browse and connect with tutors, schedule and track sessions, and message directly through an in-app chat. Built with a small team as a full-stack app — React frontend, Node/Express backend, PostgreSQL for storage — with admin tooling for reports and moderation.",
    media: [],
    liveUrl: null, // -> https://tutorlink.bauerwebdesigns.com once deployed
    demo: null,
  },
  {
    name: "MyLooks",
    slug: "mylooks",
    description: "AI-powered closet app that identifies clothes and builds outfits.",
    status: "Coming Soon",
    type: "website",
    thumbnail: null,
    summary:
      "MyLooks is a personal-stylist app for organizing your wardrobe digitally. Snap a photo of a clothing item and AI identifies its type, color, and style; a smart outfit builder generates combinations from your own closet by season or occasion, and favorites get saved for later. Built with React and Firebase.",
    media: [],
    liveUrl: null, // -> https://mylooks.bauerwebdesigns.com once deployed
    demo: null,
  },
  {
    name: "SnakeAI",
    slug: "snake-ai",
    description: "A neuroevolution agent that learns to play Snake from scratch.",
    status: "Coming Soon",
    type: "demo",
    thumbnail: null,
    summary:
      "SnakeAI trains a population of neural networks to play Snake using NEAT (NeuroEvolution of Augmenting Topologies). Each snake senses walls, food, and its own body through raycasts, feeds them into a small feedforward network, and is scored on survival and food eaten — over generations, random flailing turns into efficient, board-filling play.",
    media: [],
    liveUrl: null,
    demo: {
      demoVideoUrl: null, // tier (a): drop in a gameplay capture later
      demoVideoPoster: null,
      interactiveSlug: null, // tier (b): set to "snake-ai" when the island is ready
      codeSnippet: {
        language: "python",
        code: [
          "# evolutionary-ai-snake — neat_snake.py: eval_genomes()",
          "for genome_id, genome in genomes:",
          "    net = neat.nn.FeedForwardNetwork.create(genome, config)",
          "    genome.fitness = 0",
          "    snakes.append(Snake(randomize=True))",
          "    nets.append(net)",
          "",
          "# per-frame: sense, think, move, score",
          "inputs = snake.get_inputs(food_pos)          # raycasts: wall/food/body distance",
          "output = nets[i].activate(inputs)",
          "move   = [UP, DOWN, LEFT, RIGHT][output.index(max(output))]",
          "snake.set_direction(move)",
          "snake.move()",
          "",
          "if not snake.alive:",
          "    ge[i].fitness -= 100                     # punish death",
        ].join("\n"),
      },
      repoUrl: "https://github.com/ParkerBauer/evolutionary-ai-snake",
    },
  },
];

export function isLive(p: Project): boolean {
  return p.status === "Live" && !!p.liveUrl;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
