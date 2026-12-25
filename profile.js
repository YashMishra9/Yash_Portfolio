const profile = {
  name: "Yash Mishra",
  year: "2026",
  location: "Pune, India",
  role: "Developer · Builder · Problem Solver",
  contact: {
    Email: "mailto:anyashmishra@gmail.com",
    Phone: "tel:+91-9450543139",
    GitHub: "https://github.com/YashMishra9",
    LinkedIn: "https://linkedin.com/in/yashmishra2005",
    Résumé: "Yash_Resume.pdf",
  },
  projects: [
    [
      "Trinetra",
      "3D Brain-MRI Tumour Segmentation Viewer",
      "Python · PyTorch · MONAI · TypeScript · Docker",
      "I built an offline research prototype that turns four brain MRI sequences into a linked 3D view and slice explorer. Both views preserve scan geometry so you can follow the same predicted tumour region across slices.",
      "The viewer rejects unsupported scans and accounts for orientation when computing repeatable volume estimates for each region. A trust panel and traceable PDF reports make results easier to review. The prototype runs in Docker.",
      "Evaluation on 15 BraTS 2021 cases yielded Dice scores of 0.925 for whole tumour, 0.896 for tumour core and 0.863 for enhancing tumour.",
    ],
    [
      "Nakabandi",
      "Fraud Cash-Out Prediction System",
      "Python · TypeScript · Docker",
      "Where might someone withdraw money after a fraud report? This prototype predicts likely cash-out locations to help partner banks and law enforcement identify interception opportunities.",
      "A Python API powers a web dashboard with JWT authentication. The live simulator and interactive demo console connect two simulated external systems with real ATM and bank branch locations from OpenStreetMap.",
      "Docker Compose runs the stack. Continuous integration checks it with Ruff, Pyright, Pytest, ESLint and Vitest.",
    ],
    [
      "Sakshi",
      "Attention-Training App",
      "Flutter · Dart",
      "I wanted to see what pulled my attention away during a focus session. Sakshi makes distractions easy to record with a tap and automatically detects time away.",
      "After a session, Replay shows when attention shifted. You can compare moments when something pulled your attention away with moments when you deliberately placed it elsewhere. All data stays on the device.",
    ],
  ],
  repositories: { Sakshi: "https://github.com/hselin-iar/sakshi" },
  about: [
    [
      "Pune, India",
      "I’m Yash Mishra, an Information Technology undergraduate at Army Institute of Technology, Pune. I’m interested in software engineering, machine learning, full-stack development and competitive programming.",
      "I like taking a rough idea all the way to a working product and understanding the engineering behind it. Lately that’s meant exploring medical imaging, fraud prediction and mobile apps. I’m still learning, building and getting better at what I do.",
    ],
    [
      "Present · AIT Technical Board",
      "First-year member → Joint Secretary",
      "At Army Institute of Technology, Pune, I took on leadership and organizing responsibilities. I co-organized Solutions, our flagship technical fest, coordinating execution for 12,000+ participants nationwide.",
    ],
    [
      "2025–2029 · Army Institute of Technology, Pune",
      "B.Tech in Information Technology",
      "Semester 1 SGPA  9.55   ·   Semester 2 SGPA  9.00",
    ],
    ["2023–2024 · MJRP Public School", "Intermediate · 91.4%"],
    ["2021–2022 · MJRP Public School", "Matriculation · 94%"],
  ],
  expertise: [
    ["Languages", "C++, Java, Python, TypeScript, JavaScript, Dart"],
    [
      "Frameworks & libraries",
      "Next.js, Flutter, Tailwind CSS, Prisma ORM, Auth.js",
    ],
    ["Databases & tools", "PostgreSQL, Supabase, Docker, Git, GitHub, Vercel"],
    [
      "Core areas",
      "Data Structures and Algorithms, Object-Oriented Programming, Competitive Programming",
    ],
    [
      "Interests",
      "Software engineering, machine learning, full-stack development",
    ],
  ],
  achievements: [
    "Finalist at the Vivekananda Innovation Hackathon among 5,000+ participants.",
    "Ranked 978 globally in a CodeChef Weekly Contest among 14,000+ participants.",
    "Solved 1,200+ problems in data structures, algorithms and competitive programming.",
    "2-star on CodeChef and 5-star on HackerRank.",
    "Topped the Coding Ninjas monthly college leaderboard twice.",
    "Selected as a Reliance Foundation Undergraduate Scholar.",
  ],
};
