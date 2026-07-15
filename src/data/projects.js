// Each project is a plain object. Adding a new project or flipping one to
// "Live" is just adding/editing an object here — no other files need to
// change unless it's a "demo" project with an interactive in-browser demo
// (see components/demos/registry.js for that one exception).
//
// type: "website" | "demo"
//   - "website": show a "Visit Live Site" button (liveUrl) once status is
//     "Live"; otherwise a disabled "Coming Soon" button.
//   - "demo": show, in order of preference, a demo video, an interactive
//     component (via demo.interactiveSlug), or a code snippet.
//
// repoUrl (top-level, either type): shown as a "View on GitHub" link on the
// detail page when present. null if there's no public repo for it.
export const projects = [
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
    repoUrl: "https://github.com/L0ganTheLegend/software-team-3",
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
    repoUrl: "https://github.com/ParkerBauer/MyLooks",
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
    repoUrl: "https://github.com/ParkerBauer/evolutionary-ai-snake",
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
    },
  },
  {
    name: "Self-Hosted Home Infrastructure",
    slug: "homelab",
    description: "A nine-container homelab providing network-wide ad blocking, remote access, and monitoring.",
    status: "Live",
    type: "demo",
    thumbnail: null,
    summary:
      "A repurposed laptop running a nine-container Docker Compose stack for a home network: Pi-hole for network-wide DNS-level ad and tracker blocking, Caddy reverse-proxied behind a Cloudflare Tunnel so no ports are forwarded on the router, Tailscale so ad blocking follows devices off the LAN, and Uptime Kuma + Prometheus/Grafana for health checks and metrics. Built with Ubuntu Server, Docker Compose, Caddy, Cloudflare Tunnel, Pi-hole, Tailscale, Uptime Kuma, Prometheus, Grafana, and PostgreSQL. The interesting part isn't running the containers — it's the decisions: an outbound-only tunnel instead of port forwarding, a DNS-resolution health check instead of a liveness check, and a documented one-minute rollback path for the household's DNS, since Pi-hole going down takes the whole house's internet with it.",
    media: [],
    liveUrl: null,
    repoUrl: null,
    demo: {
      demoVideoUrl: null,
      demoVideoPoster: null,
      interactiveSlug: null,
      codeSnippet: {
        language: "text",
        code: [
          "# a couple of the real problems this stack has hit",
          "",
          "1. Port 53 contention",
          "   systemd-resolved's stub listener already owns :53 on Ubuntu,",
          "   which blocks Pi-hole from binding it. Fixed by disabling the",
          "   stub listener and repointing resolv.conf — has to survive a",
          "   reboot to count, so it's a systemd config change, not a",
          "   one-off command.",
          "",
          "2. Caddy behind a Cloudflare Tunnel needs http://, not https://",
          "   Cloudflare terminates TLS; Caddy only ever sees plain HTTP",
          "   internally. Using https:// (or a bare hostname, which implies",
          "   it) makes Caddy request its own cert and loop-redirect.",
          "   Applies to every internal URL: http://caddy:80, etc.",
          "",
          "3. IPv6 DNS bypass",
          "   A dual-stack network can resolve DNS over IPv6 and skip the",
          "   sinkhole entirely without anyone noticing. Verified both",
          "   address families actually route through Pi-hole instead of",
          "   assuming the IPv4 config was enough.",
        ].join("\n"),
      },
    },
  },
];

export function isLive(project) {
  return project.status === "Live" && !!project.liveUrl;
}

export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug);
}
