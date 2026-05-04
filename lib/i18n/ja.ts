import type { Translations } from './types'

const ja: Translations = {
    nav: {
        home: 'ホーム',
        about: '自己紹介',
        experience: '経歴',
        projects: '制作実績',
        contact: 'お問い合わせ',
        toggleTheme: 'テーマ切替',
        toggleMenu: 'メニュー切替',
        toggleLang: 'English',
    },

    hero: {
        titles: [
            'フルスタックエンジニア',
            'Webアプリ開発',
            'React / Next.js',
            '一緒に形にします',
        ],
        descriptionWords: [
            'フロント〜バックエンドまで',
            { text: 'まとめて対応', isHighlight: true },
            'できる',
            { text: 'フルスタックエンジニア', isHighlight: true },
            'です。',
            'ふわっとしたアイデアを',
            { text: '現実的な形', isHighlight: true },
            'に落とすのが得意です。',
        ],
        getInTouch: 'お問い合わせ',
        downloadResume: '履歴書ダウンロード',
        scrollToAbout: '自己紹介へスクロール',
    },

    about: {
        sectionTitle: '自己紹介',
        sectionSubtitle: 'シンプルで使いやすいものを、スピードとクオリティを両立して届けます',
        stats: {
            experience: '経験年数',
            projects: '制作実績',
            clients: 'クライアント',
            technologies: '使用技術',
        },
        tabs: {
            overview: '概要',
            skills: 'スキル',
            education: '学歴',
            awards: '受賞歴',
            certifications: '資格・認定',
        },
        skillCategories: {
            frontend: 'フロントエンド',
            backend: 'バックエンド',
            cloud: 'クラウド・DevOps',
            tools: 'ツール',
            soft: 'ソフトスキル',
        },
        levelLabel: 'レベル',
        overview: {
            journeyTitle: 'エンジニアとしての歩み',
            journeyText1:
                'フロントエンドからバックエンドまで、Webサイト・Webアプリをまるっと対応できるフルスタックエンジニアです。React / Next.js を中心に、モダンな開発をしながら、WordPress や API 連携など実務に直結する技術も幅広く扱っています。',
            journeyText2:
                '「何をすればいいか分からない」「これって技術的に可能？」といった段階から一緒に考えます。仕様がふわっとしていても大丈夫。アイデアを整理して、現実的な形に落とすのが得意です。',
            journeyText3:
                'スピードもクオリティもちゃんと両立させます。相談してから最初の返信は1時間以内を目安にしています。気軽に「とりあえず相談」くらいの温度感でどうぞ。',
            drivesTitle: '大切にしていること',
            innovation: {
                title: 'シンプルなUI',
                text: '迷わない・使いやすい・見やすい。シンプルで直感的なUIにこだわります。',
            },
            collaboration: {
                title: 'コミュニケーション',
                text: '話しやすい雰囲気を大切に。認識のズレが起きないよう、こまめに確認しながら進めます。',
            },
            impact: {
                title: '実用的な成果',
                text: '見た目だけでなく、実際に使われて役立つものを作ることを意識しています。',
            },
        },
    },

    experience: {
        sectionTitle: '経歴',
        sectionSubtitle: 'Web開発・システム構築・保守改修など、幅広い実務経験があります',
        tabs: {
            professional: '職務経歴',
            volunteer: 'ボランティア',
        },
        showMore: 'さらに表示',
        showLess: '閉じる',
        technologiesLabel: '使用技術：',
        achievementsLabel: '主な成果：',
    },

    projects: {
        sectionTitle: '制作実績',
        sectionSubtitle: 'Webアプリ・業務システム・WordPressなど、実際に納品・運用中の案件を紹介します',
        categories: {
            all: 'すべて',
            web: 'Webアプリ',
            fullstack: 'フルスタック',
            mobile: 'モバイル',
            arVr: 'AR/VR',
            backend: 'バックエンド',
        },
        keyFeatures: '主な機能：',
        codeLabel: 'コード',
        liveDemoLabel: 'デモを見る',
        comingSoon: '準備中',
        ctaTitle: '一緒に作りませんか？',
        ctaText: '新しい案件・相談、いつでも歓迎です。アイデア段階でも気軽にどうぞ。',
        ctaButton: 'お問い合わせ',
    },

    contact: {
        sectionTitle: 'お問い合わせ',
        sectionSubtitle: '案件のご相談・お見積もり・ちょっとした質問、なんでもお気軽にどうぞ',
        connectTitle: 'ご連絡はこちら',
        connectText:
            '新しい案件・お仕事のご依頼、いつでもお待ちしています。「まだ検討中」「ちょっと聞いてみたい」くらいの温度感でも大丈夫です。',
        methods: {
            email: { label: 'メール', description: 'メールで問い合わせる' },
            phone: { label: '電話', description: '電話で問い合わせる' },
            location: { label: '所在地', description: '日本在住' },
        },
        followMe: 'SNS・外部リンク',
        referencesTitle: '推薦者',
        referenceAvailable: 'ご要望に応じてご提供します',
        form: {
            title: 'メッセージを送る',
            nameLabel: 'お名前 *',
            emailLabel: 'メールアドレス *',
            subjectLabel: '件名 *',
            messageLabel: 'メッセージ *',
            namePlaceholder: 'お名前を入力してください',
            emailPlaceholder: 'example@email.com',
            subjectPlaceholder: 'ご相談内容の概要',
            messagePlaceholder: 'ご依頼内容・ご質問など、お気軽にどうぞ',
            submit: '送信する',
            submitting: '送信中...',
            successMessage: '送信しました！できるだけ早くご返信します。',
            errorMessage: '送信に失敗しました。直接メールでご連絡ください。',
            errors: {
                nameRequired: 'お名前を入力してください',
                emailRequired: 'メールアドレスを入力してください',
                emailInvalid: '正しいメールアドレスを入力してください',
                subjectRequired: '件名を入力してください',
                messageRequired: 'メッセージを入力してください',
                messageTooShort: 'メッセージは10文字以上入力してください',
            },
        },
    },

    footer: {
        tagline: 'フルスタックエンジニア',
        bio: 'フロント〜バックエンドまでまとめて対応。シンプルで使いやすいWebサイト・Webアプリを、スピードとクオリティを両立して届けます。',
        quickLinks: 'クイックリンク',
        letsConnect: 'お問い合わせ',
        connectDescription: '案件のご相談・お見積もり、いつでもお待ちしています。',
        emailLink: 'メールを送る →',
        linkedinLink: 'LinkedInで繋がる →',
        githubLink: 'GitHubを見る →',
        madeWith: 'Next.js & Tailwind CSS で制作',
        backToTop: 'トップへ戻る',
        footerNote:
            'このポートフォリオは実際の制作実績・スキルをまとめたものです。モダンなWeb技術を使い、パフォーマンスとアクセシビリティを意識して構築しています。',
    },

    ui: {
        loading: '読み込み中...',
    },
}

export default ja
