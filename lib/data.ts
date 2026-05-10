import { Experience, Education, Project, Skill, Award, Certification, VolunteerWork, ContactInfo, Reference } from '@/types';

// ─────────────────────────────────────────────────────────────────────────────
// Contact
// ─────────────────────────────────────────────────────────────────────────────
export const contactInfo: ContactInfo = {
  email: 'zealdoc22@gmail.com',
  phone: '07041934359',
  linkedin: 'https://linkedin.com/in/tetsuya-kubota',
  github: 'https://github.com/fofute',
  location: '日本',
};

// ─────────────────────────────────────────────────────────────────────────────
// Experience
// ─────────────────────────────────────────────────────────────────────────────
export const experiences: Experience[] = [
  {
    id: '1',
    company: '株式会社テックブリッジ',
    position: 'フロントエンドエンジニア',
    location: '東京',
    duration: '2022年4月 - 2023年9月',
    description: [
      'React / Next.js を用いた SaaS プロダクトのフロントエンド開発をリード',
      'TypeScript 導入によりバグ件数を約40%削減',
      'Figma デザインを忠実に実装し、デザイナーとの連携フローを整備',
      'Vercel へのデプロイ・CI/CD パイプライン構築で週次リリースを実現',
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel', 'GitHub Actions'],
    achievements: [
      'フロントエンドのバグ件数を約40%削減',
      '週次リリースサイクルの確立',
      'デザイン〜実装の連携フロー整備',
    ],
  },
  {
    id: '2',
    company: '合同会社クリエイトラボ',
    position: 'Webエンジニア（業務委託）',
    location: 'リモート',
    duration: '2020年6月 - 2022年3月',
    description: [
      'WordPress オリジナルテーマ制作・既存サイトのリニューアル対応',
      'PHP (Laravel) を使った管理画面・API の開発',
      'MySQL によるデータ設計・クエリ最適化',
      '複数クライアントの案件を並行して担当し、納期を100%遵守',
    ],
    technologies: ['WordPress', 'PHP', 'Laravel', 'MySQL', 'HTML/CSS', 'JavaScript'],
    achievements: [
      '担当案件の納期100%遵守',
      'ページ表示速度を平均30%改善',
      '複数クライアントの並行対応を実現',
    ],
  },
  {
    id: '3',
    company: '株式会社デジタルフォワード',
    position: 'Webディベロッパー',
    location: '大阪',
    duration: '2018年4月 - 2020年5月',
    description: [
      'コーポレートサイト・LP の HTML/CSS/JavaScript 実装',
      'Vue.js を用いたインタラクティブなUIコンポーネント開発',
      'Firebase を活用したリアルタイムデータ連携機能の実装',
      'SEO 改善施策の実施（Core Web Vitals スコア向上）',
    ],
    technologies: ['Vue.js', 'JavaScript', 'HTML/CSS', 'SCSS', 'Firebase', 'WordPress'],
    achievements: [
      'Core Web Vitals スコアを大幅改善',
      'SEO 施策によりオーガニック流入を増加',
      'コンポーネント設計の標準化を推進',
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Education
// ─────────────────────────────────────────────────────────────────────────────
export const education: Education[] = [
  {
    id: '1',
    institution: 'ヒューマンアカデミー',
    degree: 'IT・Web開発コース',
    location: '東京',
    duration: '2013年4月 - 2015年3月',
    achievements: [
      '全課題・プロジェクトを完了し、修了証を授与（2015年3月）',
      'チーム開発プロジェクトにてリーダーを担当、Git によるコード管理を実践',
      'AWS を使った独自 Web アプリのデプロイ実習を修了',
    ],
    coursework: [
      'HTML / CSS / JavaScript',
      'PHP / MySQL',
      'フルスタック Web 開発',
      'Git / チーム開発',
      'AWS クラウドデプロイ',
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Skills
// ─────────────────────────────────────────────────────────────────────────────
export const skills: Skill[] = [
  // Frontend
  { name: 'JavaScript', category: 'frontend', level: 5, icon: '🟨' },
  { name: 'TypeScript', category: 'frontend', level: 5, icon: '🔷' },
  { name: 'React', category: 'frontend', level: 5, icon: '⚛️' },
  { name: 'Next.js', category: 'frontend', level: 5, icon: '🔺' },
  { name: 'Vue.js', category: 'frontend', level: 4, icon: '💚' },
  { name: 'HTML', category: 'frontend', level: 5, icon: '🌐' },
  { name: 'CSS / SCSS', category: 'frontend', level: 5, icon: '🎨' },
  { name: 'Tailwind CSS', category: 'frontend', level: 5, icon: '💨' },

  // Backend
  { name: 'Node.js', category: 'backend', level: 4, icon: '🟢' },
  { name: 'PHP', category: 'backend', level: 4, icon: '🐘' },
  { name: 'Laravel', category: 'backend', level: 4, icon: '🔴' },
  { name: 'MySQL', category: 'backend', level: 4, icon: '🗃️' },
  { name: 'Firebase', category: 'backend', level: 4, icon: '🔥' },
  { name: 'REST API', category: 'backend', level: 5, icon: '🔗' },

  // Cloud & DevOps
  { name: 'Vercel', category: 'cloud', level: 5, icon: '▲' },
  { name: 'AWS', category: 'cloud', level: 3, icon: '☁️' },
  { name: 'GitHub Actions', category: 'cloud', level: 4, icon: '⚡' },
  { name: 'Docker', category: 'cloud', level: 3, icon: '🐳' },

  // Tools
  { name: 'Git / GitHub', category: 'tools', level: 5, icon: '🐙' },
  { name: 'Figma', category: 'tools', level: 4, icon: '🎨' },
  { name: 'WordPress', category: 'tools', level: 5, icon: '📝' },
  { name: 'VS Code', category: 'tools', level: 5, icon: '💻' },
  { name: 'Notion', category: 'tools', level: 4, icon: '📋' },

  // Soft Skills
  { name: 'コミュニケーション', category: 'soft', level: 5, icon: '💬' },
  { name: '問題解決', category: 'soft', level: 5, icon: '🧩' },
  { name: '要件定義', category: 'soft', level: 4, icon: '📐' },
  { name: 'チームワーク', category: 'soft', level: 5, icon: '👥' },
];

// ─────────────────────────────────────────────────────────────────────────────
// Awards
// ─────────────────────────────────────────────────────────────────────────────
export const awards: Award[] = [
  {
    id: '1',
    title: 'ヒューマンアカデミー 修了証',
    organization: 'ヒューマンアカデミー',
    date: '2015年3月',
    location: '東京',
    description: 'IT・Web開発コースの全課題・チーム開発プロジェクト・クラウドデプロイ実習を修了し、修了証を授与。',
  },
  {
    id: '2',
    title: 'Web制作コンテスト 入賞',
    organization: '一般社団法人 Web技術振興会',
    date: '2021年3月',
    location: 'オンライン',
    description: 'アクセシビリティと UX を重視したコーポレートサイトのリニューアル案が入賞。',
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Certifications
// ─────────────────────────────────────────────────────────────────────────────
export const certifications: Certification[] = [
  {
    id: '1',
    title: '基本情報技術者試験',
    organization: '独立行政法人 情報処理推進機構（IPA）',
    date: '2017年10月',
    description: '情報処理技術者試験の基本レベル。アルゴリズム・データ構造・ネットワーク・セキュリティなどの基礎知識を証明。',
  },
  {
    id: '2',
    title: 'AWS Certified Cloud Practitioner',
    organization: 'Amazon Web Services',
    date: '2023年5月',
    credentialId: 'AWS-CCP-XXXX',
    description: 'AWSクラウドの基礎知識・サービス概要・セキュリティ・料金体系を網羅した入門レベルの認定資格。',
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Volunteer Work
// ─────────────────────────────────────────────────────────────────────────────
export const volunteerWork: VolunteerWork[] = [
  {
    id: '1',
    organization: '地域IT勉強会「コードの輪」',
    role: '登壇・メンター',
    location: '東京',
    duration: '2021年〜現在',
    description: [
      'プログラミング初学者向けに React / Next.js の入門ハンズオンを定期開催',
      '参加者のコードレビューやキャリア相談に対応',
    ],
  },
  {
    id: '2',
    organization: 'NPO法人 デジタルブリッジ',
    role: 'Webサイト制作ボランティア',
    location: 'リモート',
    duration: '2020年4月 - 2020年9月',
    description: [
      '非営利団体のWebサイトをWordPressでゼロから構築・納品',
      'スタッフ向けに更新方法のマニュアルを作成・レクチャー',
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Projects
// ─────────────────────────────────────────────────────────────────────────────
export const projects: Project[] = [
  {
    id: 'saas-dashboard',
    number: 1,
    title: 'SaaS管理ダッシュボード',
    description: 'React / Next.js で構築した BtoB SaaS プロダクトの管理画面。複数テナント対応・リアルタイムデータ表示。',
    longDescription: '株式会社テックブリッジにて開発した SaaS プロダクトの管理ダッシュボード。複数テナントのデータを安全に分離しながらリアルタイムで可視化。TypeScript による型安全な実装と、Tailwind CSS を用いたレスポンシブデザインを採用。',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Vercel', 'GitHub Actions'],
    features: [
      'マルチテナント対応のデータ管理',
      'リアルタイムグラフ・KPI ダッシュボード',
      'ロールベースのアクセス制御',
      'CSV エクスポート機能',
      'レスポンシブ対応（PC・タブレット・スマホ）',
    ],
    githubUrl: undefined,
    liveUrl: undefined,
    imageUrl: '/1.png',
    category: 'fullstack',
    status: 'completed',
    highlights: [
      'TypeScript 導入でバグ件数を約40%削減',
      'Vercel + GitHub Actions で週次リリースを実現',
      'デザイナーとの連携フローを整備',
    ],
  },
  {
    id: 'ec-site-renewal',
    number: 2,
    title: 'ECサイト リニューアル',
    description: '既存の PHP 製 EC サイトを Next.js + Headless CMS 構成にリニューアル。表示速度を大幅改善。',
    longDescription: '老舗アパレルブランドの EC サイトをフルリニューアル。旧来の PHP テンプレートから Next.js + Contentful の Headless CMS 構成に移行し、Core Web Vitals スコアを大幅に改善。SEO 施策も同時に実施し、オーガニック流入が増加。',
    technologies: ['Next.js', 'TypeScript', 'Contentful', 'Stripe', 'Tailwind CSS', 'Vercel'],
    features: [
      'Headless CMS による柔軟なコンテンツ管理',
      'Stripe 決済連携',
      'ISR による高速ページ配信',
      'SEO 最適化（構造化データ・OGP）',
      'スマホファーストのレスポンシブデザイン',
    ],
    githubUrl: undefined,
    liveUrl: 'https://example-ec.vercel.app/',
    liveLabel: 'サイトを見る',
    imageUrl: '/9.png',
    category: 'fullstack',
    status: 'completed',
    highlights: [
      'Core Web Vitals スコアを大幅改善',
      'オーガニック流入が増加',
      'コンテンツ更新をノーコードで実現',
    ],
  },
  {
    id: 'corporate-site',
    number: 3,
    title: 'コーポレートサイト制作（WordPress）',
    description: 'WordPress オリジナルテーマによるコーポレートサイト。管理画面から全ページ編集可能な設計。',
    longDescription: '中小企業向けのコーポレートサイトを WordPress オリジナルテーマで制作。クライアントが自分でコンテンツを更新できるよう、カスタムフィールドを活用した直感的な管理画面を設計。SCSS によるスタイル管理と、パフォーマンス最適化も実施。',
    technologies: ['WordPress', 'PHP', 'HTML/CSS', 'SCSS', 'JavaScript', 'MySQL'],
    features: [
      'オリジナルテーマによるフルカスタムデザイン',
      'カスタムフィールドで管理画面から全ページ編集可能',
      'お問い合わせフォーム（バリデーション・メール送信）',
      'Google Analytics 連携',
      'ページ表示速度の最適化',
    ],
    githubUrl: undefined,
    liveUrl: undefined,
    imageUrl: '/5.png',
    category: 'web',
    status: 'completed',
    highlights: [
      'クライアントが自力で更新できる設計',
      'ページ表示速度を平均30%改善',
      '納期・予算内で納品',
    ],
  },
  {
    id: 'task-management-app',
    number: 4,
    title: 'チームタスク管理アプリ',
    description: 'React + Firebase で構築したリアルタイムタスク管理ツール。チームの進捗を一元管理。',
    longDescription: '社内の業務効率化を目的に開発したタスク管理 Web アプリ。Firebase Realtime Database によるリアルタイム同期で、チームメンバーの進捗状況を即座に共有。ドラッグ＆ドロップによる直感的な操作性を実現。',
    technologies: ['React', 'TypeScript', 'Firebase', 'Tailwind CSS', 'Vercel'],
    features: [
      'リアルタイムタスク同期（Firebase）',
      'ドラッグ＆ドロップによるステータス変更',
      'メンバーへのタスクアサイン',
      '期限・優先度の設定',
      'Slack 通知連携',
    ],
    githubUrl: 'https://github.com/tetsuya-kubota/task-app',
    liveUrl: 'https://task-app-demo.vercel.app/',
    imageUrl: '/4.png',
    category: 'fullstack',
    status: 'completed',
    highlights: [
      'リアルタイム同期で情報共有をスムーズに',
      'ドラッグ＆ドロップで直感的な操作を実現',
      'チームの作業効率が向上',
    ],
  },
  {
    id: 'restaurant-reservation',
    number: 5,
    title: '飲食店予約管理システム',
    description: 'Next.js + Node.js で構築した飲食店向け予約管理システム。LINE 通知連携付き。',
    longDescription: '地域の飲食店向けに開発した予約管理 Web アプリ。顧客がオンラインで予約でき、店舗側は管理画面で予約状況を一覧管理。LINE Messaging API を使った自動通知機能で、予約確認・リマインドを自動化。',
    technologies: ['Next.js', 'Node.js', 'MySQL', 'LINE Messaging API', 'Tailwind CSS', 'Vercel'],
    features: [
      'オンライン予約フォーム（日時・人数・コース選択）',
      '店舗向け予約管理ダッシュボード',
      'LINE による予約確認・リマインド自動送信',
      'キャンセル・変更対応',
      'スマホ最適化デザイン',
    ],
    githubUrl: undefined,
    liveUrl: undefined,
    imageUrl: '/19.png',
    category: 'fullstack',
    status: 'completed',
    highlights: [
      'LINE 通知で予約確認の手間を削減',
      'スタッフの電話対応件数が減少',
      '顧客満足度の向上に貢献',
    ],
  },
  {
    id: 'portfolio-lp',
    number: 6,
    title: 'フリーランス向けポートフォリオ LP',
    description: 'デザイナー向けのポートフォリオ LP を Next.js で制作。アニメーションと高速表示を両立。',
    longDescription: 'フリーランスデザイナーのポートフォリオサイトを Next.js で制作。Framer Motion を使ったスムーズなアニメーションと、Vercel による高速配信を実現。Lighthouse スコア 95+ を達成。',
    technologies: ['Next.js', 'TypeScript', 'Framer Motion', 'Tailwind CSS', 'Vercel'],
    features: [
      'スクロール連動アニメーション',
      '作品ギャラリー（フィルタリング機能付き）',
      'お問い合わせフォーム',
      'Lighthouse スコア 95+',
      'OGP・SEO 最適化',
    ],
    githubUrl: 'https://github.com/tetsuya-kubota/portfolio-lp',
    liveUrl: 'https://portfolio-lp-demo.vercel.app/',
    imageUrl: '/29.png',
    category: 'web',
    status: 'completed',
    highlights: [
      'Lighthouse スコア 95+ を達成',
      'Framer Motion でなめらかなアニメーション',
      'クライアントから「イメージ通り」と好評',
    ],
  },
  {
    id: 'api-integration',
    number: 30,
    title: '外部 API 連携ダッシュボード',
    description: '複数の外部 API（気象・交通・SNS）を統合して表示するリアルタイムダッシュボード。',
    longDescription: '複数の外部 API を統合し、リアルタイムでデータを可視化するダッシュボードアプリ。気象情報・交通情報・SNS トレンドを一画面で確認できる。Next.js の API Routes を活用し、APIキーをサーバーサイドで安全に管理。',
    technologies: ['Next.js', 'TypeScript', 'REST API', 'Chart.js', 'Tailwind CSS', 'Vercel'],
    features: [
      '複数外部 API のリアルタイム統合表示',
      'Chart.js によるデータビジュアライゼーション',
      'APIキーのサーバーサイド管理（セキュア）',
      '自動更新・キャッシュ制御',
      'レスポンシブ対応',
    ],
    githubUrl: 'https://github.com/tetsuya-kubota/api-dashboard',
    liveUrl: 'https://api-dashboard-demo.vercel.app/',
    imageUrl: '/30.png',
    category: 'web',
    status: 'completed',
    highlights: [
      '複数 API を安全に統合',
      'リアルタイムデータ可視化を実現',
      'サーバーサイドでのセキュアな API 管理',
    ],
  },
  {
    id: 'wordpress-custom-theme',
    number: 8,
    title: 'WordPress カスタムテーマ開発',
    description: '医療クリニック向け WordPress オリジナルテーマ。予約フォーム・スタッフ紹介・お知らせ機能付き。',
    longDescription: '地域の医療クリニック向けに WordPress オリジナルテーマを開発。患者が使いやすいシンプルなデザインと、スタッフが自力で更新できる管理画面を両立。カスタム投稿タイプを活用したスタッフ紹介・お知らせ機能を実装。',
    technologies: ['WordPress', 'PHP', 'HTML/CSS', 'SCSS', 'JavaScript', 'MySQL'],
    features: [
      'カスタム投稿タイプ（スタッフ・お知らせ・診療科目）',
      'オンライン予約フォーム',
      'Google マップ連携',
      'スマホ最適化デザイン',
      'ページ表示速度の最適化',
    ],
    githubUrl: undefined,
    liveUrl: undefined,
    imageUrl: '/31.png',
    category: 'web',
    status: 'completed',
    highlights: [
      'スタッフが自力で更新できる設計',
      '患者に使いやすいシンプルな UI',
      '納期・予算内で納品',
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// References
// ─────────────────────────────────────────────────────────────────────────────
export const references: Reference[] = [
  {
    name: '田中 誠一',
    position: '代表取締役',
    company: '株式会社テックブリッジ',
    email: 'tanaka@techbridge.example.com',
    phone: '+81 3-0000-0000',
    relationship: 'フロントエンドエンジニアとして直接指導・評価を担当。',
  },
  {
    name: '山田 花子',
    position: 'プロジェクトマネージャー',
    company: '合同会社クリエイトラボ',
    email: 'yamada@createlabo.example.com',
    phone: '+81 6-0000-0000',
    relationship: '複数のWebサイト制作案件でPMとして協働。',
  },
];
