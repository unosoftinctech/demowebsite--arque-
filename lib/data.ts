export interface ProjectChallenge {
  num: string;
  title: string;
  details: string;
}

export interface ProjectOutcome {
  number: string;
  suffix: string;
  title: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  overview: string;
  cover: string;
  hover: string;
  image: string;
  image2: string;
  image3: string;
  client: string;
  industry: string;
  year: string;
  servicesProvided: string;
  challengesDescription: string;
  challengesTotal: string;
  challenges: ProjectChallenge[];
  approachDescription: string;
  approachTotal: string;
  approaches: ProjectChallenge[];
  outcomeDescription: string;
  outcomeTotal: string;
  outcomes: ProjectOutcome[];
  testimonial: string;
  clientDetail: string;
}

export interface JournalBlock {
  type: "h3" | "h4" | "h5" | "p" | "ul";
  text?: string;
  items?: string[];
}

export interface JournalPost {
  id: string;
  title: string;
  slug: string;
  thumbnail: string;
  category: string;
  publishDate: string;
  content: JournalBlock[];
}

export const ASSETS = {
  heroPortrait: "https://framerusercontent.com/images/gAOqQ7ashqfpKB5NgxNSCeq2ncc.webp",
  studio3dLogo: "https://framerusercontent.com/images/t6x4O3L4nPLO98SgFEaoOlGt4.webp",
  aboutVideo: "https://framerusercontent.com/assets/FAqis5wUIipMQJc704i6yp6AbAE.mp4",
  whyUsCard1Bg: "https://framerusercontent.com/images/Vf3ocdJ7WB4QedImQUp8pRChE.jpg",
  notFoundImage: "https://framerusercontent.com/images/MmEiC8tIcfKEw31kOOHGolTbcw.png",
  philosophyHoverBg: "https://framerusercontent.com/images/a91WYQpYReRhcOYA3FEESq3i4.jpg",
  faviconLight: "https://framerusercontent.com/images/sQEMdJ32Y7TrDCy0HlyMfGlU.png",
  faviconDark: "https://framerusercontent.com/images/PDFvyncQLhebMlflcF9CWla0.png",
  ogImage: "https://framerusercontent.com/images/PMF6J02McRuF5MbWoKBN8I6SyjA.png",
};

export const SERVICES = [
  {
    number: "1",
    title: "Brand Identity",
    description:
      "AI-powered iterations + Human-led intuition = Impactful brand DNA.",
    row1Tags: ["Logo", "VISUAL", "Strategy", "Typography"],
    row2Tags: ["Brand Guidelines"],
    extraCount: "4",
    video: "https://framerusercontent.com/assets/0CBJSOpWddSTBZFdv4bYgmyVAog.mp4",
  },
  {
    number: "2",
    title: "AI Product Design",
    description:
      "We combine design thinking and AI assistance to accelerate UX flows and wireframes with user-tested precision.",
    row1Tags: ["Web Apps", "Mobile Interfaces", "SaaS"],
    row2Tags: ["Lovable Product"],
    extraCount: "2",
    video: "https://framerusercontent.com/assets/YGCRLOYUT2hM3utfP2hTzMt2k6Y.mp4",
  },
  {
    number: "3",
    title: "Web Design & Dev.",
    description:
      "Rapid prototyping with AI-generated layouts and component libraries. Built using Webflow, Framer, React, or custom stacks.",
    row1Tags: ["AI-Enhanced UI", "Smart Web", "AI-Prototyping"],
    row2Tags: ["Framer Website"],
    extraCount: "3",
    video: "https://framerusercontent.com/assets/TquH8B9n6nPqY15Qj6nVm1NZD88.mp4",
  },
  {
    number: "4",
    title: "AI-Custom Automations",
    description:
      "Train your brand guidelines into our tools to generate content, UI mocks, assets, and even microcopy in minutes.",
    row1Tags: ["AI Design Automation", "Workflow Automation"],
    row2Tags: ["API-Driven Design", "GPT-Powered Design"],
    extraCount: "2",
    video: "https://framerusercontent.com/assets/rtonLYf4fWlMHi4PMbF198N7nGg.mp4",
  },
];

export const AI_STACK = [
  {
    id: "chatgpt",
    cursorLabel: "//01  ChatGPT",
    name: "ChatGPT",
    image: "https://framerusercontent.com/images/f2e0PAwp9naaeyTmfmwi2epn0.webp",
    video: "https://framerusercontent.com/assets/sQTR7zJouu3i8yJf4PlTZOBz0Q.mp4",
  },
  {
    id: "midjourney",
    cursorLabel: "//02  Midjourney",
    name: "Midjourney",
    image: "https://framerusercontent.com/images/j2pBSFuof3BXauwdGqy3HWWEc.webp",
    video: "https://framerusercontent.com/assets/DBXuQYsehI45n4LZaps5WVfNk.mp4",
  },
  {
    id: "framer",
    cursorLabel: "//03  Framer",
    name: "Framer",
    image: "https://framerusercontent.com/images/LsCC4tPk9tYC0Bdi5ZlHsbcek4.webp",
    video: "https://framerusercontent.com/assets/hlutjOxNRt7YiYyI0wzS8g6kck.mp4",
  },
  {
    id: "perplexity",
    cursorLabel: "//05  Perplexity",
    name: "Perplexity",
    image: "https://framerusercontent.com/images/DPFxhYPW0XbprHvSPPiofAyEs.png",
    video: "https://framerusercontent.com/assets/ldXP8veMiN4NFJAU1lDVRuNRGw.mp4",
  },
  {
    id: "lovable",
    cursorLabel: "//04  Lovable",
    name: "Lovable",
    image: "https://framerusercontent.com/images/SNY17MQPOkF9RIR6qu8BRqnzJ0.webp",
    video: "https://framerusercontent.com/assets/rsg7UXAtYac2WMFPb5Vf4dS0Bac.mp4",
  },
  {
    id: "grok",
    cursorLabel: "//06  Grok AI",
    name: "Grok AI",
    image: "https://framerusercontent.com/images/6MwSsXfwoEkkxTGKWehYhSUDi2A.webp",
    video: "https://framerusercontent.com/assets/yq6jLwlv1dY6PA8HxkBIZCZ1VnA.mp4",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Kovra Studio cut our launch timeline in half. The AI outputs weren’t just fast — they were insanely good.",
    author: "Anika Rao, CPO, Flowbit",
    metricValue: 50,
    metricSuffix: "%",
    metricLabel: "cut our launch timeline",
    image: "https://framerusercontent.com/images/745V4K7BWcG3fjRepbREKQexYs.jpg",
  },
  {
    quote:
      "Our Brand System now maintains consistency across assets. That’s intelligent consistency.",
    author: "Mark Levis, Brand Head, Vanta",
    metricValue: 7,
    metricSuffix: "X",
    metricLabel: "faster than manual workflows.",
    image: "https://framerusercontent.com/images/cYdqiIKvQCCyDLjWvD6VmD5Q0.png",
  },
];

