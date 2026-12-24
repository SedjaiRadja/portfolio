export type Lang = "en" | "fr" | "ar";

const en = {
  nav: {
    home: "Home",
    projects: "Projects",
    about: "About",
    skills: "Skills",
    services: "Services",
    contact: "Contact",
    menu: "Menu",
    theme: "Toggle theme",
    language: "Language",
  },
  hero: {
    available: "Available for Freelance Projects",
    role: "Full Stack Developer",
    cta: "View My Work",
    based: "Oran, Algeria",
  },
  projects: {
    eyebrow: "01 — Selected work",
    title: "Featured Projects",
    hint: "Scroll or use the arrows",
    prev: "Previous project",
    next: "Next project",
    live: "Live Demo",
    github: "GitHub",
    soon: "link to be added",
    open: "View case study",
  },
  about: {
    eyebrow: "02 — About",
    title: "Building for the web, one real problem at a time.",
    p1: "I am a university student specializing in Mobile Application Development & E-management, with a professional focus on Full Stack Development.",
    p2: "I enjoy building web applications end to end — from the interface people see to the APIs and data behind it — and I keep learning to sharpen both craft and fundamentals.",
    p3: "I like using technology to solve real problems, and I am open to professional and freelance opportunities.",
    facts: [
      ["Based in", "Oran, Algeria"],
      ["Focus", "Full Stack Development"],
      ["Availability", "Open to Freelance Projects"],
      ["Status", "Currently Learning"],
    ],
  },
  skills: {
    eyebrow: "03 — Toolbox",
    title: "Technical Skills & Tech Stack",
    hint: "Hover, focus or tap a logo to see its name.",
    cats: {
      frontend: "Frontend",
      backend: "Backend",
      databases: "Databases",
      tools: "Tools & Deployment",
      additional: "Additional Knowledge",
    },
    coursework: "Coursework",
  },
  services: {
    eyebrow: "04 — Services",
    title: "What I can build with you",
    items: [
      [
        "Full Stack Web Development",
        "End-to-end web applications, from interface to server and database.",
      ],
      [
        "Frontend Development",
        "Responsive, accessible interfaces built with React, Next.js and Tailwind CSS.",
      ],
      [
        "Backend & API Development",
        "Node.js and Express services with clear, documented REST APIs.",
      ],
      [
        "E-commerce Development",
        "Online stores with a customer storefront and the tools to manage it.",
      ],
      [
        "Website Redesign & Optimization",
        "Refreshing existing websites for clarity, usability and performance.",
      ],
      [
        "Site Vitrine Development",
        "Clean showcase websites that present a business or person professionally.",
      ],
      [
        "Admin Dashboard Development",
        "Private dashboards to manage content, products and operations.",
      ],
    ],
  },
  contact: {
    eyebrow: "05 — Contact",
    title: "Let's talk about your project.",
    lead: "Have an idea, a website to rebuild or a product to launch? Send a short message and we can discuss it.",
    name: "Name",
    email: "Email",
    subject: "Subject",
    message: "Message",
    send: "Send message",
    sending: "Sending…",
    success: "Message sent",
    successText:
      "Thank you. Your message has been received and I will get back to you soon.",
    again: "Send another message",
    errorTitle: "Something went wrong",
    errorText: "Your message could not be sent. Please try again.",
    retry: "Try again",
    eName: "Please enter your name.",
    eEmail: "Please enter a valid email address.",
    eSubject: "Please add a subject.",
    eMessage: "Your message should be at least 10 characters.",
    note: "Prototype form — ready to connect to a backend or form service.",
    direct: "Direct contact",
    placeholderLink: "placeholder link",
  },
  footer: {
    desc: "Full Stack Developer based in Oran, Algeria. Building thoughtful web applications for freelance and professional projects.",
    rights: "All rights reserved.",
    top: "Back to top",
    nav: "Navigate",
    social: "Elsewhere",
  },
  case: {
    back: "All projects",
    overview: "Overview",
    role: "My Role",
    stack: "Tech Stack",
    features: "Key Features",
    challenges: "Challenges & Solutions",
    gallery: "Screenshot Gallery",
    links: "Project Links",
    challenge: "Challenge",
    solution: "Solution",
    type: "Type",
    year: "Year",
    status: "Status",
    stackLabel: "Stack",
    yearVal: "2026",
    statusVal:
      "Completed — the administration dashboard has not been publicly deployed",
    shot: "Preview",
    placeholderNote: "Interface screenshots from the project.",
    storefront: "Customer Storefront",
    admin: "Administration Dashboard",
    private: "Private — no public access",
    next: "Next project",
    two: "Three Repositories, One E-commerce Application",
    twoText:
      "Allure is structured into three independent codebases, each responsible for a specific part of the application. The storefront and dashboard have separate frontends, while the backend provides shared API services and data management.",
    sfText:
      "A responsive e-commerce website built for customers to browse products, explore categories, manage their accounts, add items to their cart, and complete checkout with shipping information.",
    adText:
      "A separate administrative interface built to manage the e-commerce platform, including products, categories, users, orders, and store operations.",
    backendTitle: "Backend API",
    backendText:
      "A centralized REST API responsible for authentication, authorization, business logic, database operations, image management, and communication with both frontend applications.",
    techGroups: {
      frontend: [
        "Frontend",
        [
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "shadcn/ui",
          "Lucide React",
        ],
      ],
      backend: ["Backend", ["Node.js", "Express.js", "MongoDB", "Mongoose"]],
      auth: [
        "Authentication & Security",
        [
          "JWT (Access & Refresh Tokens)",
          "HTTP-only Cookies",
          "bcrypt",
          "Role-Based Authorization",
        ],
      ],
      services: ["Services", ["Cloudinary"]],
    },
    repositories: ["Repositories", "Frontend", "Dashboard", "Backend"],
    liveNote: "Public demo link to be added",
    ghNote: "Repository link to be added",
  },
  projectItems: {
    allure: {
      type: "E-commerce · Full-Stack Development",
      desc: "A full-stack e-commerce application with a customer storefront, administration dashboard, and REST API backend.",
      intro:
        "Allure is a full-stack e-commerce application built across three separate repositories: a customer-facing storefront, an administration dashboard, and a REST API backend.",
      overview:
        "Allure is a full-stack e-commerce application built across three separate repositories: a customer-facing storefront, an administration dashboard, and a REST API backend.\n\nThe storefront provides a complete shopping experience, from product discovery to checkout and order creation. The dashboard provides administrative tools for managing the store, while the backend handles business logic, authentication, data management, and communication between both interfaces.\n\nEach part is developed independently but connected through a centralized backend and MongoDB database.",
      role: [
        "Designed and developed the customer-facing storefront.",
        "Developed a separate administration dashboard.",
        "Built the backend REST API using Node.js and Express.js.",
        "Implemented authentication and role-based authorization.",
        "Designed and managed MongoDB data models.",
        "Integrated frontend operations with backend API endpoints.",
        "Implemented product image management using Cloudinary.",
      ],
      features: [
        [
          "Product Catalogue",
          "Product browsing, categories, product listings, and detailed product pages.",
        ],
        [
          "Shopping Experience",
          "Shopping cart, checkout, shipping information, and order creation.",
        ],
        [
          "User Authentication",
          "Registration, login, logout, account management, and token-based authentication.",
        ],
        [
          "Store Administration",
          "Management of products, categories, users, and orders through a dedicated dashboard.",
        ],
        [
          "Role-Based Access Control",
          "Protected API routes and administrative permissions.",
        ],
        [
          "Image Management",
          "Cloudinary integration for product image storage and management.",
        ],
        [
          "Dashboard Statistics",
          "Dedicated API endpoints providing administrative data and statistics.",
        ],
        [
          "Responsive Interfaces",
          "Responsive storefront and administration interfaces built with modern frontend technologies.",
        ],
      ],
      challenges: [
        [
          "Challenge 01 — Separating Application Responsibilities",
          "Building three independent codebases while keeping their responsibilities clearly defined.",
          "Organized the application into separate frontend, dashboard, and backend repositories, with the REST API serving as the shared communication layer.",
        ],
        [
          "Challenge 02 — Authentication and Access Control",
          "Managing authentication across customer and administrative operations.",
          "Implemented JWT access and refresh tokens, HTTP-only cookies, password hashing, protected routes, and role-based authorization.",
        ],
        [
          "Challenge 03 — Managing Shared Application Data",
          "Keeping product, user, cart, and order operations consistent across the application.",
          "Used MongoDB with Mongoose models and centralized API endpoints to handle data operations.",
        ],
      ],
    },
    menu: {
      type: "Restaurant · Web App",
      desc: "A modern, responsive restaurant website for browsing menu categories and dishes.",
      intro:
        "Digital Menu is a modern, responsive restaurant website designed to provide an elegant and accessible online menu experience.",
      overview:
        "Digital Menu is a modern, responsive restaurant website designed to provide an elegant and accessible online menu experience. It allows visitors to explore food categories, discover dishes, and access restaurant information through a clean and interactive interface. Built with a focus on mobile responsiveness, smooth animations, and intuitive navigation.",
      role: [
        "Designed the visual interface and user experience.",
        "Developed the responsive frontend using Next.js and TypeScript.",
        "Built reusable components for menu sections and food presentation.",
        "Implemented interactive navigation and smooth scrolling.",
        "Integrated animations and transitions.",
        "Prepared and deployed the project on Vercel.",
      ],
      year: "2026",
      status: "Completed",
      techGroups: {
        frontend: [
          "Frontend",
          ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        ],
        ui: [
          "UI & Animation",
          ["GSAP", "Framer Motion", "Lenis", "Swiper", "Lucide React"],
        ],
        deployment: ["Deployment", ["Vercel"]],
      },
      features: [
        [
          "Digital Menu",
          "A structured digital menu allowing visitors to explore food categories and dishes.",
        ],
        [
          "Restaurant Information",
          "A dedicated section presenting information about the restaurant.",
        ],
        [
          "Contact Section",
          "An accessible section providing restaurant contact information.",
        ],
        [
          "Interactive Navigation",
          "Responsive navigation for moving between different sections.",
        ],
      ],
      challenges: [
        [
          "Challenge 01 — Organizing Menu Content",
          "Presenting multiple food categories and dishes in a clear and accessible structure.",
          "Created dedicated menu sections and organized content into clear categories with intuitive navigation.",
        ],
        [
          "Challenge 02 — Responsive User Experience",
          "Ensuring that visitors can comfortably browse the menu across different screen sizes.",
          "Developed a responsive, mobile-first interface with adaptable layouts and readable content.",
        ],
        [
          "Challenge 03 — Smooth Interactions",
          "Creating an engaging browsing experience without compromising navigation and usability.",
          "Integrated GSAP, Framer Motion, and Lenis to provide smooth scrolling, animations, and transitions.",
        ],
      ],
    },
    velora: {
      type: "Real Estate · Website",
      desc: "A modern, responsive real estate website for company services and property projects.",
      intro:
        "Velora is a modern and responsive real estate website built to showcase a company’s services and property projects.",
      overview:
        "Velora is a modern and responsive real estate website built to showcase a company’s services and property projects through an elegant and immersive digital experience. The website combines structured property presentations, detailed project pages, and clear company information with smooth animations and intuitive navigation.",
      role: [
        "Designed the website layout and user experience.",
        "Developed the responsive frontend using Next.js and TypeScript.",
        "Built reusable components for property and project presentations.",
        "Implemented interactive sections and navigation.",
        "Integrated animations and transitions.",
        "Prepared the website for deployment.",
      ],
      year: "2026",
      status: "Completed",
      techGroups: {
        frontend: [
          "Frontend",
          ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4"],
        ],
        ui: [
          "UI & Animations",
          ["Framer Motion", "GSAP", "Swiper", "Lucide React", "Radix UI"],
        ],
        deployment: ["Deployment", ["Vercel"]],
      },
      features: [
        [
          "Property & Project Showcase",
          "A visual presentation of real estate properties and development projects.",
        ],
        [
          "Project Details",
          "Dedicated pages providing detailed presentations of individual projects.",
        ],
        [
          "Real Estate Services",
          "A section presenting the company’s real estate services.",
        ],
        [
          "About the Company",
          "An introduction to the company and its identity.",
        ],
        [
          "Contact Section",
          "A dedicated section allowing visitors to get in touch with the company.",
        ],
      ],
      challenges: [
        [
          "Challenge 01 — Presenting Real Estate Projects",
          "Showcasing properties and development projects while keeping the information organized and visually engaging.",
          "Created structured project presentations with reusable components and a consistent visual hierarchy.",
        ],
        [
          "Challenge 02 — Creating an Immersive Experience",
          "Making the website visually engaging without compromising navigation and usability.",
          "Integrated Framer Motion and GSAP to create smooth animations and interactive transitions.",
        ],
        [
          "Challenge 03 — Responsive Design",
          "Maintaining a consistent experience across desktop, tablet, and mobile devices.",
          "Developed responsive layouts using Tailwind CSS and reusable frontend components.",
        ],
      ],
    },
  },
} as const;

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : T extends object
      ? { -readonly [K in keyof T]: Widen<T[K]> }
      : T;
