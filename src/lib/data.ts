import type { Job, Candidate } from "./types";

export const MOCK_JOBS: Job[] = [
  {
    id: "job1",
    title: "Senior Frontend Developer",
    company: "InnovateTech",
    location: "San Francisco, CA",
    description: "InnovateTech is seeking a Senior Frontend Developer to build our next-generation user interfaces. The ideal candidate will have extensive experience with React, TypeScript, and modern web technologies. You will work on a collaborative team to design and implement features for our flagship product.",
    skills: ["React", "TypeScript", "Next.js", "GraphQL", "Tailwind CSS"],
  },
  {
    id: "job2",
    title: "AI/ML Engineer",
    company: "DataDriven Inc.",
    location: "Remote",
    description: "Join DataDriven Inc. as an AI/ML Engineer. You will be responsible for developing and deploying machine learning models that power our intelligent services. Experience with Python, TensorFlow, and PyTorch is required. Strong background in NLP and computer vision is a plus.",
    skills: ["Python", "TensorFlow", "PyTorch", "NLP", "Scikit-learn"],
  },
  {
    id: "job3",
    title: "Product Manager",
    company: "SolutionBuilders",
    location: "New York, NY",
    description: "SolutionBuilders is looking for an experienced Product Manager to lead our mobile application team. You will define product strategy, create roadmaps, and work closely with engineering and design to deliver world-class products. Must have a proven track record of shipping successful B2C apps.",
    skills: ["Product Management", "Agile", "JIRA", "User Research", "Roadmapping"],
  },
  {
    id: "job4",
    title: "Backend Engineer",
    company: "ScaleGrid",
    location: "Austin, TX",
    description: "We are hiring a Backend Engineer to develop and maintain our distributed systems. This role requires proficiency in Go, Docker, and Kubernetes. You will be instrumental in ensuring our infrastructure is scalable and reliable.",
    skills: ["Go", "Docker", "Kubernetes", "Microservices", "PostgreSQL"],
  },
  {
    id: "job5",
    title: "UX/UI Designer",
    company: "CreativeMinds",
    location: "Remote",
    description: "CreativeMinds is seeking a talented UX/UI Designer to craft beautiful and intuitive user experiences. You will collaborate with product managers and engineers to translate ideas into wireframes, mockups, and prototypes. A strong portfolio is required.",
    skills: ["Figma", "Sketch", "User Research", "Prototyping", "Design Systems"],
  },
  {
    id: "job6",
    title: "Data Scientist",
    company: "Insight Analytics",
    location: "Boston, MA",
    description: "We are looking for a Data Scientist to analyze large, complex datasets. The role involves developing statistical models, running experiments, and communicating findings to stakeholders. PhD or MS in a quantitative field preferred.",
    skills: ["Python", "R", "SQL", "Statistics", "Machine Learning"],
  },
  {
    id: "job7",
    title: "DevOps Engineer",
    company: "CloudNative Solutions",
    location: "Remote",
    description: "Join our DevOps team to build and maintain our CI/CD pipelines and cloud infrastructure on AWS. You'll automate deployments, monitor system health, and ensure security and reliability. Experience with Terraform and Ansible is a must.",
    skills: ["AWS", "CI/CD", "Terraform", "Ansible", "Docker"],
  },
  {
    id: "job8",
    title: "Digital Marketing Manager",
    company: "GrowthHackers",
    location: "Los Angeles, CA",
    description: "We need a Digital Marketing Manager to lead our online growth strategy. You'll manage SEO/SEM, social media campaigns, and email marketing to drive user acquisition and engagement. Must be an expert in Google Analytics and other marketing tools.",
    skills: ["SEO", "SEM", "Social Media", "Email Marketing", "Google Analytics"],
  },
];

export const MOCK_CANDIDATES: Candidate[] = [
  {
    id: "candidate1",
    name: "Sarah Chen",
    avatarUrl: "https://picsum.photos/seed/candidate1/100/100",
    resumeText: `Sarah Chen
      Frontend Developer

      Summary:
      A highly motivated frontend developer with 5 years of experience in creating responsive and user-friendly web applications using React and TypeScript. Passionate about performance and accessibility.

      Experience:
      - Junior Developer, WebSolutions (2018-2020): Built and maintained client websites.
      - Frontend Developer, AppMakers (2020-Present): Led development of a new dashboard feature using React, Redux, and TypeScript. Improved load times by 30%.

      Education:
      - B.S. in Computer Science, University of California, Berkeley

      Skills:
      - JavaScript, TypeScript, React, Redux, Next.js, HTML, CSS, Tailwind CSS, GraphQL
    `,
  },
  {
    id: "candidate2",
    name: "Michael Rodriguez",
    avatarUrl: "https://picsum.photos/seed/candidate2/100/100",
    resumeText: `Michael Rodriguez
      AI Engineer

      Objective:
      To leverage my expertise in machine learning and natural language processing to build innovative AI-powered solutions.

      Experience:
      - AI Research Intern, FutureAI (Summer 2021): Researched and implemented novel algorithms for text summarization.
      - Machine Learning Engineer, DataSift (2022-Present): Designed and trained production models for sentiment analysis and entity recognition using Python and TensorFlow. Deployed models on AWS SageMaker.

      Education:
      - M.S. in Artificial Intelligence, Stanford University

      Skills:
      - Python, TensorFlow, PyTorch, Keras, Scikit-learn, Pandas, NLTK, spaCy, Docker, AWS
    `,
  },
  {
    id: "candidate3",
    name: "Emily White",
    avatarUrl: "https://picsum.photos/seed/candidate3/100/100",
    resumeText: `Emily White
      Product Leader

      Summary:
      Results-driven Product Manager with 8 years of experience in fast-paced startup environments. Expert in agile methodologies, user-centric design, and data-driven decision making.

      Experience:
      - Associate Product Manager, GoMobile (2015-2018): Managed the backlog and sprint planning for the iOS app.
      - Senior Product Manager, Innovate Inc. (2018-Present): Owned the product roadmap for a suite of B2B SaaS products. Grew user engagement by 50% year-over-year. Conducted extensive user research and A/B testing.

      Education:
      - MBA, Harvard Business School

      Skills:
      - Product Strategy, Roadmapping, Agile Methodologies, Scrum, JIRA, Confluence, A/B Testing, Market Research
    `,
  },
    {
    id: "candidate4",
    name: "David Lee",
    avatarUrl: "https://picsum.photos/seed/candidate4/100/100",
    resumeText: `David Lee
      Software Engineer

      Summary:
      Versatile software engineer with a background in both frontend and backend development. Strong problem-solving skills and a knack for learning new technologies quickly.

      Experience:
      - Full Stack Developer, TechCrafters (2019-2022): Developed features across the stack using Node.js, Express, and React.
      - Software Engineer, FinTech Solutions (2022-Present): Working on a high-frequency trading platform. My work involves Python and C++.

      Education:
      - B.Eng. in Software Engineering, University of Waterloo

      Skills:
      - JavaScript, Python, C++, Node.js, React, SQL, MongoDB, AWS, Kubernetes
    `,
  },
];
