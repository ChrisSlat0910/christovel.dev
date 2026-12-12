const techMap = {
  spring: 'Spring Boot',
  postgres: 'PostgreSQL',
  redis: 'Redis',
  next: 'Next.js',
  java: 'Java',
  android: 'Android SDK',
  firebase: 'Firebase',
  javascript: 'JavaScript',
  wordpress: 'WordPress',
  php: 'PHP',
  mysql: 'MySQL',
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  year?: string;
  thumbnail: string;
  link?: string;
  github?: string;
  stack: string[];
  description: string;
  overview: string;
  caseStudy?: { scope: string; decision: string; delivery: string };
  techStackText: string[];
  highlights: string[];
  gallery: string[];
};

export const projects: Project[] = [
  {
    slug: 'vendly',
    overview: 'Vendly gives interest groups a dedicated space to trade. Its listing editor pairs the form with a live preview, and the seller dashboard brings performance charts and messages into one workspace.',
    caseStudy: {
      scope: 'Full-stack marketplace development spanning listing creation, seller tools, and the Spring Boot API.',
      decision: 'The listing editor pairs the form with a live preview so sellers can see how changes affect their listing as they edit. The seller dashboard keeps performance charts and messages in one place.',
      delivery: 'The deployed app includes the listing editor, a seller dashboard, and user and listing management. The public repository provides the implementation and database migrations.',
    },
    title: 'Vendly',
    category: 'Community Marketplace Prototype',
    year: '2025',
    thumbnail: '/images/vendly-thumb.webp',
    link: 'https://vendly-eta.vercel.app',
    github: 'https://github.com/ChrisSlat0910/vendly',
    stack: [techMap.next, 'React', 'TypeScript', techMap.spring, techMap.postgres, techMap.redis, 'Flyway'],
    description: 'A community-driven marketplace platform where people from any interest group can buy, sell, and trade within their own trusted space. Built with a long-term vision of custom transaction flows per community type.',
    techStackText: [
      'Java 21, Spring Boot 4.x',
      'Spring Security, JWT Auth, Spring AOP',
      'PostgreSQL 17, Redis 7, Flyway',
      'Next.js 15, TypeScript, Tailwind CSS',
      'Docker, Railway, Vercel'
    ],
    highlights: [
      'JWT stateless auth with httpOnly refresh token cookies',
      'Per-IP rate limiting via Redis',
      'AOP-based admin role guard',
      '20 versioned Flyway migrations',
      'Split-layout listing creation with live preview',
      'Seller dashboard with performance chart and inbox',
      'Admin panel for user and listing management'
    ],
    gallery: [
      '/images/vendly.webp',
      '/images/vendly_2.webp',
      '/images/vendly_3.webp',
      '/images/vendly_4.webp',
      '/images/vendly_5.webp',
      '/images/vendly_6.webp',
      '/images/vendly_7.webp',
    ]
  },
  {
    slug: 'aegis',
    title: 'Aegis',
    category: 'AI Financial Stress Tester',
    thumbnail: '/images/aegis-thumb.webp',
    link: 'https://aegis-fire.vercel.app',
    github: 'https://github.com/ChrisSlat0910/aegis',
    stack: ['React', 'TypeScript', 'Google Gemini API', 'Vercel'],
    description: 'A React and TypeScript application for exploring how economic stress scenarios might affect portfolio resilience.',
    overview: 'Configure asset allocation and retirement targets, then explore simulated economic scenarios through an interactive dashboard.',
    caseStudy: {
      scope: 'Developed a responsive React and TypeScript application with configurable scenarios and interactive data visualization.',
      decision: 'Integrated the Google Gemini API to simulate economic scenarios and present their implications through a visual interface.',
      delivery: 'Deployed the application on Vercel. The screenshot shows the public demo with its default inputs before a simulation.',
    },
    techStackText: ['React, TypeScript', 'Google Gemini API', 'Vercel'],
    highlights: [
      'Scenario configuration for economic stress testing',
      'Interactive portfolio and retirement inputs',
      'Responsive interfaces and data visualization',
    ],
    gallery: ['/images/aegis.webp'],
  },
  {
    slug: 'mylikupang',
    overview: 'Built under a tourism ministry contract, MyLikupang brings eight destinations into a single site. Marzipano powers the 360° tours, while WordPress organizes the destination information and local product catalog.',
    caseStudy: {
      scope: 'Project-based web development for a tourism platform delivered under contract to Indonesia’s Ministry of Tourism and Creative Economy.',
      decision: 'Marzipano handles the interactive panoramas, while WordPress handles the tourism pages and product catalog. This separates the tour viewer from the content that visitors browse alongside it.',
      delivery: 'Delivered 360° tours for eight destinations within two months, plus a local catalog spanning food, homestays, and handicrafts.',
    },
    title: 'MyLikupang.com',
    category: 'Government Contract · Web Dev',
    year: '2022',
    thumbnail: '/images/MyLikupang_1-thumb.webp',
    stack: [techMap.javascript, techMap.wordpress, techMap.php, techMap.mysql],
    description: 'Tourism web platform developed for the Ministry of Tourism and Creative Economy of Indonesia. Features 360° interactive virtual tours covering 8 destinations in Likupang, North Sulawesi, along with a local product catalog and tourism database.',
    techStackText: [
      'JavaScript, Marzipano (360° virtual tour)',
      'WordPress, PHP',
      'MySQL'
    ],
    highlights: [
      '360° virtual tour across 8 tourist destinations',
      'Local product catalog (culinary, homestay, handicrafts)',
      'Tourism database with mapping and drone photography',
      'Delivered under government contract with Kemenparekraf RI'
    ],
    gallery: [
      '/images/MyLikupang_1.webp',
      '/images/MyLikupang_2.webp',
      '/images/MyLikupang_3.webp',
      '/images/MyLikupang_4.webp',
      '/images/MyLikupang_5.webp',
      '/images/MyLikupang_6.webp',
    ]
  },
  {
    slug: 'spiritkawanua',
    overview: 'The Android app brings news articles and breaking updates to readers. A REST API supplies the content, an embedded WebView displays articles, and Firebase Cloud Messaging handles push notifications.',
    title: 'SpiritKawanua News App',
    category: 'Mobile Dev · Android',
    year: '2022',
    thumbnail: '/images/Spirit_1-thumb.webp',
    stack: [techMap.java, techMap.android, techMap.firebase],
    description: 'Android news application built for a Kominfo-affiliated media outlet in North Sulawesi. Serves as the primary mobile channel for content distribution with real-time news updates.',
    techStackText: [
      'Java, Android SDK',
      'REST API integration',
      'WebView, Firebase Cloud Messaging'
    ],
    highlights: [
      'REST API integration for real-time content delivery',
      'WebView for in-app article browsing',
      'Push notification system for breaking news',
      'Cross-device compatibility'
    ],
    gallery: [
      '/images/Spirit_1.webp',
      '/images/Spirit_2.webp',
      '/images/Spirit_3.webp',
    ]
  },
];
