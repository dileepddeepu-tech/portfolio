import {
  FaJava, FaPython, FaHtml5, FaCss3Alt, FaJsSquare, FaGitAlt, FaGithub, FaLinkedin,
  FaEnvelope, FaCode, FaDatabase, FaBrain, FaUsers, FaNetworkWired,
} from 'react-icons/fa';
import {
  SiLeetcode, SiC, SiReact, SiNodedotjs, SiDjango,
  SiMysql, SiOpenai, SiClaude, SiHackerrank,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

export const personalInfo = {
  name: 'Dileep D',
  title: 'Computer Science Engineering Student',
  subtitle: 'Web Developer | Django | ML & IoT Enthusiast',
  intro:
    'Motivated Computer Science undergraduate with hands-on experience in web development, IoT applications, and Django-based software development. Strong foundation in Data Structures and Algorithms, problem-solving, and full-stack development. Passionate about building practical software solutions and applying technology to real-world challenges.',
  email: 'dileepddeepu@gmail.com',
  phone: '+91 7338252767',
  location: 'SSIT, Tumkur, Karnataka, India',
  resumeUrl: '/resume.pdf',
  profileImage: '/profile.jpg',
  availability: 'Available for Internships & Open to Work',
  socialLinks: [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/dileep-d-aa1bb5303/', icon: FaLinkedin },
    { name: 'LeetCode', url: 'https://leetcode.com/u/Dileep_D_2006/', icon: SiLeetcode },
    { name: 'HackerRank', url: 'https://www.hackerrank.com/profile/dileepddeepu', icon: SiHackerrank },
    { name: 'GitHub', url: 'https://github.com/dileepddeepu-tech', icon: FaGithub },
    { name: 'Email', url: 'mailto:dileepddeepu@gmail.com', icon: FaEnvelope },
  ],
  typingRoles: [
    'Full Stack Developer',
    'Web Developer',
    'ML & NLP Enthusiast',
    'Problem Solver',
  ],
  stats: [
    { label: 'CGPA', value: '8.99' },
    { label: 'Projects Completed', value: '3+' },
    { label: 'Certificates', value: '25+' },
    { label: 'Hackathons', value: '10+' },
  ],
};

export const aboutInfo = {
  paragraphs: [
    "I'm a Computer Science Engineering student at **Sri Siddhartha Institute of Technology** with a **CGPA of 8.99**. I have hands-on experience in developing modern web applications using AI-powered development tools and web technologies.",
    "I enjoy building responsive, user-friendly, and scalable applications while exploring how AI can enhance software development workflows. Passionate about problem-solving and continuous learning, I am always eager to work on innovative projects that combine technology, creativity, and real-world impact.",
  ],
  highlights: [
    'Django & Web Development',
    'ML & NLP Projects',
    'Strong DSA Foundation',
    'Team Player & Quick Learner',
  ],
};

export const skillsCategories = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'Core Java', icon: FaJava, color: '#f89820' },
      { name: 'Core Python', icon: FaPython, color: '#3776AB' },
      { name: 'C', icon: SiC, color: '#A8B9CC' },
      { name: 'SQL', icon: FaDatabase, color: '#4479A1' },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', icon: FaHtml5, color: '#E34F26' },
      { name: 'CSS', icon: FaCss3Alt, color: '#1572B6' },
      { name: 'JavaScript', icon: FaJsSquare, color: '#F7DF1E' },
      { name: 'React.js', icon: SiReact, color: '#61DAFB' },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Django', icon: SiDjango, color: '#092E20' },
      { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
    ],
  },
  {
    title: 'Databases',
    skills: [
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
      { name: 'DBMS / SQL', icon: FaDatabase, color: '#8B5CF6' },
    ],
  },
  {
    title: 'Tools & Technologies',
    skills: [
      { name: 'Git', icon: FaGitAlt, color: '#F05032' },
      { name: 'GitHub', icon: FaGithub, color: '#181717' },
      { name: 'VS Code', icon: VscVscode, color: '#007ACC' },
    ],
  },
  {
    title: 'Core Concepts',
    skills: [
      { name: 'Data Structures & Algorithms', icon: FaCode, color: '#3B82F6' },
      { name: 'OOPs', icon: FaDatabase, color: '#8B5CF6' },
      { name: 'DBMS', icon: FaDatabase, color: '#4479A1' },
      { name: 'Computer Networks', icon: FaNetworkWired, color: '#06B6D4' },
      { name: 'Operating Systems', icon: FaBrain, color: '#EC4899' },
      { name: 'Software Engineering', icon: FaCode, color: '#10B981' },
    ],
  },
  {
    title: 'AI Tools',
    skills: [
      { name: 'ChatGPT', icon: SiOpenai, color: '#74AA9C' },
      { name: 'Claude', icon: SiClaude, color: '#CC785C' },
      { name: 'Cursor AI', icon: VscVscode, color: '#007ACC' },
      { name: 'AI-Assisted Coding', icon: FaBrain, color: '#8B5CF6' },
    ],
  },
  {
    title: 'Soft Skills',
    skills: [
      { name: 'Problem Solving', icon: FaCode, color: '#3B82F6' },
      { name: 'Teamwork', icon: FaUsers, color: '#06B6D4' },
      { name: 'Communication', icon: FaUsers, color: '#8B5CF6' },
      { name: 'Adaptability', icon: FaBrain, color: '#EC4899' },
      { name: 'Peer Mentoring', icon: FaUsers, color: '#f89820' },
    ],
  },
];

