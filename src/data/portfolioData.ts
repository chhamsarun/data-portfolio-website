export type SkillLevel = 'Beginner' | 'Currently Learning' | 'Developing';

export type ProjectStatus = 'Coming Soon' | 'In Progress';

export interface SkillItem {
  id: string;
  name: string;
  category: 'Core Tool' | 'Programming & Libraries' | 'Analytics Foundation';
  level: SkillLevel;
  description: string;
  iconName:
    | 'FileSpreadsheet'
    | 'Database'
    | 'Code2'
    | 'TableProperties'
    | 'LineChart'
    | 'BarChart3'
    | 'Sparkles'
    | 'PieChart'
    | 'Sigma'
    | 'Briefcase';
}

export interface ProjectItem {
  code: string;
  id: string;
  title: string;
  description: string;
  tools: string[];
  status: ProjectStatus;
  githubUrl: string;
  previewNote: string;
}

export interface EducationHighlight {
  id: string;
  title: string;
  emptyNote: string;
  items: string[];
}

export interface JourneyStage {
  stage: string;
  title: string;
  focus: string;
  description: string;
  status: 'Completed Basics' | 'Currently Practicing' | 'Next Step';
}

export interface CareerGoalItem {
  id: string;
  title: string;
  description: string;
}

/**
 * Editable portfolio data for CHHAM SARUN.
 * Update photo, social URLs, coursework, achievements, or project statuses here.
 */
