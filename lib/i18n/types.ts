// Shared translation shape — both en.ts and ja.ts must satisfy this type
export interface Translations {
    // ── Navigation ──────────────────────────────────────────────────────────
    nav: {
        home: string
        about: string
        experience: string
        projects: string
        contact: string
        toggleTheme: string
        toggleMenu: string
        toggleLang: string
    }

    // ── Hero ─────────────────────────────────────────────────────────────────
    hero: {
        titles: string[]
        descriptionWords: Array<string | { text: string; isHighlight: boolean }>
        getInTouch: string
        downloadResume: string
        scrollToAbout: string
    }

    // ── About ────────────────────────────────────────────────────────────────
    about: {
        sectionTitle: string
        sectionSubtitle: string
        stats: {
            experience: string
            projects: string
            clients: string
            technologies: string
        }
        tabs: {
            overview: string
            skills: string
            education: string
            awards: string
            certifications: string
        }
        skillCategories: {
            frontend: string
            backend: string
            cloud: string
            tools: string
            soft: string
        }
        levelLabel: string   // e.g. "Level" → "レベル"
        overview: {
            journeyTitle: string
            journeyText1: string
            journeyText2: string
            journeyText3: string
            drivesTitle: string
            innovation: { title: string; text: string }
            collaboration: { title: string; text: string }
            impact: { title: string; text: string }
        }
    }

    // ── Experience ───────────────────────────────────────────────────────────
    experience: {
        sectionTitle: string
        sectionSubtitle: string
        tabs: {
            professional: string
            volunteer: string
        }
        showMore: string   // "Show X More" — X is injected at runtime
        showLess: string
        technologiesLabel: string
        achievementsLabel: string
    }

    // ── Projects ─────────────────────────────────────────────────────────────
    projects: {
        sectionTitle: string
        sectionSubtitle: string
        categories: {
            all: string
            web: string
            fullstack: string
            mobile: string
            arVr: string
            backend: string
        }
        keyFeatures: string
        codeLabel: string
        liveDemoLabel: string
        comingSoon: string
        ctaTitle: string
        ctaText: string
        ctaButton: string
    }

    // ── Contact ──────────────────────────────────────────────────────────────
    contact: {
        sectionTitle: string
        sectionSubtitle: string
        connectTitle: string
        connectText: string
        methods: {
            email: { label: string; description: string }
            phone: { label: string; description: string }
            location: { label: string; description: string }
        }
        followMe: string
        referencesTitle: string
        referenceAvailable: string
        form: {
            title: string
            namePlaceholder: string
            emailPlaceholder: string
            subjectPlaceholder: string
            messagePlaceholder: string
            nameLabel: string
            emailLabel: string
            subjectLabel: string
            messageLabel: string
            submit: string
            submitting: string
            successMessage: string
            errorMessage: string
            errors: {
                nameRequired: string
                emailRequired: string
                emailInvalid: string
                subjectRequired: string
                messageRequired: string
                messageTooShort: string
            }
        }
    }

    // ── Footer ───────────────────────────────────────────────────────────────
    footer: {
        tagline: string
        bio: string
        quickLinks: string
        letsConnect: string
        connectDescription: string
        emailLink: string
        linkedinLink: string
        githubLink: string
        madeWith: string
        backToTop: string
        footerNote: string
    }

    // ── UI ───────────────────────────────────────────────────────────────────
    ui: {
        loading: string
    }
}