export const projectsData = [
  {
    id: 1,
    title: 'Early Dementia Detection from Speech & Text',
    description:
      'A machine learning-based system to detect early signs of dementia by analyzing speech recordings and textual data using NLP techniques and classification models.',
    features: [
      'Speech & text data analysis',
      'NLP preprocessing & feature extraction',
      'Linguistic pattern analysis',
      'Early-stage dementia prediction',
    ],
    tech: ['Python', 'ML', 'NLP', 'Scikit-Learn'],
    category: 'AI/ML',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600',
    github: 'https://github.com/dileepddeepu-tech/Dementia',
    demo: 'https://dementiaa.onrender.com/',
    duration: 'Feb 2026 – May 2026',
  },
  {
    id: 2,
    title: 'Employee Management System',
    description:
      'A web-based Employee Management System to manage employee records, attendance, and payroll efficiently with secure authentication and role-based access control.',
    features: [
      'Employee record management',
      'Secure authentication & RBAC',
      'Attendance & payroll tracking',
      'Responsive dashboard & reports',
    ],
    tech: ['Django', 'Python', 'SQL', 'HTML', 'CSS'],
    category: 'Web Development',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600',
    github: 'https://github.com/dileepddeepu-tech/EMS',
    demo: null,
    duration: 'Aug 2025 – Oct 2025',
  },

];

export const experienceTimeline = [
  {
    id: 1,
    type: 'Internship',
    title: 'Java Full Stack Development Intern',
    organization: 'Kwiko Technologies and Services Pvt. Ltd.',
    duration: 'Aug 2026 – Present',
    description: [
      'Developing full-stack web applications using **Java, Spring Boot, React.js, HTML, CSS, JavaScript, and MySQL**.',
      'Building and integrating RESTful APIs to enable seamless communication between frontend and backend.',
      'Designing responsive, user-friendly interfaces while implementing scalable backend business logic.',
      'Working with Git, databases, and modern software development practices to build efficient and maintainable applications.',
    ],
    icon: '💼',
  },
  {
    id: 2,
    type: 'Internship',
    title: 'Web Development Intern',
    organization: 'InternPe',
    duration: 'Aug 2025 – Sept 2025',
    description: [
      'Contributed to the development of responsive and user-friendly web applications using **HTML, CSS, and JavaScript**.',
      'Implemented interactive front-end features to improve website functionality and user experience.',
      'Collaborated on designing and enhancing web interfaces with a focus on usability and performance.',
      'Gained practical experience in front-end development and responsive web design.',
    ],
    icon: '💼',
  },
];

export const educationTimeline = [
  {
    id: 1,
    degree: 'Bachelor of Technology in Computer Science and Engineering',
    institution: 'Sri Siddhartha Institute of Technology',
    university: 'Tumkur',
    duration: '2023 – Expected 2027',
    status: 'CGPA: 8.99',
    description:
      'Core coursework: Data Structures & Algorithms, OOPs, DBMS, Computer Networks, Operating Systems, and Software Engineering.',
  },
  {
    id: 2,
    degree: 'Class XII (NCERT)',
    institution: 'Government PU College, Huliyar-Kenkere',
    university: 'Karnataka State Board',
    duration: 'Graduated: 2023',
    status: 'Percentage: 89.83%',
    description: 'Completed Pre-University education with strong performance in science and mathematics.',
  },
  {
    id: 3,
    degree: 'Class X (State Board)',
    institution: 'Sri Maruthi Rural High School, Chikkabidare',
    university: 'Karnataka State Board',
    duration: 'Graduated: 2021',
    status: 'Percentage: 84%',
    description: 'Completed secondary education with focus on foundational academics.',
  },
];

