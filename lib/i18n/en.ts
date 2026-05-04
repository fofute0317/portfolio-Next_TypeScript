import type { Translations } from './types'

const en: Translations = {
    nav: {
        home: 'Home',
        about: 'About',
        experience: 'Experience',
        projects: 'Projects',
        contact: 'Contact',
        toggleTheme: 'Toggle theme',
        toggleMenu: 'Toggle menu',
        toggleLang: '日本語',
    },

    hero: {
        titles: [
            'Full-Stack Developer',
            'Web App Development',
            'React / Next.js',
            'Let\'s Build Together',
        ],
        descriptionWords: [
            'Full-stack',
            { text: 'engineer', isHighlight: true },
            'handling everything from',
            { text: 'frontend', isHighlight: true },
            'to',
            { text: 'backend', isHighlight: true },
            '.',
            'Specialising in turning',
            { text: 'vague ideas', isHighlight: true },
            'into',
            { text: 'real products', isHighlight: true },
            '.',
        ],
        getInTouch: 'Get In Touch',
        downloadResume: 'Download Resume',
        scrollToAbout: 'Scroll to about section',
    },

    about: {
        sectionTitle: 'About Me',
        sectionSubtitle: 'Delivering simple, user-friendly products with both speed and quality',
        stats: {
            experience: 'Years of Experience',
            projects: 'Projects Completed',
            clients: 'Happy Clients',
            technologies: 'Technologies',
        },
        tabs: {
            overview: 'Overview',
            skills: 'Skills',
            education: 'Education',
            awards: 'Awards',
            certifications: 'Certifications',
        },
        skillCategories: {
            frontend: 'Frontend',
            backend: 'Backend',
            cloud: 'Cloud & DevOps',
            tools: 'Tools',
            soft: 'Soft Skills',
        },
        levelLabel: 'Level',
        overview: {
            journeyTitle: 'Professional Journey',
            journeyText1:
                'I\'m a full-stack engineer who handles everything from frontend to backend — websites, web apps, the whole stack. I work primarily with React / Next.js while also covering WordPress, API integrations, and other practical day-to-day technologies.',
            journeyText2:
                'I\'m comfortable starting from "I\'m not sure what I need yet." Figuring out requirements together and shaping vague ideas into concrete plans is something I genuinely enjoy.',
            journeyText3:
                'Speed and quality aren\'t a trade-off for me — I aim for both. I typically reply within an hour of first contact. Feel free to reach out even if you\'re just exploring options.',
            drivesTitle: 'What Drives Me',
            innovation: {
                title: 'Simple UI',
                text: 'No confusion, easy to use, easy to read. I care deeply about intuitive, clean interfaces.',
            },
            collaboration: {
                title: 'Communication',
                text: 'I keep things approachable and check in regularly to make sure we\'re always aligned.',
            },
            impact: {
                title: 'Real-World Impact',
                text: 'I focus on building things that are actually used and genuinely helpful — not just visually polished.',
            },
        },
    },

    experience: {
        sectionTitle: 'Experience',
        sectionSubtitle: 'Web development, system builds, maintenance and more — broad hands-on experience',
        tabs: {
            professional: 'Professional',
            volunteer: 'Volunteer',
        },
        showMore: 'Show More',
        showLess: 'Show Less',
        technologiesLabel: 'Technologies:',
        achievementsLabel: 'Key Achievements:',
    },

    projects: {
        sectionTitle: 'Projects',
        sectionSubtitle: 'Web apps, business systems, WordPress sites — real delivered and live projects',
        categories: {
            all: 'All Projects',
            web: 'Web Apps',
            fullstack: 'Full-Stack',
            mobile: 'Mobile Apps',
            arVr: 'AR/VR',
            backend: 'Backend',
        },
        keyFeatures: 'Key Features:',
        codeLabel: 'Code',
        liveDemoLabel: 'Live Demo',
        comingSoon: 'Coming Soon',
        ctaTitle: 'Want to Build Something Together?',
        ctaText: 'New projects and enquiries are always welcome. Even at the idea stage, feel free to reach out.',
        ctaButton: 'Get In Touch',
    },

    contact: {
        sectionTitle: 'Get In Touch',
        sectionSubtitle: 'Project enquiries, estimates, or just a quick question — all welcome',
        connectTitle: 'Let\'s Connect',
        connectText:
            'I\'m always open to new projects and work opportunities. "Still thinking it over" or "just want to ask something" is totally fine.',
        methods: {
            email: { label: 'Email', description: 'Send me an email' },
            phone: { label: 'Phone', description: 'Give me a call' },
            location: { label: 'Location', description: 'Based in Japan' },
        },
        followMe: 'Follow Me',
        referencesTitle: 'Professional References',
        referenceAvailable: 'Available upon request',
        form: {
            title: 'Send Message',
            nameLabel: 'Name *',
            emailLabel: 'Email *',
            subjectLabel: 'Subject *',
            messageLabel: 'Message *',
            namePlaceholder: 'Your full name',
            emailPlaceholder: 'your.email@example.com',
            subjectPlaceholder: 'What\'s this about?',
            messagePlaceholder: 'Tell me about your project or just say hello...',
            submit: 'Send Message',
            submitting: 'Sending...',
            successMessage: 'Message sent! I\'ll get back to you as soon as possible.',
            errorMessage: 'Failed to send. Please contact me directly by email.',
            errors: {
                nameRequired: 'Name is required',
                emailRequired: 'Email is required',
                emailInvalid: 'Please enter a valid email address',
                subjectRequired: 'Subject is required',
                messageRequired: 'Message is required',
                messageTooShort: 'Message must be at least 10 characters long',
            },
        },
    },

    footer: {
        tagline: 'Full-Stack Developer',
        bio: 'Handling everything from frontend to backend. Delivering simple, user-friendly websites and web apps with both speed and quality.',
        quickLinks: 'Quick Links',
        letsConnect: 'Let\'s Connect',
        connectDescription: 'Open to new projects and enquiries anytime.',
        emailLink: 'Send me an email →',
        linkedinLink: 'Connect on LinkedIn →',
        githubLink: 'View my GitHub →',
        madeWith: 'Made with Next.js & Tailwind CSS',
        backToTop: 'Back to top',
        footerNote:
            'This portfolio showcases my professional work and technical capabilities. Built with modern web technologies with a focus on performance and accessibility.',
    },

    ui: {
        loading: 'Loading...',
    },
}

export default en
