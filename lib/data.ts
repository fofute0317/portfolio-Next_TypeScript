import { Experience, Education, Project, Skill, Award, Certification, VolunteerWork, ContactInfo, Reference } from '@/types';

export const contactInfo: ContactInfo = {
  email: 'yorkyuex@gmail.com',
  phone: '+61 416 556 319',
  linkedin: 'https://linkedin.com/in/hsiang-jen-yu-184b22267',
  github: 'https://github.com/hsiangjeny', // Add your GitHub if available
  location: 'Australia, New Zealand'
};

export const experiences: Experience[] = [
  {
    id: '1',
    company: 'Braiv Tech Pty Ltd',
    position: 'Software Developer',
    location: 'Brisbane',
    duration: 'August 2024 - November 2024',
    description: [
      'Built AI-powered media translation tools enabling multi-language video playback and AI dubbing',
      'Built multilingual UIs with React, Next.js, TypeScript, and integrated translation APIs',
      'Optimized real-time sync using Firebase, implemented unit and functional tests',
      'Automated deployments via CI/CD on Google Cloud for faster, reliable releases'
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Google Cloud', 'Firebase', 'CI/CD', 'REST APIs'],
    achievements: [
      'Significantly improved web performance metrics',
      'Streamlined deployment processes',
      'Enhanced system scalability and reliability'
    ]
  },
  {
    id: '2',
    company: 'Imagine Realities',
    position: 'Software Developer',
    location: 'Brisbane',
    duration: 'June 2024 - February 2025',
    description: [
      'Engaged numerous students by developing an AR/VR application using C# and .NET for STEM events',
      'Designed an immersive 3D Gaming project in Unity, enhancing learning engagement',
      'Collaborated with tech educators to align .NET app features with the curriculum, increasing usability'
    ],
    technologies: ['Unity', 'C#', 'AR/VR', '3D Development'],
    achievements: [
      'Increased student engagement in STEM learning',
      'Improved learning retention through immersive experiences'
    ]
  },
  {
    id: '3',
    company: 'Cliftons Brisbane',
    position: 'IT Support Technician',
    location: 'Brisbane',
    duration: 'June 2024 - Present',
    description: [
      'Ensured system uptime across high-profile events by proactive IT/AV monitoring and support',
      'Diagnosed and resolved hardware, software, and network issues, improving client satisfaction',
      'Configured, deployed, and maintained enterprise-grade IT/AV systems',
      'Collaborated with cross-functional teams to integrate technology solutions and seamless operations'
    ],
    technologies: ['AV Systems', 'IT Support', 'Event Technology'],
    achievements: [
      'Achieved zero technical disruptions',
      'Improved client satisfaction scores',
      'Maintained seamless operations for large events'
    ]
  },
  {
    id: '4',
    company: 'Tai Lee Industrial Co., Ltd.',
    position: 'Administration Officer',
    location: 'New Taipei City',
    duration: 'March 2020 - May 2022',
    description: [
      'Optimized the inventory database to reduce data errors through system automation',
      'Streamlined workflows by introducing digital process management tools.',
      'Coordinated system integration and information flow across departments and external partners'
    ],
    technologies: ['Data Management', 'Process Optimization'],
    achievements: [
      'Significantly reduced data errors',
      'Improved workflow efficiency',
      'Enhanced cross-departmental communication'
    ]
  }
];

export const education: Education[] = [
  {
    id: '1',
    institution: 'Queensland University of Technology',
    degree: 'Master of Information Technology',
    location: 'Brisbane',
    duration: 'July 2023 - June 2025',
    gpa: '6.107 / 7.0',
    achievements: [
      'Executive Dean\'s Commendation for Academic Excellence',
      'Best Research Paper Award'
    ],
    coursework: ['Algorithms & Data Structures', 'Web & App Development', 'Cybersecurity']
  },
  {
    id: '2',
    institution: 'China University of Science and Technology',
    degree: 'Bachelor of Information Management',
    location: 'Taipei',
    duration: 'August 2019 - June 2021',
    gpa: '4.0 / 4.0',
    coursework: ['Business Management', 'Information Systems']
  }
];

export const skills: Skill[] = [
  // Programming Languages
  { name: 'Java', category: 'backend', level: 4, icon: '☕' },
  { name: 'JavaScript', category: 'frontend', level: 5, icon: '🟨' },
  { name: 'TypeScript', category: 'frontend', level: 5, icon: '🔷' },
  { name: 'Python', category: 'backend', level: 4, icon: '🐍' },
  { name: 'C++', category: 'backend', level: 4, icon: '⚙️' },
  { name: 'C#', category: 'backend', level: 4, icon: '🔵' },
  { name: 'HTML', category: 'frontend', level: 5, icon: '🌐' },
  { name: 'CSS', category: 'frontend', level: 5, icon: '🎨' },
  { name: 'SQL', category: 'backend', level: 4, icon: '🗄️' },

  // Frameworks, Libraries & Architecture
  { name: 'React', category: 'frontend', level: 5, icon: '⚛️' },
  { name: 'React Native', category: 'frontend', level: 4, icon: '📱' },
  { name: 'Next.js', category: 'frontend', level: 5, icon: '🔺' },
  { name: 'Node.js', category: 'backend', level: 4, icon: '🟢' },
  { name: 'Express.js', category: 'backend', level: 4, icon: '🚀' },
  { name: 'Auth.js', category: 'backend', level: 4, icon: '🔐' },
  { name: '.NET', category: 'backend', level: 4, icon: '🔷' },
  { name: 'MVC', category: 'backend', level: 4, icon: '🏗️' },
  { name: 'Bootstrap', category: 'frontend', level: 4, icon: '📐' },
  { name: 'Tailwind CSS', category: 'frontend', level: 5, icon: '💨' },
  { name: 'Unity', category: 'tools', level: 4, icon: '🎮' },

  // Databases & ORMs
  { name: 'PostgreSQL', category: 'backend', level: 4, icon: '🐘' },
  { name: 'MySQL', category: 'backend', level: 4, icon: '🗃️' },
  { name: 'Firebase', category: 'backend', level: 4, icon: '🔥' },
  { name: 'Convex', category: 'backend', level: 3, icon: '📊' },
  { name: 'Prisma ORM', category: 'backend', level: 4, icon: '🔺' },

  // Cloud & Backend Services
  { name: 'AWS S3', category: 'cloud', level: 4, icon: '☁️' },
  { name: 'Vercel', category: 'cloud', level: 5, icon: '▲' },
  { name: 'Google Cloud Platform', category: 'cloud', level: 4, icon: '🌤️' },
  { name: 'IAM', category: 'cloud', level: 3, icon: '🔑' },

  // APIs & Integration
  { name: 'REST APIs', category: 'backend', level: 5, icon: '🔗' },
  { name: 'CRUD Operations', category: 'backend', level: 5, icon: '🔄' },
  { name: 'Mux Video API', category: 'backend', level: 3, icon: '🎥' },
  { name: 'Spotify API', category: 'backend', level: 3, icon: '🎵' },
  { name: 'YouTube Data API', category: 'backend', level: 3, icon: '📺' },

  // Testing
  { name: 'Unit Testing', category: 'backend', level: 4, icon: '🧪' },
  { name: 'Functional Testing', category: 'backend', level: 4, icon: '⚗️' },

  // Data Analytics & Visualization
  { name: 'Tableau', category: 'tools', level: 4, icon: '📈' },
  { name: 'Power BI', category: 'tools', level: 4, icon: '📊' },

  // UI/UX & Prototyping Tools
  { name: 'Figma', category: 'tools', level: 4, icon: '🎨' },
  { name: 'Balsamiq', category: 'tools', level: 3, icon: '✏️' },

  // Productivity & Business Tools
  { name: 'Microsoft Excel', category: 'tools', level: 5, icon: '📗' },
  { name: 'Microsoft Word', category: 'tools', level: 5, icon: '📄' },
  { name: 'Microsoft 365 Dynamics', category: 'tools', level: 4, icon: '🏢' },
  { name: 'Notion', category: 'tools', level: 4, icon: '📝' },
  { name: 'Jira', category: 'tools', level: 4, icon: '📋' },
  { name: 'Scrum', category: 'soft', level: 4, icon: '🏃‍♂️' },

  // DevOps & CI/CD Tools
  { name: 'CLI', category: 'cloud', level: 4, icon: '💻' },
  { name: 'GitHub Actions', category: 'cloud', level: 4, icon: '⚡' },
  { name: 'CI/CD', category: 'cloud', level: 4, icon: '🔄' },

  // Developer Tools & AI
  { name: 'Git', category: 'tools', level: 5, icon: '📋' },
  { name: 'GitHub', category: 'tools', level: 5, icon: '🐙' },
  { name: 'Docker', category: 'cloud', level: 3, icon: '🐳' },
  { name: 'VS Code', category: 'tools', level: 5, icon: '💻' },
  { name: 'Cursor', category: 'tools', level: 4, icon: '🎯' },
  { name: 'PyCharm', category: 'tools', level: 4, icon: '🐍' },
  { name: 'Visual Studio', category: 'tools', level: 4, icon: '🔵' },
  { name: 'Copilot', category: 'tools', level: 4, icon: '👨‍💻' },
  { name: 'ChatGPT', category: 'tools', level: 5, icon: '🤖' },
  { name: 'OpenAI', category: 'tools', level: 4, icon: '🔮' },
  { name: 'Claude', category: 'tools', level: 5, icon: '🧠' },

  // Soft Skills
  { name: 'Team Collaboration', category: 'soft', level: 5, icon: '👥' },
  { name: 'Communication', category: 'soft', level: 5, icon: '💬' },
  { name: 'Problem Solving', category: 'soft', level: 5, icon: '🧩' },
  { name: 'Public Speaking', category: 'soft', level: 4, icon: '🎤' }
];

export const awards: Award[] = [
  {
    id: '1',
    title: 'QUT Executive Deans\' Commendation for Academic Excellence',
    organization: 'Queensland University of Technology',
    date: 'July 2025',
    location: 'Brisbane',
    description: 'Recognized for high academic performance in the Computer Science program.',
    imageUrl: '/2025 QUT Executive Deans Commendation for Academic Excellence.png'
  },
  {
    id: '2',
    title: 'QUT Best Research Paper Award',
    organization: 'Queensland University of Technology',
    date: 'October 2024',
    location: 'Brisbane',
    description: 'Awarded for research on university IT programs and industry needs at the 5th Annual Research in IT Practice Conference.',
    imageUrl: '/2024 QUT Best Research Papers and Outputs Awards.png'
  },
  {
    id: '3',
    title: 'QUT Executive Deans\' Commendation for Academic Excellence',
    organization: 'Queensland University of Technology',
    date: 'December 2023',
    location: 'Brisbane',
    description: 'Recognized for consistently high academic performance in the Master of IT program.',
    imageUrl: '/2023 QUT Executive Deans Commendation for Academic Excellence.png'
  },
  {
    id: '4',
    title: 'Second Prize in National Competition for Industrial Engineering and Management',
    organization: 'National College Student Competition',
    date: 'May 2020',
    location: 'Taipei',
    description: 'Recognized for innovation and technical expertise in the Information Systems Group.'
  }
];

export const certifications: Certification[] = [
  {
    id: '1',
    title: 'Deloitte Australia - Cyber Security Virtual Internship',
    organization: 'Deloitte',
    date: 'July 2025',
    credentialId: 'xoCwz9QQqEjBogJRF',
    imageUrl: '/Cyber security.png',
    description: 'Completed virtual internship program focusing on cybersecurity fundamentals, threat assessment, and security implementation strategies.'
  },
  {
    id: '2',
    title: 'Deloitte Australia - Data Analytics Virtual Internship',
    organization: 'Deloitte',
    date: 'July 2025',
    credentialId: 'GEIEHAdveFGVQyHBb',
    imageUrl: '/Data Analyst.png',
    description: 'Completed comprehensive data analytics program covering data visualization, statistical analysis, and business intelligence tools.'
  },
  {
    id: '3',
    title: 'Deloitte Australia - Technology Job Simulation',
    organization: 'Deloitte',
    date: 'July 2025',
    credentialId: 'njg83iGnBToSNz5t3',
    imageUrl: '/Coding Dvelopment.png',
    description: 'Participated in technology job simulation covering software development, system design, and technology consulting practices.'
  },
  {
    id: '4',
    title: 'Tata - GenAI Powered Data Analytics Virtual Internship',
    organization: 'Tata Group',
    date: 'July 2025',
    credentialId: 'DZe4jcSEd68tng2Yz',
    imageUrl: '/GenAI Powered Data Analytics.png',
    description: 'Completed advanced program in AI-powered data analytics, focusing on machine learning applications and generative AI in business intelligence.'
  }
];

export const volunteerWork: VolunteerWork[] = [
  {
    id: '1',
    organization: 'Something Tech',
    role: 'Campaign Volunteer',
    location: 'Brisbane',
    duration: 'August 2024',
    description: [
      'Organized and supported tech workshops, including IT/AV setup and speaker logistics',
      'Provided on-site tech support, ensuring smooth event flow and user experience'
    ]
  },
  {
    id: '2',
    organization: 'BeerOps Brisbane',
    role: 'Merchandise Table Volunteer',
    location: 'Brisbane',
    duration: 'July 2024',
    description: [
      'Managed merchandise sales and provided product info to attendees',
      'Assisted with logistics and handled cash/payment operations'
    ]
  },
  {
    id: '3',
    organization: 'Bookfest Brisbane Lifeline Australia',
    role: 'Customer Service Staff',
    location: 'Brisbane',
    duration: 'June 2024',
    description: [
      'Helped customers with bulk purchases, trolleys, and POS operations',
      'Coordinated with staff on inventory and restocking, ensuring smooth service'
    ]
  }
];

// Real projects showcase
export const projects: Project[] = [
  {
    id: 'ai-media-translation',
    number: 1,
    title: 'AI-Powered Media Translation & Dubbing Platform',
    description: 'An AI-driven platform enabling media translation, multilingual dubbing, and customized video playbook for global audiences.',
    longDescription: 'A comprehensive AI-powered platform that revolutionizes media localization through automated translation, natural-sounding multilingual dubbing, and customizable video playback experiences. Built for Braiv Tech to serve global media companies seeking efficient, high-quality localization solutions.',
    technologies: ['Next.js', 'TypeScript', 'Firebase', 'Google Cloud', 'RESTful API', 'CI/CD', 'Mux API', 'ElevenLabs AI Dubbing', 'Video Player Customization', 'UI/UX Design'],
    features: [
      'Responsive multilingual UI with real-time sync via Firebase/Google Cloud',
      'Custom video player themes using Mux API with branded playback',
      'Advanced caption and highlight color customization',
      'Translation API integration supporting multiple languages',
      'Document formatting preservation during translation',
      'AI-powered dubbing via ElevenLabs for natural-sounding voiceovers',
      'Optimized deployment pipelines for faster releases',
      'Performance-optimized API for smooth playback experience'
    ],
    githubUrl: undefined,
    liveUrl: 'https://www.braiv.co/',
    liveLabel: 'Product Website',
    imageUrl: '/1.png',
    category: 'fullstack',
    status: 'completed',
    highlights: [
      'Built responsive multilingual UI with real-time sync',
      'Developed custom video player themes with branded playback',
      'Integrated AI-powered dubbing for natural multilingual voiceovers',
      'Optimized deployment and API performance for production'
    ]
  },
  {
    id: 'crewai-travel-planner',
    number: 2,
    title: 'AI Travel Planner - Multi-Agent Trip Orchestration System',
    description: 'Intelligent multi-agent travel planning system powered by CrewAI, delivering personalized itineraries through collaborative AI agents',
    longDescription: 'An innovative AI-powered travel planning system built with CrewAI framework that revolutionizes trip planning through collaborative multi-agent intelligence. Features specialized AI agents working together to create personalized travel itineraries, research destinations, find accommodations, and optimize travel routes. Built to showcase expertise in advanced AI orchestration, agent-based systems, and practical AI applications for real-world travel industry solutions.',
    technologies: ['Python', 'CrewAI Framework', 'Multi-Agent Systems', 'AI Orchestration', 'Travel APIs', 'Natural Language Processing', 'Machine Learning', 'Agent Collaboration', 'Trip Planning Logic', 'API Integration'],
    features: [
      'Intelligent multi-agent travel planning orchestration',
      'Specialized AI agents for different travel planning aspects',
      'Collaborative agent workflows for comprehensive trip research',
      'Personalized itinerary generation based on preferences',
      'Destination research and recommendation system',
      'Accommodation and activity discovery through agent collaboration',
      'Travel route optimization with multi-agent coordination',
      'Real-time travel information integration and processing',
      'Advanced prompt engineering for travel-specific AI responses',
      'Scalable agent architecture for complex travel planning scenarios'
    ],
    githubUrl: 'https://github.com/yorkyorkex/trip_planner_from_scratch',
    liveUrl: undefined,
    imageUrl: '/25.png',
    category: 'backend',
    status: 'completed',
    highlights: [
      'Built intelligent multi-agent travel planning system with CrewAI',
      'Created specialized AI agents for comprehensive trip orchestration',
      'Developed collaborative workflows for personalized travel itineraries',
      'Demonstrated advanced AI agent coordination for real-world applications'
    ]
  },
  {
    id: 'crewai-multi-agent-system',
    number: 3,
    title: 'CrewAI Multi-Agent Intelligence Hub',
    description: 'Advanced multi-agent AI orchestration system integrating Ollama, Gemini, and OpenAI models for collaborative AI workflows',
    longDescription: 'A sophisticated multi-agent AI system built with CrewAI framework to demonstrate advanced artificial intelligence orchestration and collaborative agent workflows. Features seamless integration of multiple AI models including Ollama for local inference, Google Gemini for multimodal capabilities, and OpenAI for advanced reasoning. Built to showcase expertise in cutting-edge AI development, agent-based systems, and modern Python AI frameworks for complex problem-solving scenarios.',
    technologies: ['Python', 'CrewAI Framework', 'Ollama', 'Google Gemini', 'OpenAI API', 'Multi-Agent Systems', 'AI Orchestration', 'LangChain', 'Machine Learning', 'Natural Language Processing'],
    features: [
      'Multi-agent AI orchestration using CrewAI framework',
      'Integration with Ollama for local AI model inference',
      'Google Gemini API integration for multimodal AI capabilities',
      'OpenAI GPT integration for advanced reasoning and analysis',
      'Collaborative agent workflows with role-based specialization',
      'Advanced prompt engineering and chain-of-thought reasoning',
      'Scalable agent communication and task distribution',
      'Python-based AI development with modern frameworks',
      'Flexible model switching and API optimization',
      'Comprehensive AI workflow automation and management'
    ],
    githubUrl: 'https://github.com/yorkyorkex/crewai-tt',
    liveUrl: undefined,
    imageUrl: '/24.png',
    category: 'backend',
    status: 'completed',
    highlights: [
      'Built advanced multi-agent AI system with CrewAI framework',
      'Integrated multiple AI models: Ollama, Gemini, and OpenAI',
      'Demonstrated expertise in cutting-edge AI orchestration',
      'Created collaborative agent workflows for complex problem-solving'
    ]
  },
  {
    id: 'backroads-explorer',
    number: 4,
    title: 'BackRoads Explorer - Travel & Tourism Website',
    description: 'Modern travel website showcasing destinations and experiences with responsive React architecture',
    longDescription: 'A comprehensive travel and tourism platform built with React.js, designed to inspire wanderlust and showcase beautiful destinations. Features responsive design, interactive user interface, and optimized performance for seamless browsing across all devices. Built with Create React App and deployed on Netlify for reliable hosting and fast global access.',
    technologies: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Create React App', 'Netlify', 'Responsive Design', 'Modern Web Standards'],
    features: [
      'Interactive travel destination showcase',
      'Responsive design optimized for all device sizes',
      'Modern React component architecture with reusable components',
      'Fast loading performance with optimized asset management',
      'Professional travel-focused user interface design',
      'Cross-browser compatibility and web accessibility standards',
      'Netlify deployment with continuous integration pipeline',
      'SEO-friendly structure for better search visibility',
      'Mobile-first approach for optimal travel browsing experience'
    ],
    githubUrl: 'https://github.com/yorkyorkex/backroads-app',
    liveUrl: 'https://backroads-app-york.netlify.app/',
    imageUrl: '/12.png',
    category: 'web',
    status: 'completed',
    highlights: [
      'Built modern travel platform with React.js architecture',
      'Implemented responsive design for optimal mobile travel browsing',
      'Deployed production-ready application with Netlify hosting',
      'Demonstrated clean code practices with component-based design'
    ]
  },
  {
    id: 'chatconnect-messaging-app',
    number: 5,
    title: 'ChatConnect - Real-Time Messaging Application',
    description: 'Modern WhatsApp-inspired messaging application built with React, featuring real-time chat functionality and responsive design',
    longDescription: 'A feature-rich real-time messaging application inspired by WhatsApp, built with React and modern web technologies. Designed to demonstrate proficiency in building complex user interfaces, state management, and interactive communication features. Features a clean, intuitive interface that replicates the familiar messaging experience with modern web standards.',
    technologies: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Create React App', 'Real-time Communication', 'Responsive Design', 'Netlify'],
    features: [
      'Real-time messaging interface with familiar WhatsApp-like design',
      'Interactive chat components with message threading',
      'Contact list management and user profiles',
      'Responsive design optimized for mobile and desktop devices',
      'Modern React component architecture with hooks and state management',
      'Clean user interface with intuitive navigation patterns',
      'Message status indicators and timestamps',
      'Cross-browser compatibility and modern web standards',
      'Netlify deployment with continuous integration'
    ],
    githubUrl: 'https://github.com/yorkyorkex/whats-app',
    liveUrl: 'https://whats-app-york.netlify.app/',
    imageUrl: '/13.png',
    category: 'web',
    status: 'completed',
    highlights: [
      'Built real-time messaging interface with React fundamentals',
      'Implemented familiar WhatsApp-inspired user experience',
      'Demonstrated modern JavaScript and component-based architecture',
      'Deployed production-ready messaging application'
    ]
  },
  {
    id: 'reactcraft-studio',
    number: 6,
    title: 'ReactCraft Studio - E-Book Store',
    description: 'Interactive e-book store built with React fundamentals, demonstrating core React concepts and modern web development practices',
    longDescription: 'A comprehensive e-book store application showcasing fundamental React development skills and modern web application architecture. Built as part of a React course curriculum, this project demonstrates mastery of React components, state management, event handling, and responsive design. Features an intuitive user interface for browsing and managing digital book collections with clean, professional design.',
    technologies: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Create React App', 'Responsive Design', 'Modern Web Standards', 'Vercel Deployment'],
    features: [
      'Interactive e-book catalog with browsing functionality',
      'Responsive design optimized for all device sizes',
      'Component-based React architecture demonstrating best practices',
      'Modern JavaScript ES6+ features and React hooks',
      'Clean user interface with intuitive navigation',
      'State management for shopping cart and user interactions',
      'Event handling for user interactions and form processing',
      'Professional deployment pipeline with Vercel hosting',
      'Cross-browser compatibility and web standards compliance'
    ],
    githubUrl: 'https://github.com/yorkyorkex/react-course-project',
    liveUrl: 'https://react-course-project-sooty.vercel.app/',
    imageUrl: '/11.png',
    category: 'web',
    status: 'completed',
    highlights: [
      'Mastered React fundamentals through practical e-book store implementation',
      'Applied modern JavaScript and web development best practices',
      'Demonstrated component-based architecture and state management',
      'Successfully deployed production-ready application to Vercel'
    ]
  },
  {
    id: 'nova-ai-chat-assistant',
    number: 7,
    title: 'Nova Chat - Intelligent AI Assistant',
    description: 'Versatile AI chatbot with neon UI design, enabling seamless conversations across multiple domains from travel planning to code analysis',
    longDescription: 'An intelligent AI-powered chat assistant built with modern web technologies and integrated with advanced language models. Nova Chat features a sleek neon-themed interface and provides versatile conversational AI capabilities, supporting everything from travel planning and creative brainstorming to technical code explanations and content rewriting. Built for speed and user experience with Next.js and Vercel AI SDK.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Vercel AI SDK', 'AI/ML Integration', 'Responsive Design', 'Modern UI/UX', 'OpenAI API', 'Streaming Responses', 'Real-time Chat'],
    features: [
      'Intelligent conversational AI with multi-domain expertise',
      'Sleek neon-themed user interface design',
      'Real-time streaming responses for instant feedback',
      'Versatile functionality: trip planning, code explanation, brainstorming',
      'Content rewriting and text optimization capabilities',
      'Fast response times with optimized AI integration',
      'Clean, minimalist chat interface for enhanced UX',
      'Built with Next.js for optimal performance and SEO',
      'Vercel AI SDK integration for advanced AI features',
      'Responsive design compatible with all devices'
    ],
    githubUrl: 'https://github.com/yorkyorkex/chatbot',
    liveUrl: 'https://chatbot-beige-one-96.vercel.app/',
    imageUrl: '/10.png',
    category: 'web',
    status: 'completed',
    highlights: [
      'Built intelligent AI assistant with multi-domain conversational abilities',
      'Designed modern neon-themed UI for enhanced user engagement',
      'Integrated Vercel AI SDK for advanced streaming responses',
      'Developed versatile AI features supporting diverse use cases'
    ]
  },
  {
    id: 'propertyhub-rental-platform',
    number: 8,
    title: 'PropertyHub - Modern E-Commerce Rental Platform',
    description: 'Full-stack rental property platform with advanced search, favorites, and landlord contact features',
    longDescription: 'A comprehensive e-commerce rental platform built with Next.js and TypeScript, designed to streamline property rental processes. Features advanced property search and filtering, user favorites management, responsive design, and direct landlord communication. Built with modern web technologies and optimized for excellent user experience across all devices.',
    technologies: ['Next.js 14', 'React', 'TypeScript', 'Tailwind CSS', 'SQLite', 'Better-SQLite3', 'API Routes', 'Vercel', 'Responsive Design'],
    features: [
      'Advanced property search and filtering system',
      'User favorites management for saved properties',
      'Responsive design optimized for all devices',
      'Direct landlord contact functionality',
      'Detailed property information display (price, location, amenities)',
      'Modern UI with clean, intuitive design',
      'SQLite database integration for data persistence',
      'RESTful API routes for seamless data management',
      'Vercel deployment for reliable hosting'
    ],
    githubUrl: 'https://github.com/yorkyorkex/E-commerce-Rental-Website',
    liveUrl: 'https://e-commerce-rental-website.vercel.app/',
    imageUrl: '/9.png',
    category: 'fullstack',
    status: 'completed',
    highlights: [
      'Built comprehensive rental property search platform',
      'Implemented advanced filtering and favorites system',
      'Designed modern responsive UI for optimal user experience',
      'Integrated SQLite database with RESTful API architecture'
    ]
  },
  {
    id: 'ai-dice-agent-mcp',
    number: 9,
    title: 'AI Dice Agent - MCP Server for Claude Desktop',
    description: 'Intelligent AI agent providing dice rolling functionality through Model Context Protocol for Claude Desktop applications',
    longDescription: 'An advanced AI agent built as a Model Context Protocol (MCP) server that seamlessly integrates with Claude Desktop to provide intelligent dice rolling capabilities. Designed for tabletop gaming, probability simulations, and random number generation with AI-assisted decision making. Features comprehensive dice support, interactive web interface, and smart gaming assistance.',
    technologies: ['TypeScript', 'Node.js', 'MCP Protocol', 'Vercel', 'Web API', 'Claude Desktop', 'AI Integration', 'Server Development'],
    features: [
      'AI-powered Model Context Protocol (MCP) server implementation',
      'Intelligent dice rolling with contextual game assistance',
      'Support for standard gaming dice (d2, d4, d6, d8, d10, d12, d20, d100)',
      'Custom dice configuration with AI-suggested optimal settings',
      'Smart multiple dice rolling with probability analysis',
      'Interactive web interface for testing agent functionality',
      'Real-time AI-assisted gaming decisions and recommendations',
      'Seamless Claude Desktop integration for natural language gaming',
      'Vercel deployment with reliable cloud hosting'
    ],
    githubUrl: undefined,
    liveUrl: 'https://rolldice-mcpserver-seven.vercel.app/',
    liveLabel: 'Live Demo',
    imageUrl: '/8.png',
    category: 'backend',
    status: 'completed',
    highlights: [
      'Built intelligent AI agent for Claude Desktop integration',
      'Implemented advanced Model Context Protocol (MCP) server',
      'Created AI-assisted dice system for enhanced gaming experience',
      'Developed comprehensive testing interface with real-time AI feedback'
    ]
  },
  {
    id: 'wizard-budget',
    number: 10,
    title: 'Wizard Budget – Cross-Platform Personal Finance Management Mobile App',
    description: 'A cross-platform mobile application for tracking income and expenses, budgeting, and visualizing personal finance trends with secure MySQL-powered data management.',
    longDescription: 'A comprehensive personal finance management app designed for cross-platform mobile use. Features secure user authentication, persistent data storage, and interactive financial dashboards. Built with React Native and Expo for optimal mobile performance and user experience.',
    technologies: ['React Native', 'Expo', 'Node.js', 'Express.js', 'MySQL', 'RESTful API', 'SQL', 'Authentication', 'Data Visualization', 'Mobile UI Design'],
    features: [
      'Cross-platform mobile budget tracking for income and expenses',
      'Secure user authentication and session management',
      'Persistent data storage using MySQL database',
      'RESTful API integration for seamless data synchronization',
      'Interactive dashboards with visualized financial insights',
      'Transaction categorization and analysis tools',
      'Mobile-optimized UI/UX design for enhanced usability',
      'Real-time financial data updates and notifications'
    ],
    githubUrl: 'https://github.com/yorkyorkex/budget',
    liveUrl: undefined,
    imageUrl: '/2.png',
    category: 'mobile',
    status: 'completed',
    highlights: [
      'Designed cross-platform mobile budget tracking app',
      'Implemented secure authentication with MySQL backend',
      'Built interactive dashboards for financial insights',
      'Applied mobile UI/UX principles for better engagement'
    ]
  },
  {
    id: 'interactive-3d-building',
    number: 11,
    title: 'Interactive 3D Building Visualization & AR/VR Simulation Platform',
    description: 'An immersive 3D building visualization system with BIM/IFC integration and AR/VR simulation using Tilt Five.',
    longDescription: 'A cutting-edge 3D visualization platform that transforms architectural data into immersive interactive experiences. Features comprehensive BIM/IFC integration for accurate building representation and revolutionary AR/VR simulation capabilities using Tilt Five hardware for unprecedented architectural visualization.',
    technologies: ['Unity 3D', 'C#', '.NET Framework', 'BIM/IFC Integration', 'AR/VR Simulation', 'Tilt Five', 'Prefab System', 'Git', '3D Modeling', 'UI Interaction Design'],
    features: [
      '3D interactive building visualization system in Unity',
      'Detailed exploration of architectural structures',
      'BIM/IFC model data integration for accurate representation',
      'AR/VR simulation using Tilt Five hardware',
      'Immersive building walkthrough experiences',
      'C# scripts for object interactions and camera movement',
      'Building component highlighting and selection',
      '.NET framework integration for complex data processing',
      'Performance-optimized 3D rendering and interactivity'
    ],
    githubUrl: 'https://unity.com/',
    liveUrl: 'https://www.tiltfive.com/',
    githubLabel: 'Development Engine',
    liveLabel: 'AR Device',
    imageUrl: '/3.png',
    category: 'ar-vr',
    status: 'completed',
    highlights: [
      'Developed 3D interactive building visualization in Unity',
      'Integrated BIM/IFC model data for accurate architecture',
      'Implemented AR/VR simulation with Tilt Five hardware',
      'Created C# scripts for enhanced object interactions'
    ]
  },
  {
    id: 'entertainer-website',
    number: 12,
    title: 'Personal Website of an Entertainer',
    description: 'Professional website for a Korean entertainer showcasing music, acting career, and fan engagement',
    longDescription: 'A beautifully designed personal website for IU (Lee Ji-eun), a Korean artist. Features elegant design with gradient backgrounds, professional portfolio sections, and multimedia content showcase. Built with modern web technologies and optimized for fan engagement.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Responsive Design', 'Modern UI/UX'],
    features: [
      'Elegant gradient background design',
      'Professional artist portfolio showcase',
      'Responsive design for all devices',
      'Multi-page navigation system',
      'Interactive user interface',
      'Professional typography and layout',
      'Fan-focused content organization',
      'Modern web design principles'
    ],
    githubUrl: 'https://github.com/yorkyorkex/my-app',
    liveUrl: 'https://my-app-bay-six-92.vercel.app/',
    imageUrl: '/4.png',
    category: 'web',
    status: 'completed',
    highlights: [
      'Professional entertainer showcase',
      'Elegant visual design',
      'Fan engagement focused',
      'Modern web technologies'
    ]
  },
  {
    id: 'team-project-management',
    number: 13,
    title: 'Team Project Management System',
    description: 'Comprehensive project management application for team collaboration',
    longDescription: 'A full-stack project management system designed for teams to collaborate effectively. Features real-time updates, task management, team communication, and project tracking with modern UI/UX design.',
    technologies: ['React', 'Next.js', 'TypeScript', 'Firebase', 'MySQL', 'Tailwind CSS', 'Real-time Database'],
    features: [
      'Real-time project collaboration',
      'Task creation and assignment',
      'Team member management',
      'Project progress tracking',
      'Interactive dashboard',
      'Responsive design',
      'User authentication and authorization',
      'Notification system'
    ],
    githubUrl: 'https://github.com/yorkyorkex/project-managment-app',
    liveUrl: 'https://project-managment-app-theta.vercel.app/',
    imageUrl: '/5.png',
    category: 'fullstack',
    status: 'completed',
    highlights: [
      'Real-time collaboration features',
      'Comprehensive project tracking',
      'Modern team management tools',
      'Scalable Firebase backend'
    ]
  },
  {
    id: 'reviews-carousel-react',
    number: 14,
    title: 'Reviews Carousel - Interactive Customer Testimonials',
    description: 'Dynamic React application featuring an interactive reviews carousel with seamless navigation and random selection functionality',
    longDescription: 'An elegant customer reviews carousel built with React to demonstrate advanced state management and user interaction patterns. Features smooth navigation through testimonials, random review discovery, and responsive design. Built to showcase mastery of React fundamentals including array manipulation, state control, and component-based architecture while creating an engaging user experience for customer feedback display.',
    technologies: ['React', 'JavaScript ES6+', 'CSS3', 'HTML5', 'React Hooks', 'State Management', 'Component Architecture', 'React Icons', 'Responsive Design'],
    features: [
      'Interactive reviews carousel with smooth navigation',
      'Previous/Next navigation with circular array traversal',
      'Random review selection for content discovery',
      'Dynamic rendering of customer testimonials',
      'Responsive design optimized for all devices',
      'Clean testimonial display with images, names, and job titles',
      'React state management for current review index',
      'Modulus operator implementation for seamless cycling',
      'Modern JavaScript array manipulation techniques',
      'Professional UI design for customer feedback showcase'
    ],
    githubUrl: 'https://github.com/yorkyorkex/03-reviews',
    liveUrl: 'https://03-reviews-york.netlify.app/',
    imageUrl: '/17.png',
    category: 'web',
    status: 'completed',
    highlights: [
      'Built interactive reviews carousel with React state management',
      'Implemented circular navigation using modulus operator for seamless cycling',
      'Created dynamic customer testimonial showcase with professional design',
      'Demonstrated advanced array manipulation and user interaction patterns'
    ]
  },
  {
    id: 'tours-explorer-react',
    number: 15,
    title: 'Tours Explorer - Interactive Travel Showcase',
    description: 'Dynamic React application for exploring and managing tour information with API integration and interactive features',
    longDescription: 'A comprehensive tour management React application showcasing advanced React concepts through real-world travel industry functionality. Features dynamic API data fetching, interactive tour management, and responsive design. Built to demonstrate proficiency in React state management, component lifecycle, user interactions, and modern JavaScript practices with a focus on practical travel booking interface design.',
    technologies: ['React', 'JavaScript ES6+', 'Vite', 'Fetch API', 'CSS3', 'HTML5', 'React Hooks', 'State Management', 'Component Architecture', 'API Integration'],
    features: [
      'Dynamic tour data fetching from external API',
      'Interactive tour list with individual management capabilities',
      'Remove tour functionality with state updates',
      'Expandable tour descriptions with "Read More" feature',
      'Loading state handling with dedicated components',
      'Re-fetch functionality for data refresh',
      'Responsive design optimized for travel browsing',
      'Component-based architecture (App, Tours, Tour, Loading)',
      'Modern React patterns and best practices',
      'User-friendly travel interface design'
    ],
    githubUrl: 'https://github.com/yorkyorkex/02-tours',
    liveUrl: 'https://02-tours-york.netlify.app/',
    imageUrl: '/16.png',
    category: 'web',
    status: 'completed',
    highlights: [
      'Built interactive tour management system with React fundamentals',
      'Implemented API data fetching with loading states and error handling',
      'Created dynamic user interactions for tour exploration and management',
      'Applied modern JavaScript and component-based architecture patterns'
    ]
  },
  {
    id: 'birthday-buddy-react',
    number: 16,
    title: 'Birthday Buddy - React Fundamentals Showcase',
    description: 'Interactive React application for managing birthday lists, demonstrating core React concepts and state management',
    longDescription: 'A clean, educational React application built to demonstrate fundamental React concepts through a practical birthday management interface. Features dynamic state management, component composition, and responsive design while teaching essential React skills through hands-on implementation. Built with Vite for optimal development experience and modern JavaScript practices.',
    technologies: ['React', 'Vite', 'JavaScript ES6+', 'CSS3', 'HTML5', 'React Hooks', 'State Management', 'Component Architecture', 'Responsive Design'],
    features: [
      'Dynamic birthday list management with React state',
      'Interactive person cards with responsive image rendering',
      'Real-time counter showing number of people in the list',
      'Clear all functionality with state reset',
      'Component-based architecture demonstrating React best practices',
      'Modern JavaScript ES6+ features and React hooks',
      'Clean, intuitive user interface design',
      'Vite build system for fast development and optimal performance',
      'Educational code structure ideal for learning React fundamentals'
    ],
    githubUrl: 'https://github.com/yorkyorkex/01-birthday-buddy',
    liveUrl: 'https://01-birthday-buddy-york.netlify.app/',
    imageUrl: '/15.png',
    category: 'web',
    status: 'completed',
    highlights: [
      'Mastered React fundamentals through practical birthday list implementation',
      'Demonstrated state management and component composition patterns',
      'Built educational showcase with clean, reusable React components',
      'Applied modern JavaScript and Vite for optimized development workflow'
    ]
  },
  {
    id: 'task-management-mobile',
    number: 17,
    title: 'Task Management Mobile Application',
    description: 'Mobile-optimized task management application with modern UX',
    longDescription: 'A mobile-first task management application built with modern web technologies. Features intuitive touch interface, offline capability, and seamless task organization for productivity on-the-go.',
    technologies: ['React', 'PWA', 'TypeScript', 'CSS3', 'Local Storage', 'Service Workers'],
    features: [
      'Mobile-first responsive design',
      'Touch-optimized interface',
      'Offline functionality',
      'Task creation and organization',
      'Progress tracking',
      'Category management',
      'Priority settings',
      'Dark/Light theme support'
    ],
    githubUrl: 'https://github.com/yorkyorkex/todo-mobile-app',
    liveUrl: 'https://todo-mobile-app.vercel.app/',
    imageUrl: '/6.png',
    category: 'mobile',
    status: 'completed',
    highlights: [
      'Mobile-optimized UX',
      'Progressive Web App',
      'Offline-first approach',
      'Intuitive task management'
    ]
  },
  {
    id: 'portfolio-website',
    number: 18,
    title: 'Portfolio Website',
    description: 'Professional portfolio website showcasing development skills and experience',
    longDescription: 'A modern, responsive portfolio website built with Next.js and TypeScript. Features dark mode, dynamic skills showcase, and comprehensive project documentation. Optimized for performance and SEO with clean, professional design.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'React', 'Vercel'],
    features: [
      'Dark mode by default with theme toggle',
      'Dynamic skills showcase with 60+ technologies',
      'Responsive design optimized for all devices',
      'Performance optimized with Next.js',
      'SEO optimization and metadata',
      'Interactive animations and transitions',
      'Professional typography and design system'
    ],
    githubUrl: 'https://github.com/yorkyorkex/my-portfolio-website',
    liveUrl: 'https://my-portfolio-website-livid-two.vercel.app/',
    imageUrl: '/7.png',
    category: 'web',
    status: 'completed',
    highlights: [
      'Modern Next.js 14 architecture',
      'Comprehensive skill showcase',
      'Professional design system',
      'Performance optimized'
    ]
  },
  {
    id: 'advanced-react-mastery',
    number: 19,
    title: 'Advanced React Mastery - Interactive Learning Showcase',
    description: 'Comprehensive React learning project demonstrating 15 advanced concepts through interactive examples and hands-on implementations',
    longDescription: 'An extensive React learning showcase featuring 15 interactive projects that demonstrate mastery of advanced React concepts and modern development practices. Built with Vite for optimal development experience, this project serves as a comprehensive portfolio of React skills including hooks, state management, context patterns, and component architecture. Each mini-project focuses on specific React fundamentals while showcasing clean code practices and modern JavaScript implementation.',
    technologies: ['React', 'JavaScript ES6+', 'Vite', 'CSS3', 'HTML5', 'React Hooks', 'Context API', 'React Router', 'Component Architecture', 'Modern Web Standards'],
    features: [
      'Interactive showcase of 15 React concept demonstrations',
      'Advanced React hooks implementation (useState, useEffect, useRef, useContext, useReducer)',
      'Modern state management patterns and best practices',
      'Context API and reducer patterns for complex state handling',
      'Conditional rendering and dynamic component behavior',
      'Form handling and user interaction patterns',
      'React Router integration for navigation',
      'Vite build system for fast development and optimal bundling',
      'Clean, modular component architecture',
      'Educational code structure ideal for learning and reference'
    ],
    githubUrl: 'https://github.com/yorkyorkex/03-advanced-react',
    liveUrl: 'https://react-udemy-project.netlify.app/',
    imageUrl: '/14.png',
    category: 'web',
    status: 'completed',
    highlights: [
      'Mastered 15 advanced React concepts through hands-on implementation',
      'Demonstrated modern React hooks and state management patterns',
      'Built educational showcase with clean, reusable component architecture',
      'Applied Vite for optimized development workflow and performance'
    ]
  },
  {
    id: 'accordion-q-and-a-react',
    number: 20,
    title: 'Accordion Q&A - Interactive FAQ Component',
    description: 'Dynamic React accordion component for FAQ sections with expand/collapse functionality and advanced single-question display mode',
    longDescription: 'An interactive FAQ accordion component built with React to demonstrate advanced state management and user interface patterns. Features dynamic question/answer toggling, conditional rendering, and an optional single-question display mode. Built to showcase mastery of React hooks, component composition, and interactive UI design while creating an engaging user experience for content organization and display.',
    technologies: ['React', 'JavaScript ES6+', 'Vite', 'CSS3', 'HTML5', 'React Hooks', 'State Management', 'Component Architecture', 'Conditional Rendering'],
    features: [
      'Interactive question/answer toggle functionality with smooth transitions',
      'Dynamic rendering of FAQ data from imported array',
      'Individual question expand/collapse with state management',
      'Optional advanced single-question display mode',
      'Responsive design optimized for all devices',
      'Clean, accessible UI with semantic markup',
      'React useState hook for component state control',
      'Reusable SingleQuestion component architecture',
      'Conditional rendering for show/hide answer functionality',
      'Professional FAQ interface design for content organization'
    ],
    githubUrl: 'https://github.com/yorkyorkex/04-accordion',
    liveUrl: 'https://benevolent-bublanina-8df163.netlify.app/',
    imageUrl: '/18.png',
    category: 'web',
    status: 'completed',
    highlights: [
      'Built interactive FAQ accordion with React state management',
      'Implemented dynamic toggle functionality with conditional rendering',
      'Created reusable component architecture with SingleQuestion components',
      'Demonstrated advanced React patterns with optional single-question display mode'
    ]
  },
  {
    id: 'menu-filter-react',
    number: 21,
    title: 'MenuCraft - Dynamic Restaurant Menu Filtering System',
    description: 'Interactive React menu application with dynamic filtering, category management, and responsive design for restaurant interfaces',
    longDescription: 'A sophisticated restaurant menu filtering application built with React to demonstrate advanced state management, data manipulation, and user interface design. Features dynamic category-based filtering, unique category extraction using JavaScript Set objects, and responsive design. Built to showcase mastery of React components, props handling, and practical data filtering techniques while creating an engaging culinary browsing experience.',
    technologies: ['React', 'JavaScript ES6+', 'Vite', 'CSS3', 'HTML5', 'React Hooks', 'State Management', 'Component Architecture', 'Data Filtering', 'Set Objects'],
    features: [
      'Dynamic menu item rendering with responsive grid layout',
      'Category-based filtering with interactive button controls',
      'Unique category extraction using JavaScript Set objects',
      'All items view and category-specific filtering',
      'Component-based architecture (Title, Menu, MenuItem, Categories)',
      'React useState for dynamic state management',
      'Prop passing between parent and child components',
      'Responsive design optimized for restaurant displays',
      'Clean, professional UI design for culinary presentation',
      'Efficient data transformation and filtering algorithms'
    ],
    githubUrl: 'https://github.com/yorkyorkex/05-menu',
    liveUrl: 'https://visionary-quokka-7e8d54.netlify.app/',
    imageUrl: '/19.png',
    category: 'web',
    status: 'completed',
    highlights: [
      'Built dynamic menu filtering system with React state management',
      'Implemented unique category extraction using JavaScript Set objects',
      'Created component-based architecture with efficient prop handling',
      'Demonstrated advanced data filtering and transformation techniques'
    ]
  },
  {
    id: 'tabs-experience-showcase',
    number: 22,
    title: 'TabsNavigator - Interactive Job Experience Showcase',
    description: 'Dynamic React tabs component displaying job experience information with API integration, loading states, and smooth navigation',
    longDescription: 'A sophisticated job experience showcase built with React to demonstrate advanced state management, asynchronous data handling, and interactive tab navigation. Features dynamic job information display, API data fetching with loading states, and unique ID generation using UUID. Built to showcase mastery of React hooks, component composition, and real-world data integration while creating an engaging professional experience presentation.',
    technologies: ['React', 'JavaScript ES6+', 'Fetch API', 'UUID Library', 'React Hooks', 'State Management', 'Component Architecture', 'Async/Await', 'Loading States'],
    features: [
      'Dynamic job information display with interactive tab navigation',
      'Asynchronous data fetching from external API with loading states',
      'React useState and useEffect hooks for state management',
      'Unique ID generation using UUID library for data integrity',
      'Job duties rendering with dedicated component architecture',
      'Smooth tab switching between different job entries',
      'Professional job details display (company, dates, title, duties)',
      'Responsive design optimized for professional portfolios',
      'Clean, modular component structure for maintainability',
      'Error handling and loading state management'
    ],
    githubUrl: 'https://github.com/yorkyorkex/06-tabs',
    liveUrl: 'https://06-tabs-york.netlify.app/',
    imageUrl: '/20.png',
    category: 'web',
    status: 'completed',
    highlights: [
      'Built interactive job experience showcase with React tabs navigation',
      'Implemented asynchronous API data fetching with loading states',
      'Created dynamic job information display with UUID integration',
      'Demonstrated advanced React hooks and component composition patterns'
    ]
  },
  {
    id: 'image-slider-carousel-react',
    number: 23,
    title: 'Interactive Image Slider - Dynamic Carousel Component',
    description: 'Responsive React image carousel with smooth transitions, navigation controls, and multiple data configuration options for dynamic content display',
    longDescription: 'A sophisticated image slider component built with React showcasing advanced carousel functionality and user interaction patterns. Features smooth CSS transform-based transitions, intuitive navigation controls, and flexible data configuration supporting multiple array sizes. Demonstrates mastery of React state management, event handling, and CSS animations to create an engaging, responsive user experience for image galleries and content showcases.',
    technologies: ['React', 'JavaScript ES6+', 'Vite', 'CSS3', 'HTML5', 'React Hooks', 'Transform Animations', 'State Management', 'Event Handling', 'Responsive Design'],
    features: [
      'Smooth CSS transform-based slide transitions with translateX animations',
      'Interactive navigation with previous/next button controls',
      'Dynamic rendering from multiple data arrays (shortList, list, longList)',
      'React useState hook for current slide position tracking',
      'Responsive design optimized for all screen sizes',
      'Programmatic slide navigation and position control',
      'Clean component architecture with reusable slider logic',
      'Event handling for user interactions and navigation',
      'Professional carousel UI with intuitive user experience',
      'Flexible data structure supporting various content types'
    ],
    githubUrl: 'https://github.com/yorkyorkex/07-slider',
    liveUrl: 'https://07-slider-york.netlify.app/',
    imageUrl: '/21.png',
    category: 'web',
    status: 'completed',
    highlights: [
      'Mastered CSS transform animations for smooth slider transitions',
      'Implemented flexible data configuration with multiple array support',
      'Built intuitive navigation controls with React state management',
      'Created responsive carousel component with professional UX design'
    ]
  },
  {
    id: 'lorem-ipsum-generator',
    number: 24,
    title: 'Lorem Ipsum Text Generator - Dynamic Content Creation Tool',
    description: 'Interactive React text generation tool for creating Lorem Ipsum placeholder content with customizable paragraph controls',
    longDescription: 'A practical Lorem Ipsum text generator built with React to demonstrate form handling, state management, and dynamic content generation. Features customizable paragraph count selection with validation, array-based text generation, and responsive design. Built to showcase mastery of React controlled components, user input handling, and practical utility application development for web designers and developers.',
    technologies: ['React', 'JavaScript ES6+', 'Vite', 'CSS3', 'HTML5', 'React Hooks', 'Form Handling', 'State Management', 'Input Validation', 'Array Manipulation'],
    features: [
      'Dynamic Lorem Ipsum text generation with customizable paragraph count',
      'Interactive form with number input validation and range controls',
      'React controlled components for user input handling',
      'Dynamic content rendering based on user specifications',
      'Responsive design optimized for various screen sizes',
      'Professional utility interface for web development workflow',
      'Real-time text generation without page refresh',
      'Clean, minimalist design focusing on functionality',
      'Array-based paragraph generation with consistent formatting',
      'Input validation ensuring proper paragraph count limits'
    ],
    githubUrl: 'https://github.com/yorkyorkex/08-lorem-ipsum',
    liveUrl: 'https://08-lorem-ipsum-york.netlify.app/',
    imageUrl: '/22.png',
    category: 'web',
    status: 'completed',
    highlights: [
      'Built practical text generation utility with React form handling',
      'Implemented controlled components with input validation',
      'Created dynamic content generation based on user specifications',
      'Demonstrated array manipulation and responsive utility design'
    ]
  },
  {
    id: 'chromacraft-color-generator',
    number: 25,
    title: 'ChromaCraft - Advanced Color Palette Generator',
    description: 'Interactive React color palette generator with custom shade generation, color theory, and design workflow integration',
    longDescription: 'A sophisticated color palette generator built with React to demonstrate advanced form handling, external library integration, and color theory application. Features intelligent shade generation using the Values.js library, color manipulation algorithms, and practical design workflow tools. Built to showcase mastery of React state management, external API integration, and professional design utility development for web designers and developers.',
    technologies: ['React', 'JavaScript ES6+', 'Values.js Library', 'Vite', 'CSS3', 'HTML5', 'React Hooks', 'Form Handling', 'Color Theory', 'Design Systems'],
    features: [
      'Intelligent color palette generation with customizable shade variations',
      'Advanced color input handling with hex color validation',
      'Integration with Values.js library for precise color calculations',
      'Dynamic shade generation with tint and tone variations',
      'Interactive color cards with click-to-copy functionality',
      'Professional color picker interface for design workflows',
      'Real-time color preview and palette updates',
      'Responsive design optimized for designer productivity',
      'Color accessibility and contrast considerations',
      'Clean, modern interface focused on design professional needs'
    ],
    githubUrl: 'https://github.com/yorkyorkex/09-color-generator',
    liveUrl: 'https://09-color-generator-york.netlify.app/',
    imageUrl: '/23.png',
    category: 'web',
    status: 'completed',
    highlights: [
      'Built advanced color palette generator with Values.js integration',
      'Implemented intelligent shade generation and color theory application',
      'Created professional design utility with click-to-copy functionality',
      'Demonstrated external library integration and color manipulation algorithms'
    ]
  },
  {
    id: 'grocery-list-pro',
    number: 26,
    title: 'GroceryList Pro - Smart Shopping List Manager',
    description: 'Interactive React shopping list application with dynamic item management, add/edit/delete functionality, and local storage persistence',
    longDescription: 'A practical grocery shopping list manager built with React to demonstrate CRUD operations, state management, and local storage integration. Features dynamic item addition and removal, edit functionality with intuitive user interactions, and persistent data storage. Built to showcase mastery of React fundamentals, form handling, and practical application development for everyday productivity tasks.',
    technologies: ['React', 'JavaScript ES6+', 'CSS3', 'HTML5', 'React Hooks', 'Local Storage', 'State Management', 'Form Handling', 'CRUD Operations', 'Component Architecture'],
    features: [
      'Dynamic grocery item management with add/edit/delete functionality',
      'Interactive shopping list with real-time updates',
      'Local storage integration for persistent data across sessions',
      'Intuitive user interface for quick grocery list management',
      'React useState hooks for component state management',
      'Form handling with controlled components',
      'Responsive design optimized for mobile shopping experience',
      'Clean, minimalist interface focusing on productivity',
      'Item completion tracking for shopping progress',
      'Efficient CRUD operations with immediate visual feedback'
    ],
    githubUrl: 'https://github.com/yorkyorkex/10-grocery-bud',
    liveUrl: 'https://10-grocery-bud-yorkyorkex.netlify.app/',
    imageUrl: '/26.png',
    category: 'web',
    status: 'completed',
    highlights: [
      'Built practical shopping list manager with React CRUD operations',
      'Implemented local storage for persistent grocery list data',
      'Created intuitive mobile-optimized interface for shopping productivity',
      'Demonstrated form handling and dynamic state management patterns'
    ]
  },
  {
    id: 'navcraft-responsive-navigation',
    number: 27,
    title: 'NavCraft - Responsive Navigation Component System',
    description: 'Advanced React navigation component with responsive design, mobile hamburger menu, and smooth animations for modern web applications',
    longDescription: 'A sophisticated navigation component system built with React to demonstrate advanced responsive design patterns, mobile-first navigation solutions, and smooth user interactions. Features responsive breakpoint handling, hamburger menu animations, and clean component architecture. Built to showcase mastery of React state management, CSS media queries, and modern navigation UX patterns essential for professional web development.',
    technologies: ['React', 'JavaScript ES6+', 'CSS3', 'HTML5', 'React Hooks', 'Responsive Design', 'Mobile Navigation', 'CSS Animations', 'Component Architecture', 'Media Queries'],
    features: [
      'Responsive navigation with mobile-first design approach',
      'Interactive hamburger menu with smooth open/close animations',
      'Dynamic viewport-based navigation switching',
      'React useState hooks for navigation state management',
      'Clean component architecture with reusable navigation logic',
      'CSS media queries for responsive breakpoint handling',
      'Touch-friendly mobile navigation interface',
      'Professional navigation styling with modern design patterns',
      'Cross-browser compatibility and accessibility features',
      'Optimized performance with efficient state updates'
    ],
    githubUrl: 'https://github.com/yorkyorkex/11-navbar',
    liveUrl: 'https://11-navbar-yorkyorkex.netlify.app/',
    imageUrl: '/27.png',
    category: 'web',
    status: 'completed',
    highlights: [
      'Built responsive navigation system with mobile hamburger menu',
      'Implemented smooth animations and viewport-based navigation switching',
      'Created professional component architecture for reusable navigation',
      'Demonstrated advanced CSS media queries and responsive design patterns'
    ]
  },
  {
    id: 'interactive-sidebar-navigation',
    number: 28,
    title: 'SideBarMaster - Interactive Sidebar Navigation System',
    description: 'Modern React sidebar component with smooth toggle animations, responsive design, and intuitive user interaction patterns',
    longDescription: 'A sophisticated sidebar navigation system built with React to demonstrate advanced UI component development and user interaction design. Features smooth toggle animations, responsive sidebar behavior, and modern navigation patterns. Built to showcase mastery of React state management, CSS animations, and contemporary web application navigation solutions for enhanced user experience.',
    technologies: ['React', 'JavaScript ES6+', 'CSS3', 'HTML5', 'React Hooks', 'State Management', 'CSS Animations', 'Responsive Design', 'Component Architecture', 'User Interface Design'],
    features: [
      'Interactive sidebar with smooth toggle animations',
      'Responsive design adapting to different screen sizes',
      'React state management for sidebar open/close functionality',
      'Modern navigation patterns with intuitive user interactions',
      'Clean component architecture with reusable sidebar logic',
      'CSS transitions and animations for enhanced user experience',
      'Touch-friendly mobile sidebar interaction',
      'Professional styling with contemporary design principles',
      'Accessibility features for keyboard navigation',
      'Optimized performance with efficient state handling'
    ],
    githubUrl: 'https://github.com/yorkyorkex/12-sidebar',
    liveUrl: 'https://12-sidebar-yorkyorkex.netlify.app/',
    imageUrl: '/28.png',
    category: 'web',
    status: 'completed',
    highlights: [
      'Built interactive sidebar system with smooth toggle animations',
      'Implemented responsive navigation patterns for modern web applications',
      'Created intuitive user interaction design with React state management',
      'Demonstrated advanced CSS animations and component architecture'
    ]
  }
];

export const references: Reference[] = [
  {
    name: 'James Xabregas',
    position: 'Chief Technology Officer',
    company: 'Braiv Tech Pty Ltd',
    email: 'james@braiv.co',
    phone: '+61 409 475 012',
    relationship: 'Supervised my role as a Software Developer, overseeing my contributions to front-end and back-end projects.'
  },
  {
    name: 'Ghislain Pourbaix',
    position: 'Venue Manager',
    company: 'Cliftons Brisbane',
    email: 'ghislain.pourbaix@cliftons.com',
    phone: '+61 413 455 093',
    relationship: 'Oversaw my work as an IT Support Technician, focusing on event technology operations and technical coordination.'
  },
  {
    name: 'Ann Stevens',
    position: 'Chief Executive Officer',
    company: 'Imagine Realities',
    email: 'ann.stevens@imaginerealities.com.au',
    phone: '+61 419 640 139',
    relationship: 'Mentored me in Unity development for AR/VR projects under the \'Girls Day Out in STEM\' initiative.'
  }
];