const profile = {
  name: "Yash Mishra",
  year: "2026",
  location: "Pune, India",
  role: "IT undergraduate, Army Institute of Technology, Pune",
  contact: {
    Email: "mailto:anyashmishra@gmail.com",
    Phone: "tel:+91-9450543139",
    GitHub: "https://github.com/YashMishra9",
    LinkedIn: "https://linkedin.com/in/yashmishra2005",
    Résumé: "Yash_Resume.pdf",
  },
  projects: [
    [
      "Dhara-Drishti", "Mapping land subsidence on laptop hardware", "3 city runs",
      "Python · TypeScript · Docker · Shell",
      "As one of four team members, I worked on a question for the e-Yantra Innovation Challenge. How much computing power does it take to map sinking ground from satellite data?",
      "Our team tracked the cost of running the pipeline for Delhi NCR, Ahmedabad and Kolkata. The dashboard brings those runs together for comparison.",
    ],
    [
      "Trinetra",
      "Four MRI sequences in one linked 3D view", "0.925 Dice",
      "Python · PyTorch · MONAI · TypeScript · Docker",
      "I built an offline research prototype that turns four brain MRI sequences into a linked 3D view and slice explorer. Both views preserve scan geometry so you can follow the same predicted tumour region across slices.",
      "The viewer rejects unsupported scans and accounts for orientation when computing repeatable volume estimates for each region. A trust panel and traceable PDF reports make results easier to review. The prototype runs in Docker.",
      "Evaluation on 15 BraTS 2021 cases yielded Dice scores of 0.925 for whole tumour, 0.896 for tumour core and 0.863 for enhancing tumour.",
    ],
    [
      "Nakabandi",
      "Predicts likely cash-out locations using real ATM and branch data", "3 services",
      "Python · TypeScript · Docker",
      "Where might someone withdraw money after a fraud report? This prototype predicts likely cash-out locations to help partner banks and law enforcement identify interception opportunities.",
      "A Python API powers a web dashboard with JWT authentication. The live simulator and interactive demo console connect two simulated external systems with real ATM and bank branch locations from OpenStreetMap.",
      "Docker Compose runs the stack. Continuous integration checks it with Ruff, Pyright, Pytest, ESLint and Vitest.",
    ],
    [
      "Criminal Network", "Explore relationships extracted from synthetic case reports", "3 services",
      "Next.js · TypeScript · FastAPI · Neo4j · Docker",
      "The system extracts entities from synthetic case text and connects them in a graph. You can ask questions about the relationships through a Next.js interface.",
      "FastAPI connects the interface to Neo4j. A mock language model lets you try the demo without an API key.",
    ],
    [
      "Sakshi",
      "Replay distractions after a focus session", "100% on device",
      "Flutter · Dart",
      "I worked with the hselin-iar team on Sakshi. I wanted to see what pulled my attention away during a focus session. Sakshi makes distractions easy to record with a tap and automatically detects time away.",
      "After a session, Replay shows when attention shifted. You can compare moments when something pulled your attention away with moments when you deliberately placed it elsewhere. All data stays on the device.",
    ],
  ],
  demos: {
    "Dhara-Drishti": "https://dhara-drishti-taupe.vercel.app",
    "Criminal Network": "https://criminal-network.vercel.app",
  },
  other: {
    "Sur-Sangam, a ’90s cassette player": "https://sur-sangam-oldies.vercel.app/",
    "Hazard Watch, a crowdsourced hazard map": "https://hazard-watch-alpha.vercel.app",
  },
  repositories: {
    "Dhara-Drishti": "https://github.com/YashMishra9/Dhara--Drishti",
    "Criminal Network": "https://github.com/YashMishra9/Criminal_Network",
    Sakshi: "https://github.com/hselin-iar/sakshi" },
  about: [
    [
      "Pune, India",
      "I’m Yash Mishra, an Information Technology undergraduate at Army Institute of Technology, Pune. I’m interested in software engineering, machine learning, full-stack development and competitive programming.",
      "I like taking a rough idea all the way to a working product and understanding the engineering behind it. Lately that’s meant exploring medical imaging, fraud prediction and mobile apps. I built this portfolio with Three.js.",
    ],
    [
      "Present · AIT Technical Board",
      "Joint Secretary",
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
  profiles: {
    CodeChef: "https://www.codechef.com/users/yash_is_coding",
    Codeforces: "https://codeforces.com/profile/YashMishraa",
    LeetCode: "https://leetcode.com/u/Yash-Mishra-",
    HackerRank: "https://www.hackerrank.com/profile/anyashmishra",
    AtCoder: "https://atcoder.jp/users/YashisCoding",
    GeeksforGeeks: "https://www.geeksforgeeks.org/user/mishrayash/",
    Code360: "https://www.naukri.com/code360/profile/YashisCoding",
  },
  achievements: [
    ["Finalist, Vivekananda Innovation Hackathon", "Sakshi was the entry.", "5,000+ entrants"],
    ["Global rank 978 in a CodeChef weekly contest", "Among more than 14,000 competitors.", "14,000+ field", ["CodeChef"]],
    ["Reliance Foundation Undergraduate Scholar", "Selected scholar.", "Scholar"],
    ["1,200+ problems solved", "Data structures, algorithms, competitive programming.", "2★ CodeChef, 5★ HackerRank", ["CodeChef", "HackerRank", "Codeforces", "LeetCode", "AtCoder", "GeeksforGeeks"]],
    ["Topped the Coding Ninjas college leaderboard", "Twice, in the monthly standings.", "Twice", ["Code360"]],
    ["Joint Secretary, AIT Technical Board", "Co-organised Solutions, 12,000+ participants nationwide.", "AIT Pune"],
  ],
};
if (typeof module !== "undefined") module.exports = profile;