export const achievementsData = [
  {
    title: 'TechSpire Project Competition — First Prize',
    category: 'Competition',
    date: '2025',
    description: 'Won first place in the project competition organized by the AI & ML Department, SSIT, Tumkur.',
    badge: '🏆',
  },
  {
    title: 'IEEE AIEECE-2026 Paper Presentation',
    category: 'Conference',
    date: 'May 2026',
    description: 'Presented research at the IEEE National Conference AIEECE-2026.',
    badge: '📄',
  },
  {
    title: 'Simply Updify InnovateX 2026',
    category: 'Hackathon',
    date: '2026',
    description: 'Participated in the National Level Hackathon — InnovateX 2026.',
    badge: '🚀',
  },
  {
    title: 'MAKEFORTUMAKURU 2025',
    category: 'Make-a-thon',
    date: '2025',
    description: 'Two-day Make-a-thon under the TITAN Design Impact Movement.',
    badge: '🔧',
  },
  {
    title: 'THINKATHON-2025',
    category: 'Competition',
    date: '2025',
    description: 'Inter-college technical competition organized at SSIT, Tumkur.',
    badge: '💡',
  },
  {
    title: 'Full Stack Development Workshop',
    category: 'Workshop',
    date: 'Jan 2026',
    description: 'Completed workshop at IIT Madras covering full-stack development fundamentals.',
    badge: '🎓',
  },
];

export const certificatesData = [
  {
    id: 1,
    title: 'Techspire 2025 – 1st Place',
    issuer: 'SSIT – Department of Artificial Intelligence and Machine Learning',
    date: 'May 17, 2025',
    image: '/TechSpire.jpeg',
  },
  {
    id: 2,
    title: 'Cloud Computing',
    issuer: 'NPTEL – IIT Kharagpur (Elite, Top 5%)',
    date: 'Jul 2025 – Oct 2025',
    image: '/certificates/cloud-computing-nptel.png',
  },
  {
    id: 3,
    title: 'Introduction to Industry 4.0 and Industrial Internet of Things',
    issuer: 'NPTEL – IIT Kharagpur (Elite)',
    date: 'Jan 2026 – Apr 2026',
    image: '/certificates/industry-4-iiot-nptel.png',
  },
  {
    id: 4,
    title: 'Jenkins and Docker for DevOps Applications',
    issuer: 'SSIT – Dept. of CSE (Value-Added Course)',
    date: 'Dec 6–10, 2025',
    image: '/certificates/jenkins-docker-devops.png',
  },
  {
    id: 5,
    title: 'Fullstack Development Workshop',
    issuer: 'Shaastra, IIT Madras',
    date: 'Jan 3–4, 2026',
    image: '/certificates/iit-madras-fullstack-workshop.png',
  },
  {
    id: 6,
    title: 'IEEE National Conference Paper Presenting',
    issuer: 'AIEECE-2026, SSIT – IEEE',
    date: 'May 15–16, 2026',
    image: '/certificates/aieece-2026-paper-presentation.png',
  },
  {
    id: 7,
    title: 'Simply Updify InnovateX 2026',
    issuer: 'Simply Updify – National Level Hackathon',
    date: 'Jul 3, 2026',
    image: '/certificates/innovatex-2026.png',
  },
  {
    id: 8,
    title: 'IdEEEas-2k26 – C-NARIO',
    issuer: 'IEEE SIT Student Branch, Siddaganga Institute of Technology',
    date: 'Apr 30, 2026',
    image: '/certificates/ideeeas-c-nario-2026.png',
  },
  {
    id: 9,
    title: 'MAKEFORTUMAKURU 2025',
    issuer: 'TITAN Design Impact Movement – SSIT',
    date: 'Oct 10–11, 2025',
    image: '/certificates/makefortumakuru-2025.png',
  },
  {
    id: 10,
    title: 'THINKATHON-2025',
    issuer: 'SSIT – Dept. of Computer Science and Engineering',
    date: 'Nov 20, 2025',
    image: '/certificates/thinkathon-2025.png',
  },
  {
    id: 11,
    title: 'Samarthya-2k26 – Coding',
    issuer: 'IEEE SSIT Student Branch & IEEE WIE AG',
    date: 'Apr 22–23, 2026',
    image: '/certificates/samarthya-coding-2026.png',
  },
  {
    id: 12,
    title: 'CareerVault – Mock Placement Series',
    issuer: 'SSIT – IEEE Computer Society & INTENT Club',
    date: 'May 28, 2025',
    image: '/certificates/careervault-2025.png',
  },
  {
    id: 13,
    title: 'Honeywell Future Skills Edge Program on Artificial Intelligence',
    issuer: 'Honeywell & BharatCares (AICTE)',
    date: 'May – Jun 2026',
    image: '/certificates/honeywell-ai-program.png',
  },
  {
    id: 14,
    title: "QuizOff 2026 – India's Biggest AI Quiz",
    issuer: 'CampusCrew – Unstop',
    date: 'Jul 19, 2026',
    image: '/certificates/quizoff-2026.png',
  },
  {
    id: 15,
    title: 'Mini Project Competition 2026',
    issuer: 'SSIT – Dept. of Computer Science and Engineering',
    date: 'Feb 5, 2026',
    image: '/certificates/mini-project-competition-2026.png',
  },
  {
    id: 16,
    title: 'CODE BIZZ 2026 – Volunteer',
    issuer: 'SSIT – INTENT Club, Dept. of CSE',
    date: 'Mar 5, 2026',
    image: '/certificates/code-bizz-2026-volunteer.png',
  },
  {
    id: 17,
    title: 'Getting Started with Artificial Intelligence',
    issuer: 'IBM SkillsBuild',
    date: 'Mar 31, 2026',
    image: '/certificates/ibm-skillsbuild-ai.png',
  },
];

