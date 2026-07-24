/**
 * Content for /career, transcribed verbatim from
 * `docs/research/pages/career.md`. Typographic quotes and apostrophes are the
 * original ones — do not "fix" them.
 *
 * The outline repeats most blocks (benefits and roles x3, testimonials x2)
 * because Framer ships one copy per breakpoint and duplicates a marquee track.
 * The de-duplicated content is what lives here.
 */

/** Small circular portrait in the hero's "+90" avatar stack. */
export interface CareerAvatar {
  src: string;
  alt: string;
}

/** A perk in the "Why you'll love working here" grid. */
export interface CareerBenefit {
  title: string;
  description: string;
  image: string;
  alt: string;
}

/** One open position inside a department group. */
export interface OpenRole {
  title: string;
  /** Rendered as the row's <h5>, matching the source outline. */
  location: string;
  /** "On site" | "Hybrid" | "Remote" on the live site. */
  type: string;
}

export interface RoleDepartment {
  name: string;
  roles: readonly OpenRole[];
}

/** A quote in the "Hear from the people building it every day" marquee. */
export interface TeamVoice {
  quote: string;
  name: string;
  role: string;
  image: string;
  alt: string;
}

/** A photograph in the "Team culture" gallery. Sizes are the asset's own. */
export interface CulturePhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface CareerFaqItem {
  question: string;
  answer: string;
}

/* ------------------------------------------------------------------ hero */

export const careerHero = {
  title: "Build the future of AI-powered work",
  lead: "Join a team building AI tools to automate workflows and scale businesses. We’re looking for curious builders to make an impact.",
  ctaLabel: "Join the team",
  /** The stack's overflow count, styled as the page's one accent badge. */
  overflowCount: "+90",
  mediaTitle: "Building, shipping, improving together",
  mediaLabel: "Inside Saaly",
  mediaPlayLabel: "Play video",
} as const;

export const careerHeroAvatars: readonly CareerAvatar[] = [
  {
    src: "/images/career/jq0OW2y7FRSAaeFjotX7C3G88vs.png",
    alt: "Smiling team member wearing glasses and a green sweater.",
  },
  {
    src: "/images/career/wQlJQCkYjRJgPVKYIohyYQh3dE.png",
    alt: "Team member in a cream blazer standing against a sunlit wall.",
  },
  {
    src: "/images/career/thulP084I895KpX7GNABOAncKlc.png",
    alt: "Team member wearing a hijab and a cream blazer.",
  },
];

export const careerHeroMedia = {
  src: "/images/career/uZSTzwRkbPO2X6nt2eHS8uqsw.png",
  alt: "Four colleagues laughing around a laptop and sticky notes in a bright meeting room.",
  width: 1402,
  height: 1122,
} as const;

/* -------------------------------------------------------------- benefits */

export const careerBenefitsHeader = {
  title: "Why you’ll love working here",
  lead: "Built for those who want to do their best work and make an impact.",
} as const;

export const careerBenefits: readonly CareerBenefit[] = [
  {
    image: "/images/career/LNeT2RV56BcRT2CU2o1iBIeh8.png",
    alt: "Line drawing of an isometric rocket.",
    title: "High-impact, rapid growth",
    description:
      "Play a key role in building products that impact real users and contribute to the company’s rapid growth.",
  },
  {
    image: "/images/career/USOUsj4eEqrCVy51IDHQtdsILLc.png",
    alt: "Line drawing of an isometric bar chart stepping upward.",
    title: "Endless growth opportunities",
    description:
      "Grow with access to ongoing resources, mentorship, and a culture that invests in your personal development.",
  },
  {
    image: "/images/career/WVJwllJAwwLr2h80tuBLx4w4w.png",
    alt: "Line drawing of three isometric cubes arranged together.",
    title: "Remote-first with flexibility",
    description:
      "Work from anywhere with schedules designed for productivity and focus, so you can work at your best.",
  },
  {
    image: "/images/career/HmiZrzplw129quoTN8n48sW6hlo.png",
    alt: "Line drawing of an isometric heart.",
    title: "A collaborative, performing team",
    description:
      "Join a team that thrives on transparency, ownership, and collaboration to drive success and achieve goals.",
  },
];

/* ----------------------------------------------------------- open roles */

export const openRolesHeader = {
  title: "Join us in building the future of AI SaaS",
  lead: "Explore our available positions and become part of a team shaping the future of work with AI.",
  applyLabel: "Apply",
} as const;

export const openRoleDepartments: readonly RoleDepartment[] = [
  {
    name: "Engineering",
    roles: [
      {
        title: "Senior frontend engineer",
        location: "London, United Kingdom",
        type: "On site",
      },
      {
        title: "Backend engineer",
        location: "Berlin, Germany",
        type: "Hybrid",
      },
      {
        title: "AI/ML engineer",
        location: "New York, United States",
        type: "Remote",
      },
    ],
  },
  {
    name: "Product",
    roles: [
      {
        title: "Product manager",
        location: "New York, United States",
        type: "Remote",
      },
      {
        title: "Product designer (UI/UX)",
        location: "Dubai, UAE",
        type: "On site",
      },
    ],
  },
  {
    name: "Growth",
    roles: [
      {
        title: "Growth marketer",
        location: "Berlin, Germany",
        type: "Hybrid",
      },
      {
        title: "Content strategist",
        location: "London, United Kingdom",
        type: "Remote",
      },
    ],
  },
];