export const PRICING_PLANS = [
  {
    name: "Starter",
    price: "$ 2,999",
    description:
      "Ideal for early-stage founders and focused initiatives seeking clarity, growth, and momentum.",
    features: [
      "One active request at a time",
      "Updates every 48 hours",
      "One brand/project",
      "Pause or Cancel Anytime",
    ],
  },
  {
    name: "Growth",
    price: "$ 5,999",
    description:
      "Built for startups scaling fast across multiple initiatives.",
    features: [
      "Two active requests at a time",
      "Updates every 48 Hrs",
      "Support for 2 brands/projects",
      "Pause or Cancel Anytime",
    ],
  },
  {
    name: "Studio",
    price: "$ 9,999",
    description: "Built for teams needing continuous, high-volume output.",
    features: [
      "Unlimited active requests",
      "Updates every 48 Hrs",
      "Multiple Brands",
      "Multiple brands/projects",
    ],
  },
];

export const COMPARISON_ROWS = [
  {
    feature: "Monthly Price",
    starter: "$2,999",
    growth: "$5,999",
    studio: "$9,999",
  },
  {
    feature: "Active Requests",
    starter: "1",
    growth: "2",
    studio: "Unlimited",
  },
  {
    feature: "Turnaround Time",
    starter: "48 hours",
    growth: "48 hours",
    studio: "48 hours",
  },
  {
    feature: "Supported Brands/Projects",
    starter: "1",
    growth: "2",
    studio: "Unlimited",
  },
  {
    feature: "Ideal For",
    starter: "Solo founders, early-stage teams",
    growth: "Fast-scaling startups",
    studio: "High-volume teams, agencies",
  },
  {
    feature: "Flexibility to Pause/Cancel",
    starter: "Solo founders, early-stage teams",
    growth: "Fast-scaling startups",
    studio: "High-volume teams, agencies",
  },
];