export type Dict = Widen<typeof en>;

const fr: Dict = {
  nav: {
    home: "Accueil",
    projects: "Projets",
    about: "À propos",
    skills: "Compétences",
    services: "Services",
    contact: "Contact",
    menu: "Menu",
    theme: "Changer de thème",
    language: "Langue",
  },
  hero: {
    available: "Disponible pour des projets freelance",
    role: "Développeur Full Stack",
    cta: "Voir mes projets",
    based: "Oran, Algérie",
  },
  projects: {
    eyebrow: "01 — Sélection",
    title: "Projets à la une",
    hint: "Faites défiler ou utilisez les flèches",
    prev: "Projet précédent",
    next: "Projet suivant",
    live: "Démo en ligne",
    github: "GitHub",
    soon: "lien à ajouter",
    open: "Voir l'étude de cas",
  },
  about: {
    eyebrow: "02 — À propos",
    title: "Construire pour le web, un vrai problème à la fois.",
    p1: "Je suis étudiant à l'université, spécialisé en Développement d'applications mobiles & E-management, avec une orientation professionnelle vers le développement Full Stack.",
    p2: "J'aime concevoir des applications web de bout en bout — de l'interface visible jusqu'aux API et aux données — et j'apprends en continu pour affiner mon savoir-faire et mes bases.",
    p3: "J'aime utiliser la technologie pour résoudre de vrais problèmes, et je suis ouvert aux opportunités professionnelles et freelance.",
    facts: [
      ["Basé à", "Oran, Algérie"],
      ["Spécialité", "Développement Full Stack"],
      ["Disponibilité", "Ouvert aux projets freelance"],
      ["Statut", "En apprentissage continu"],
    ],
  },
  skills: {
    eyebrow: "03 — Boîte à outils",
    title: "Compétences techniques & stack",
    hint: "Survolez, ciblez ou touchez un logo pour voir son nom.",
    cats: {
      frontend: "Frontend",
      backend: "Backend",
      databases: "Bases de données",
      tools: "Outils & déploiement",
      additional: "Connaissances complémentaires",
    },
    coursework: "Cursus",
  },
  services: {
    eyebrow: "04 — Services",
    title: "Ce que nous pouvons construire ensemble",
    items: [
      [
        "Développement web Full Stack",
        "Applications web de bout en bout, de l'interface au serveur et à la base de données.",
      ],
      [
        "Développement Frontend",
        "Interfaces responsives et accessibles avec React, Next.js et Tailwind CSS.",
      ],
      [
        "Développement Backend & API",
        "Services Node.js et Express avec des API REST claires et documentées.",
      ],
      [
        "Développement E-commerce",
        "Boutiques en ligne avec vitrine client et outils pour les gérer.",
      ],
      [
        "Refonte & optimisation de sites",
        "Moderniser des sites existants : clarté, ergonomie et performance.",
      ],
      [
        "Développement de site vitrine",
        "Sites vitrines soignés pour présenter une activité ou une personne.",
      ],
      [
        "Développement de tableaux de bord",
        "Tableaux de bord privés pour gérer contenus, produits et opérations.",
      ],
    ],
  },
  contact: {
    eyebrow: "05 — Contact",
    title: "Parlons de votre projet.",
    lead: "Une idée, un site à refondre ou un produit à lancer ? Envoyez un court message et nous en discuterons.",
    name: "Nom",
    email: "E-mail",
    subject: "Objet",
    message: "Message",
    send: "Envoyer le message",
    sending: "Envoi…",
    success: "Message envoyé",
    successText:
      "Merci. Votre message a bien été reçu et je vous répondrai bientôt.",
    again: "Envoyer un autre message",
    errorTitle: "Une erreur s'est produite",
    errorText: "Votre message n'a pas pu être envoyé. Veuillez réessayer.",
    retry: "Réessayer",
    eName: "Veuillez saisir votre nom.",
    eEmail: "Veuillez saisir une adresse e-mail valide.",
    eSubject: "Veuillez ajouter un objet.",
    eMessage: "Votre message doit contenir au moins 10 caractères.",
    note: "Formulaire prototype — prêt à être relié à un backend ou à un service de formulaires.",
    direct: "Contact direct",
    placeholderLink: "lien provisoire",
  },
  footer: {
    desc: "Développeur Full Stack basé à Oran, en Algérie. Je conçois des applications web soignées pour des projets freelance et professionnels.",
    rights: "Tous droits réservés.",
    top: "Retour en haut",
    nav: "Navigation",
    social: "Ailleurs",
  },
  case: {
    back: "Tous les projets",
    overview: "Vue d'ensemble",
    role: "Mon rôle",
    stack: "Stack technique",
    features: "Fonctionnalités clés",
    challenges: "Défis & solutions",
    gallery: "Galerie de captures",
    links: "Liens du projet",
    challenge: "Défi",
    solution: "Solution",
    type: "Type",
    year: "Année",
    status: "Statut",
    stackLabel: "Stack",
    yearVal: "2026",
    statusVal:
      "Terminé — le tableau de bord d'administration n'a pas été déployé publiquement",
    shot: "Aperçu",
    placeholderNote: "Captures d'écran du projet.",
    storefront: "Boutique en ligne",
    admin: "Tableau de bord d'administration",
    private: "Privé — sans accès public",
    next: "Projet suivant",
    two: "Trois dépôts, une seule application e-commerce",
    twoText:
      "Allure est structurée en trois bases de code indépendantes, chacune responsable d'une partie spécifique de l'application. La boutique en ligne et le tableau de bord disposent de frontends distincts, tandis que le backend fournit les services API partagés et la gestion des données.",
    sfText:
      "Un site e-commerce responsive conçu pour permettre aux clients de parcourir les produits, explorer les catégories, gérer leurs comptes, ajouter des articles au panier et finaliser la commande avec les informations de livraison.",
    adText:
      "Une interface administrative distincte conçue pour gérer la plateforme e-commerce, notamment les produits, les catégories, les utilisateurs, les commandes et les opérations du magasin.",
    backendTitle: "API Backend",
    backendText:
      "Une API REST centralisée responsable de l'authentification, de l'autorisation, de la logique métier, des opérations sur la base de données, de la gestion des images et de la communication avec les deux applications frontend.",
    techGroups: {
      frontend: [
        "Frontend",
        [
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "shadcn/ui",
          "Lucide React",
        ],
      ],
      backend: ["Backend", ["Node.js", "Express.js", "MongoDB", "Mongoose"]],
      auth: [
        "Authentification & sécurité",
        [
          "JWT (Access & Refresh Tokens)",
          "Cookies HTTP-only",
          "bcrypt",
          "Autorisation basée sur les rôles",
        ],
      ],
      services: ["Services", ["Cloudinary"]],
    },
    repositories: ["Dépôts", "Frontend", "Tableau de bord", "Backend"],
    liveNote: "Lien de démo publique à ajouter",
    ghNote: "Lien du dépôt à ajouter",
  },
  projectItems: {
    allure: {
      type: "E-commerce · Développement Full-Stack",
      desc: "Une application e-commerce full-stack composée d'une boutique pour les clients, d'un tableau de bord d'administration et d'une API REST backend.",
      intro:
        "Allure est une application e-commerce full-stack répartie entre trois dépôts distincts : une boutique destinée aux clients, un tableau de bord d'administration et une API REST backend.",
      overview:
        "Allure est une application e-commerce full-stack répartie entre trois dépôts distincts : une boutique destinée aux clients, un tableau de bord d'administration et une API REST backend.\n\nLa boutique propose une expérience d'achat complète, de la découverte des produits jusqu'au paiement et à la création des commandes. Le tableau de bord fournit les outils nécessaires à la gestion du magasin, tandis que le backend gère la logique métier, l'authentification, les données et la communication entre les deux interfaces.\n\nChaque partie est développée indépendamment mais reliée à un backend centralisé et à une base de données MongoDB.",
      role: [
        "Conçu et développé la boutique destinée aux clients.",
        "Développé un tableau de bord d'administration distinct.",
        "Conçu le backend REST avec Node.js et Express.js.",
        "Mis en place l'authentification et l'autorisation par rôles.",
        "Conçu et administré les modèles de données MongoDB.",
        "Intégré les opérations frontend aux endpoints de l'API backend.",
        "Mis en place la gestion des images produits avec Cloudinary.",
      ],
      features: [
        [
          "Catalogue de produits",
          "Navigation dans les produits, catégories, listes de produits et pages détaillées.",
        ],
        [
          "Expérience d’achat",
          "Panier, paiement, informations de livraison et création des commandes.",
        ],
        [
          "Authentification des utilisateurs",
          "Inscription, connexion, déconnexion, gestion du compte et authentification par jetons.",
        ],
        [
          "Administration du magasin",
          "Gestion des produits, catégories, utilisateurs et commandes depuis un tableau de bord dédié.",
        ],
        [
          "Contrôle des accès par rôles",
          "Routes API protégées et permissions administratives.",
        ],
        [
          "Gestion des images",
          "Intégration de Cloudinary pour le stockage et la gestion des images produits.",
        ],
        [
          "Statistiques du tableau de bord",
          "Endpoints API dédiés aux données administratives et aux statistiques.",
        ],
        [
          "Interfaces responsive",
          "Boutique et tableau de bord adaptés aux écrans grâce aux technologies frontend modernes.",
        ],
      ],
      challenges: [
        [
          "Défi 01 — Séparer les responsabilités de l’application",
          "Construire trois bases de code indépendantes tout en maintenant des responsabilités clairement définies.",
          "Organisation de l'application en dépôts frontend, tableau de bord et backend distincts, avec une API REST comme couche de communication commune.",
        ],
        [
          "Défi 02 — Authentification et contrôle des accès",
          "Gérer l'authentification pour les opérations clients et administratives.",
          "Mise en place de jetons JWT d'accès et de rafraîchissement, de cookies HTTP-only, du hachage des mots de passe, de routes protégées et d'une autorisation basée sur les rôles.",
        ],
        [
          "Défi 03 — Gestion des données partagées",
          "Maintenir la cohérence des opérations sur les produits, utilisateurs, paniers et commandes.",
          "Utilisation de MongoDB avec des modèles Mongoose et d'endpoints API centralisés pour gérer les données.",
        ],
      ],
    },
    menu: {
      type: "Restaurant · Application web",
      desc: "Un site de restaurant moderne et responsive pour consulter les catégories et les plats du menu.",
      intro:
        "Digital Menu est un site web de restaurant moderne et responsive, conçu pour offrir une expérience de consultation du menu en ligne élégante et accessible.",
      overview:
        "Digital Menu est un site web de restaurant moderne et responsive, conçu pour offrir une expérience de consultation du menu en ligne élégante et accessible. Il permet aux visiteurs de découvrir les différentes catégories de plats, de consulter les propositions du restaurant et d'accéder à ses informations à travers une interface claire et interactive. Le projet met l'accent sur l'adaptation aux appareils mobiles, les animations fluides et une navigation intuitive.",
      role: [
        "Conception de l'interface visuelle et de l'expérience utilisateur.",
        "Développement du frontend responsive avec Next.js et TypeScript.",
        "Création de composants réutilisables pour les sections du menu et la présentation des plats.",
        "Mise en place d'une navigation interactive et du défilement fluide.",
        "Intégration des animations et des transitions.",
        "Préparation et déploiement du projet sur Vercel.",
      ],
      year: "2026",
      status: "Terminé",
      techGroups: {
        frontend: [
          "Frontend",
          ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        ],
        ui: [
          "UI & Animation",
          ["GSAP", "Framer Motion", "Lenis", "Swiper", "Lucide React"],
        ],
        deployment: ["Déploiement", ["Vercel"]],
      },
      features: [
        [
          "Menu numérique",
          "Un menu numérique structuré permettant aux visiteurs de découvrir les différentes catégories et les plats proposés.",
        ],
        [
          "Informations sur le restaurant",
          "Une section dédiée à la présentation du restaurant et de ses informations.",
        ],
        [
          "Section Contact",
          "Une section accessible regroupant les informations de contact du restaurant.",
        ],
        [
          "Navigation interactive",
          "Une navigation responsive facilitant le passage entre les différentes sections du site.",
        ],
      ],
      challenges: [
        [
          "Défi 01 — Organisation du contenu du menu",
          "Présenter plusieurs catégories et plats dans une structure claire et accessible.",
          "Création de sections dédiées et organisation du contenu en catégories distinctes avec une navigation intuitive.",
        ],
        [
          "Défi 02 — Expérience utilisateur responsive",
          "Permettre aux visiteurs de consulter confortablement le menu sur différentes tailles d'écran.",
          "Développement d'une interface mobile-first avec des mises en page adaptatives et un contenu lisible.",
        ],
        [
          "Défi 03 — Fluidité des interactions",
          "Créer une expérience de navigation agréable sans compromettre l'utilisation du site.",
          "Intégration de GSAP, Framer Motion et Lenis pour proposer un défilement fluide, des animations et des transitions.",
        ],
      ],
    },
    velora: {
      type: "Immobilier · Site web",
      desc: "Un site immobilier moderne et responsive pour les services et projets de la société.",
      intro:
        "Velora est un site immobilier moderne et responsive conçu pour présenter les services d'une entreprise et ses projets immobiliers.",
      overview:
        "Velora est un site web immobilier moderne et responsive, conçu pour présenter les services d'une entreprise ainsi que ses projets immobiliers à travers une expérience numérique élégante et immersive. Le site combine une présentation structurée des biens, des pages détaillées dédiées aux projets et des informations claires sur l'entreprise, avec des animations fluides et une navigation intuitive.",
      role: [
        "Conception de la structure du site et de l'expérience utilisateur.",
        "Développement du frontend responsive avec Next.js et TypeScript.",
        "Création de composants réutilisables pour la présentation des biens et des projets.",
        "Mise en place de sections interactives et d’une navigation intuitive.",
        "Intégration des animations et des transitions.",
        "Préparation du site pour son déploiement.",
      ],
      year: "2026",
      status: "Terminé",
      techGroups: {
        frontend: [
          "Frontend",
          ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4"],
        ],
        ui: [
          "UI & Animations",
          ["Framer Motion", "GSAP", "Swiper", "Lucide React", "Radix UI"],
        ],
        deployment: ["Déploiement", ["Vercel"]],
      },
      features: [
        [
          "Présentation des biens et projets",
          "Une présentation visuelle des biens immobiliers et des projets de développement.",
        ],
        [
          "Détails des projets",
          "Des pages dédiées présentant les informations détaillées de chaque projet.",
        ],
        [
          "Services immobiliers",
          "Une section présentant les différents services immobiliers de l'entreprise.",
        ],
        [
          "À propos de l'entreprise",
          "Une présentation de l'entreprise et de son identité.",
        ],
        [
          "Section Contact",
          "Une section permettant aux visiteurs de contacter facilement l’entreprise.",
        ],
      ],
      challenges: [
        [
          "Défi 01 — Présentation des projets immobiliers",
          "Présenter les biens et les projets immobiliers tout en gardant les informations organisées et visuellement attractives.",
          "Création de présentations structurées à l’aide de composants réutilisables et d’une hiérarchie visuelle cohérente.",
        ],
        [
          "Défi 02 — Créer une expérience immersive",
          "Rendre le site visuellement attractif sans compromettre la navigation et l’expérience utilisateur.",
          "Intégration de Framer Motion et GSAP pour proposer des animations fluides et des transitions interactives.",
        ],
        [
          "Défi 03 — Design responsive",
          "Garantir une expérience cohérente sur ordinateur, tablette et mobile.",
          "Développement de mises en page responsives avec Tailwind CSS et des composants frontend réutilisables.",
        ],
      ],
    },
  },
};

