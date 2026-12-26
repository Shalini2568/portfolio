// Single source of truth. Every fact here comes from the resume.
// Edit this file to update the whole site, including the terminal.

export const profile = {
  firstName: 'Srishalini',
  lastName: 'Muthukumar',
  name: 'Srishalini Muthukumar',
  title: 'Software Developer Intern',
  degree: 'B.E. Information Technology Student',
  location: 'Lonavla, Maharashtra, India',
  email: 'shalinimuthukumar.it.sit@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shalini-muthukumar-8576ba273/',
  github: 'https://github.com/Shalini2568',
  resume: 'Srishalini_Muthukumar_Resume.pdf',
}

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'dna', label: 'Technical DNA' },
  { id: 'projects', label: 'Work' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'terminal', label: 'Terminal' },
  { id: 'contact', label: 'Contact' },
]

export const categories = [
  { id: 'lang', label: 'Languages', color: '#2436e8' },
  { id: 'ai', label: 'AI and data', color: '#ff4b1f' },
  { id: 'back', label: 'Backend', color: '#00856f' },
  { id: 'front', label: 'Frontend', color: '#b0249a' },
  { id: 'db', label: 'Databases', color: '#a86f00' },
  { id: 'tools', label: 'Tools and DevOps', color: '#4d5566' },
  { id: 'test', label: 'Testing and deployment', color: '#0077b6' },
  { id: 'core', label: 'Core strengths', color: '#14171f' },
]

const group = (cat, names) => names.map((name) => ({ name, cat }))

export const skills = [
  ...group('lang', ['Python', 'C++ (OOP)', 'C# (.NET)', 'Java', 'SQL', 'JavaScript']),
  ...group('front', ['HTML', 'CSS']),
  ...group('back', ['ASP.NET', 'FastAPI', 'REST APIs', 'Payment and Wallet Workflows']),
  ...group('db', ['SQL Server', 'NoSQL']),
  ...group('ai', ['Generative AI', 'OpenAI API', 'LangChain', 'RAG', 'FAISS', 'Hugging Face', 'Large Language Models', 'Scikit-learn', 'Pandas', 'NumPy']),
  ...group('tools', ['Git', 'GitHub', 'CI/CD Pipelines', 'Linux Command Line', 'Visual Studio', 'Visual Studio Code', 'SSMS', 'Jupyter Notebook', 'Hardware Troubleshooting']),
  ...group('test', ['Smoke Testing', 'Application Deployment', 'Environment Validation']),
  ...group('core', ['Data Structures and Algorithms', 'Analytical Problem Solving', 'Technical Writing']),
]

export const projects = [
  {
    id: 'mobilepe',
    name: 'MobilePe',
    kicker: 'Cashless wallet for Aamby Valley City',
    link: 'https://github.com/Shalini2568/MobilePe-',
    stack: ['ASP.NET', 'C#', 'SQL Server', 'WhatsApp Notifications'],
    problem: 'Guests need to pay at restaurants, hotels and attractions across a city without depending on cards.',
    solution: 'A city-wide e-wallet: register with a phone number, load cash at any outlet, then pay from the balance.',
    contribution: 'Built the wallet and its six modules, enforced the business rules in code, then deployed Beta v1.2.0 to the test environment and smoke tested the URL, login, API health, database connectivity and logs.',
    features: [
      'Six modules: registration, top-up, payment deduction, balance check, transaction history, refunds',
      'SQL Server database with eight tables',
      'Duplicate phone numbers are rejected',
      'Payments are blocked when the balance is insufficient',
      'Every top-up, deduction and refund is logged with date, time and outlet',
      'WhatsApp confirmation for each payment, with every message recorded',
    ],
  },
  {
    id: 'ecportal',
    name: 'EC Portal',
    kicker: 'Billing and invoice management system',
    link: 'https://github.com/Shalini2568/EC-Portal',
    stack: ['ASP.NET', 'C#', 'SQL Server', 'HTML', 'CSS', 'JavaScript', 'Git', 'CI/CD'],
    problem: 'Residents need secure access to their city maintenance and water bills.',
    solution: 'A secure web portal where residents use their CPID to open and download maintenance and water invoices.',
    contribution: 'Developed the portal in ASP.NET and C#, integrated Generative AI APIs, smoke tested online bank payment and NDC invoice flows, and automated builds and deployments.',
    features: [
      'Secure access to billing records for 700+ residents',
      'Invoice download by CPID',
      'Generative AI support for user queries',
      'AI summaries of invoice data on the dashboard',
      'Online bank payment and NDC invoice flows',
      'Git version control with a CI/CD pipeline',
    ],
  },
  {
    id: 'rag',
    name: 'RAG Document Chatbot',
    kicker: 'Answers grounded in your own documents',
    link: 'https://github.com/Shalini2568/knowledge-assistant-full',
    stack: ['Python', 'FastAPI', 'FAISS', 'GPT-4o mini', 'text-embedding-3-small', 'HTML', 'CSS', 'JavaScript'],
    problem: 'A general-purpose model answers from general knowledge, not from the documents you actually care about.',
    solution: 'Retrieval-Augmented Generation: find the most relevant passages in uploaded documents and hand them to the model.',
    contribution: 'Built the chatbot, the FastAPI REST backend and the web interface.',
    features: [
      'Upload your own documents and ask questions about them',
      'Text converted to vector embeddings with text-embedding-3-small',
      'FAISS index for fast semantic similarity search',
      'GPT-4o mini answers grounded in the retrieved passages',
    ],
  },
  {
    id: 'spam',
    name: 'Email Spam Classification',
    kicker: 'Classic machine learning, benchmarked against LLM prompts',
    link: 'https://github.com/Shalini2568/email-spam',
    stack: ['Python', 'NumPy', 'Pandas', 'Scikit-learn', 'OpenAI API', 'LangChain'],
    problem: 'A spam filter has to cope with unusual emails, not only the obvious ones.',
    solution: 'Binary classification with KNN and SVM, compared against LLM-based classification prompts.',
    contribution: 'Implemented the classifiers, ran the benchmark and generated edge-case test data.',
    features: [
      'KNN and SVM binary classifiers',
      'Benchmark against LLM-based classification prompts',
      'Diverse edge-case test data generated with LangChain',
    ],
  },
]