export const FAQS = [
  {
    question: "What makes Kovra Studio different from traditional design agencies?",
    answer:
      "We blend human creativity with AI-enhanced workflows to deliver faster, smarter, and scalable design — without compromising quality or vision.",
  },
  {
    question: "Do you offer custom packages or just fixed pricing?",
    answer:
      "Absolutely. While we have core packages, we frequently create custom scopes based on your needs, timelines, and team structure.",
  },
  {
    question: "Can I try your services before committing to a full project?",
    answer:
      "Yes — we offer a one-week design sprint for just $99. It's a great way to experience our workflow and see real results quickly.",
  },
  {
    question: "Which industries do you work with?",
    answer:
      "We work across industries — from SaaS and startups to lifestyle, healthtech, and e-commerce. Our AI-augmented approach adapts to any vertical with speed and clarity.",
  },
  {
    question: "How fast do we receive design updates and deliverables?",
    answer:
      "Our AI-accelerated sprint model delivers tangible iterations every 48 hours, keeping your product roadmap moving at twice the traditional agency speed.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "iwp7TvDxT",
    title: "Redshift®",
    slug: "redshift",
    overview:
      "Redshift Motors, a next-gen electric vehicle startup, approached us with a bold mission: Design an intelligent driving experience that feels more like a co-pilot than a dashboard.",
    cover: "https://framerusercontent.com/images/Rxi4zOFUA9BQ9K9SaCkbvons.png",
    hover: "https://framerusercontent.com/images/rFhoo2LPGRQ4TuIko8FrotyZo.jpg",
    image: "https://framerusercontent.com/images/Vs6tLW4jUjWu4DTws7jannb0cyg.webp",
    image2: "https://framerusercontent.com/images/OxHNHx8HXIynYlFKTd7VqBfHxyo.webp",
    image3: "https://framerusercontent.com/images/o2YM16sW2vUsE3LwrsDN50O21rY.webp",
    client: "Redshift Motors",
    industry: "Automobile / EV",
    year: "2025",
    servicesProvided: "AI-driven UI/UX Design, In-Car OS Design, Mobile App Integration",
    challengesDescription:
      "Every innovation project brings its own set of complexities, especially when AI, user experience, and emerging technology intersect. In this project, our biggest challenge was to translate intelligent systems into human-centered interactions that felt natural, intuitive, and trustworthy.",
    challengesTotal: "//04",
    challenges: [
      {
        num: "//01",
        title: "Real-time Decision Support",
        details:
          "Designing interfaces that provide timely, actionable insights without overwhelming the driver.",
      },
      {
        num: "//02",
        title: "Trust in AI",
        details:
          "How much should the AI suggest vs. act autonomously? We had to map trust thresholds.",
      },
      {
        num: "//03",
        title: "Multi-Device Sync",
        details:
          "Ensuring smooth data and experience continuity between the car and the mobile app.",
      },
      {
        num: "//04",
        title: "Hardware Constraints",
        details:
          "Designing for ultra-wide in-dash displays and varying resolution panels.",
      },
    ],
    approachDescription:
      "Our approach was rooted in the belief that great design should make intelligence feel invisible — powerful, yet effortless.",
    approachTotal: "//004",
    approaches: [
      {
        num: "//01",
        title: "Designing the HMI Brain",
        details:
          "We designed an in-car system that behaves like a smart co-driver—intuitive, responsive, and always one step ahead.",
      },
      {
        num: "//02",
        title: "AI Assistant Architecture",
        details:
          "We developed distinct AI personality layers to make the in-car assistant more relatable and purpose-driven—each with a clear role",
      },
      {
        num: "//03",
        title: "Mobile Companion App",
        details:
          "The mobile companion app was designed to extend the in-car experience beyond the vehicle itself, starting with intelligent pre-drive planning that evaluates charge levels, optimal routes, and environmental conditions.",
      },
    ],
    outcomeDescription:
      "The result was a seamless, intelligent experience that merged advanced AI capabilities with thoughtful, human-centered design.",
    outcomeTotal: "//04",
    outcomes: [
      {
        number: "98",
        suffix: "%",
        title: "Success in intent recognition with AI voice assistant",
      },
      {
        number: "12",
        suffix: "%",
        title: "Improvement with AI-guided eco mode",
      },
      {
        number: "90",
        suffix: "+",
        title: "Screens designed across modes and contexts",
      },
      {
        number: "32",
        suffix: "%",
        title: "Reduction in driver distraction metrics",
      },
    ],
    testimonial:
      "“Kovra team not only helped us design a car interface — you helped us design how people will feel safe, seen, and in control in a future where cars think for themselves.”",
    clientDetail: "— Johan Feldman, Head of Product Design, Redshift Motors",
  },
  {
    id: "KrN8P7mS1",
    title: "TrendLoop",
    slug: "trendloop",
    overview:
      "Creating a personalized fashion stylist powered by AI that helps users discover outfits based on body type, mood, and upcoming events.",
    cover: "https://framerusercontent.com/images/VgXT9IploSRwV8MAivm5oA1Rq7M.png",
    hover: "https://framerusercontent.com/images/RQ98Dm6FO4EXLHvW4aFBKTjN9M.png",
    image: "https://framerusercontent.com/images/lFwST819sGWpfoMr1SFXnI9iMI.webp",
    image2: "https://framerusercontent.com/images/QK7U2qsnWmq5eDN7TsIoNijWdl4.webp",
    image3: "https://framerusercontent.com/images/8M3jomR34qVpCi2UsoilGsBqpQ.webp",
    client: "Looma",
    industry: "E-commerce",
    year: "2025",
    servicesProvided: "AI Product Strategy, Conversational UX, UI Design, Generative Visual Systems",
    challengesDescription:
      "Every innovation project brings its own set of complexities, especially when AI, user experience, and emerging technology intersect. In this project, our biggest challenge was to translate intelligent systems into human-centered interactions that felt natural, intuitive, and trustworthy.",
    challengesTotal: "//04",
    challenges: [
      {
        num: "//01",
        title: "Designing for Taste",
        details:
          "Fashion is personal and emotional. Our challenge was to ensure that TrendLoop’s AI felt like it understood personal style",
      },
      {
        num: "//02",
        title: "Balancing Guidance and Freedom",
        details:
          "Users needed to feel like they were discovering — not being sold to.",
      },
      {
        num: "//03",
        title: "Building Inclusive Fashion Intelligence",
        details:
          "From body representation to global aesthetic preferences, the platform needed to embrace diversity across size, identity, gender, and cultural trends.",
      },
      {
        num: "//04",
        title: "Keeping Personalization Real-Time, Not Creepy",
        details:
          "We had to design systems that were intelligent without feeling invasive, blending recommendation logic with transparent, trust-building feedback.",
      },
    ],
    approachDescription:
      "Our team worked across strategy, AI interaction, and interface layers using a human-first design philosophy.",
    approachTotal: "//03",
    approaches: [
      {
        num: "//01",
        title: "Personality Design",
        details:
          "Created three core stylist archetypes: The Minimalist, The Trendsetter, and The Sustainable Muse. Each had a distinct tone and recommendation style.",
      },
      {
        num: "//02",
        title: "Conversational Flow Mapping",
        details:
          "Designed mood-aware, intent-classifying chat flows using GPT-based dialogue, with image references and fashion vocabulary built-in.",
      },
      {
        num: "//03",
        title: "Feedback Transparency",
        details:
          "Added simple explanations to every AI suggestion (“Based on your pinned looks and preferred silhouettes”).",
      },
    ],
    outcomeDescription: "TrendLoop launched in closed beta to highly engaged early adopters.",
    outcomeTotal: "//04",
    outcomes: [
      { number: "3.2", suffix: "X", title: "Avg. session time increased" },
      { number: "27", suffix: "%", title: "Increase in cart conversion" },
      { number: "65", suffix: "%", title: "User return rate within 7 days" },
      {
        number: "4",
        suffix: "X",
        title: "Increased cross-sell through curated bundles",
      },
    ],
    testimonial:
      "“Working with the team was transformative. They didn’t just design a product — they gave life to a stylist that speaks, listens, and evolves. The AI personalities they built helped us stand out in a crowded fashion tech space, and the emotional connection users feel with TrendLoop is exactly what we were hoping for.”",
    clientDetail: "— Anika Chauhan, Co-Founder & CPO, Looma",
  },
  {
    id: "W_4gXE8Yi",
    title: "Lüma Skin",
    slug: "luma-skin",
    overview:
      "Lüma Skin, a D2C skincare brand, set out to redefine how users understand and care for their skin. They envisioned an AI-powered digital experience that could assess skin conditions using selfies, daily habits, and environmental data.",
    cover: "https://framerusercontent.com/images/K0iLH1vRaZBbdw2xPqrjHhmA50A.png",
    hover: "https://framerusercontent.com/images/0lIYsczkL565RKkuliEgly3MKRk.png",
    image: "https://framerusercontent.com/images/CxKOQDVg3yQNgKUHBsaarkiVg.webp",
    image2: "https://framerusercontent.com/images/kOJDR1IJGVMTNXfVkZCSwqHC0AI.webp",
    image3: "https://framerusercontent.com/images/pBMGfl4xubBRcbKxSaQsAfWGZ54.webp",
    client: "Lüma Skin",
    industry: "Skincare / Beauty Tech",
    year: "2025",
    servicesProvided: "AI Experience Design, Skin Diagnostic UX, Visual Design & Motion",
    challengesDescription:
      "Every innovation project brings its own set of complexities, especially when AI, user experience, and emerging technology intersect. In this project, our biggest challenge was to translate intelligent systems into human-centered interactions that felt natural, intuitive, and trustworthy.",
    challengesTotal: "//04",
    challenges: [
      {
        num: "//01",
        title: "AI Trust vs. Sensitivity",
        details:
          "Users are sensitive about how their skin is analyzed — especially across acne, aging, or hyperpigmentation.",
      },
      {
        num: "//02",
        title: "Visual Complexity",
        details:
          "Skin is nuanced — lighting, makeup, camera quality, and ethnicity all impact AI accuracy.",
      },
      {
        num: "//03",
        title: "Overwhelming Market",
        details:
          "Most users feel lost in skincare. Our job was to simplify, not add to the noise.",
      },
      {
        num: "//04",
        title: "Daily Engagement Without Pressure",
        details:
          "Encouraging routines without creating guilt or feeling like a to-do list.",
      },
    ],
    approachDescription:
      "We approached Lüma Skin’s experience as a wellness ritual, not a tech tool.",
    approachTotal: "//03",
    approaches: [
      {
        num: "//01",
        title: "Skin Diagnostic Flow",
        details:
          "We designed a selfie-based analysis with guided lighting instructions and visual feedback cues.",
      },
      {
        num: "//02",
        title: "Personalized Routine Builder",
        details:
          "Instead of suggesting dozens of products, the AI curated rituals — morning and evening routines with 2–4 recommended products.",
      },
      {
        num: "//03",
        title: "Progress Tracking",
        details:
          "We introduced a “Skin Timeline” — a visual tracker that shows changes over weeks using color-coded heatmaps and simple metrics: clarity, balance, elasticity.",
      },
    ],
    outcomeDescription:
      "The result was a seamless, intelligent experience that merged advanced AI capabilities with thoughtful, human-centered design.",
    outcomeTotal: "//04",
    outcomes: [
      {
        number: "72",
        suffix: "%",
        title: "of users completed their full diagnostic journey on first try",
      },
      {
        number: "90",
        suffix: "%",
        title: "reported feeling “understood” by the AI assistant",
      },
      {
        number: "37",
        suffix: "%",
        title: "uplift in product conversion from users who followed recommended rituals",
      },
      { number: "52", suffix: "%", title: "retention rate after 30 days" },
    ],
    testimonial:
      "“We wanted to give every user a skincare expert in their pocket. What your team delivered is beautiful, empathetic, and truly empowering. You didn’t just build a product — you built trust.”",
    clientDetail: "— Yuna Kim, Co-Founder, Lüma Skin",
  },
  {
    id: "BewyJEXIN",
    title: "Fabrica",
    slug: "fabrica",
    overview:
      "Fabrica is a fast-growing direct-to-consumer fashion brand focused on sustainable, made-to-order clothing. The client wanted to launch an AI-powered experience that allowed users to co-create their outfits",
    cover: "https://framerusercontent.com/images/C6MefHZjn1GFq3zmR884wfY7c.webp",
    hover: "https://framerusercontent.com/images/CiZbw32a5aRq7F10dq0fj5rlY.png",
    image: "https://framerusercontent.com/images/wO4CrB6Q9cuYv7eExpRD7aUPEs0.webp",
    image2: "https://framerusercontent.com/images/ByOYLfDB1evKzjjuk7ao29xsmv4.webp",
    image3: "https://framerusercontent.com/images/fzQS76J6zpQoleE6BASypcd1w.webp",
    client: "Fabrica",
    industry: "Fashion Tech",
    year: "2024",
    servicesProvided:
      "UX Research & Strategy, AI Experience Design, Visual & Interaction Design",
    challengesDescription:
      "Every innovation project brings its own set of complexities, especially when AI, user experience, and emerging technology intersect. In this project, our biggest challenge was to translate intelligent systems into human-centered interactions that felt natural, intuitive, and trustworthy.",
    challengesTotal: "//04",
    challenges: [
      {
        num: "//01",
        title: "Balancing Personalization with Simplicity",
        details: "Users wanted flexibility in design, but not complexity.",
      },
      {
        num: "//02",
        title: "Fit Confidence",
        details:
          "Incorrect sizing is the #1 reason for returns. We needed an AI layer that gave shoppers real confidence in how something would feel and look.",
      },
      {
        num: "//03",
        title: "Visualizing Infinite Combinations",
        details:
          "With so many fabric/cut/style combos, we needed an efficient way to preview and recommend the most flattering options.",
      },
      {
        num: "//04",
        title: "Tone of AI",
        details:
          "The assistant had to feel stylish, warm, and human — not robotic or generic.",
      },
    ],
    approachDescription:
      "We crafted a layered AI experience — part stylist, part size expert, and part product selector — built around clarity, confidence, and creative control.",
    approachTotal: "//03",
    approaches: [
      {
        num: "//01",
        title: "Smart Fit Assistant",
        details:
          "A guided flow that lets users input preferences or use visual sliders to define body features (shoulder width, torso length, posture).",
      },
      {
        num: "//02",
        title: "Style Intent Mapping",
        details:
          "We designed a language for users to express how they want to feel in the outfit: powerful, minimal, relaxed, bold, etc.",
      },
      {
        num: "//03",
        title: "Live Product Configurator",
        details:
          "An interactive customization tool with 3D previews that render fabric drape, stitching, and motion.",
      },
    ],
    outcomeDescription:
      "Rolled out to 12 new countries with localized fabric/season adjustments powered by AI",
    outcomeTotal: "//04",
    outcomes: [
      {
        number: "38",
        suffix: "%",
        title: "increase in conversion on customizable products",
      },
      {
        number: "52",
        suffix: "%",
        title: "return rate from users who engaged with AI fit assistant",
      },
      {
        number: "90",
        suffix: "%",
        title: "Satisfaction in post-purchase surveys on fit and style match",
      },
      { number: "4", suffix: "X", title: "increase in user retention" },
    ],
    testimonial:
      "\"Your team helped us merge the worlds of fashion and data in a way that feels beautifully human. For our customers, this is no longer just a product — it’s a co-creation.\"",
    clientDetail: "— Elena Vasquez, Head of Product, Fabrica",
  },
  {
    id: "tJ95OCwLq",
    title: "EchoMind",
    slug: "echomind",
    overview:
      "X Sports approached us with a bold new initiative: to embed mental resilience tools directly into the gameplay experience.",
    cover: "https://framerusercontent.com/images/3CbhhAxpyloBFWG1B0WHGabJic.webp",
    hover: "https://framerusercontent.com/images/aj99ZN2Z7L086GiHiyHsxqWjk.webp",
    image: "https://framerusercontent.com/images/qgpxpiz6lI80CsswgsB9MJFM.png",
    image2: "https://framerusercontent.com/images/of3AGGKiU8olPSb4E0oPBKbHNlA.png",
    image3: "https://framerusercontent.com/images/mWiW7yYvc2xGwecrI3KAmmAWF3I.webp",
    client: "X Sports",
    industry: "Gaming / Esport",
    year: "2024",
    servicesProvided:
      "AI UX Strategy, Cognitive UI Design, Mental State Detection Framework",
    challengesDescription:
      "Every innovation project brings its own set of complexities, especially when AI, user experience, and emerging technology intersect. In this project, our biggest challenge was to translate intelligent systems into human-centered interactions that felt natural, intuitive, and trustworthy.",
    challengesTotal: "//04",
    challenges: [
      {
        num: "//01",
        title: "Invisible Yet Impactful",
        details: "Players shouldn’t feel like the game is diagnosing them.",
      },
      {
        num: "//02",
        title: "Personalization Without Intrusion",
        details:
          "Mental state data is deeply personal. Designing for consent, clarity, and control over insights was crucial.",
      },
      {
        num: "//03",
        title: "Cross-Game Compatibility",
        details: "Each EA Sports title has a distinct player mindset and pacing.",
      },
      {
        num: "//04",
        title: "Actionable Without Judgment",
        details:
          "Feedback had to feel supportive, not corrective — nudging players toward mental resilience, not pointing out flaws.",
      },
    ],
    approachDescription:
      "We applied a multi-layered design strategy combining neuroadaptive UI, AI modeling, and wellness-oriented game design.",
    approachTotal: "//03",
    approaches: [
      {
        num: "//01",
        title: "Cognitive Signal Mapping",
        details:
          "Integrated biometric proxies to identify mental states such as flow, fatigue, tilt, or disengagement.",
      },
      {
        num: "//02",
        title: "In-Game Micro Nudges",
        details:
          "Designed subtle in-game cues like breath pacing, screen saturation shifts, haptic pulses, and audio softeners to help players re-center without disrupting play.",
      },
      {
        num: "//03",
        title: "Mental Mode Dashboard",
        details:
          "Created a post-game visualization engine — a wellness map that showed focus arcs and tilt points",
      },
    ],
    outcomeDescription:
      "Ecomind is now in advanced beta and slated for rollout in EA’s Player Performance+ suite. The system showed strong early results.",
    outcomeTotal: "//04",
    outcomes: [
      {
        number: "38",
        suffix: "%",
        title: "reduction in rage quit behavior among test players",
      },
      {
        number: "22",
        suffix: "%",
        title: "increase in post-loss engagement",
      },
      {
        number: "4",
        suffix: "+",
        title: "min increase in average session duration",
      },
      { number: "86", suffix: "%", title: "High trust scores among players" },
    ],
    testimonial:
      "“Ecomind started as an experiment in player wellness. Thanks to the team’s vision and execution, it’s now becoming a core layer of how we think about performance. Their ability to humanize AI, especially in a high-stakes, fast-paced gaming environment, blew us away.”",
    clientDetail: "— Marcus Yu, Director of Player Experience, X Sports",
  },
  {
    id: "YzE5SYJKd",
    title: "Aeris",
    slug: "aeris",
    overview:
      "They approached us with a challenge, \"How can we bring the magic of fragrance discovery to life online — powered by AI, yet crafted with emotion?\"",
    cover: "https://framerusercontent.com/images/pWbxkbBjJOhCtF6PMWMgqb91Ac.webp",
    hover: "https://framerusercontent.com/images/hDFmjbmSDQ4iTs6M1y2aLvzO2zY.webp",
    image: "https://framerusercontent.com/images/xUou32s0MUD9TosECkowqf689s.webp",
    image2: "https://framerusercontent.com/images/iJrf7yMOQ8yn3fQalT8WQTBRkms.webp",
    image3: "https://framerusercontent.com/images/zsal8kBvub2HaQATPGTy0IrFEA.webp",
    client: "Aeris Parfums",
    industry: "E-commerce",
    year: "2024",
    servicesProvided:
      "AI Experience Design, Scent Preference Mapping, Brand-System Design",
    challengesDescription:
      "Every innovation project brings its own set of complexities, especially when AI, user experience, and emerging technology intersect. In this project, our biggest challenge was to translate intelligent systems into human-centered interactions that felt natural, intuitive, and trustworthy.",
    challengesTotal: "//04",
    challenges: [
      {
        num: "//01",
        title: "No Sense of Smell Digitally",
        details:
          "We had to design around the absence of smell — recreating its emotional impact through story, visuals, and interaction.",
      },
      {
        num: "//02",
        title: "Fragrance Language is Abstract",
        details:
          "Most users struggle to understand terms like \"aldehydic\" or \"chypre\" — the system needed to translate those into human feelings.",
      },
      {
        num: "//03",
        title: "Avoiding Generic Quizzes",
        details:
          "Many perfume finders feel robotic or superficial — we had to make the process feel artistic, intimate, and enjoyable.",
      },
      {
        num: "//04",
        title: "Balancing AI with Brand Sensibility",
        details:
          "Aeris is rooted in French luxury — the AI experience had to match that level of detail, storytelling, and refinement.",
      },
    ],
    approachDescription:
      "We approached this project like designing an interactive scent ritual, led by AI but rooted in storytelling and emotion.",
    approachTotal: "//03",
    approaches: [
      {
        num: "//01",
        title: "The Scent Muse — AI Discovery Guide",
        details:
          "We created a conversational assistant named “The Muse” — a poetic, soft-spoken AI guide that asked users questions like, “What memory brings you peace?”",
      },
      {
        num: "//02",
        title: "Olfactory Archetype Engine",
        details:
          "Each perfume recommendation was presented with immersive visuals, poetic microcopy, and even ambient soundscapes for emotional resonance.",
      },
      {
        num: "//03",
        title: "Sample Kit Personalization Flow",
        details:
          "After discovery, users could build a bespoke sample kit with AI-selected fragrances — accompanied by printed scent stories, rituals, and a guide for layering.",
      },
    ],
    outcomeDescription:
      "The result was a seamless, intelligent experience that merged advanced AI capabilities with thoughtful, human-centered design.",
    outcomeTotal: "//04",
    outcomes: [
      {
        number: "86",
        suffix: "%",
        title: "Users described the discovery journey as “memorable” or “emotionally resonant”",
      },
      {
        number: "48",
        suffix: "%",
        title: "increase in sample kit orders through AI-recommended paths",
      },
      {
        number: "34",
        suffix: "%",
        title: "reduction in return rates from first-time buyers who used the Muse",
      },
      {
        number: "3",
        suffix: "X",
        title: "Time on page tripled compared to standard product flows",
      },
    ],
    testimonial:
      "“You turned fragrance — something invisible — into a digital experience that touches the soul. Our users are no longer just buying perfume; they’re discovering themselves.”",
    clientDetail: "— Camille Jourdain, Creative Director, Aeris Parfums",
  },
];