export const codingProfiles = [
  {
    name: 'LinkedIn',
    username: 'Dileep D',
    url: 'https://www.linkedin.com/in/dileep-d-aa1bb5303/',
    icon: FaLinkedin,
    color: '#0A66C2',
    avatar: 'https://content.linkedin.com/content/dam/me/business/en-us/amp/brand-site/v2/bg/LI-Bug.svg.original.svg',
    stats: 'Connect for opportunities & collaborations',
  },
  {
    name: 'LeetCode',
    username: 'Dileep_D_2006',
    url: 'https://leetcode.com/u/Dileep_D_2006/',
    icon: SiLeetcode,
    color: '#FFA116',
    avatar: 'https://assets.leetcode.com/static_assets/others/learning_environment_2.svg',
    stats: 'DSA Practice & Problem Solving',
  },
  {
    name: 'GitHub',
    username: '@dileepddeepu-tech',
    url: 'https://github.com/dileepddeepu-tech',
    icon: FaGithub,
    color: '#181717',
    avatar: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png',
    stats: 'Projects & Open Source Code',
  },
  {
    name: 'HackerRank',
    username: 'dileepddeepu',
    url: 'https://www.hackerrank.com/profile/dileepddeepu',
    icon: SiHackerrank,
    color: '#2EC866',
    avatar: 'https://upload.wikimedia.org/wikipedia/commons/4/40/HackerRank_Icon-1000px.png',
    stats: 'Problem Solving Badge & Coding Practice',
  },
];

export const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
];

export const footerLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

/** Floating tech icons for Hero section */
export const floatingTechIcons = [
  { icon: FaPython, color: '#3776AB', position: 'top-[15%] left-[8%]', delay: 0 },
  { icon: SiDjango, color: '#092E20', position: 'top-[20%] right-[10%]', delay: 0.5 },
  { icon: SiReact, color: '#61DAFB', position: 'bottom-[25%] left-[5%]', delay: 1 },
  { icon: FaJava, color: '#f89820', position: 'bottom-[20%] right-[8%]', delay: 1.5 },
  { icon: FaJsSquare, color: '#F7DF1E', position: 'top-[45%] left-[3%]', delay: 0.8 },
  { icon: FaGitAlt, color: '#F05032', position: 'top-[50%] right-[4%]', delay: 1.2 },
];