/* --------------------------------------------------------- team voices */

export const teamVoicesHeader = {
  title: "Hear from the people building it every day",
  lead: "Get a glimpse into how our team collaborates and grows while building a modern AI-powered platform.",
} as const;

export const teamVoices: readonly TeamVoice[] = [
  {
    quote:
      "“We move fast, but there’s always clarity. I get to design meaningful experiences without complexity.”",
    name: "Ayesha Rahman",
    role: "Product Designer",
    image: "/images/career/thulP084I895KpX7GNABOAncKlc.png",
    alt: "Ayesha Rahman.",
  },
  {
    quote:
      "“The level of ownership here is unmatched. You’re not just building features you’re shaping product.”",
    name: "Daniel Kim",
    role: "Frontend Engineer",
    image: "/images/career/jq0OW2y7FRSAaeFjotX7C3G88vs.png",
    alt: "Daniel Kim.",
  },
  {
    quote:
      "“Every experiment matters. We test, learn, and scale quickly it’s the perfect place for growth work.”",
    name: "Lucas Andrade",
    role: "Growth Marketer",
    image: "/images/career/Lw0R04z7BTvqGITCIv20COz8DU.png",
    alt: "Lucas Andrade.",
  },
  {
    quote:
      "“The engineering culture is focused and thoughtful. We prioritize scalability and clean systems.”",
    name: "Ibrahim Hassan",
    role: "Backend Engineer",
    image: "/images/career/RRan56IxnQiGtbUi6C93aQMgJzI.png",
    alt: "Ibrahim Hassan.",
  },
  {
    quote:
      "“Collaboration here feels natural. Everyone is aligned on building something that actually helps.”",
    name: "Emily Carter",
    role: "Product Manager",
    image: "/images/career/8lcD8oyGE06ma6WzF51stcMmyt0.png",
    alt: "Emily Carter.",
  },
  {
    quote:
      "“Working on real AI problems with real impact makes this an exciting place to grow and innovate.”",
    name: "Arjun Patel",
    role: "AI Engineer",
    image: "/images/career/PBo663ovcz8vtiedmikjnb1I.png",
    alt: "Arjun Patel.",
  },
];

/* -------------------------------------------------------- team culture */

export const teamCultureHeader = {
  title: "The heart of our success: Team culture",
  lead: "Our team is fueled by creativity, trust, and a shared vision to build transformative solutions.",
} as const;

export const teamCulturePhotos: readonly CulturePhoto[] = [
  {
    src: "/images/career/rfrHpVawjo8o5FFt8HxQALYObpk.jpg",
    alt: "A group of colleagues crowding into a selfie, laughing.",
    width: 736,
    height: 491,
  },
  {
    src: "/images/career/Mgj1xzUTx25uFtBe4ZhXBj1kbo.png",
    alt: "The whole company gathered for a photo, waving at the camera.",
    width: 1402,
    height: 1122,
  },
  {
    src: "/images/career/Ok0Ap7bkdFWeXmAZBw23OduAFs.jpg",
    alt: "Colleagues seated in an open studio listening to a talk.",
    width: 901,
    height: 904,
  },
  {
    src: "/images/career/6JFDHwxEyBiWl0xxhPHOednJ1ck.png",
    alt: "Two colleagues reviewing work on a tablet at a café table.",
    width: 1200,
    height: 1200,
  },
];

/* ------------------------------------------------------------------ faq */

export const careerFaqHeader = {
  title: "Your questions about joining us, answered",
  lead: "Learn more our hiring process, roles, and what it’s like to work with us.",
} as const;

export const careerFaqs: readonly CareerFaqItem[] = [
  {
    question: "What is your hiring process like?",
    answer:
      "Our process is simple and transparent. It typically includes an initial screening, a role-specific conversation, and a final interview. We focus on skills, thinking, and how you collaborate.",
  },
  {
    question: "Do you offer remote or flexible work?",
    answer:
      "Yes. We’re a remote-first team with flexible working hours, designed to support deep work and global collaboration with us.",
  },
  {
    question: "Do I need SaaS or AI driven experience?",
    answer:
      "Not necessarily. We value problem-solving ability, curiosity, and adaptability. Experience in SaaS or AI is helpful but not required for our every role.",
  },
  {
    question: "Can I also apply for multiple roles?",
    answer:
      "Absolutely. If you feel you’re a strong fit for more than one role, you’re welcome to apply to multiple positions and explore all exciting available opportunities for you.",
  },
  {
    question: "What exactly happens after I apply?",
    answer:
      "Our team reviews every application carefully. If there’s a match, we’ll reach out with next steps. We aim to respond as quickly as possible.",
  },
];

/** Anchor the hero CTA scrolls to. */
export const OPEN_ROLES_ID = "open-roles";