export const JOURNAL_POSTS: JournalPost[] = [
  {
    id: "UekdoftPo",
    title: "The Future of Branding in an AI-First World",
    slug: "the-future-of-branding-in-an-ai-first-world",
    thumbnail: "https://framerusercontent.com/images/VgXT9IploSRwV8MAivm5oA1Rq7M.png",
    category: "Design Futures",
    publishDate: "12 June 2025",
    content: [
      {
        type: "h4",
        text: "At Kovra AI Solutions, we believe branding is entering a new era—one where AI is not just a tool, but a driving force behind how brands are built, experienced, and trusted.",
      },
      { type: "h3", text: "Why Branding Needs to Evolve" },
      {
        type: "p",
        text: "The way customers interact with brands is changing rapidly. AI is reshaping expectations by making personalization, speed, and adaptability standard. Brands that don’t embrace this shift risk becoming outdated, irrelevant, or mistrusted.",
      },
      { type: "h3", text: "How AI Transforms Branding" },
      { type: "h4", text: "Personalization at Scale" },
      { type: "p", text: "AI enables brands to move beyond “one-size-fits-all.”" },
      {
        type: "ul",
        items: [
          "Dynamic content and campaigns adapt to each individual.",
          "Logos, websites, and visuals can evolve in real-time.",
          "Customers expect brands to know them—not just address them.",
        ],
      },
      { type: "h4", text: "Creativity with AI Collaboration" },
      { type: "p", text: "AI doesn’t replace creativity—it enhances it." },
      {
        type: "ul",
        items: [
          "Generative AI tools help produce countless design options.",
          "Teams save time on repetitive tasks, focusing on strategy and storytelling.",
          "Brands can explore bold, experimental ideas faster than ever.",
        ],
      },
      { type: "h4", text: "Trust in the Age of AI" },
      {
        type: "p",
        text: "With synthetic content and deepfakes rising, authenticity is everything.",
      },
      {
        type: "ul",
        items: [
          "Customers want proof that brands are real and transparent.",
          "Verified digital signatures, blockchain-backed identity, and traceable content will define trusted brands.",
        ],
      },
      { type: "h3", text: "Final Thought" },
      {
        type: "p",
        text: "The future of branding in an AI-first world isn’t about technology replacing identity—it’s about technology amplifying authenticity. Brands that merge human creativity with AI intelligence will not only stand out but also stay relevant for decades to come.",
      },
    ],
  },
  {
    id: "mUsF2Vxrs",
    title: "Why Designers Should Think Like Strategists",
    slug: "why-designers-should-think-like-strategists",
    thumbnail: "https://framerusercontent.com/images/MZysN06978sESBJJjwELC1RcXw.png",
    category: "Case Studies",
    publishDate: "04 June 2025",
    content: [
      {
        type: "h4",
        text: "We believe great design is more than visuals—it’s about creating meaningful impact. When designers think like strategists, they bridge creativity with business goals, ensuring design decisions drive growth and long-term success.",
      },
      { type: "h3", text: "Why Design Needs Strategy" },
      {
        type: "p",
        text: "Design without strategy risks looking good but lacking purpose. By aligning design with strategy, every pixel, layout, and interaction serves a bigger objective.",
      },
      {
        type: "ul",
        items: [
          "Design moves beyond aesthetics into problem-solving.",
          "It ensures consistency across branding, product, and experience.",
          "Most importantly, it connects user needs with business outcomes.",
        ],
      },
      { type: "h3", text: "How Strategic Thinking Elevates Designers" },
      { type: "h4", text: "Clarity in Decision-Making" },
      {
        type: "p",
        text: "Strategic designers make choices based on goals, not guesswork.",
      },
      {
        type: "ul",
        items: [
          "Every design element has a reason.",
          "Work aligns with measurable KPIs, not just trends.",
          "Design becomes a tool for clear communication with stakeholders.",
        ],
      },
      { type: "h4", text: "Bridging Business and Creativity" },
      {
        type: "p",
        text: "Designers who think strategically become partners in growth, not just executors.",
      },
      {
        type: "ul",
        items: [
          "They understand business models and market positioning.",
          "They anticipate challenges and design with scalability in mind.",
          "Their work resonates with both customers and decision-makers.",
        ],
      },
      { type: "h4", text: "Future-Proofing Design" },
      {
        type: "p",
        text: "Strategic thinking helps designers build for the long term.",
      },
      {
        type: "ul",
        items: [
          "Anticipating future user needs and market shifts.",
          "Designing systems, not one-off assets.",
          "Making design an adaptable foundation for growth.",
        ],
      },
      { type: "h3", text: "Final Thought" },
      {
        type: "p",
        text: "Design is no longer just about making things look good—it’s about making them work with intention. Designers who think like strategists gain influence, create meaningful impact, and help businesses grow in sustainable ways.",
      },
      {
        type: "p",
        text: "The future belongs to designers who merge creativity with strategy.",
      },
    ],
  },
  {
    id: "PKopPpAf0",
    title: "Inside Our AI-Enhanced Design Stack",
    slug: "inside-our-ai-enhanced-design-stack",
    thumbnail: "https://framerusercontent.com/images/25mcdpj6GMk5TSq8ugRfSf6AkhQ.png",
    category: "Workflow & Process",
    publishDate: "24 May 2025",
    content: [
      {
        type: "h4",
        text: "We’ve built a design stack that blends creativity with artificial intelligence. This approach allows us to work faster, design smarter, and deliver solutions that are both innovative and practical.",
      },
      { type: "h3", text: "Why We Use AI in Design" },
      {
        type: "p",
        text: "The traditional design process can be time-consuming and repetitive. By integrating AI, we streamline workflows, reduce manual tasks, and unlock new possibilities. AI becomes a partner in design, helping us focus on creativity and strategy.",
      },
      { type: "h3", text: "Key Elements of Our Design Stack" },
      { type: "h4", text: "Intelligent Research Tools" },
      { type: "p", text: "AI helps us gather insights quickly and accurately." },
      {
        type: "ul",
        items: [
          "Market trends are analyzed in real time.",
          "User behaviors are identified through predictive models.",
          "Research becomes faster and more actionable.",
        ],
      },
      { type: "h4", text: "Generative Design Systems" },
      {
        type: "p",
        text: "With AI-powered tools, we move from static design to dynamic exploration.",
      },
      {
        type: "ul",
        items: [
          "Multiple design variations can be created instantly.",
          "Visuals adapt to brand guidelines automatically.",
          "Prototyping is accelerated without compromising quality.",
        ],
      },
      { type: "h4", text: "Automation in Repetitive Tasks" },
      { type: "p", text: "AI removes friction in the production process." },
      {
        type: "ul",
        items: [
          "Automated resizing and asset generation save hours.",
          "Code and design systems stay consistent.",
          "Designers spend more time on problem-solving than formatting.",
        ],
      },
      { type: "h4", text: "Data-Driven Design Decisions" },
      {
        type: "p",
        text: "Design is guided by measurable impact, not just intuition.",
      },
      {
        type: "ul",
        items: [
          "AI evaluates design performance in real time.",
          "Heatmaps and predictive analytics show how users will engage.",
          "Feedback loops allow continuous improvement.",
        ],
      },
      { type: "h3", text: "The Future of AI-Enhanced Design" },
      {
        type: "p",
        text: "Our stack is built to evolve. As AI tools advance, we will continue experimenting, integrating, and refining how technology enhances creativity. The goal is not to replace designers but to give them smarter tools that amplify their ideas and impact.",
      },
      { type: "h3", text: "Final Thought" },
      {
        type: "p",
        text: "Design is no longer only about visuals—it’s about systems, data, and adaptability. By building an AI-enhanced design stack, we ensure our work remains efficient, scalable, and future-ready.",
      },
    ],
  },
  {
    id: "xUewh80sq",
    title: "Designing for Deep Space: How We Built a Satellite Command UI",
    slug: "designing-for-deep-space-how-we-built-a-satellite-command-ui",
    thumbnail: "https://framerusercontent.com/images/8h3y3uTdE14phTSYeS9ZEQdNoI.png",
    category: "Case Studies",
    publishDate: "01 May 2025",
    content: [
      {
        type: "h4",
        text: "At Kovra AI Solutions, we took on a unique challenge: designing a command interface for satellites operating millions of miles away. Building a UI for deep space communication meant solving problems of precision, delay, and reliability while keeping the user experience simple and effective.",
      },
      { type: "h3", text: "The Challenges of Deep Space UI" },
      { type: "p", text: "Designing for space operations is unlike any other project." },
      {
        type: "ul",
        items: [
          "Communication delays can range from seconds to minutes.",
          "Every action must be precise, as errors are costly.",
          "Interfaces must balance complexity with clarity for mission operators.",
        ],
      },
      { type: "h3", text: "Principles That Guided Our Design" },
      { type: "h4", text: "Clarity and Precision" },
      { type: "p", text: "Operators need absolute confidence in every action." },
      {
        type: "ul",
        items: [
          "Clear labeling of commands prevents missteps.",
          "Color-coded states ensure quick recognition of system status.",
          "Critical actions are separated from routine tasks to avoid errors.",
        ],
      },
      { type: "h4", text: "Designing for Delay" },
      {
        type: "p",
        text: "Unlike real-time systems, satellite operations deal with lag.",
      },
      {
        type: "ul",
        items: [
          "Commands are queued with timestamps to handle delays.",
          "Progress indicators provide feedback on transmission and confirmation.",
          "Operators can preview the sequence of actions before execution.",
        ],
      },
      { type: "h4", text: "Error Prevention and Recovery" },
      { type: "p", text: "When dealing with deep space, failure is not an option." },
      {
        type: "ul",
        items: [
          "Confirmation dialogues reinforce safety on critical actions.",
          "Automated error-checking systems flag potential conflicts.",
          "Redundancy in UI design ensures operators always have a fallback view.",
        ],
      },
      { type: "h4", text: "Tools and Technology We Used" },
      {
        type: "ul",
        items: [
          "AI-assisted visualization helped model satellite telemetry data.",
          "Simulation tools allowed us to test scenarios before live deployment.",
          "Modular design systems ensured adaptability for future missions.",
        ],
      },
      { type: "h3", text: "Lessons Learned" },
      {
        type: "p",
        text: "Designing for deep space taught us that simplicity is power. The more intuitive the interface, the less room there is for error. By merging human-centered design with advanced technology, we built a UI that empowers operators to focus on mission success instead of interface complexity.",
      },
      { type: "h3", text: "Final Thought" },
      {
        type: "p",
        text: "Space may be infinite, but good design keeps complexity grounded. Building a satellite command UI required balancing human needs with the unforgiving realities of space. The result is a system that ensures precision, safety, and confidence in every command.",
      },
    ],
  },
  {
    id: "Ps_B3TZAS",
    title: "How We Build Adaptive Brand Systems with AI",
    slug: "how-we-build-adaptive-brand-systems-with-ai",
    thumbnail: "https://framerusercontent.com/images/BOHZzqi3UO6xUpG9tgWcqzOfU.jpg",
    category: "Design Futures",
    publishDate: "16 Mar 2025",
    content: [
      {
        type: "h4",
        text: "We approach branding as a living system rather than a fixed identity. With AI, brands can adapt in real time, responding to audiences, markets, and cultural shifts without losing their core essence.",
      },
      { type: "h3", text: "Why Adaptive Brand Systems Matter" },
      {
        type: "p",
        text: "Traditional branding relies on static assets like logos, colors, and typefaces. In today’s fast-moving world, static systems struggle to keep pace. Adaptive brand systems allow flexibility without sacrificing consistency, helping brands remain relevant and engaging.",
      },
      { type: "h3", text: "How AI Enables Adaptive Branding" },
      { type: "h5", text: "Dynamic Identity Elements" },
      { type: "p", text: "AI makes it possible for brand elements to evolve." },
      {
        type: "ul",
        items: [
          "Logos that adjust to context or platform.",
          "Color palettes that adapt to mood or audience preferences.",
          "Visual systems that scale across devices and experiences.",
        ],
      },
      { type: "h4", text: "Personalized Brand Experiences" },
      { type: "p", text: "With AI, branding can move beyond one-size-fits-all." },
      {
        type: "ul",
        items: [
          "Campaigns adjust messaging for different audiences.",
          "Content shifts tone based on region, culture, or demographic.",
          "Customers feel a personal connection with the brand.",
        ],
      },
      { type: "h4", text: "Consistency Across Scale" },
      {
        type: "p",
        text: "Adaptive systems must remain consistent, even when they evolve.",
      },
      {
        type: "ul",
        items: [
          "AI enforces brand guidelines automatically.",
          "Large teams can collaborate without diluting identity.",
          "Systems grow stronger as more data and feedback are integrated.",
        ],
      },
      { type: "h4", text: "Tools We Use to Build Adaptive Systems" },
      {
        type: "ul",
        items: [
          "Generative AI tools for design variations.",
          "Machine learning for audience insights and predictive branding.",
          "Automated asset libraries to maintain consistency across channels.",
        ],
      },
      { type: "h3", text: "The Future of Adaptive Brands" },
      {
        type: "p",
        text: "AI will push branding toward systems that feel alive. Instead of rigid rules, brands will function as ecosystems that adjust fluidly to context while holding onto their unique DNA. Adaptive branding is not about change for its own sake, but about evolving with purpose.",
      },
      { type: "h3", text: "Final Thought" },
      {
        type: "p",
        text: "By combining AI with strategic design, we create brand systems that are both flexible and enduring. Adaptive branding ensures businesses stay relevant today and prepared for whatever tomorrow brings.",
      },
    ],
  },
  {
    id: "Bp68sT8l8",
    title: "Framer vs Webflow: What We Use and Why",
    slug: "framer-vs-webflow-what-we-use-and-why",
    thumbnail: "https://framerusercontent.com/images/Gnwk8plRt9msVko7VBhBtXbyp4.png",
    category: "Creative Tech",
    publishDate: "04 Mar 2025",
    content: [
      {
        type: "h4",
        text: "At Kovra AI Solutions, we often get asked which platform we prefer for building modern websites: Framer or Webflow. Both are powerful tools, but they serve different purposes. Here’s how we look at them, and why we’ve chosen the one that fits our work best.",
      },
      { type: "h3", text: "Understanding the Two Platforms" },
      { type: "h3", text: "Webflow" },
      { type: "p", text: "Webflow is widely known for its flexibility and control." },
      {
        type: "ul",
        items: [
          "Provides pixel-perfect design customization.",
          "Built-in CMS for managing dynamic content.",
          "Strong for businesses that need scalable, content-driven websites.",
        ],
      },
      { type: "h3", text: "Framer" },
      {
        type: "p",
        text: "Framer focuses on speed and simplicity while offering creative freedom.",
      },
      {
        type: "ul",
        items: [
          "Lightning-fast site performance with clean code.",
          "Real-time collaboration, similar to design tools like Figma.",
          "Best suited for startups, portfolios, and brands needing quick, beautiful sites.",
        ],
      },
      { type: "h3", text: "Why We Prefer Framer" },
      {
        type: "p",
        text: "While Webflow is a powerful platform, Framer aligns more closely with how we work.",
      },
      {
        type: "ul",
        items: [
          "Rapid prototyping allows us to move from idea to launch quickly.",
          "Sites built on Framer are highly optimized for performance.",
          "The interface feels intuitive for designers, cutting down development time.",
        ],
      },
      { type: "h3", text: "When Webflow Still Wins" },
      {
        type: "p",
        text: "There are scenarios where Webflow is the better option.",
      },
      {
        type: "ul",
        items: [
          "Large-scale projects that require a robust CMS.",
          "Businesses with complex content structures.",
          "Teams needing fine-grained control over custom code.",
        ],
      },
      { type: "h3", text: "Our Approach" },
      {
        type: "p",
        text: "Instead of choosing one platform for everything, we select based on project needs. For fast, adaptive, design-driven sites, we use Framer. For content-heavy, structured websites, Webflow remains a strong alternative.",
      },
      { type: "h3", text: "Final Thought" },
      {
        type: "p",
        text: "Both Framer and Webflow are excellent tools. The key is not which one is better overall, but which one is better for your specific goals. For us, Framer has become the go-to platform because it delivers speed, performance, and creative flexibility.",
      },
    ],
  },
];

