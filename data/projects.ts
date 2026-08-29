import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: "ennytext",
    name: "EnnyText",
    description:
      "Originally built to help me learn Mandarin to communicate with my friend's parents, EnnyText has grown into a project that will help both high school students learn world language and help US immigrants learn English in a more intuitive and linguistically centered way. Using everything I've learned from CFA (and more through self-directed learning), my web app uses Gemini Flash 2.0 to break down Mandarin text into learner-friendly translations, with future plans for integration into Cleveland High School's Chinese curriculum and the King County Library System's ESL programs. This project is currently in progress, with many core features already shipped.",

    year: 2025,
    dateLabel: "2025/present/",
    order: 1,

    categoryIds: [
      "ml-ai",
      "web-development",
    ],

    technologyIds: [
      "node",
      "nlp",
      "gemini-flash-api",
      "html",
      "css",
      "javascript",
    ],
  },

  {
    id: "xbot-robotics-season-portfolio",
    name: "XBOT Robotics Season Portfolio",
    description:
      "In this project, I displayed my robotics team's work through a mobile-first website, compiling our most notable projects. I composed over 50 pages of technical documents and diagrams about our team's projects, focusing on the projects developed by the computer vision sub-team I lead. I broke down our advanced computer vision, advanced physics and mathematics, and machine learning projects at the business and technical level, presented this information to judges along with the website, and won the team the Innovation and Control Award through my presentations.",

    year: 2025,
    dateLabel: "2025/apr/",
    order: 2,

    categoryIds: [
      "web-development",
    ],

    technologyIds: [
      "html",
      "css",
      "javascript",
    ],

    resources: [
      {
        label: "GitHub",
        url: "https://github.com/jacobArquiza/XBOT-project-showcase",
      },
      {
        label: "Demo",
        url: "https://jacobarquiza.github.io/XBOT-project-showcase/",
      },
    ],

    media: [
      {
        type: "image",
        url: "/images/xbot-robotics-season-portfolio.png",
        alt: "XBOT Robotics Season Portfolio",
      },
    ],
  },

  {
    id: "auto-image-labeler-and-classifier-webapp-ui",
    name: "Auto Image Labeler and Classifier WebApp UI",
    description:
      "I managed and oversaw the development of our image classification improvement system, owning the human-model interface design portion. This system continuously refined our image detection and classification model, which was trained on FRC 2025 robots and game pieces, streamlining the manual image labeling process for the team. I owned the human-model interface portion of the design. Our model, trained on over 170,000 images, had each one vetted for quality by the Auto Image Labeler.",

    year: 2025,
    dateLabel: "2025/jan/",
    order: 3,

    categoryIds: [
      "robotics-cv",
      "ml-ai",
      "web-development",
    ],

    technologyIds: [
      "python",
      "roboflow",
      "yolov8",
      "figma",
    ],

    media: [
      {
        type: "image",
        url: "/images/auto-labeler.jpeg",
        alt: "Auto Image Labeler and Classifier WebApp UI",
      },
    ],
  },

  {
    id: "mandarin-stroke-order-generator",
    name: "Mandarin Stroke Order Generator",
    description:
      "This website helped students quickly search for Mandarin Chinese characters and stroke orders through typing them. Writing in Mandarin Chinese is notoriously difficult to master because of the vast amount of unique characters; when studying for exams, my classmates and I often had to search through textbooks, packets, and Google Searches to find out or remember how to write them. This project allowed us to streamline our studying, needing only to type the character into the site and see a visual brushstroke breakdown. This project was endorsed by my teacher and used by many Chinese students across all course levels at the institution.",

    year: 2024,
    dateLabel: "2024/dec/",
    order: 4,

    categoryIds: [
      "web-development",
    ],

    technologyIds: [
      "html",
      "css",
      "javascript",
    ],

    resources: [
      {
        label: "GitHub",
        url: "https://github.com/jacobArquiza/ZHCharacterToStroke",
      },
      {
        label: "Demo",
        url: "https://jacobarquiza.github.io/ZHCharacterToStroke/",
      },
    ],

    media: [
      {
        type: "image",
        url: "/images/mandarin-stroke-rder-generator.png",
        alt: "Mandarin Stroke Order Generator",
      },
    ],
  },

  {
    id: "seattle-homelessness-project",
    name: "Seattle Homelessness Project",
    description:
      "I developed this site to provide critical information about food, shelter, education, and more to the unhoused, organizing the information based on the feasibility of accessing each resource. I focused on factors such as location, site offerings, and operating hours - factors that make or break options for those with limited access to travel.",

    year: 2024,
    dateLabel: "2024/dec/",
    order: 5,

    categoryIds: [
      "web-development",
    ],

    technologyIds: [
      "html",
      "css",
      "javascript",
      "figma",
    ],

    media: [
      {
        type: "image",
        url: "/images/seattle-homelessness-project.png",
        alt: "Seattle Homelessness Project",
      },
    ],
  },

  {
    id: "interlink-data-transportation-system",
    name: "Interlink Data Transportation System",
    description:
      "I developed the Interlink System to support video duplication from multiple cameras and their transportation to different machines on board an FRC competition robot using C and GStreamer. This system allowed our robot to process the same video feed differently on machines optimized to process them; this included object detection on some machines and mapping/match logging on others.",

    year: 2024,
    dateLabel: "2024/mar/",
    order: 6,

    categoryIds: [
      "robotics-cv",
    ],

    technologyIds: [
      "c",
      "python",
      "gstreamer",
    ],
  },

  {
    id: "silvers-cafe",
    name: "Silver's Cafe",
    description:
      "I developed this game modeling a Brazilian cafe. I made a custom cafe floorplan, along with custom sprites and assets via pixel art in MediBang. I used Unity as the game engine and C# to handle its logic, and hosted the demo online.",

    year: 2024,
    dateLabel: "2024/jun/",
    order: 7,

    categoryIds: [
      "game-development",
    ],

    technologyIds: [
      "csharp",
      "unity",
      "medibang-paint",
    ],

    resources: [
      {
        label: "Demo",
        url: "https://jacobadev.itch.io/silvers-cafe",
      },
    ],

    media: [
      {
        type: "image",
        url: "/images/silvers-cafe-01.png",
        alt: "Silver's Cafe",
      },
      {
        type: "image",
        url: "/images/silvers-cafe-02.png",
        alt: "Silver's Cafe",
      },
      {
        type: "image",
        url: "/images/silvers-cafe-03.png",
        alt: "Silver's Cafe",
      },
    ],
  },

  {
    id: "recycle",
    name: "Re:Cycle",
    description:
      "This project was a submission for the University of Washington WINFO design hackathon. My team and I designed and presented an app made with the purpose of helping the community through promoting healthy recycling habits. Alongside our app design and presentation, we also conducted an intercollegiate study and composed technical documentation. I owned the app design and technical documentation portions. This project won us the best presentation award and an honorable mention placement.",

    year: 2024,
    dateLabel: "2024/oct/",
    order: 8,

    categoryIds: [
      "ui-ux",
    ],

    technologyIds: [
      "figma",
      "g-suite",
    ],

    resources: [
      {
        label: "Presentation",
        url: "https://docs.google.com/presentation/d/1wGejUl7OK5_0M0MZiPXpv3XnwDMoiQ4uTYBekOaPqho/edit?usp=sharing",
      },
    ],

    media: [
      {
        type: "image",
        url: "/images/recycle-presentation.png",
        alt: "Re:Cycle presentation",
      },
      {
        type: "image",
        url: "/images/recycle-figma.jpeg",
        alt: "Re:Cycle Figma design",
      },
      {
        type: "image",
        url: "/images/recycle-study.jpeg",
        alt: "Re:Cycle user study",
      },
    ],
  },
];