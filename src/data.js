// Edit this file to update the whole site.
export const links = {
  email: "abhayjaiswal8688@gmail.com",
  phone: "+91-8179766417",
  linkedin: "#", // paste your LinkedIn URL
  github: "#",   // paste your GitHub profile URL
};

export const projects = [
  {
    name: "AI Code Editor", kind: "Microservices IDE", repo: "#",
    points: [
      "Designed a fault-tolerant microservices architecture on AWS that runs user code in real time.",
      "Used LangGraph to orchestrate multi-step AI agents for code generation, refactoring and error detection.",
      "Cached sessions in Redis and streamed results over Socket.IO; packaged every service in Docker.",
    ],
    stack: ["AWS", "Docker", "LangGraph", "Redis", "Node.js", "React"],
  },
  {
    name: "AI-Powered Grocery Delivery", kind: "Real-time e-commerce", repo: "#",
    points: [
      "Built a full-stack delivery platform on Next.js 15 and MongoDB, with sign-in handled by NextAuth.",
      "Added live map tracking and an AI chat between customers and delivery partners using Socket.io.",
      "Animated the interface with Framer Motion and deployed it on Vercel.",
    ],
    stack: ["Next.js 15", "MongoDB", "NextAuth", "Socket.io", "Framer Motion"],
  },
  {
    name: "FinTech Digital Wallet", kind: "High-concurrency payments", repo: "#",
    points: [
      "Built peer-to-peer transfers on MongoDB ACID transactions so balances never drift.",
      "Secured the app with JWT authentication and validated every request schema with Zod.",
    ],
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "Zod"],
  },
];

export const experience = [
  {
    org: "HPCL", role: "Summer intern, Visakhapatnam", when: "June – July 2026",
    points: [
      "Analyzed multi-tiered Distributed Control System architectures to judge how well systems integrate and how efficiently data flows across refinery operations.",
      "Studied network topologies and industrial protocols such as Industrial Ethernet and WirelessHART, focusing on low-latency data transmission and SCADA integration.",
    ],
  },
];

export const skills = [
  ["Languages", "C++, Python, JavaScript (ES6+), TypeScript, SQL, HTML5, CSS3"],
  ["Backend and cloud", "Node.js, Express.js, Microservices, Redis, Docker, Kubernetes, Socket.io, MongoDB, AWS (EC2, S3), GCP, Git"],
  ["Frontend", "React.js, Next.js, Vite, Tailwind CSS, Framer Motion, Zod"],
  ["AI and core CS", "Machine Learning, autonomous AI agents, LangGraph, data structures and algorithms, operating systems, distributed systems, object-oriented design"],
];

export const achievements = [
  ["500+ problems solved", "Data structures and algorithms practice, with the Knight badge on LeetCode."],
  ["Competitive programming", "3-star on CodeChef (max rating 1617, global rank 212 in Starters 177) and Specialist on Codeforces."],
  ["Placement Coordinator, SMVDU", "Coordinated campus recruitment and technical hiring logistics with corporate recruiters."],
  ["Co-Coordinator, Code Club", "Taught workshops on dynamic programming and graph theory to 100+ students."],
];
