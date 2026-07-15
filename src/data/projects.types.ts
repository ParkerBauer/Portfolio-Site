export type ProjectType = "website" | "demo";
export type ProjectStatus = "Live" | "In Progress" | "Coming Soon";

/** A single piece of media on the detail page (gallery, below the CTA). */
export interface MediaItem {
  kind: "image" | "gif" | "video";
  /** For image/gif: image src. For video: the video file/embed URL. */
  src: string;
  /** Required alt text for images/gifs; caption for video. */
  alt: string;
  /** Optional poster frame for videos. */
  poster?: string | null;
}

/**
 * The type-dependent demo payload. Only meaningful when project.type === "demo".
 * The template walks these in preference order: video > interactive > code snippet.
 */
export interface DemoContent {
  /** Tier (a): embedded video/gif of the thing running. */
  demoVideoUrl?: string | null;
  demoVideoPoster?: string | null;
  /**
   * Tier (b): slug of an interactive component to mount.
   * Maps to a registered component in components/demos/registry.ts.
   * Kept as a string key (not a component import) so data stays serializable.
   */
  interactiveSlug?: string | null;
  /** Tier (c) fallback: a code snippet shown alongside the repo link. */
  codeSnippet?: {
    language: string;
    code: string;
  } | null;
  repoUrl?: string | null;
}

export interface Project {
  // Core identity / grid card
  name: string;
  slug: string; // routing: /projects/<slug>
  description: string; // one-liner for the card
  status: ProjectStatus;
  type: ProjectType;
  thumbnail?: string | null; // card image; null -> placeholder

  // Detail page
  summary: string; // longer prose for the detail page
  media: MediaItem[]; // gallery; may be []

  // type "website" CTA
  liveUrl?: string | null; // real subdomain; null while not deployed

  // type "demo" CTA
  demo?: DemoContent | null;
}
