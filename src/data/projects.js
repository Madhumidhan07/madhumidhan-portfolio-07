export const projects = [
  {
    name: 'Campus Energy AI',
    title: 'Smart Energy Consumption Forecasting for Campus Buildings',
    category: 'Machine Learning and Full-Stack Development',
    description:
      'Developed and deployed a Random Forest-based application for forecasting daily energy consumption across six campus buildings using synthetic demonstration data.',
    syntheticDataNote: 'Dataset: synthetic demonstration data.',
    features: [
      'Interactive energy consumption dashboard',
      'Building-wise historical analysis',
      '1-day, 7-day and 30-day forecasting',
      'Random Forest Regression',
      'Model evaluation and baseline comparison',
      'Energy alerts and recommendations',
      'Dataset validation and local model retraining',
    ],
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'FastAPI',
      'React.js',
      'Recharts',
      'SQLite',
      'Joblib',
    ],
    github: 'https://github.com/Madhumidhan07/campus-energy-ai',
    live: 'https://campus-energy-ai-ebon.vercel.app/',
    screenshots: [
      '/images/projects/campus-energy.png',
      '/images/projects/campus-buildings.png',
    ],
  },
  {
    name: 'Blood Bank Connect',
    title: 'Blood Donor Management System',
    category: 'Full-Stack Web Development — Team Project',
    description:
      'Collaborated on developing a web application for managing blood donor information and connecting donors with recipients.',
    teamNote: 'Team project.',
    features: [],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'Firebase Firestore'],
    github: 'https://github.com/Madhumidhan07/blood-bank',
    live: 'https://blood-bank-con.netlify.app/',
    screenshots: ['/images/projects/blood-bank.png'],
  },
]
