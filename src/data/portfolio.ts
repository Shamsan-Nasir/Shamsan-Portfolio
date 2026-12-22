export const profile = {
  name: "Shamsan Nasir",
  initials: "SN",
  designation: "Full-Stack Developer",
  location: "Dhaka, Bangladesh",
  phone: "+8801822067742",
  timezone: "Asia/Dhaka · UTC+06:00",
  email: "shamsannsr@gmail.com",
  github: "https://github.com/Shamsan-Nasir",
  linkedin: "https://www.linkedin.com/in/shamsan-nasir-3b1613402/",
  portrait: "/images/shamsan-portrait.webp",
  intro:
    "I build practical web applications, explore the engineering behind them, and enjoy turning complex problems into clear, usable experiences.",
};

export const navItems = ["projects","about","approach","skills","experience","lab","journal","video","contact"].map(id=>({id,href:`#${id}`,label:({projects:"Work",about:"About",approach:"Approach",skills:"Skills",experience:"Career",lab:"Lab",journal:"Journal",video:"Video",contact:"Contact"} as Record<string,string>)[id]}));

export type Project = {
  slug: string;
  number: string;
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  stack: string[];
  highlights: string[];
  challenges: string[];
  improvements: string[];
  liveUrl: string;
  githubUrl: string;
  visual: "rentsnap" | "eventhive" | "eco";
  status: string;
};

export const projects: Project[] = [
  {
    slug: "rentsnap",
    number: "01",
    name: "RentSnap",
    category: "Full-stack rental management platform",
    shortDescription:
      "A multi-tenant rental management platform for coordinating inventory, customers, bookings, payments and returns.",
    description:
      "RentSnap brings the operational pieces of a rental business into one workspace. The project explores the engineering behind reliable booking workflows, tenant-aware data access, inventory availability and deployment. The repository describes it as a deployed MVP and an ongoing learning project.",
    stack: ["Next.js", "React", "JavaScript", "Tailwind CSS", "Python", "Django REST Framework", "PostgreSQL", "Docker", "Nginx", "GitHub Actions"],
    highlights: [
      "Multi-tenant application structure and tenant-aware data access.",
      "Rental booking and availability workflows.",
      "Inventory and partial return workflows.",
      "Containerized deployment with supporting infrastructure.",
    ],
    challenges: [
      "Designing reservation workflows that account for overlapping rental periods.",
      "Keeping inventory availability consistent when equipment is booked or not yet returned.",
      "Thinking through tenant isolation so one organization's data is not exposed to another.",
      "Making deployment repeatable with containers and an automated delivery workflow.",
    ],
    improvements: [
      "Expand automated tests around concurrent booking and tenant isolation.",
      "Add observability, structured logging and clearer operational dashboards.",
      "Continue hardening security, backups and recovery procedures.",
    ],
    liveUrl: "https://rentsnap.getlogicgate.com",
    githubUrl: "https://github.com/Shamsan-Nasir/RentSnap",
    visual: "rentsnap",
    status: "Deployed MVP / ongoing project",
  },
  {
    slug: "eventhive",
    number: "02",
    name: "EventHive",
    category: "Event management REST API",
    shortDescription:
      "A typed REST API for event management and ticket reservations, built around authentication, validation and booking workflows.",
    description:
      "EventHive is a backend-focused learning project that models users, events and ticket bookings. It uses TypeScript and PostgreSQL with raw SQL, providing a practical way to work through relational data, API boundaries and business rules.",
    stack: ["Node.js", "Express 5", "TypeScript", "PostgreSQL", "JWT", "bcrypt", "Zod", "Raw SQL"],
    highlights: [
      "Role-aware API structure and JWT authentication.",
      "Request validation with Zod and strict TypeScript settings.",
      "Relational booking data and SQL-based reporting.",
      "Booking, availability and cancellation workflows.",
    ],
    challenges: [
      "Representing event, user and booking relationships cleanly in a relational database.",
      "Validating booking operations against remaining ticket availability.",
      "Keeping cancellation and seat-count updates consistent.",
      "Making API responses predictable and maintainable with typed boundaries.",
    ],
    improvements: [
      "Add automated integration tests for booking and cancellation edge cases.",
      "Use database transactions for all operations that update related booking and availability records.",
      "Add pagination, rate limiting, API documentation and richer observability.",
    ],
    liveUrl: "https://next-level-assignment-2-eventhive.onrender.com",
    githubUrl: "https://github.com/Shamsan-Nasir/EventHive-Learning-Project-",
    visual: "eventhive",
    status: "Learning project / API demo",
  },
  {
    slug: "eco-compass",
    number: "03",
    name: "Eco Compass",
    category: "Eco-adventure discovery application",
    shortDescription:
      "A responsive discovery experience for nature-based adventures, with authentication and individual adventure details.",
    description:
      "Eco Compass explores an approachable discovery experience for eco-adventures. It uses a React frontend, Firebase Authentication and a local JSON dataset for adventure content. The project is a frontend learning application rather than a full booking backend.",
    stack: ["React", "JavaScript", "Vite", "Tailwind CSS", "DaisyUI", "Firebase Authentication", "React Router"],
    highlights: [
      "Responsive adventure discovery interface.",
      "Firebase authentication and protected navigation.",
      "Dynamic adventure detail pages.",
      "Component-based UI using React and utility styling.",
    ],
    challenges: [
      "Managing authentication state across routes and protected screens.",
      "Keeping adventure detail views consistent with the source dataset.",
      "Designing layouts that remain useful across mobile and desktop sizes.",
    ],
    improvements: [
      "Connect a dedicated backend and persistent adventure database.",
      "Add saved adventures, search filters and user reviews.",
      "Introduce an actual booking flow if the product direction requires it.",
    ],
    liveUrl: "https://ecocompass-197d6.web.app/",
    githubUrl: "https://github.com/Shamsan-Nasir/Eco-Compass",
    visual: "eco",
    status: "Frontend learning project",
  },
];

