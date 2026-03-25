export const mockJobs = [
  {
    id: 1,
    title: 'Senior Frontend Developer',
    company: 'TechCorp Solutions',
    matchPercentage: 92,
    skillsRequired: ['React', 'JavaScript', 'TypeScript', 'AWS'],
    category: 'Frontend'
  },
  {
    id: 2,
    title: 'Full Stack AI Engineer',
    company: 'Innovate.ai',
    matchPercentage: 78,
    skillsRequired: ['Python', 'React', 'Node.js', 'Machine Learning'],
    category: 'Full Stack'
  },
  {
    id: 3,
    title: 'Cloud Architect',
    company: 'CloudGate Systems',
    matchPercentage: 65,
    skillsRequired: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
    category: 'Cloud'
  },
  {
    id: 4,
    title: 'Software Engineer II',
    company: 'Global Software Inc',
    matchPercentage: 88,
    skillsRequired: ['React', 'JavaScript', 'Node.js', 'REST APIs'],
    category: 'Full Stack'
  },
  {
    id: 5,
    title: 'Data Scientist',
    company: 'DataWorks',
    matchPercentage: 72,
    skillsRequired: ['Python', 'SQL', 'TensorFlow', 'Data Visualization'],
    category: 'Data'
  }
];

export const mockUser = {
  name: 'Alex Johnson',
  email: 'alex.johnson@example.com',
  resumes: [
    { id: '1', filename: 'Alex_Johnson_Resume_2024.pdf', uploadedAt: '2024-03-24' },
    { id: '2', filename: 'Alex_Johnson_Frontend.pdf', uploadedAt: '2023-11-12' }
  ]
};

// We generate dynamic analysis based on the filename/size to simulate real AI variations
export const generateDynamicAnalysis = (file) => {
  const name = file.name.toLowerCase();
  
  // Base stats influenced by filename length and size
  const seed = name.length + (file.size ? file.size % 100 : 50);
  
  let baseScore = 60 + (seed % 35); // Score between 60 and 95
  let skills = ['Communication', 'Teamwork'];
  let missing = ['Project Management'];
  let category = 'General';

  if (name.includes('front') || name.includes('ui') || name.includes('react')) {
    skills = ['React', 'JavaScript', 'CSS', 'HTML5', 'Next.js'];
    missing = ['TypeScript', 'Testing (Jest)'];
    baseScore = 75 + (seed % 20);
    category = 'Frontend';
  } else if (name.includes('back') || name.includes('node') || name.includes('api')) {
    skills = ['Node.js', 'Express', 'MongoDB', 'SQL', 'REST APIs'];
    missing = ['Docker', 'Redis', 'GraphQL'];
    baseScore = 70 + (seed % 25);
    category = 'Backend';
  } else if (name.includes('data') || name.includes('machine') || name.includes('ai')) {
    skills = ['Python', 'Machine Learning', 'SQL', 'Pandas', 'TensorFlow'];
    missing = ['PyTorch', 'Cloud Deployment'];
    baseScore = 80 + (seed % 15);
    category = 'Data';
  } else {
    // Randomize general skills
    const generalSkills = ['JavaScript', 'Python', 'Agile', 'AWS', 'Docker', 'SQL', 'Git'];
    const skipped = generalSkills[seed % generalSkills.length];
    skills = generalSkills.filter(s => s !== skipped);
    missing = [skipped, 'CI/CD'];
  }

  // Ensure score doesn't exceed 100
  if (baseScore > 99) baseScore = 98;

  return {
    score: baseScore,
    category: category,
    skills: skills,
    missingSkills: missing,
    strengths: [
      `Strong foundational knowledge in ${skills[0] || 'core concepts'}`,
      'Clear progression in career timeline',
      'Good formatting and structure detected'
    ],
    weaknesses: [
      `Lacking modern toolchains like ${missing[0] || 'cloud platforms'}`,
      'Action verbs in experience section could be stronger'
    ],
    suggestions: [
      `Familiarize yourself with ${missing[0] || 'latest frameworks'} to improve match rate.`,
      'Quantify your achievements with solid metrics (e.g., "Improved performance by 20%").',
      'Add a dedicated projects section to showcase practical application.'
    ]
  };
};
