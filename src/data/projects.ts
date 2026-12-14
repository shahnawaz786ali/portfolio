import { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "learning-management-system",
    title: "Learning Management System",
    shortDescription:
      "A scalable LMS for managing students, teachers, schools, curriculum, lessons, and assessments.",
    description:
      "A scalable Learning Management System designed for managing students, teachers, schools, curriculum, lessons, assessments, and learning workflows end to end.",
    status: "private",
    technologies: [
      "Python",
      "Django",
      "Django REST Framework",
      "PostgreSQL",
      "React",
      "Next.js",
      "Redis",
      "Celery",
      "DigitalOcean",
      "Nginx",
      "Gunicorn",
    ],
    problem:
      "Schools and training organizations needed a single platform to manage students, teachers, curriculum, and assessments — replacing fragmented spreadsheets and disconnected tools with one system that could scale across multiple institutions.",
    solution:
      "Designed and built a multi-tenant-ready LMS with a Django REST Framework backend and a React/Next.js frontend. The system handles role-based access for administrators, teachers, and students, with structured curriculum and assessment data modeled in PostgreSQL and background workflows handled asynchronously via Celery and Redis.",
    role:
      "Full-stack developer and architect — responsible for system design, database schema, REST API development, frontend implementation, and production deployment.",
    features: [
      {
        title: "Role-Based Authentication",
        description: "Separate access levels and permissions for administrators, teachers, and students.",
      },
      {
        title: "Student & Teacher Dashboards",
        description: "Dedicated dashboards surfacing relevant coursework, progress, and activity for each role.",
      },
      {
        title: "School & Curriculum Management",
        description: "Structured management of schools, curriculum, subjects, and lesson sequencing.",
      },
      {
        title: "Quiz & Assessment System",
        description: "Configurable quizzes and assessments with automated scoring workflows.",
      },
      {
        title: "REST API Layer",
        description: "A documented REST API powering the frontend and enabling future integrations.",
      },
    ],
    architecture:
      "Django REST Framework exposes a versioned REST API backed by PostgreSQL. Celery workers, coordinated through Redis, handle background tasks such as notifications and report generation. The React/Next.js frontend consumes the API over authenticated requests. The stack is deployed on DigitalOcean behind Nginx with Gunicorn serving the Django application.",
    challenges: [
      {
        title: "Modeling flexible curriculum structures",
        description:
          "Curriculum, lessons, and assessments needed to support varying structures across schools without over-complicating the data model — solved with a normalized, extensible schema.",
      },
      {
        title: "Role-based access at scale",
        description:
          "Implementing fine-grained permissions across administrator, teacher, and student roles required a consistent authorization layer applied across every API endpoint.",
      },
    ],
    outcome:
      "Delivered a production LMS covering the full lifecycle from student enrollment to assessment, deployed and maintained in a live production environment.",
    // TODO: replace placeholder results with real, measured numbers.
    results: [
      { value: "3", label: "user roles: admin, teacher, student" },
      { value: "Live", label: "deployed & maintained in production" },
      { value: "", label: "Schools or students on the platform", placeholder: true },
    ],
    coverImage: "/Image/lms.png",
    screenshots: [
      { caption: "Admin dashboard — schools, students, and homework overview", src: "/Image/lms.png" },
      { caption: "Training dashboard — courses, engagement, and progress", src: "/Image/lms1.png" },
    ],
    featured: true,
  },
  {
    slug: "hrms-platform",
    title: "HRMS Platform",
    shortDescription:
      "A centralized HR platform for employee management, attendance, leave, and organizational workflows.",
    description:
      "A centralized Human Resource Management System designed to manage employees, organizational roles, workflows, attendance, and business operations.",
    status: "private",
    technologies: [
      "Django",
      "Django REST Framework",
      "PostgreSQL",
      "Redis",
      "Celery",
      "React",
      "Next.js",
      "Docker",
    ],
    problem:
      "Growing organizations needed a centralized system to manage employee records, attendance, leave, and reporting — with different access levels for HR staff, managers, and administrators.",
    solution:
      "Built a role-based HRMS with dedicated dashboards for administrators, HR staff, and managers. Attendance and leave workflows run through background task processing, and reporting is generated from a structured PostgreSQL schema designed around organizational hierarchy.",
    role:
      "Full-stack developer — designed the database schema, built the Django REST API, implemented role-based permissions, developed the frontend, and containerized the application with Docker.",
    features: [
      {
        title: "Employee Management",
        description: "Centralized records for employee profiles, roles, and organizational structure.",
      },
      {
        title: "Admin, HR & Manager Dashboards",
        description: "Purpose-built dashboards tailored to each role's responsibilities.",
      },
      {
        title: "Attendance & Leave Management",
        description: "Structured workflows for tracking attendance and processing leave requests.",
      },
      {
        title: "Role-Based Permissions",
        description: "Granular access control enforced consistently across the API and UI.",
      },
      {
        title: "Reporting",
        description: "Operational reports generated from structured attendance and employee data.",
      },
      {
        title: "Background Task Processing",
        description: "Asynchronous processing for notifications and scheduled operations via Celery.",
      },
    ],
    architecture:
      "A Django REST Framework backend exposes API endpoints consumed by a React/Next.js frontend. PostgreSQL stores employee, attendance, and organizational data. Celery and Redis handle background jobs such as leave notifications. The application is containerized with Docker for consistent deployment across environments.",
    challenges: [
      {
        title: "Organizational hierarchy modeling",
        description:
          "Representing reporting lines and manager relationships in a way that stayed queryable and performant required careful schema design.",
      },
      {
        title: "Consistent role-based access",
        description:
          "HR, manager, and admin roles each needed distinct visibility into employee data — enforced through a shared permission layer rather than duplicated logic per view.",
      },
    ],
    outcome:
      "Delivered a working HRMS handling employee management, attendance, and leave workflows for internal business operations.",
    // TODO: replace placeholder results with real, measured numbers.
    results: [
      { value: "3", label: "role dashboards: admin, HR, manager" },
      { value: "", label: "Employees managed", placeholder: true },
      { value: "", label: "HR admin hours saved per month", placeholder: true },
    ],
    coverImage: "/Image/hrms.png",
    screenshots: [
      { caption: "Manager home — approvals inbox and team overview", src: "/Image/hrms.png" },
    ],
    featured: true,
  },
  {
    slug: "enterprise-license-management-system",
    title: "Enterprise License Management System",
    shortDescription:
      "A centralized system for tracking enterprise software licenses, usage, and allocation across branches.",
    description:
      "A centralized software license management system designed to track enterprise software licenses, employee usage, branches, shifts, and license allocation.",
    status: "private",
    technologies: [
      "Python",
      "Django",
      "Django REST Framework",
      "PostgreSQL",
      "React",
      "Next.js",
    ],
    problem:
      "Enterprises using multiple paid software licenses across branches and shifts had no centralized way to track allocation, usage, and expiry — leading to inefficient license utilization and manual tracking overhead.",
    solution:
      "Built a centralized license management system that tracks license allocation per employee, branch, and shift, with usage history and expiry tracking to give administrators visibility into license utilization across the organization.",
    role:
      "Full-stack developer — designed the data model for licenses, branches, and shifts, built the REST API, and implemented the admin dashboard.",
    features: [
      { title: "License Management", description: "Centralized tracking of software licenses across the organization." },
      { title: "Employee Usage Tracking", description: "Per-employee visibility into license usage and history." },
      { title: "Branch & Shift Management", description: "License allocation modeled around branches and work shifts." },
      { title: "License Allocation", description: "Structured assignment of available licenses to employees." },
      { title: "Expiry Tracking", description: "Visibility into upcoming license expirations to avoid service interruption." },
      { title: "Admin Dashboard", description: "A central view for administrators to manage licenses across branches." },
    ],
    architecture:
      "A Django REST Framework API backed by PostgreSQL models licenses, branches, shifts, and allocation records. The React/Next.js frontend provides the administrative interface for managing and auditing license usage.",
    challenges: [
      {
        title: "Modeling allocation across branches and shifts",
        description:
          "Licenses needed to be tracked per branch and shift without duplicating allocation logic — solved with a relational model tying licenses to allocation records rather than directly to employees.",
      },
      {
        title: "Expiry and usage visibility",
        description:
          "Surfacing upcoming expirations and usage history required efficient queries over allocation history as the dataset grew.",
      },
    ],
    outcome:
      "Delivered a system giving administrators centralized visibility into license allocation, usage, and expiry across branches — solving a real operational tracking problem.",
    // TODO: replace placeholder results with real, measured numbers.
    results: [
      { value: "1", label: "dashboard for every branch & shift" },
      { value: "", label: "Licenses tracked", placeholder: true },
      { value: "", label: "License spend saved per year", placeholder: true },
    ],
    screenshots: [{ caption: "License allocation dashboard" }],
    featured: false,
  },
  {
    slug: "community-platform",
    title: "Community Platform",
    shortDescription:
      "A social and community platform with profiles, feeds, events, and student project showcases.",
    description:
      "A community and social platform bringing together user profiles, community feeds, student projects, events, and announcements in one place.",
    status: "in-development",
    technologies: ["Django", "Django REST Framework", "PostgreSQL", "React", "Next.js", "Redis"],
    problem:
      "Communities and learning groups often lack a dedicated space to share updates, showcase projects, and stay informed about events — relying instead on scattered social media groups.",
    solution:
      "Building a purpose-built community platform combining social feed features with structured spaces for project showcases, events, and announcements.",
    role: "Full-stack developer — architecture, backend, and frontend implementation (in progress).",
    features: [
      { title: "User Profiles", description: "Personal profiles for community members." },
      { title: "Community Feed", description: "Posts, likes, and comments across the community." },
      { title: "Student Projects", description: "A dedicated space for showcasing student and member projects." },
      { title: "Events & Announcements", description: "Structured event listings and community announcements." },
      { title: "Marketplace", description: "A planned space for community members to exchange resources." },
      { title: "Notifications", description: "Real-time updates for community activity." },
    ],
    architecture:
      "A Django REST Framework backend with PostgreSQL, designed for social-graph-style relationships between users, posts, and projects. Notifications and feed updates are planned to use Redis-backed background processing.",
    challenges: [
      {
        title: "Designing a scalable feed model",
        description:
          "Balancing a performant activity feed with flexible content types (posts, projects, events) is an active design consideration.",
      },
    ],
    outcome:
      "Currently in active development — a detailed case study will be published as the platform nears completion.",
    results: [],
    coverImage: "/Image/community-app.png",
    screenshots: [
      { caption: "Community feed and student project showcase", src: "/Image/community-app.png" },
    ],
    featured: true,
  },
  {
    slug: "block-based-robotics-coding-platform",
    title: "Block-Based Robotics Coding Platform",
    shortDescription:
      "A browser-based creative coding studio — block coding, Python, Arduino, IoT, circuits, 3D design, and more — that generates real code and uploads it to hardware.",
    description:
      "A browser-based maker workspace for school students (grades 1–12). Learners build programs with visual logic blocks, the platform generates real C++ and Python code for Arduino, ESP, and other boards, and the code can be deployed straight to hardware without installing anything.",
    status: "live",
    technologies: ["Next.js", "React", "TypeScript"],
    problem:
      "Young learners struggle to start with robotics because text-based code is full of syntax errors, and the usual toolchains need local installs and board-specific setup before a single LED blinks.",
    solution:
      "Built a zero-install block editor in the browser that turns visual blocks into readable C++ and Python side by side, with a circuit view and one-click upload to the board — so students learn real engineering concepts while seeing the actual code they produce.",
    role:
      "Full-stack developer — built the block editor experience, code generation views, marketing site, and production deployment for the client.",
    features: [
      { title: "Visual Block Editor", description: "Drag-and-drop logic blocks for loops, pins, variables, and events." },
      { title: "Live Code Generation", description: "Blocks are translated instantly into C++ and Python shown alongside the editor." },
      { title: "Multi-Board Support", description: "Targets Arduino, ESP, and other microcontroller boards." },
      { title: "Upload to Board", description: "Deploy generated programs to real hardware directly from the browser." },
      { title: "Python with OpenCV & AI", description: "Run Python with computer vision and AI right in the browser." },
      { title: "Project Gallery & Pricing", description: "Public gallery, testimonials, and plans for schools and learners." },
    ],
    architecture:
      "A Next.js and React frontend hosts both the marketing site and the in-browser editor. The editor keeps the block workspace and generated code in sync, with separate code and circuit views and a hardware upload flow.",
    challenges: [
      {
        title: "Keeping blocks and code in sync",
        description:
          "Every block change has to regenerate clean, readable code for multiple languages and boards without lag — the generated output must look like code a person would write.",
      },
      {
        title: "Making hardware approachable",
        description:
          "Uploading to physical boards from a browser had to feel like a single button press for a child, hiding toolchain complexity behind a simple flow.",
      },
    ],
    outcome:
      "Delivered a live platform that lets students from grade 1 to 12 go from snapping blocks to running code on real hardware, with nothing to install.",
    results: [
      { value: "Grades 1–12", label: "students the platform is built for" },
      { value: "0 installs", label: "runs entirely in the browser" },
      { value: "C++ & Python", label: "generated live from blocks" },
    ],
    coverImage: "/Image/robotics-coding-platform-editor.png",
    screenshots: [
      { caption: "Python editor — code, live stage output, and board selection", src: "/Image/robotics-coding-platform-editor.png" },
      { caption: "Landing page — block editor with live C++ generation", src: "/Image/robotics-coding-platform.png" },
    ],
    featured: true,
  },
  {
    slug: "structural-steel-detailing-portal",
    title: "Structural Steel Detailing Portal",
    shortDescription:
      "A drawing-analysis app for a structural steel detailing firm — reads multi-page structural PDFs, detects members and grids, and builds quantity takeoffs for review.",
    description:
      "An internal web application built for a structural steel detailing company, giving its team a single place to manage drawings and project data. Access is restricted to accounts created by the company's administrator.",
    status: "private",
    technologies: ["React", "Vite", "TypeScript", "TanStack Query"],
    problem:
      "The detailing team tracked drawings and project work across scattered files and messages, with no single controlled place to see what had been issued and by whom.",
    solution:
      "Built an admin-managed web portal where staff sign in with accounts issued by the administrator and work with drawings and project records through a fast single-page interface.",
    role:
      "Full-stack developer — designed and built the application, from authentication and data views to deployment.",
    features: [
      { title: "Drawing Processing", description: "Multi-page structural PDFs are processed page by page, with re-runs when the engine improves." },
      { title: "Member & Grid Detection", description: "Steel sections, columns, and grid lines are detected and overlaid on the plan, with low-confidence items flagged." },
      { title: "Quantity Takeoff", description: "Detected members are grouped by section with lengths, ready to accept, review, and export." },
      { title: "Review Workflow", description: "Change tracking between runs, bulk accept, and mark-reviewed flows for the detailing team." },
      { title: "Admin-Managed Accounts", description: "Only the administrator can create user accounts, keeping access controlled." },
      { title: "Fast Data Views", description: "Cached queries and mutations keep the interface responsive." },
      { title: "Branded Sign-In", description: "A custom, company-branded login experience." },
    ],
    architecture:
      "A React single-page application built with Vite, using TanStack Query for server state, caching, and mutations against the backend API.",
    challenges: [
      {
        title: "Controlled access for a private team",
        description:
          "The portal had to stay closed to the public, so account creation is handled by an administrator instead of open sign-up.",
      },
    ],
    outcome:
      "Delivered a private portal the client's team uses to manage drawings and project work in one place.",
    // TODO: replace placeholder results with real, measured numbers.
    results: [
      { value: "PDF → takeoff", label: "quantities built from structural drawings" },
      { value: "", label: "Drawings processed", placeholder: true },
      { value: "", label: "Takeoff time saved per drawing", placeholder: true },
    ],
    coverImage: "/Image/steel-detailing-quantities.png",
    screenshots: [
      { caption: "Drawing review — detected members, grids, and quantity takeoff", src: "/Image/steel-detailing-quantities.png" },
      { caption: "Branded sign-in page", src: "/Image/steel-detailing-portal.png" },
    ],
    featured: false,
  },
  {
    slug: "employee-workspace-portal",
    title: "Employee Workspace Portal",
    shortDescription:
      "A complete employee workspace — attendance, leave, salary slips, onboarding, reviews, and approvals — with role-based views for Admin, HR, Managers, and teams.",
    description:
      "An internal employee workspace built for a STEM education company. Staff sign in with their Employee ID or Google account to reach the tools they use day to day, on the web or through a companion Android app.",
    status: "private",
    technologies: ["Next.js", "React", "TypeScript", "Google OAuth", "Android"],
    problem:
      "Staff needed one place to log in and get to their daily work tools, instead of separate logins and spreadsheets spread across teams.",
    solution:
      "Built a central employee workspace with Employee ID login, Google sign-in, password recovery, and a downloadable Android app so staff can work from desktop or phone.",
    role:
      "Full-stack developer — built the web workspace, authentication flows, and the Android app distribution.",
    features: [
      { title: "Approvals Inbox", description: "One inbox for profile changes, leave approvals, and attendance corrections." },
      { title: "HR Modules", description: "Employees, attendance, leave, daily reports, salary slips, assets, onboarding, reviews, and careers." },
      { title: "Role-Based Views", description: "Switchable workspaces for Admin, HR, Manager, Operations, Marketing, Sales, and Employees." },
      { title: "Employee ID Login", description: "Staff sign in using their company-issued Employee ID." },
      { title: "Google Sign-In", description: "One-click sign-in with Google as an alternative." },
      { title: "Password Recovery", description: "Self-service forgot-password flow." },
      { title: "Android App", description: "A companion Android app for staff on the move." },
    ],
    architecture:
      "A Next.js and React web app handles authentication and the employee workspace, with Google OAuth as a second sign-in method and an Android app sharing the same accounts.",
    challenges: [
      {
        title: "Two ways to sign in, one identity",
        description:
          "Employee ID and Google sign-in had to resolve to the same staff account so people get the same workspace whichever way they log in.",
      },
    ],
    outcome:
      "Delivered a workspace the client's staff use daily on both web and Android.",
    results: [
      { value: "7", label: "role-based workspaces" },
      { value: "9", label: "HR modules in one place" },
      { value: "Web + Android", label: "used daily by staff" },
    ],
    coverImage: "/Image/employee-workspace-dashboard.png",
    screenshots: [
      { caption: "Admin dashboard — approvals inbox, notice board, and quick links", src: "/Image/employee-workspace-dashboard.png" },
      { caption: "Employee sign-in page", src: "/Image/employee-workspace.png" },
    ],
    featured: false,
  },
  {
    slug: "global-mobility-corporate-website",
    title: "Global Mobility Services — Corporate Website",
    shortDescription:
      "A marketing and informational website for a global mobility and immigration services company serving multinational corporations.",
    description:
      "A corporate marketing website for a global mobility company managing immigration, relocation, fleet, and compliance services for multinational companies moving employees across India.",
    status: "private",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    problem:
      "The client needed a fast, professional, content-driven marketing site to present its immigration and mobility services to multinational corporate clients — clearly communicating its service areas, experience, and reach.",
    solution:
      "Built a responsive, content-driven marketing website with a clear service breakdown, company credentials, and consultation-focused calls to action, optimized for fast loading and search visibility.",
    role: "Full-stack developer — frontend implementation, content structure, and deployment.",
    features: [
      { title: "Service Overview", description: "Structured presentation of immigration, relocation, fleet, and compliance services." },
      { title: "Company Credentials", description: "Experience, nationalities served, and corporate partnerships presented clearly on the homepage." },
      { title: "Consultation CTAs", description: "Clear calls to action for booking a consultation throughout the site." },
      { title: "Responsive Design", description: "A fully responsive layout across desktop and mobile." },
    ],
    architecture:
      "Built with Next.js and TypeScript on the frontend, styled with Tailwind CSS, and deployed for fast, SEO-friendly delivery of marketing content.",
    challenges: [
      {
        title: "Communicating scale and credibility",
        description:
          "The site needed to present the company's experience and reach concisely on the homepage without overwhelming visitors — solved with a focused hero section and a compact credentials strip.",
      },
    ],
    outcome:
      "Delivered a fast, professional marketing website that clearly communicates the company's services to its corporate client base.",
    // TODO: replace placeholder results with real, measured numbers.
    results: [
      { value: "4", label: "service lines presented" },
      { value: "", label: "Consultation enquiries per month", placeholder: true },
      { value: "", label: "Lighthouse performance score", placeholder: true },
    ],
    coverImage: "/Image/informational-website.png",
    screenshots: [{ caption: "Homepage", src: "/Image/informational-website.png" }],
    featured: false,
  },
];

/** Projects shipped to a client (anything not still in development). */

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects() {
  return projects.filter((p) => p.featured);
}