export const experience = [
  {
    role: 'Software Developer Intern',
    org: 'Aamby Valley City',
    place: 'Lonavla, Maharashtra (On-site)',
    period: 'Jan 2026 to present',
    points: [
      'Developed the EC Portal with ASP.NET and C#, giving 700+ residents secure access to billing records.',
      'Developed and deployed MobilePe, a cashless wallet system used across city outlets.',
      'Validated live SQL Server transactions for invoice generation, reducing invoice errors by 15%.',
      'Managed source code with Git (branching, pull requests, code reviews) and set up CI/CD pipelines.',
      'Delivered the NDC and water statement modules with cross-functional teams, smoke testing each release.',
      'Supported hardware-software integration, local network setup and server maintenance.',
    ],
  },
  {
    role: 'Data Science Intern',
    org: 'Corizo',
    place: 'Remote',
    period: 'Dec 2024 to Feb 2025',
    points: [
      'Developed predictive data models in Python using AI tools, validated with statistical test cases.',
      'Automated data preprocessing and feature extraction pipelines for high-dimensional data.',
    ],
  },
]

export const education = [
  { role: 'B.E. Information Technology', org: 'Sinhgad Institute of Technology, Lonavla', period: '2023 to 2027', note: 'CGPA 7.9 / 10' },
  { role: 'Higher Secondary Certificate (12th)', org: 'Don Bosco Junior College', period: '2022 to 2023' },
  { role: 'Secondary School Certificate (10th)', org: 'Auxilium Convent High School', period: '2020 to 2021' },
]

// Used by the overview chart. Values are decimal years; end: null means ongoing.
export const spans = [
  { label: '10th', start: 2020.45, end: 2021.45, kind: 'edu' },
  { label: '12th', start: 2022.45, end: 2023.45, kind: 'edu' },
  { label: 'B.E. IT', start: 2023.55, end: 2027.45, kind: 'edu' },
  { label: 'Corizo', start: 2024.92, end: 2025.17, kind: 'work' },
  { label: 'Aamby Valley City', start: 2026.0, end: null, kind: 'work' },
]

export const evidence = [
  { value: '700+', label: 'residents given secure access to billing records through the EC Portal', source: 'Aamby Valley City' },
  { value: '15%', label: 'reduction in invoice errors after validating live SQL Server transactions', source: 'Aamby Valley City' },
  { value: '6', label: 'wallet modules developed for MobilePe', source: 'MobilePe' },
  { value: '8', label: 'tables in the SQL Server database behind MobilePe', source: 'MobilePe' },
  { value: '7.9', label: 'CGPA out of 10 in B.E. Information Technology', source: 'Sinhgad Institute of Technology' },
]
