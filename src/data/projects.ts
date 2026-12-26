import { Project } from "@/types";

export const projects: Project[] = [
  {
    title: "Rental Property Management Platform",
    slug: "rental-property-management-platform",
    shortTitle: "Rental Property",
    repositoryUrl: "https://github.com/Yogeshkumar04/rentalProperty",
    workflow: ["Next.js", "NestJS", "MongoDB"],
    period: "Application Project",
    role: "Full-Stack Developer",
    organization: "Personal Project",
    summary:
      "Full-stack monorepo for property listings and bookings with admin, landlord, and client roles.",
    problem:
      "Property workflows require secure role-based access, ownership checks, and validated booking operations.",
    approach: [
      "Built a Next.js web app and NestJS REST API with MongoDB.",
      "Implemented server-side RBAC, ownership checks, salted password hashing, and HttpOnly sessions with expiry and logout revocation.",
      "Validated request DTOs with class-validator and provisioned MongoDB with Docker Compose.",
    ],
    stack: ["TypeScript", "NestJS", "Next.js", "MongoDB", "Docker"],
    outcomes: [
      "Integration-tested authentication and booking flows against an isolated test database.",
    ],
    featured: true,
  },
  {
    title: "NeuroVault — Secure Personal Knowledge Workspace",
    slug: "neurovault",
    shortTitle: "NeuroVault",
    repositoryUrl: "https://github.com/Yogeshkumar04/NeuroVault",
    demoUrl: "https://neuro-vault-psi.vercel.app",
    workflow: ["Next.js", "Services", "SQLite"],
    period: "Application Project",
    role: "Full-Stack Developer",
    organization: "Personal Project",
    summary:
      "Personal knowledge workspace with notes, tags, history, and full-text search.",
    problem:
      "Knowledge management needs reliable search, clear data ownership, and secure sessions.",
    approach: [
      "Designed a repository/service layer over normalized SQLite tables with migrations, indexes, and FTS5.",
      "Implemented scrypt password hashing, hashed opaque session tokens, per-record ownership checks, and Zod input validation.",
      "Added HTTP security headers and documented the architecture and API.",
    ],
    stack: ["Next.js", "TypeScript", "SQLite", "Zod", "Vitest"],
    outcomes: [
      "API, data-layer, security, and UI tests with 85% line coverage.",
    ],
    featured: true,
  },
  {
    title: "Raw Disk Image Analyzer",
    slug: "raw-disk-image-analyzer",
    shortTitle: "Raw Disk Image Analyzer",
    repositoryUrl: "https://github.com/Yogeshkumar04/FiftyPaper",
    workflow: ["Disk image", "MBR / GPT", "File system"],
    featured: true,
    period: "Systems Project",
    role: "Python Developer",
    organization: "Personal Project",
    summary:
      "Object-oriented Python package for inspecting raw disk images with a PyQt5 interface.",
    problem:
      "Disk image inspection needs reusable partition parsing and a practical desktop interface.",
    approach: [
      "Parsed MBR/GPT partition tables.",
      "Implemented filesystem detection and a PyQt5 GUI.",
    ],
    stack: ["Python", "PyQt5", "Dataclasses", "MBR/GPT"],
    outcomes: ["Modular raw-image inspection workflow."],
  },
  {
    title: "Forensic Disk Imaging and NTFS File System Analysis",
    slug: "forensic-disk-imaging-ntfs-analysis",
    period: "Oct 2025–Present",
    role: "Software Developer (Senior Research Fellow)",
    organization: "NIT Raipur",
    summary:
      "Research and development of a forensic-grade acquisition and analysis tool for Windows-based storage devices.",
    problem:
      "Digital investigations require sound disk acquisition, integrity validation, and deep file-system analysis for recovery and post-incident examination.",
    approach: [
      "Implemented bit-stream acquisition for physical and logical drives.",
      "Integrated MD5, SHA-1, and SHA-256 hashing for integrity verification.",
      "Parsed NTFS structures including Boot Sector, $MFT, $Bitmap, runlists, and timestamps.",
      "Added deleted artifact recovery and metadata reconstruction.",
      "Maintained chain-of-custody logging and validation workflows.",
      "Built MBR/GPT parsers and structural filesystem classification using 37 features.",
    ],
    stack: [
      "Python",
      "PyQt",
      "NTFS",
      "MBR/GPT",
      "scikit-learn",
      "Hashing",
      "Disk Imaging",
    ],
    outcomes: [
      "Supported forensic soundness and repeatability.",
      "Enabled storage-level post-incident analysis and artifact recovery.",
      "Filesystem classifier achieved 97.14% accuracy on 280 images and 96.88% leave-one-device-out accuracy across 5 USB devices.",
    ],
    featured: false,
  },
  {
    title: "Secure and Auditable IoT Payment System",
    slug: "secure-auditable-iot-payment-system",
    period: "Oct 2023–Oct 2025",
    role: "Project Assistant / Project Engineer",
    organization: "IIT Bhilai Innovation and Technology Foundation",
    summary:
      "Designed a secure IoT-enabled framework for transparent wage payment and work monitoring.",
    problem:
      "Rural welfare systems need transparent, secure, and auditable transaction infrastructure under low-connectivity constraints.",
    approach: [
      "Implemented two-factor authentication with NFC smart cards and facial recognition.",
      "Built LoRaWAN communication with ACK-based chunked transmission.",
      "Developed RESTful APIs for secure processing, logs, and audit trails.",
    ],
    stack: ["Python", "Flask", "OpenCV", "LoRaWAN", "NFC"],
    outcomes: [
      "Paper presented at ICSCA-2025.",
      "Received Best Paper Award at ICSCA 2025.",
    ],
    featured: false,
  },
  {
    title: "Solar-Powered IoT Payment Solution",
    slug: "solar-powered-iot-payment-solution",
    period: "Oct 2023–Oct 2025",
    role: "IoT Research Project",
    organization: "IIT Bhilai",
    summary:
      "Developed solar-powered IoT devices for reliable digital payments in off-grid environments.",
    problem:
      "Remote regions require resilient, low-power digital payment systems with synchronized record keeping.",
    approach: [
      "Designed low-power field-deployable IoT devices.",
      "Integrated MongoDB and Firebase for synchronized transaction storage.",
      "Focused on reliability and resilience under constrained operating conditions.",
    ],
    stack: ["IoT", "MongoDB", "Firebase", "Embedded Systems"],
    outcomes: [
      "Improved reliability in low-resource settings.",
      "Strengthened fault-tolerant transaction workflows.",
    ],
    featured: false,
  },
  {
    title: "Pokemon Explorer App",
    slug: "pokemon-explorer-app",
    period: "Application Project",
    role: "Android Developer",
    organization: "Personal Project",
    summary:
      "Offline-capable Android data explorer built with modern architecture patterns.",
    problem:
      "Create a responsive and structured mobile data browsing experience.",
    approach: [
      "Integrated PokeAPI.",
      "Built with Kotlin and Jetpack Compose.",
      "Added modern Android architecture components.",
    ],
    stack: ["Kotlin", "Jetpack Compose", "Android"],
    outcomes: ["Demonstrated modern Android app architecture."],
  },
  {
    title: "Secure Note Application",
    slug: "secure-note-application",
    period: "Application Project",
    role: "Android Developer",
    organization: "Personal Project",
    summary: "Secure synchronized note-taking app with real-time data support.",
    problem:
      "Users need synchronized note access with a secure and smooth experience.",
    approach: [
      "Integrated Firebase.",
      "Built for real-time synchronization.",
      "Supported usage at 500+ user scale.",
    ],
    stack: ["Android", "Firebase"],
    outcomes: ["Supported real-time secure note workflows."],
  },
  {
    title: "Thermal Printer Desktop Application",
    slug: "thermal-printer-desktop-application",
    period: "Desktop Project",
    role: "Desktop Developer",
    organization: "Personal Project",
    summary:
      "Desktop application for receipt generation and thermal printer workflows.",
    problem:
      "Businesses need reliable local printing support for ESC/POS-based printers.",
    approach: [
      "Built receipt-generation workflows.",
      "Added ESC/POS support.",
      "Developed JavaFX desktop interface.",
    ],
    stack: ["JavaFX", "Java", "ESC/POS"],
    outcomes: ["Delivered practical desktop printing workflow support."],
  },
];