const ar: Dict = {
  nav: {
    home: "الرئيسية",
    projects: "المشاريع",
    about: "نبذة",
    skills: "المهارات",
    services: "الخدمات",
    contact: "تواصل",
    menu: "القائمة",
    theme: "تبديل المظهر",
    language: "اللغة",
  },
  hero: {
    available: "متاح لمشاريع العمل الحر",
    role: "مطوّر Full Stack",
    cta: "اطّلع على أعمالي",
    based: "وهران، الجزائر",
  },
  projects: {
    eyebrow: "01 — أعمال مختارة",
    title: "أبرز المشاريع",
    hint: "مرّر أو استخدم الأسهم",
    prev: "المشروع السابق",
    next: "المشروع التالي",
    live: "معاينة مباشرة",
    github: "GitHub",
    soon: "سيُضاف الرابط",
    open: "عرض دراسة الحالة",
  },
  about: {
    eyebrow: "02 — نبذة",
    title: "أبني للويب، مشكلة حقيقية في كل مرة.",
    p1: "أنا طالب جامعي متخصص في تطوير تطبيقات الهاتف المحمول والإدارة الإلكترونية، مع توجّه مهني نحو التطوير Full Stack.",
    p2: "أستمتع ببناء تطبيقات الويب من البداية إلى النهاية — من الواجهة التي يراها المستخدم إلى واجهات البرمجة والبيانات خلفها — وأواصل التعلّم لتطوير مهاراتي وأساسياتي.",
    p3: "أحب استخدام التكنولوجيا لحل مشكلات حقيقية، وأنا منفتح على الفرص المهنية ومشاريع العمل الحر.",
    facts: [
      ["المقر", "وهران، الجزائر"],
      ["التخصص", "تطوير Full Stack"],
      ["التوفر", "متاح لمشاريع العمل الحر"],
      ["الحالة", "أتعلّم باستمرار"],
    ],
  },
  skills: {
    eyebrow: "03 — الأدوات",
    title: "المهارات التقنية والتقنيات",
    hint: "مرّر المؤشر أو ركّز أو المس الشعار لرؤية اسمه.",
    cats: {
      frontend: "الواجهة الأمامية",
      backend: "الواجهة الخلفية",
      databases: "قواعد البيانات",
      tools: "الأدوات والنشر",
      additional: "معارف إضافية",
    },
    coursework: "دراسة جامعية",
  },
  services: {
    eyebrow: "04 — الخدمات",
    title: "ما يمكننا بناؤه معًا",
    items: [
      [
        "تطوير ويب Full Stack",
        "تطبيقات ويب متكاملة، من الواجهة إلى الخادم وقاعدة البيانات.",
      ],
      [
        "تطوير الواجهات الأمامية",
        "واجهات متجاوبة وسهلة الوصول باستخدام React وNext.js وTailwind CSS.",
      ],
      [
        "تطوير الخلفية وواجهات API",
        "خدمات Node.js وExpress مع واجهات REST واضحة وموثقة.",
      ],
      [
        "تطوير المتاجر الإلكترونية",
        "متاجر إلكترونية بواجهة للعملاء وأدوات لإدارتها.",
      ],
      [
        "إعادة تصميم المواقع وتحسينها",
        "تحديث المواقع الحالية لتحسين الوضوح وسهولة الاستخدام والأداء.",
      ],
      [
        "تطوير المواقع التعريفية",
        "مواقع تعريفية أنيقة تقدّم نشاطًا أو شخصًا بشكل احترافي.",
      ],
      [
        "تطوير لوحات التحكم",
        "لوحات تحكم خاصة لإدارة المحتوى والمنتجات والعمليات.",
      ],
    ],
  },
  contact: {
    eyebrow: "05 — تواصل",
    title: "لنتحدث عن مشروعك.",
    lead: "لديك فكرة، أو موقع تريد إعادة بنائه، أو منتج تريد إطلاقه؟ أرسل رسالة قصيرة وسنناقشها.",
    name: "الاسم",
    email: "البريد الإلكتروني",
    subject: "الموضوع",
    message: "الرسالة",
    send: "إرسال الرسالة",
    sending: "جارٍ الإرسال…",
    success: "تم إرسال الرسالة",
    successText: "شكرًا لك. وصلتني رسالتك وسأرد عليك قريبًا.",
    again: "إرسال رسالة أخرى",
    errorTitle: "حدث خطأ ما",
    errorText: "تعذّر إرسال رسالتك. يرجى المحاولة مرة أخرى.",
    retry: "إعادة المحاولة",
    eName: "يرجى إدخال اسمك.",
    eEmail: "يرجى إدخال بريد إلكتروني صالح.",
    eSubject: "يرجى إضافة موضوع.",
    eMessage: "يجب ألا تقل الرسالة عن 10 أحرف.",
    note: "نموذج تجريبي — جاهز للربط بخادم أو خدمة نماذج.",
    direct: "تواصل مباشر",
    placeholderLink: "رابط مؤقت",
  },
  footer: {
    desc: "مطوّر Full Stack مقيم في وهران، الجزائر. أبني تطبيقات ويب متقنة لمشاريع العمل الحر والمشاريع المهنية.",
    rights: "جميع الحقوق محفوظة.",
    top: "العودة إلى الأعلى",
    nav: "التنقل",
    social: "تابعني",
  },
  case: {
    back: "كل المشاريع",
    overview: "نظرة عامة",
    role: "دوري",
    stack: "التقنيات المستخدمة",
    features: "الميزات الرئيسية",
    challenges: "التحديات والحلول",
    gallery: "معرض اللقطات",
    links: "روابط المشروع",
    challenge: "التحدي",
    solution: "الحل",
    type: "النوع",
    year: "السنة",
    status: "الحالة",
    stackLabel: "التقنيات",
    yearVal: "2026",
    statusVal: "مكتمل — لم تُنشر لوحة التحكم الإدارية علنًا",
    shot: "معاينة",
    placeholderNote: "لقطات شاشة من المشروع.",
    storefront: "واجهة المتجر",
    admin: "لوحة التحكم الإدارية",
    private: "خاصة — بلا وصول عام",
    next: "المشروع التالي",
    two: "ثلاث مستودعات، تطبيق تجارة إلكترونية واحد",
    twoText:
      "صُمّم Allure ضمن ثلاث قواعد برمجية مستقلة، لكل منها مسؤولية محددة ضمن التطبيق. تمتلك واجهة المتجر ولوحة الإدارة واجهات أمامية منفصلة، بينما توفّر الواجهة الخلفية خدمات API مشتركة وإدارة للبيانات.",
    sfText:
      "موقع تجارة إلكترونية متجاوب مبني للعملاء لتصفح المنتجات واستكشاف الفئات وإدارة حساباتهم وإضافة العناصر إلى سلة الشراء وإكمال الدفع بمعلومات الشحن.",
    adText:
      "واجهة إدارية منفصلة مصممة لإدارة منصة التجارة الإلكترونية، وتشمل إدارة المنتجات والفئات والمستخدمين والطلبات وعمليات المتجر.",
    backendTitle: "الواجهة الخلفية وواجهة REST API",
    backendText:
      "واجهة REST API مركزية مسؤولة عن المصادقة والتفويض والمنطق التجاري وعمليات قاعدة البيانات وإدارة الصور والتواصل مع تطبيقي الواجهة الأمامية.",
    techGroups: {
      frontend: [
        "الواجهة الأمامية",
        [
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "shadcn/ui",
          "Lucide React",
        ],
      ],
      backend: [
        "الواجهة الخلفية",
        ["Node.js", "Express.js", "MongoDB", "Mongoose"],
      ],
      auth: [
        "المصادقة والأمان",
        [
          "JWT (Access & Refresh Tokens)",
          "HTTP-only Cookies",
          "bcrypt",
          "تفويض قائم على الأدوار",
        ],
      ],
      services: ["الخدمات", ["Cloudinary"]],
    },
    repositories: [
      "المستودعات",
      "الواجهة الأمامية",
      "لوحة التحكم",
      "الواجهة الخلفية",
    ],
    liveNote: "سيُضاف رابط المعاينة العامة",
    ghNote: "سيُضاف رابط المستودع",
  },
  projectItems: {
    allure: {
      type: "تجارة إلكترونية · تطوير Full-Stack",
      desc: "تطبيق تجارة إلكترونية متكامل بواجهة متجر للعملاء ولوحة إدارة وواجهة خلفية REST API.",
      intro:
        "تطبيق Allure للتجارة الإلكترونية مبني بتقنيات Full-Stack عبر ثلاثة مستودعات مستقلة: واجهة متجر موجهة للعملاء، ولوحة إدارة، وواجهة خلفية REST API.",
      overview:
        "تطبيق Allure للتجارة الإلكترونية مبني بتقنيات Full-Stack عبر ثلاثة مستودعات مستقلة: واجهة متجر موجهة للعملاء، ولوحة إدارة، وواجهة خلفية REST API.\n\nتوفر واجهة المتجر تجربة تسوق متكاملة تبدأ من اكتشاف المنتجات وصولًا إلى الدفع وإنشاء الطلبات. وتوفر لوحة الإدارة أدوات لإدارة المتجر، بينما تتولى الواجهة الخلفية منطق الأعمال والمصادقة وإدارة البيانات والتواصل بين الواجهتين.\n\nيُطوّر كل جزء بصورة مستقلة، ويكون متصلًا بواجهة خلفية مركزية وقاعدة بيانات MongoDB.",
      role: [
        "تصميم وتطوير واجهة المتجر الموجهة للعملاء.",
        "تطوير لوحة إدارة منفصلة.",
        "بناء واجهة REST API خلفية باستخدام Node.js وExpress.js.",
        "تنفيذ المصادقة والتفويض حسب الأدوار.",
        "تصميم وإدارة نماذج بيانات MongoDB.",
        "ربط عمليات الواجهة الأمامية بنقاط نهاية API الخلفية.",
        "تنفيذ إدارة صور المنتجات باستخدام Cloudinary.",
      ],
      features: [
        [
          "كتالوج المنتجات",
          "تصفح المنتجات والفئات وقوائم المنتجات وصفحات تفاصيل المنتجات.",
        ],
        ["تجربة التسوق", "سلة الشراء والدفع ومعلومات الشحن وإنشاء الطلبات."],
        [
          "مصادقة المستخدم",
          "التسجيل وتسجيل الدخول وتسجيل الخروج وإدارة الحساب والمصادقة المعتمدة على الرموز.",
        ],
        [
          "إدارة المتجر",
          "إدارة المنتجات والفئات والمستخدمين والطلبات عبر لوحة مخصصة.",
        ],
        [
          "التحكم في الوصول حسب الأدوار",
          "حماية مسارات API وتحديد صلاحيات الإدارة.",
        ],
        ["إدارة الصور", "دمج Cloudinary لتخزين صور المنتجات وإدارتها."],
        [
          "إحصاءات لوحة التحكم",
          "نقاط API مخصصة لتوفير بيانات وإحصاءات إدارية.",
        ],
        [
          "واجهات متجاوبة",
          "واجهات متجاوبة للمتجر والإدارة مبنية بتقنيات حديثة للواجهات الأمامية.",
        ],
      ],
      challenges: [
        [
          "التحدي 01 — فصل مسؤوليات التطبيق",
          "بناء ثلاث قواعد برمجية مستقلة مع الحفاظ على وضوح مسؤوليات كل منها.",
          "تنظيم التطبيق في مستودعات منفصلة للواجهة الأمامية ولوحة الإدارة والواجهة الخلفية، مع استخدام REST API كطبقة اتصال مشتركة.",
        ],
        [
          "التحدي 02 — المصادقة والتحكم في الوصول",
          "إدارة المصادقة عبر عمليات العملاء والإدارة.",
          "تنفيذ رموز JWT للوصول والتحديث، وHTTP-only Cookies، وتشفير كلمات المرور، والمسارات المحمية، والتفويض حسب الأدوار.",
        ],
        [
          "التحدي 03 — إدارة بيانات التطبيق المشتركة",
          "الحفاظ على اتساق عمليات المنتجات والمستخدمين والسلة والطلبات عبر التطبيق.",
          "استخدام MongoDB مع نماذج Mongoose ونقاط API مركزية لمعالجة عمليات البيانات.",
        ],
      ],
    },
    menu: {
      type: "مطعم · تطبيق ويب",
      desc: "موقع مطعم حديث ومتجاوب لتصفح فئات وقائمة الطعام والأطباق.",
      intro:
        "Digital Menu هو موقع إلكتروني حديث ومتجاوب خاص بالمطاعم، يهدف إلى توفير تجربة أنيقة وسهلة لتصفح قائمة الطعام عبر الإنترنت.",
      overview:
        "Digital Menu هو موقع إلكتروني حديث ومتجاوب خاص بالمطاعم، يهدف إلى توفير تجربة أنيقة وسهلة لتصفح قائمة الطعام عبر الإنترنت. يتيح للزوار استكشاف أصناف الطعام والتعرف على الأطباق المختلفة والاطلاع على معلومات المطعم من خلال واجهة واضحة وتفاعلية. يركز المشروع على التوافق مع الأجهزة المحمولة وسلاسة الحركات وسهولة التنقل.",
      role: [
        "تصميم الواجهة البصرية وتجربة المستخدم.",
        "تطوير الواجهة الأمامية المتجاوبة باستخدام Next.js وTypeScript.",
        "إنشاء مكونات قابلة لإعادة الاستخدام لأقسام القائمة وعرض الأطباق.",
        "تطوير نظام تنقل تفاعلي وتمرير سلس.",
        "دمج الحركات والانتقالات البصرية.",
        "تجهيز المشروع ونشره باستخدام Vercel.",
      ],
      year: "2026",
      status: "مكتمل",
      techGroups: {
        frontend: [
          "الواجهة الأمامية",
          ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        ],
        ui: [
          "واجهة المستخدم والحركة",
          ["GSAP", "Framer Motion", "Lenis", "Swiper", "Lucide React"],
        ],
        deployment: ["النشر", ["Vercel"]],
      },
      features: [
        [
          "القائمة الرقمية",
          "قائمة طعام رقمية منظمة تتيح للزوار استكشاف مختلف أصناف الطعام والأطباق المتوفرة.",
        ],
        ["معلومات المطعم", "قسم مخصص للتعريف بالمطعم وعرض معلوماته."],
        [
          "قسم التواصل",
          "قسم يتيح للزوار الوصول بسهولة إلى معلومات التواصل الخاصة بالمطعم.",
        ],
        [
          "التنقل التفاعلي",
          "نظام تنقل متجاوب يسهل الانتقال بين مختلف أقسام الموقع.",
        ],
      ],
      challenges: [
        [
          "التحدي 01 — تنظيم محتوى القائمة",
          "عرض مختلف أصناف الطعام والأطباق بطريقة واضحة وسهلة التصفح.",
          "إنشاء أقسام مخصصة وتنظيم المحتوى ضمن فئات واضحة مع توفير نظام تنقل سهل الاستخدام.",
        ],
        [
          "التحدي 02 — تجربة استخدام متجاوبة",
          "ضمان إمكانية تصفح القائمة بسهولة على مختلف أحجام الشاشات.",
          "تطوير واجهة تعتمد على Mobile-First مع تخطيطات مرنة ومحتوى واضح وسهل القراءة.",
        ],
        [
          "التحدي 03 — سلاسة التفاعلات",
          "توفير تجربة تصفح جذابة دون التأثير على سهولة استخدام الموقع.",
          "دمج GSAP وFramer Motion وLenis لتوفير تمرير سلس وحركات وانتقالات بصرية.",
        ],
      ],
    },
    velora: {
      type: "عقارات · موقع ويب",
      desc: "موقع عقاري حديث ومتجاوب لخدمات الشركة ومشاريعها العقارية.",
      intro:
        "Velora هو موقع إلكتروني حديث ومتجاوب في مجال العقارات، تم تطويره لعرض خدمات الشركة ومشاريعها العقارية.",
      overview:
        "Velora هو موقع إلكتروني حديث ومتجاوب في مجال العقارات، تم تطويره لعرض خدمات الشركة ومشاريعها العقارية من خلال تجربة رقمية أنيقة وتفاعلية. يجمع الموقع بين العرض المنظم للعقارات والصفحات المخصصة لتفاصيل المشاريع والمعلومات التعريفية بالشركة، مع حركات بصرية سلسة ونظام تنقل سهل الاستخدام.",
      role: [
        "تصميم هيكل الموقع وتجربة المستخدم.",
        "تطوير الواجهة الأمامية المتجاوبة باستخدام Next.js وTypeScript.",
        "إنشاء مكونات قابلة لإعادة الاستخدام لعرض العقارات والمشاريع.",
        "تطوير أقسام تفاعلية ونظام تنقل سهل الاستخدام.",
        "دمج الحركات والانتقالات البصرية.",
        "تجهيز الموقع للنشر.",
      ],
      year: "2026",
      status: "مكتمل",
      techGroups: {
        frontend: [
          "الواجهة الأمامية",
          ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4"],
        ],
        ui: [
          "واجهة المستخدم والحركات",
          ["Framer Motion", "GSAP", "Swiper", "Lucide React", "Radix UI"],
        ],
        deployment: ["النشر", ["Vercel"]],
      },
      features: [
        [
          "عرض العقارات والمشاريع",
          "عرض بصري للعقارات ومشاريع التطوير العقاري.",
        ],
        ["تفاصيل المشاريع", "صفحات مخصصة لتقديم معلومات تفصيلية حول كل مشروع."],
        [
          "الخدمات العقارية",
          "قسم يعرض مختلف الخدمات العقارية التي تقدمها الشركة.",
        ],
        ["من نحن", "قسم تعريفي بالشركة وهويتها."],
        ["قسم التواصل", "قسم يتيح للزوار التواصل بسهولة مع الشركة."],
      ],
      challenges: [
        [
          "التحدي 01 — عرض المشاريع العقارية",
          "تقديم العقارات والمشاريع بطريقة منظمة وجذابة بصريًا دون إرباك الزائر.",
          "إنشاء عروض منظمة للمشاريع باستخدام مكونات قابلة لإعادة الاستخدام وتسلسل بصري واضح.",
        ],
        [
          "التحدي 02 — إنشاء تجربة تفاعلية",
          "جعل الموقع جذابًا بصريًا دون التأثير على سهولة التنقل والاستخدام.",
          "دمج Framer Motion وGSAP لإنشاء حركات سلسة وانتقالات تفاعلية.",
        ],
        [
          "التحدي 03 — التصميم المتجاوب",
          "الحفاظ على تجربة استخدام متناسقة عبر أجهزة الكمبيوتر والأجهزة اللوحية والهواتف.",
          "تطوير تخطيطات متجاوبة باستخدام Tailwind CSS ومكونات frontend قابلة لإعادة الاستخدام.",
        ],
      ],
    },
  },
};

export const dicts: Record<Lang, Dict> = { en: en as unknown as Dict, fr, ar };
