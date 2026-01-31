export const projectsData = [
  {
    id: 1,
    name: "Blood-Donation",
    image: "https://i.ibb.co.com/v43zfZ8S/Screenshot-2026-01-05-144327.png",
    shortDescription: "-BloodHope is a web app that helps people find blood donors easily.",
    fullDescription: "The goal is to make blood donation simple and save lives. BloodHope provides a platform where users can register as donors, find donors nearby, and help save lives.",
    techStack: ["React", "Node.js", "MongoDB", "Express", "Tailwind CSS", "Stripe"],
    liveLink: "https://blood-donation-8c169.web.app/",
    githubLink: "https://github.com/ZisanUlHaque/RedHope-Client?tab=readme-ov-file",
    challenges: [
      "Implementing secure payment gateway integration with Stripe",
      "Managing complex state for cart and wishlist functionality",
      "Optimizing database queries for large product catalogs",
      "Implementing real-time inventory updates"
    ],
    improvements: [
      "Add AI-powered product recommendations",
      "Implement multi-vendor marketplace feature",
      "Add mobile app using React Native",
      "Integrate more payment gateways"
    ]
  },
  {
    id: 2,
    name: "Roommates Finder",
    image: "https://i.ibb.co.com/Q760pBfW/Screenshot-290.png",
    shortDescription: "A student-driven platform for finding roommates, forming groups, splitting expenses, and connecting within the Pundra University community.",
    fullDescription: "Smart matching (same-gender only: male→male, female→female) Groups (rooms), expenses, balances, and invites Room is created only after invite is accepted Gender-locked rooms and gender validation on invites Admin dashboard (users, groups, invites, posts, settings) + site-wide announcement banner Stripe Checkout for digital “Settle up” payments Firebase Auth + Realtime Database Cloud Functions",
    techStack: ["React", "Firebase", "Tailwind CSS", "Redux", "Chart.js"],
    liveLink: "https://pub-student-hub.web.app/",
    githubLink: "https://github.com/ZisanUlHaque/PUB-Roommate-Expense-Buddy",
    challenges: [
      "Implementing real-time synchronization across multiple users",
      "Designing an intuitive drag-and-drop interface",
      "Managing complex nested task hierarchies",
      "Optimizing performance for large datasets"
    ],
    improvements: [
      "Add time tracking feature",
      "Implement AI-based task prioritization",
      "Add calendar integration",
      "Create mobile application"
    ]
  },
  {
    id: 3,
    name: "Game Hub",
    image: "https://i.ibb.co.com/BHYhknnn/Screenshot-293.png",
    shortDescription: "Laa.I0 Sweet is a fun and simple web app where you can explore different mobile apps and see all their details.",
    fullDescription: "The app also handles cases when an app is not found, showing a friendly error message. This project helped me practice React, React Router, and working with dynamic data, and it shows how to make a clean and easy-to-use app interface.",
    techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS"],
    liveLink: "https://zero3quest.web.app/",
    githubLink: "https://github.com/ZisanUlHaque/GameHub",
    challenges: [
      "Building a flexible drag-and-drop system",
      "Implementing template customization options",
      "Managing user-uploaded assets efficiently",
      "Ensuring responsive output for all templates"
    ],
    improvements: [
      "Add more template options",
      "Implement custom domain support",
      "Add SEO optimization tools",
      "Create analytics dashboard"
    ]
  }
];