export type JournalPost = {
  slug: string;
  number: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  body: { heading: string; paragraphs: string[] }[];
};

export const journalPosts: JournalPost[] = [
{slug:"when-booking-availability-becomes-a-database-problem",number:"01",category:"Backend engineering",title:"The thirty chairs that changed the booking problem",excerpt:"A concrete rental scenario reveals why a simple availability check is not enough.",readTime:"3 min read",body:[
{heading:"A deceptively simple request",paragraphs:["Consider the rental workflow in the RentSnap product specification. A shop owns 100 chairs. One customer reserves 80 for Friday, and another asks for 30 on the same day. Both requests look ordinary in isolation, but together they exceed the shop’s inventory.","The useful question is not whether a product exists in stock. It is whether enough units remain available for the requested dates."]},
{heading:"When two requests arrive together",paragraphs:["Checking availability before saving is necessary, but two concurrent requests could both read the same available quantity. The specification addresses this by locking the relevant product rows and checking availability again inside a PostgreSQL transaction.","Returns add another dimension. A rental can remain financially unsettled even after all items have come back. Physical availability and payment status therefore need separate rules."]},
{heading:"The lesson",paragraphs:["A clear interface helps people make bookings, but the backend must protect the rules even when requests arrive in unexpected orders. This case is a useful reminder to model business invariants before polishing a screen."]}]},
{slug:"moving-beyond-it-works-on-my-machine",number:"02",category:"Developer tooling",title:"A small icon, a surprisingly useful lesson",excerpt:"An actual portfolio development issue illustrates why dependency compatibility matters.",readTime:"3 min read",body:[
{heading:"The problem behind a familiar logo",paragraphs:["During development of this portfolio, GitHub and LinkedIn icon imports caused problems. The design brief records that the expected exports were not always available in the installed icon package.","A missing icon sounds like a small visual issue, but an invalid named import can prevent an entire application from compiling."]},
{heading:"Separate interface icons from brand assets",paragraphs:["Lucide is useful for general interface symbols. Brand icons are a different requirement, and React Icons provides several collections with different export names. The practical approach is to inspect the installed package rather than assume that a name from an example exists.","Pinning dependency versions and checking a production build make this kind of issue easier to reproduce. A carefully implemented SVG is also an option when a brand export is unavailable."]},
{heading:"What the incident teaches",paragraphs:["Small integration problems are a reminder that a polished interface depends on reliable foundations. A working import, a predictable dependency tree and a reproducible build matter just as much as the final visual detail."]}]}];

export const technologyGroups = [
  {
    id: "frontend",
    label: "Frontend",
    description: "Building responsive interfaces and clear user experiences.",
    technologies: [
      { name: "React", note: "Component-driven UI", projects: ["Eco Compass", "RentSnap"] },
      { name: "Next.js", note: "App routing and full-stack React", projects: ["RentSnap"] },
      { name: "TypeScript", note: "Typed application code", projects: ["EventHive"] },
      { name: "Tailwind CSS", note: "Utility-first styling", projects: ["RentSnap", "Eco Compass"] },
      { name: "JavaScript", note: "Application logic", projects: ["RentSnap", "Eco Compass"] },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    description: "Designing APIs, business rules and authentication flows.",
    technologies: [
      { name: "Node.js", note: "JavaScript runtime", projects: ["EventHive"] },
      { name: "Express", note: "REST API structure", projects: ["EventHive"] },
      { name: "Django REST", note: "Python API development", projects: ["RentSnap"] },
      { name: "JWT", note: "Token-based authentication", projects: ["EventHive", "RentSnap"] },
      { name: "Zod", note: "Request validation", projects: ["EventHive"] },
    ],
  },
  {
    id: "data",
    label: "Data & delivery",
    description: "Working with persistent data and repeatable deployment workflows.",
    technologies: [
      { name: "PostgreSQL", note: "Relational data and SQL", projects: ["RentSnap", "EventHive"] },
      { name: "MongoDB", note: "Document database experience", projects: ["Internship stack"] },
      { name: "Firebase", note: "Authentication and hosting", projects: ["Eco Compass"] },
      { name: "Docker", note: "Containerized environments", projects: ["RentSnap"] },
      { name: "GitHub Actions", note: "Automation and CI/CD", projects: ["RentSnap"] },
    ],
  },
];