export const STUDIO_ACHIEVEMENTS = [
  { number: "17", suffix: "+", title: "Digital Products Shipped", offset: "center" as const },
  { number: "88", suffix: "X", title: "Faster Go-to-Market", offset: "bottom" as const },
  { number: "75", suffix: "%", title: "Client Retention", offset: "center" as const },
  { number: "8", suffix: "+", title: "Countries across 5 time zones", offset: "top" as const },
];

export const STUDIO_AWARDS = [
  {
    source: "Framer",
    num: "1",
    title: "Best Digital Experience",
    description: "Awarded for innovation and seamless UX in no-code product design.",
  },
  {
    source: "ProductHunt",
    num: "2",
    title: "Top AI-Powered Studio",
    description: "Recognized for blending AI workflows with creative precision.",
  },
  {
    source: "Awwwards",
    num: "3",
    title: "Creative Agency to Watch",
    description:
      "Highlighted as an emerging studio pushing the boundaries of interactive design.",
  },
  {
    source: "Figma",
    num: "4",
    title: "Design System Excellence",
    description: "Awarded for creating scalable, accessible, and modular design systems.",
  },
];

export const STUDIO_CLIENTS = [
  {
    logo: "https://framerusercontent.com/images/pUnyot0wz66DGcS1wjPNpOMg4.svg",
    year: "2025",
    row: 1,
  },
  {
    logo: "https://framerusercontent.com/images/8SPvzS7kXJjWXtIp4tZ5OpVWddA.svg",
    year: "2025",
    row: 1,
  },
  {
    logo: "https://framerusercontent.com/images/kp5QEha4qRQjbdrlFxrCEZHtRA.svg",
    year: "2024",
    row: 1,
  },
  {
    logo: "https://framerusercontent.com/images/v09mRwqotVbpVFwGddUPjjCXV6w.svg",
    year: "2024",
    row: 2,
  },
  {
    logo: "https://framerusercontent.com/images/vHjRL3q7bNah2GfFYCb9Im5hGs.svg",
    year: "2024",
    row: 2,
  },
  {
    logo: "https://framerusercontent.com/images/A4QhmjMwFqgFV3hNyNlWagCyJE.svg",
    year: "2024",
    row: 2,
  },
];