export const portfolioData = {
  personal: {
    name: 'CHHAM SARUN',
    initials: 'CS',
    nationality: 'Cambodian',
    currentLocation: 'Hanoi, Vietnam',
    university: 'National Economics University (NEU), Vietnam',
    faculty: 'Faculty of Statistics',
    major: 'Economic Statistics (Thống kê Kinh tế)',
    academicStatus: 'Undergraduate Student',
    careerGoal: 'Aspiring Data Analyst',
    email: 'sarunchham4@gmail.com',
    /**
     * Place your real photo at `public/profile.png` (served as `/profile.png`).
     * Never alter or replace it with an AI-generated face.
     */
    photoUrl: '/profile.png',
    photoAlt: 'Portrait of CHHAM SARUN',
    /**
     * Add your real profile URLs when ready. Leave as "" to avoid broken links.
     */
    socials: {
     github: 'https://github.com/chhamsarun',

          linkedin: 'https://www.linkedin.com/in/chham-sarun-301208456/',

    },
  },

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Journey', href: '#journey' },
    { label: 'Contact', href: '#contact' },
  ],

  hero: {
    badge: 'Economic Statistics Undergraduate • Hanoi, Vietnam',
    headline: 'Turning Data Into Meaningful Insights.',
    subtitle: 'Economic Statistics Student | Aspiring Data Analyst',
    intro:
      'Hello, I’m CHHAM SARUN , a Cambodian student studying Economic Statistics at the National Economics University in Vietnam. I’m passionate about data, statistics, economics, and continuous learning.',
    primaryCta: 'Explore My Projects',
    secondaryCta: 'Get In Touch',
  },

  about: {
    title: 'A Little About Me',
    paragraphs: [
      'I am a Cambodian international student currently pursuing a degree in Economic Statistics (Thống kê Kinh tế) within the Faculty of Statistics at the National Economics University (NEU) in Hanoi, Vietnam.',
      'My academic focus sits at the intersection of statistics, data analysis, economics, and modern analytical technology. I enjoy learning how quantitative methods and structured datasets explain real-world economic and business behavior.',
      'I value continuous learning, discipline, persistence, and steady personal growth. Step by step, I am building strong analytical and technical foundations so I can gain practical experience and eventually apply data analytics to solve meaningful, real-world problems—especially contributing to Cambodia’s growing digital and economic landscape.',
    ],
    values: ['Continuous Learning', 'Discipline', 'Persistence', 'Personal Growth'],
  },

  skills: {
    title: 'My Technical Skills',
    subtitle:
      'Foundational tools and analytical areas I am actively studying and practicing as an undergraduate student.',
    items: [
      {
        id: 'excel',
        name: 'Microsoft Excel',
        category: 'Core Tool',
        level: 'Developing',
        description:
          'Organizing spreadsheets, applying lookup and aggregation formulas, Pivot Tables, and preparing structured tables.',
        iconName: 'FileSpreadsheet',
      },
      {
        id: 'sql',
        name: 'SQL / MySQL',
        category: 'Core Tool',
        level: 'Currently Learning',
        description:
          'Writing SELECT queries, filtering, grouping, aggregations, and joining relational tables in MySQL.',
        iconName: 'Database',
      },
      {
        id: 'python',
        name: 'Python',
        category: 'Programming & Libraries',
        level: 'Currently Learning',
        description:
          'Practicing core Python syntax, data structures, and scripting workflows for analytical tasks.',
        iconName: 'Code2',
      },
      {
        id: 'pandas',
        name: 'Pandas',
        category: 'Programming & Libraries',
        level: 'Beginner',
        description:
          'Loading tabular datasets into DataFrames, inspecting columns, handling missing values, and summarizing records.',
        iconName: 'TableProperties',
      },
      {
        id: 'matplotlib',
        name: 'Matplotlib',
        category: 'Programming & Libraries',
        level: 'Beginner',
        description:
          'Creating foundational line, bar, and distribution plots to inspect patterns during exploratory analysis.',
        iconName: 'LineChart',
      },
      {
        id: 'powerbi',
        name: 'Power BI',
        category: 'Core Tool',
        level: 'Currently Learning',
        description:
          'Connecting structured tables, designing clean dashboard layouts, and exploring interactive slicers and visuals.',
        iconName: 'BarChart3',
      },
      {
        id: 'data-cleaning',
        name: 'Data Cleaning',
        category: 'Analytics Foundation',
        level: 'Developing',
        description:
          'Checking data consistency, formatting dates and categories, removing duplicates, and preparing analysis-ready tables.',
        iconName: 'Sparkles',
      },
      {
        id: 'data-viz',
        name: 'Data Visualization',
        category: 'Analytics Foundation',
        level: 'Developing',
        description:
          'Selecting clear chart types and visual hierarchy to communicate numbers accurately without clutter.',
        iconName: 'PieChart',
      },
      {
        id: 'statistics',
        name: 'Statistics',
        category: 'Analytics Foundation',
        level: 'Developing',
        description:
          'Studying descriptive statistics, probability, sampling, and economic indicators in my university coursework.',
        iconName: 'Sigma',
      },
      {
        id: 'business-analytics',
        name: 'Business Analytics',
        category: 'Analytics Foundation',
        level: 'Beginner',
        description:
          'Learning how to frame business questions, define relevant metrics, and connect data findings to decisions.',
        iconName: 'Briefcase',
      },
    ] satisfies SkillItem[],
  },

  projects: {
    title: 'My Projects',
    subtitle:
      'Planned and in-progress hands-on projects aligned with my learning roadmap. Each slot is ready to be updated with live repositories and screenshots as work is completed.',
    items: [
      {
        code: 'PROJECT 01',
        id: 'excel-data-cleaning',
        title: 'Excel Data Cleaning',
        description:
          'Cleaning, organizing, and preparing raw datasets using Microsoft Excel.',
        tools: ['Microsoft Excel', 'Data Cleaning', 'Pivot Tables'],
        status: 'In Progress',
        githubUrl: '',
        previewNote: 'Preview slot ready — spreadsheet workflow screenshots will be added upon completion.',
      },
      {
        code: 'PROJECT 02',
        id: 'sql-data-analysis',
        title: 'SQL Data Analysis',
        description:
          'Exploring and analyzing structured datasets using MySQL and SQL queries.',
        tools: ['SQL', 'MySQL', 'Data Analysis'],
        status: 'Coming Soon',
        githubUrl: '',
        previewNote: 'Preview slot ready — SQL query breakdowns and summary tables will be published here.',
      },
      {
        code: 'PROJECT 03',
        id: 'python-eda',
        title: 'Exploratory Data Analysis with Python',
        description:
          'Using Python, Pandas, and Matplotlib to explore datasets and identify meaningful patterns.',
        tools: ['Python', 'Pandas', 'Matplotlib'],
        status: 'Coming Soon',
        githubUrl: '',
        previewNote: 'Preview slot ready — notebook charts and EDA findings will be linked here.',
      },
      {
        code: 'PROJECT 04',
        id: 'power-bi-dashboard',
        title: 'Power BI Dashboard',
        description:
          'Building interactive dashboards and presenting insights through data visualization.',
        tools: ['Power BI', 'Data Visualization', 'Business Analytics'],
        status: 'Coming Soon',
        githubUrl: '',
        previewNote: 'Preview slot ready — interactive dashboard captures will be added once built.',
      },
    ] satisfies ProjectItem[],
  },

  education: {
    title: 'Education',
    institution: 'National Economics University (NEU)',
    location: 'Hanoi, Vietnam',
    major: 'Economic Statistics (Thống kê Kinh tế)',
    faculty: 'Faculty of Statistics',
    status: 'Undergraduate Student',
    summary:
      'Studying statistical theory, economic analysis, and quantitative methods as an international undergraduate student from Cambodia.',
    /**
     * Easily add real coursework, certificates, or awards below as you earn them.
     */
    blocks: [
      {
        id: 'coursework',
        title: 'Relevant Coursework',
        emptyNote: 'Add specific university courses here as you complete each semester.',
        items: [
          'Economic Statistics Foundations',
          'Probability & Mathematical Statistics',
          'Microeconomics & Macroeconomics',
          'Data Management & Quantitative Analysis',
        ],
      },
      {
        id: 'achievements',
        title: 'Academic Achievements',
        emptyNote: 'Space reserved for verified academic milestones and honors as they are earned.',
        items: [],
      },
      {
        id: 'certificates',
        title: 'Certificates & Awards',
        emptyNote: 'Space reserved for future data analytics certificates, workshops, and awards.',
        items: [],
      },
    ] satisfies EducationHighlight[],
  },

  journey: {
    title: 'My Learning Journey',
    subtitle:
      'A step-by-step progression from foundational spreadsheet fluency to end-to-end real-world data analysis projects.',
    stages: [
      {
        stage: 'Stage 1',
        title: 'Excel',
        focus: 'Spreadsheets & Data Preparation',
        description:
          'Building clean habits in data formatting, formulas, Pivot Tables, and basic exploratory summaries.',
        status: 'Completed Basics',
      },
      {
        stage: 'Stage 2',
        title: 'SQL / MySQL',
        focus: 'Structured Querying & Databases',
        description:
          'Practicing relational database concepts, filtering, aggregations, and table joins in MySQL.',
        status: 'Currently Practicing',
      },
      {
        stage: 'Stage 3',
        title: 'Python',
        focus: 'Pandas & Matplotlib',
        description:
          'Learning Python programming for repeatable data cleaning, exploratory analysis, and visual plotting.',
        status: 'Currently Practicing',
      },
      {
        stage: 'Stage 4',
        title: 'Power BI',
        focus: 'Interactive Dashboards',
        description:
          'Transforming prepared tables into clear, stakeholder-ready reports and interactive visual stories.',
        status: 'Currently Practicing',
      },
      {
        stage: 'Stage 5',
        title: 'Real-World Projects',
        focus: 'Applied Analytics & Portfolio',
        description:
          'Combining statistical thinking with technical tools to publish complete, documented case studies.',
        status: 'Next Step',
      },
    ] satisfies JourneyStage[],
  },

  careerGoals: {
    title: 'Where I’m Heading',
    subtitle:
      'Long-term aspirations guiding my studies, daily discipline, and technical growth.',
    statement:
      'My goal is to grow from an Economic Statistics undergraduate into a thoughtful, reliable Data Analyst who bridges statistical rigor with clear, practical decision-making—ultimately using data to create positive impact in Cambodia.',
    goals: [
      {
        id: 'skilled-analyst',
        title: 'Become a Skilled Data Analyst',
        description:
          'Combine statistical and analytical thinking from NEU with dependable technical execution across Excel, SQL, Python, and Power BI.',
      },
      {
        id: 'practical-experience',
        title: 'Gain Practical Internship Experience',
        description:
          'Collaborate with experienced analysts and teams through internships to learn real organizational data workflows.',
      },
      {
        id: 'meaningful-projects',
        title: 'Build Meaningful Analytical Projects',
        description:
          'Publish well-documented, honest projects that demonstrate clear problem framing, clean methodology, and insightful visuals.',
      },
      {
        id: 'advanced-tools',
        title: 'Learn Advanced Analytical Tools',
        description:
          'Continuously expand into deeper statistical modeling, econometrics, and modern BI & data engineering practices.',
      },
      {
        id: 'real-world-impact',
        title: 'Solve Real-World Problems & Contribute to Cambodia',
        description:
          'Apply data-driven thinking to real economic and business challenges, and contribute back to Cambodia’s development in the future.',
      },
    ] satisfies CareerGoalItem[],
  },

  contact: {
    title: 'Let’s Connect',
    subtitle:
      'Whether you are a fellow student, educator, or recruiter open to connecting with an aspiring Data Analyst, feel free to reach out via email or leave a note below.',
    formNotice:
      'Note: This portfolio runs as a static frontend site and does not have a backend email server configured yet. Submitting validates your inputs locally—please email sarunchham4@gmail.com directly for guaranteed delivery.',
  },
};
