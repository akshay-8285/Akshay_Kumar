/**
 * Central configuration for the Kids Learning Adventure project.
 *
 * How to add a new game in the future:
 * 1. (Optional) Place its 16:9 thumbnail image in ../../assets/kids-learning-adventure/
 * 2. Append a new entry object to `games` below.
 * 3. No HTML, CSS, or renderer edits are required — collection cards, counters,
 *    filters, and the dynamic detail page update automatically.
 */
window.KIDS_LEARNING_DATA = {
  project: {
    title: "Kids Learning Adventure",
    tagline: "Unity Educational Mini-Game Collection",
    description:
      "Kids Learning Adventure is an expandable collection of educational mini-games built in Unity and C#, designed to make foundational learning interactive, engaging, and accessible across WebGL and Android.",
    overview:
      "Maintained as a single modular Unity repository, Kids Learning Adventure brings together bite-sized learning games spanning math, phonics, science, and vocabulary. Each game module plugs into the collection independently, allowing new subjects and mini-games to be added over time without redesigning the portfolio or repository structure.",
    githubUrl: "https://github.com/akshay-8285/Kids-Learning-Adventure",
    thumbnail: "../../assets/kids-learning-adventure/main-project-cover.webp",
    technologies: ["Unity", "C#", "WebGL", "Android"]
  },

  /**
   * Maps status keys to human-readable labels and CSS modifier classes.
   * Add new states here (e.g., "beta", "released") without changing render logic.
   */
  statusConfig: {
    "demo-available": {
      label: "Demo Available",
      className: "kla-status--demo",
      isReleased: true
    },
    "available": {
      label: "Available",
      className: "kla-status--available",
      isReleased: true
    },
    "in-development": {
      label: "In Development",
      className: "kla-status--dev",
      isReleased: false
    },
    "coming-soon": {
      label: "Coming Soon",
      className: "kla-status--upcoming",
      isReleased: false
    },
    "planned": {
      label: "Planned",
      className: "kla-status--upcoming",
      isReleased: false
    }
  },

  /**
   * Game modules collection.
   * Note: Leave optional URLs (`thumbnail`, `demoVideoUrl`, `demoVideoFallbackUrl`,
   * `webglUrl`, `androidApkUrl`, `githubUrl`) as `null` when not yet available.
   * Buttons and media embeds render only when real URLs are provided.
   */
  games: [
    {
      id: "math-monster-adventure",
      slug: "math-monster-adventure",
      title: "Math Monster Adventure",
      shortDescription:
        "An interactive math mini-game where children practice core arithmetic challenges through playful monster encounters.",
      description:
        "Math Monster Adventure is the first playable module in the Kids Learning Adventure collection. Built with Unity and C#, it blends approachable arithmetic gameplay with immediate visual feedback to keep young learners engaged while building confidence in math fundamentals.",
      thumbnail: "../../assets/kids-learning-adventure/math-monster-adventure/thumbnail.webp",
      coverImage: "../../assets/kids-learning-adventure/math-monster-adventure/gameplay-cover.webp",
      screenshots: [
        {
          src: "../../assets/kids-learning-adventure/math-monster-adventure/thumbnail.webp",
          caption: "Gameplay — Lv.1 Sunny Addition"
        },
        {
          src: "../../assets/kids-learning-adventure/math-monster-adventure/gameplay-cover.webp",
          caption: "Title Screen — Math Monster Adventure"
        }
      ],
      isConceptArt: false,
      category: "Mathematics",
      accent: "teal",
      icon: "math",
      technologies: ["Unity", "C#", "WebGL", "Android"],
      status: "demo-available",
      demoVideoUrl:
        "https://drive.google.com/file/d/1tLBF1DR-CFBVFP4r-nqEtwtkMCxRfZVQ/preview",
      demoVideoFallbackUrl:
        "https://drive.google.com/file/d/1tLBF1DR-CFBVFP4r-nqEtwtkMCxRfZVQ/view?usp=drive_link",
      webglUrl: null,
      androidApkUrl: null,
      githubUrl: null,
      featured: true,
      highlights: [
        "Interactive arithmetic gameplay designed for young learners",
        "Playable gameplay demo available via Google Drive preview",
        "Built as a modular Unity & C# game within the shared collection"
      ]
    },
    {
      id: "phonics-bubble-pop",
      slug: "phonics-bubble-pop",
      title: "Phonics Bubble Pop",
      shortDescription:
        "A planned phonics mini-game focused on letter sounds and early reading skills through bubble-popping interactions.",
      description:
        "Phonics Bubble Pop is a planned module in the Kids Learning Adventure collection aimed at helping children recognize letter sounds and phonetic patterns through quick, tactile gameplay.",
      thumbnail: "../../assets/kids-learning-adventure/phonics-bubble-pop/concept-cover.webp",
      isConceptArt: true,
      category: "Phonics & Reading",
      accent: "violet",
      icon: "phonics",
      technologies: ["Unity", "C#"],
      status: "coming-soon",
      demoVideoUrl: null,
      demoVideoFallbackUrl: null,
      webglUrl: null,
      androidApkUrl: null,
      githubUrl: null,
      featured: false,
      highlights: []
    },
    {
      id: "science-sorting-lab",
      slug: "science-sorting-lab",
      title: "Science Sorting Lab",
      shortDescription:
        "A planned science mini-game inviting kids to explore categories, objects, and basic scientific concepts.",
      description:
        "Science Sorting Lab is a planned module in the Kids Learning Adventure collection designed around hands-on classification and discovery challenges that introduce foundational science topics.",
      thumbnail: "../../assets/kids-learning-adventure/science-sorting-lab/concept-cover.webp",
      isConceptArt: true,
      category: "Science",
      accent: "blue",
      icon: "science",
      technologies: ["Unity", "C#"],
      status: "coming-soon",
      demoVideoUrl: null,
      demoVideoFallbackUrl: null,
      webglUrl: null,
      androidApkUrl: null,
      githubUrl: null,
      featured: false,
      highlights: []
    },
    {
      id: "word-builder-adventure",
      slug: "word-builder-adventure",
      title: "Word Builder Adventure",
      shortDescription:
        "A planned vocabulary and spelling mini-game where children construct words through guided interactive puzzles.",
      description:
        "Word Builder Adventure is a planned module in the Kids Learning Adventure collection focused on building spelling confidence and vocabulary through approachable word-assembly challenges.",
      thumbnail: "../../assets/kids-learning-adventure/word-builder-adventure/concept-cover.webp",
      isConceptArt: true,
      category: "Vocabulary & Spelling",
      accent: "amber",
      icon: "words",
      technologies: ["Unity", "C#"],
      status: "coming-soon",
      demoVideoUrl: null,
      demoVideoFallbackUrl: null,
      webglUrl: null,
      androidApkUrl: null,
      githubUrl: null,
      featured: false,
      highlights: []
    }
  ]
};
