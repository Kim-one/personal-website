import {Search, Infinity, UserRoundGroup, Wrench} from 'lucide-react';
export const mockData = [
    {
        id: 1,
        status: 'in_progress',
        name: 'My Next Read',
        slogan: 'Book tracking mobile app',
        description: '',
        imageUrl: '',
        techStack: '',
        platform: '',
    },
    {
        id: 2,
        status: 'in_progress',
        name: '876Explore',
        slogan: 'Directory for local hidden gems in Jamaica',
        description: '',
        imageUrl: '',
        techStack: '',
        platform: '',
    },
    {
        id: 3,
        status: 'learning',
        name: 'AI/ML',
        slogan: 'Anomaly Detection & Modern LLMs',
        description: '',
        imageUrl: '',
        techStack: '',
        platform: '',
    },
    {
        id: 4,
        status: 'in_progress',
        name: 'Clarke & Calm',
        slogan: 'Booking website for a spa.',
        description: '',
        imageUrl: '',
        techStack: '',
        platform: '',
    },
]

// const months = [
//     'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December',
// ]
// const date = new Date();
export const JournalEntries = [
    {
        id: 1,
        date: '2026-09-20',
        totalReadTime: 2,
        type: 'Thoughts',
        status: '',
        title: 'My thoughts about life after university',
        slug: 'life_after_university',
        image:'',
        description: 'How my life has been since graduating in 2026.',
        techStack: [],
        articleofmonth: '2026-11',
    },
];

export const Tools = [
    {
        title: 'Frontend',
        techStack: [
            'React', 'Next.js', 'React Native', 'TailwindCSS', 'TypeScript', 'JavaScript',
        ]
    },
    {
        title: 'Backend',
        techStack: [
            'Laravel', 'PHP', 'MySQL/SQL', 'Node.js', 'REST APIs', 'Python'
        ]
    },
    {
        title: 'Tools',
        techStack: [
            'Git', 'GitHub', 'Intellij', 'Expo', 'Jira', 'Figma',
        ]
    }
];

export const AreasOfInterest = [
    {
        type: 'Web',
        title: 'Web Applications',
        description: `I enjoy creating interfaces that are both functional and thoughtfully designed. 
        I'm particularly interested in the space in web development where a technically good application can also feel intuitive 
         and enjoyable to use.`,
        techStack: ['React', 'TailwindCSS', 'TypeScript'],
    },
    {
        type: 'Mobile',
        title: 'Mobile',
        description: `I've recently been exploring mobile development through React Native and Expo. Building my own apps
        has given me a chance to think more deeply about user experience, local data, navigation, and what makes an application
        feel natural on a smaller screen.`,
        techStack: ['React Native', 'Expo', 'SQLite'],
    },
    {
        type: 'AI & ML',
        title: 'AI & Machine Learning',
        description: `AI and machine learning are areas I'm continuing to explore. I'm interested in understanding how these 
        technologies can be applied to solve practical problems rather than simply using them because they're popular.`,
        techStack: ['Python', 'Scikit-Learn', 'Transformers'],
    },
    {
        type: 'Games',
        title: 'Games',
        description: `Game development is another area I'd like to explore more. I like combining programming, 
        design, storytelling, and interaction into something people can experience.`,
        techStack: ['Interactive', 'Storytelling', 'Flow'],
    },
]

export const Principles = [
    {
        approach: 'Curious',
        description: `I like understanding how things work. If I come across something unfamiliar, my first instinct is usually
        to figure it out rather than avoid it.`,
        icon: Wrench,
    },
    {
        approach: 'Hands-on',
        description: `A lot of my learning happens through building. Sometimes the easiest way for me to understand a 
        new tool is to create something with it.`,
        icon: Search,
    },{
        approach: 'Collaborative',
        description: `I enjoy working with people who bring a different perspective to a project. Some of the best ideas
        come from conversations that change the way you originally thought about a problem.`,
        icon: UserRoundGroup,
    },{
        approach: 'Always Learning',
        description: `Technology changes constantly, which means there's always something new to learn. I'm comfortable
        being a beginner, experimenting, making mistakes, and trying again.`,
        icon: Infinity,
    },

]

export type WorkItem = {
    type: string;
    time: string;
    company: string;
    jobTitle: string;
    companyType: string;
    jobDescription: string;
    stack: string[];
};

export type ResumeEntry = {
    year: string;
    workType: string;
    work: WorkItem[];
};

export const resumeContent: ResumeEntry[] = [
    {
        year: '2026',
        workType: 'Current Engagements',
        work: [
            {
                type: 'Client Work',
                time: '2026',
                company: 'RentalHist',
                jobTitle: 'Frontend / UX Developer',
                companyType: 'SaaS Property Management Platform',
                jobDescription: `Build and ship core front-end user interfaces using React, translating Figma design systems into pixel-perfect, accessible components, directly aligned with front-end product development and customer-facing UI work.
                \n Run usability and cross-browser functional tests on React components to ensure high-fidelity adherence with Figma specs and full compatibility, raising release confidence and shortening QA cycles.`,
                stack: [
                    'React', 'TailwindCSS', 'TypeScript'
                ]
            },
            {
                type: 'Client Work',
                time: '2026',
                company: 'Millennial Designs',
                jobTitle: 'Web Developer',
                companyType: '',
                jobDescription: `Reviewed client needs, designed and delivered a production website - owning the full product lifecycle from requirements gathering through front-end development, cross-device testing, and deployment. `,
                stack: [
                    'React', 'TailwindCSS', 'TypeScript', 'SEO Auditing', 'UI Design'
                ]
            },
        ]
    },
    {
        year: '2025',
        workType: 'Externships',
        work: [
            {
                type: 'Externship',
                time: '2025',
                company: 'Extern',
                jobTitle: 'Interactive & Spatial Systems',
                companyType: `Snap AR · BeReal · Unreal Engine (Epic Games)`,
                jobDescription: `Hands-on project sprint exploring real-time rendering, augmented reality shaders, social
                UX heuristics, and interactive engine systems.`,
                stack: [
                    'Unreal Game Engine', 'Lens Studio'
                ]
            },
        ]
    },
    {
        year: '2023',
        workType: 'Co-op',
        work: [
            {
                type: 'Co-op',
                time: '2023',
                company: 'Lucas Technology & Analytics',
                jobTitle: 'Web Developer Intern',
                companyType: '',
                jobDescription: `Upgraded and integrated existing client web products across 26 sites, debugging SQL/MySQL
                 backend errors with Root Cause Analysis to restore services, demonstrating the upgrade-and-integrate work central to product developer roles.
                 Designed and built a website inventory reporting system with interactive Power BI dashboards backed by SQL and ASP.NET integration, combining database design, low-code BI tooling, and process visibility for client-facing workflows. `,
                stack: [
                    'PowerBI','SQL',
                ]
            },
        ]
    }
]