export const STUDIO_PHILOSOPHY = [
  {
    num: "//01",
    title: "Human × Machine",
    details:
      "We see AI as a creative partner — a collaborator that expands imagination, not limits it.",
  },
  {
    num: "//02",
    title: "Vibe Coding",
    details:
      "Design is more than function. It’s energy, emotion, and rhythm — translated into product form.",
  },
  {
    num: "//03",
    title: "Future-First Thinking",
    details:
      "We explore technologies that haven't fully arrived — and design as if they already have.",
  },
  {
    num: "//04",
    title: "Ethical Intelligence",
    details:
      "We respect the responsibility that comes with powerful tools. Every product is built with intent, care, and consciousness.",
  },
];

export const STUDIO_TEAM = [
  {
    name: "David Looper",
    role: "— Generative Design Lead",
    quote: "“Focuses on using AI to create design systems, assets, and concepts.”",
    image: "https://framerusercontent.com/images/kqKR6xZMDGYK0ldJyMbOhdtAtk.webp",
    thumbnail: "https://framerusercontent.com/images/a91WYQpYReRhcOYA3FEESq3i4.jpg",
  },
  {
    name: "Sarah Khan",
    role: "— Prompt Engineer",
    quote: "“Specializes in crafting prompts for AI models (like MidJourney, GPT, Sora).”",
    image: "https://framerusercontent.com/images/KMgPhPmcWCmIG1W9zxu3Pj8VFoI.webp",
    thumbnail: "https://framerusercontent.com/images/pozTWxNvxCNmDTDs2MQfvIAFpV4.jpg",
  },
  {
    name: "Kael Vora",
    role: "— AI Innovation Lead",
    quote:
      "“As AI Innovation Lead, Kael Vora drives the strategic integration of artificial intelligence across design workflows.”",
    image: "https://framerusercontent.com/images/Z4dJmeaYkVUGBUEzeUT4sfNMvrs.webp",
    thumbnail: "https://framerusercontent.com/images/VbIcQp9Fa4zAR3gMYdO5HTRUKME.webp",
  },
  {
    name: "Rhea Orin",
    role: "— Founder & Vibe Coding Architect",
    quote: "“Crafts design strategies by leveraging AI insights and tools.”",
    image: "https://framerusercontent.com/images/G9jOYzo6zWSC0N3aSi80dKyXv8.webp",
    thumbnail: "https://framerusercontent.com/images/rWUo29d9GUsbUwvoMxpW42GfhfY.webp",
  },
  {
    name: "Eon Mavrik",
    role: "— Creative Director, Human-AI Experience",
    quote: "“Designs smart, adaptive UI/UX powered by AI behavior.”",
    image: "https://framerusercontent.com/images/DujqTfc7RF256PlHOxUC9zVAUvM.webp",
    thumbnail: "https://framerusercontent.com/images/hpgnoqWPxYeXm1fPE02MzGc2f08.webp",
  },
];
