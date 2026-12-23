export type Lang = 'en' | 'fr' | 'ar'

const en = {
  nav: { home: 'Home', projects: 'Projects', about: 'About', skills: 'Skills', services: 'Services', contact: 'Contact', menu: 'Menu', theme: 'Toggle theme', language: 'Language' },
  hero: { available: 'Available for Freelance Projects', role: 'Full Stack Developer', cta: 'View My Work', based: 'Oran, Algeria' },
  projects: {
    eyebrow: '01 — Selected work', title: 'Featured Projects', hint: 'Scroll or use the arrows', prev: 'Previous project', next: 'Next project',
    live: 'Live Demo', github: 'GitHub', soon: 'link to be added', open: 'View case study',
  },
  about: {
    eyebrow: '02 — About', title: 'Building for the web, one real problem at a time.',
    p1: 'I am a university student specializing in Mobile Application Development & E-management, with a professional focus on Full Stack Development.',
    p2: 'I enjoy building web applications end to end — from the interface people see to the APIs and data behind it — and I keep learning to sharpen both craft and fundamentals.',
    p3: 'I like using technology to solve real problems, and I am open to professional and freelance opportunities.',
    facts: [['Based in', 'Oran, Algeria'], ['Focus', 'Full Stack Development'], ['Availability', 'Open to Freelance Projects'], ['Status', 'Currently Learning']],
  },
  skills: {
    eyebrow: '03 — Toolbox', title: 'Technical Skills & Tech Stack', hint: 'Hover, focus or tap a logo to see its name.',
    cats: { frontend: 'Frontend', backend: 'Backend', databases: 'Databases', tools: 'Tools & Deployment', additional: 'Additional Knowledge' },
    coursework: 'Coursework',
  },
  services: {
    eyebrow: '04 — Services', title: 'What I can build with you',
    items: [
      ['Full Stack Web Development', 'End-to-end web applications, from interface to server and database.'],
      ['Frontend Development', 'Responsive, accessible interfaces built with React, Next.js and Tailwind CSS.'],
      ['Backend & API Development', 'Node.js and Express services with clear, documented REST APIs.'],
      ['E-commerce Development', 'Online stores with a customer storefront and the tools to manage it.'],
      ['Website Redesign & Optimization', 'Refreshing existing websites for clarity, usability and performance.'],
      ['Site Vitrine Development', 'Clean showcase websites that present a business or person professionally.'],
      ['Admin Dashboard Development', 'Private dashboards to manage content, products and operations.'],
    ],
  },
  contact: {
    eyebrow: '05 — Contact', title: "Let's talk about your project.", lead: 'Have an idea, a website to rebuild or a product to launch? Send a short message and we can discuss it.',
    name: 'Name', email: 'Email', subject: 'Subject', message: 'Message', send: 'Send message', sending: 'Sending…',
    success: 'Message sent', successText: 'Thank you. Your message has been received and I will get back to you soon.', again: 'Send another message',
    errorTitle: 'Something went wrong', errorText: 'Your message could not be sent. Please try again.', retry: 'Try again',
    eName: 'Please enter your name.', eEmail: 'Please enter a valid email address.', eSubject: 'Please add a subject.', eMessage: 'Your message should be at least 10 characters.',
    note: 'Prototype form — ready to connect to a backend or form service.', direct: 'Direct contact', placeholderLink: 'placeholder link',
  },
  footer: { desc: 'Full Stack Developer based in Oran, Algeria. Building thoughtful web applications for freelance and professional projects.', rights: 'All rights reserved.', top: 'Back to top', nav: 'Navigate', social: 'Elsewhere' },
  case: {
    back: 'All projects', overview: 'Overview', role: 'My Role', stack: 'Tech Stack', features: 'Key Features', challenges: 'Challenges & Solutions',
    gallery: 'Screenshot Gallery', links: 'Project Links', challenge: 'Challenge', solution: 'Solution', type: 'Type', year: 'Year', status: 'Status', stackLabel: 'Stack',
    yearVal: '[Year to be added]', statusVal: 'Editable placeholder', shot: 'Preview', placeholderNote: 'Interface previews are illustrative placeholders — swap in real screenshots in the project data.',
    storefront: 'Public Storefront', admin: 'Private Admin Dashboard', private: 'Private — no public access', next: 'Next project',
    two: 'Two interfaces, one application', twoText: 'Allure is a single full-stack application with two connected interfaces sharing the same data: customers shop on the public storefront, while the store is managed from a private admin dashboard.',
    sfText: 'The customer-facing experience: browsing the catalogue, viewing products and moving through the cart.',
    adText: 'The administrative side of Allure, used to manage the store behind the storefront. It is private and not publicly accessible.',
    liveNote: 'Public demo link to be added', ghNote: 'Repository link to be added',
  },
  projectItems: {
    allure: {
      type: 'E-commerce · Full stack', desc: 'A full-stack e-commerce application: a public online store and a private admin dashboard that manages it.',
      intro: 'Allure is an e-commerce project made of two connected interfaces: a public storefront for customers and a private admin dashboard for managing the store.',
      overview: 'Allure was designed as one integrated application rather than two separate products. The storefront presents the catalogue and shopping experience, while the private dashboard gives the store owner control over what the storefront shows. Both interfaces rely on the same backend and data.',
      role: ['Designed the interface and user flows for the storefront and the dashboard', 'Built the frontend of both interfaces', 'Developed the backend and REST API that connect them', 'Modeled and managed the application data'],
      features: [['Public storefront', 'A responsive shopping experience for browsing and buying.'], ['Private admin dashboard', 'A protected interface to manage the store.'], ['Shared data layer', 'One backend powering both interfaces.'], ['Responsive design', 'Comfortable on phones, tablets and desktops.']],
      challenges: [['Keeping two interfaces coherent', 'Both interfaces needed to feel like one product while serving different users.', 'A shared design language and a single API contract used by the storefront and the dashboard.'], ['Protecting administrative access', 'The dashboard manages sensitive store data and must stay private.', 'Authenticated, role-restricted routes on the API and the admin interface.']],
    },
    menu: {
      type: 'Restaurant · Web app', desc: 'A digital restaurant menu designed to be browsed comfortably on a phone. Description to be edited.',
      intro: 'Digital Menu is a restaurant menu experience built for quick, comfortable browsing on any device.',
      overview: 'This project replaces a printed menu with a clean digital one. The goal is a clear, fast interface that lets guests find dishes easily. This description is an editable placeholder.',
      role: ['Designed the menu interface', 'Built the responsive frontend', 'Prepared the project for deployment'],
      features: [['Clear categories', 'Dishes organized so guests can find them fast.'], ['Mobile-first layout', 'Made for guests browsing on their phones.'], ['Clean presentation', 'Readable typography and a focused visual style.']],
      challenges: [['Readability on small screens', 'A menu has many items and little space.', 'A compact hierarchy with clear category navigation.']],
    },
    velora: {
      type: 'Real estate · Website', desc: 'A professional real estate website presenting properties clearly. Description to be edited.',
      intro: 'Velora is a real estate website that presents properties in a professional, easy-to-scan way.',
      overview: 'Velora focuses on trust and clarity: strong imagery, well-structured listings and a straightforward path to getting in touch. This description is an editable placeholder.',
      role: ['Designed the website layout', 'Built the responsive frontend', 'Prepared the project for deployment'],
      features: [['Property listings', 'Structured cards that are quick to scan.'], ['Property detail pages', 'Space for imagery and key information.'], ['Responsive layout', 'Consistent across devices.']],
      challenges: [['Presenting many properties clearly', 'Listings need to be informative without feeling crowded.', 'A card system with consistent hierarchy and generous spacing.']],
    },
  },
} as const

type Widen<T> = T extends string ? string : T extends readonly (infer U)[] ? Widen<U>[] : T extends object ? { -readonly [K in keyof T]: Widen<T[K]> } : T
export type Dict = Widen<typeof en>

const fr: Dict = {
  nav: { home: 'Accueil', projects: 'Projets', about: 'À propos', skills: 'Compétences', services: 'Services', contact: 'Contact', menu: 'Menu', theme: 'Changer de thème', language: 'Langue' },
  hero: { available: 'Disponible pour des projets freelance', role: 'Développeur Full Stack', cta: 'Voir mes projets', based: 'Oran, Algérie' },
  projects: {
    eyebrow: '01 — Sélection', title: 'Projets à la une', hint: 'Faites défiler ou utilisez les flèches', prev: 'Projet précédent', next: 'Projet suivant',
    live: 'Démo en ligne', github: 'GitHub', soon: 'lien à ajouter', open: "Voir l'étude de cas",
  },
  about: {
    eyebrow: '02 — À propos', title: 'Construire pour le web, un vrai problème à la fois.',
    p1: "Je suis étudiant à l'université, spécialisé en Développement d'applications mobiles & E-management, avec une orientation professionnelle vers le développement Full Stack.",
    p2: "J'aime concevoir des applications web de bout en bout — de l'interface visible jusqu'aux API et aux données — et j'apprends en continu pour affiner mon savoir-faire et mes bases.",
    p3: "J'aime utiliser la technologie pour résoudre de vrais problèmes, et je suis ouvert aux opportunités professionnelles et freelance.",
    facts: [['Basé à', 'Oran, Algérie'], ['Spécialité', 'Développement Full Stack'], ['Disponibilité', 'Ouvert aux projets freelance'], ['Statut', 'En apprentissage continu']],
  },
  skills: {
    eyebrow: '03 — Boîte à outils', title: 'Compétences techniques & stack', hint: 'Survolez, ciblez ou touchez un logo pour voir son nom.',
    cats: { frontend: 'Frontend', backend: 'Backend', databases: 'Bases de données', tools: 'Outils & déploiement', additional: 'Connaissances complémentaires' },
    coursework: 'Cursus',
  },
  services: {
    eyebrow: '04 — Services', title: 'Ce que nous pouvons construire ensemble',
    items: [
      ['Développement web Full Stack', "Applications web de bout en bout, de l'interface au serveur et à la base de données."],
      ['Développement Frontend', 'Interfaces responsives et accessibles avec React, Next.js et Tailwind CSS.'],
      ['Développement Backend & API', 'Services Node.js et Express avec des API REST claires et documentées.'],
      ['Développement E-commerce', 'Boutiques en ligne avec vitrine client et outils pour les gérer.'],
      ['Refonte & optimisation de sites', 'Moderniser des sites existants : clarté, ergonomie et performance.'],
      ['Développement de site vitrine', 'Sites vitrines soignés pour présenter une activité ou une personne.'],
      ["Développement de tableaux de bord", 'Tableaux de bord privés pour gérer contenus, produits et opérations.'],
    ],
  },
  contact: {
    eyebrow: '05 — Contact', title: 'Parlons de votre projet.', lead: 'Une idée, un site à refondre ou un produit à lancer ? Envoyez un court message et nous en discuterons.',
    name: 'Nom', email: 'E-mail', subject: 'Objet', message: 'Message', send: 'Envoyer le message', sending: 'Envoi…',
    success: 'Message envoyé', successText: 'Merci. Votre message a bien été reçu et je vous répondrai bientôt.', again: 'Envoyer un autre message',
    errorTitle: "Une erreur s'est produite", errorText: "Votre message n'a pas pu être envoyé. Veuillez réessayer.", retry: 'Réessayer',
    eName: 'Veuillez saisir votre nom.', eEmail: 'Veuillez saisir une adresse e-mail valide.', eSubject: 'Veuillez ajouter un objet.', eMessage: 'Votre message doit contenir au moins 10 caractères.',
    note: 'Formulaire prototype — prêt à être relié à un backend ou à un service de formulaires.', direct: 'Contact direct', placeholderLink: 'lien provisoire',
  },
  footer: { desc: "Développeur Full Stack basé à Oran, en Algérie. Je conçois des applications web soignées pour des projets freelance et professionnels.", rights: 'Tous droits réservés.', top: 'Retour en haut', nav: 'Navigation', social: 'Ailleurs' },
  case: {
    back: 'Tous les projets', overview: "Vue d'ensemble", role: 'Mon rôle', stack: 'Stack technique', features: 'Fonctionnalités clés', challenges: 'Défis & solutions',
    gallery: "Galerie de captures", links: 'Liens du projet', challenge: 'Défi', solution: 'Solution', type: 'Type', year: 'Année', status: 'Statut', stackLabel: 'Stack',
    yearVal: '[Année à ajouter]', statusVal: 'Espace réservé modifiable', shot: 'Aperçu', placeholderNote: "Les aperçus d'interface sont illustratifs — remplacez-les par de vraies captures dans les données du projet.",
    storefront: 'Boutique publique', admin: "Tableau de bord d'administration privé", private: 'Privé — sans accès public', next: 'Projet suivant',
    two: 'Deux interfaces, une seule application', twoText: "Allure est une application full stack unique avec deux interfaces connectées partageant les mêmes données : les clients achètent sur la boutique publique, tandis que la boutique est gérée depuis un tableau de bord d'administration privé.",
    sfText: "L'expérience côté client : parcourir le catalogue, consulter les produits et avancer dans le panier.",
    adText: "Le côté administratif d'Allure, utilisé pour gérer la boutique en coulisses. Il est privé et n'est pas accessible publiquement.",
    liveNote: 'Lien de démo publique à ajouter', ghNote: 'Lien du dépôt à ajouter',
  },
  projectItems: {
    allure: {
      type: 'E-commerce · Full stack', desc: "Une application e-commerce full stack : une boutique en ligne publique et un tableau de bord d'administration privé pour la gérer.",
      intro: "Allure est un projet e-commerce composé de deux interfaces connectées : une boutique publique pour les clients et un tableau de bord d'administration privé pour gérer la boutique.",
      overview: "Allure a été conçu comme une application intégrée plutôt que comme deux produits distincts. La boutique présente le catalogue et l'expérience d'achat, tandis que le tableau de bord privé donne au propriétaire le contrôle de ce que la boutique affiche. Les deux interfaces reposent sur le même backend et les mêmes données.",
      role: ["Conception de l'interface et des parcours pour la boutique et le tableau de bord", 'Développement du frontend des deux interfaces', "Développement du backend et de l'API REST qui les relie", "Modélisation et gestion des données de l'application"],
      features: [['Boutique publique', "Une expérience d'achat responsive pour parcourir et acheter."], ["Tableau de bord privé", 'Une interface protégée pour gérer la boutique.'], ['Données partagées', 'Un seul backend pour les deux interfaces.'], ['Design responsive', 'Confortable sur mobile, tablette et ordinateur.']],
      challenges: [['Garder deux interfaces cohérentes', "Les deux interfaces devaient former un seul produit tout en servant des utilisateurs différents.", "Un langage visuel commun et un contrat d'API unique utilisé par la boutique et le tableau de bord."], ["Protéger l'accès administrateur", 'Le tableau de bord gère des données sensibles et doit rester privé.', "Des routes authentifiées et restreintes par rôle côté API et côté interface d'administration."]],
    },
    menu: {
      type: 'Restaurant · Application web', desc: 'Un menu de restaurant numérique pensé pour être consulté confortablement sur mobile. Description à modifier.',
      intro: 'Digital Menu est une expérience de menu de restaurant conçue pour une consultation rapide et confortable sur tout appareil.',
      overview: "Ce projet remplace un menu imprimé par une version numérique épurée. L'objectif : une interface claire et rapide pour trouver facilement les plats. Cette description est un espace réservé modifiable.",
      role: ["Conception de l'interface du menu", 'Développement du frontend responsive', 'Préparation du projet pour le déploiement'],
      features: [['Catégories claires', 'Des plats organisés pour être trouvés rapidement.'], ['Mise en page mobile-first', 'Pensée pour une consultation sur téléphone.'], ['Présentation épurée', 'Typographie lisible et style visuel sobre.']],
      challenges: [['Lisibilité sur petit écran', "Un menu contient beaucoup d'éléments pour peu d'espace.", 'Une hiérarchie compacte avec une navigation claire par catégorie.']],
    },
    velora: {
      type: 'Immobilier · Site web', desc: 'Un site immobilier professionnel qui présente clairement les biens. Description à modifier.',
      intro: 'Velora est un site immobilier qui présente les biens de façon professionnelle et facile à parcourir.',
      overview: "Velora mise sur la confiance et la clarté : visuels forts, annonces bien structurées et chemin simple pour prendre contact. Cette description est un espace réservé modifiable.",
      role: ['Conception de la mise en page du site', 'Développement du frontend responsive', 'Préparation du projet pour le déploiement'],
      features: [['Annonces de biens', 'Des cartes structurées, rapides à parcourir.'], ['Pages de détail', "Espace pour les visuels et les informations clés."], ['Mise en page responsive', 'Cohérente sur tous les appareils.']],
      challenges: [['Présenter clairement de nombreux biens', 'Les annonces doivent informer sans surcharger.', 'Un système de cartes avec une hiérarchie cohérente et des espacements généreux.']],
    },
  },
}

const ar: Dict = {
  nav: { home: 'الرئيسية', projects: 'المشاريع', about: 'نبذة', skills: 'المهارات', services: 'الخدمات', contact: 'تواصل', menu: 'القائمة', theme: 'تبديل المظهر', language: 'اللغة' },
  hero: { available: 'متاح لمشاريع العمل الحر', role: 'مطوّر Full Stack', cta: 'اطّلع على أعمالي', based: 'وهران، الجزائر' },
  projects: {
    eyebrow: '01 — أعمال مختارة', title: 'أبرز المشاريع', hint: 'مرّر أو استخدم الأسهم', prev: 'المشروع السابق', next: 'المشروع التالي',
    live: 'معاينة مباشرة', github: 'GitHub', soon: 'سيُضاف الرابط', open: 'عرض دراسة الحالة',
  },
  about: {
    eyebrow: '02 — نبذة', title: 'أبني للويب، مشكلة حقيقية في كل مرة.',
    p1: 'أنا طالب جامعي متخصص في تطوير تطبيقات الهاتف المحمول والإدارة الإلكترونية، مع توجّه مهني نحو التطوير Full Stack.',
    p2: 'أستمتع ببناء تطبيقات الويب من البداية إلى النهاية — من الواجهة التي يراها المستخدم إلى واجهات البرمجة والبيانات خلفها — وأواصل التعلّم لتطوير مهاراتي وأساسياتي.',
    p3: 'أحب استخدام التكنولوجيا لحل مشكلات حقيقية، وأنا منفتح على الفرص المهنية ومشاريع العمل الحر.',
    facts: [['المقر', 'وهران، الجزائر'], ['التخصص', 'تطوير Full Stack'], ['التوفر', 'متاح لمشاريع العمل الحر'], ['الحالة', 'أتعلّم باستمرار']],
  },
  skills: {
    eyebrow: '03 — الأدوات', title: 'المهارات التقنية والتقنيات', hint: 'مرّر المؤشر أو ركّز أو المس الشعار لرؤية اسمه.',
    cats: { frontend: 'الواجهة الأمامية', backend: 'الواجهة الخلفية', databases: 'قواعد البيانات', tools: 'الأدوات والنشر', additional: 'معارف إضافية' },
    coursework: 'دراسة جامعية',
  },
  services: {
    eyebrow: '04 — الخدمات', title: 'ما يمكننا بناؤه معًا',
    items: [
      ['تطوير ويب Full Stack', 'تطبيقات ويب متكاملة، من الواجهة إلى الخادم وقاعدة البيانات.'],
      ['تطوير الواجهات الأمامية', 'واجهات متجاوبة وسهلة الوصول باستخدام React وNext.js وTailwind CSS.'],
      ['تطوير الخلفية وواجهات API', 'خدمات Node.js وExpress مع واجهات REST واضحة وموثقة.'],
      ['تطوير المتاجر الإلكترونية', 'متاجر إلكترونية بواجهة للعملاء وأدوات لإدارتها.'],
      ['إعادة تصميم المواقع وتحسينها', 'تحديث المواقع الحالية لتحسين الوضوح وسهولة الاستخدام والأداء.'],
      ['تطوير المواقع التعريفية', 'مواقع تعريفية أنيقة تقدّم نشاطًا أو شخصًا بشكل احترافي.'],
      ['تطوير لوحات التحكم', 'لوحات تحكم خاصة لإدارة المحتوى والمنتجات والعمليات.'],
    ],
  },
  contact: {
    eyebrow: '05 — تواصل', title: 'لنتحدث عن مشروعك.', lead: 'لديك فكرة، أو موقع تريد إعادة بنائه، أو منتج تريد إطلاقه؟ أرسل رسالة قصيرة وسنناقشها.',
    name: 'الاسم', email: 'البريد الإلكتروني', subject: 'الموضوع', message: 'الرسالة', send: 'إرسال الرسالة', sending: 'جارٍ الإرسال…',
    success: 'تم إرسال الرسالة', successText: 'شكرًا لك. وصلتني رسالتك وسأرد عليك قريبًا.', again: 'إرسال رسالة أخرى',
    errorTitle: 'حدث خطأ ما', errorText: 'تعذّر إرسال رسالتك. يرجى المحاولة مرة أخرى.', retry: 'إعادة المحاولة',
    eName: 'يرجى إدخال اسمك.', eEmail: 'يرجى إدخال بريد إلكتروني صالح.', eSubject: 'يرجى إضافة موضوع.', eMessage: 'يجب ألا تقل الرسالة عن 10 أحرف.',
    note: 'نموذج تجريبي — جاهز للربط بخادم أو خدمة نماذج.', direct: 'تواصل مباشر', placeholderLink: 'رابط مؤقت',
  },
  footer: { desc: 'مطوّر Full Stack مقيم في وهران، الجزائر. أبني تطبيقات ويب متقنة لمشاريع العمل الحر والمشاريع المهنية.', rights: 'جميع الحقوق محفوظة.', top: 'العودة إلى الأعلى', nav: 'التنقل', social: 'تابعني' },
  case: {
    back: 'كل المشاريع', overview: 'نظرة عامة', role: 'دوري', stack: 'التقنيات المستخدمة', features: 'الميزات الرئيسية', challenges: 'التحديات والحلول',
    gallery: 'معرض اللقطات', links: 'روابط المشروع', challenge: 'التحدي', solution: 'الحل', type: 'النوع', year: 'السنة', status: 'الحالة', stackLabel: 'التقنيات',
    yearVal: '[السنة ستُضاف]', statusVal: 'نص مؤقت قابل للتعديل', shot: 'معاينة', placeholderNote: 'معاينات الواجهات توضيحية مؤقتة — استبدلها بلقطات حقيقية في بيانات المشروع.',
    storefront: 'المتجر العام', admin: 'لوحة الإدارة الخاصة', private: 'خاصة — بلا وصول عام', next: 'المشروع التالي',
    two: 'واجهتان، تطبيق واحد', twoText: 'Allure تطبيق Full Stack واحد بواجهتين مترابطتين تتشاركان البيانات نفسها: يتسوّق العملاء من المتجر العام، بينما تُدار المتجر من لوحة إدارة خاصة.',
    sfText: 'التجربة الموجهة للعميل: تصفح الكتالوج، عرض المنتجات، والتقدم في السلة.',
    adText: 'الجانب الإداري في Allure، ويُستخدم لإدارة المتجر خلف الواجهة. هي خاصة وغير متاحة للعامة.',
    liveNote: 'سيُضاف رابط المعاينة العامة', ghNote: 'سيُضاف رابط المستودع',
  },
  projectItems: {
    allure: {
      type: 'تجارة إلكترونية · Full Stack', desc: 'تطبيق تجارة إلكترونية متكامل: متجر عام على الإنترنت ولوحة إدارة خاصة لإدارته.',
      intro: 'Allure مشروع تجارة إلكترونية من واجهتين مترابطتين: متجر عام للعملاء ولوحة إدارة خاصة لإدارة المتجر.',
      overview: 'صُمّم Allure كتطبيق متكامل لا كمنتجين منفصلين. يعرض المتجر الكتالوج وتجربة الشراء، بينما تمنح لوحة الإدارة الخاصة مالك المتجر التحكم فيما يظهر للعملاء. وتعتمد الواجهتان على الخلفية والبيانات نفسها.',
      role: ['تصميم الواجهة ومسارات الاستخدام للمتجر ولوحة الإدارة', 'بناء الواجهة الأمامية للواجهتين', 'تطوير الخلفية وواجهة REST التي تربط بينهما', 'نمذجة بيانات التطبيق وإدارتها'],
      features: [['متجر عام', 'تجربة تسوّق متجاوبة للتصفح والشراء.'], ['لوحة إدارة خاصة', 'واجهة محمية لإدارة المتجر.'], ['بيانات مشتركة', 'خلفية واحدة تخدم الواجهتين.'], ['تصميم متجاوب', 'مريح على الهاتف واللوحي والحاسوب.']],
      challenges: [['الحفاظ على تناسق الواجهتين', 'كان على الواجهتين أن تبدوا كمنتج واحد مع أنهما تخدمان مستخدمين مختلفين.', 'لغة تصميم مشتركة وعقد API واحد يستخدمه المتجر ولوحة الإدارة.'], ['حماية الوصول الإداري', 'تدير اللوحة بيانات حساسة ويجب أن تبقى خاصة.', 'مسارات موثّقة ومقيّدة بالصلاحيات في الـ API وفي واجهة الإدارة.']],
    },
    menu: {
      type: 'مطعم · تطبيق ويب', desc: 'قائمة مطعم رقمية مصممة لتصفح مريح على الهاتف. الوصف قابل للتعديل.',
      intro: 'Digital Menu تجربة قائمة مطعم رقمية مصممة لتصفح سريع ومريح على أي جهاز.',
      overview: 'يستبدل هذا المشروع القائمة المطبوعة بنسخة رقمية أنيقة. الهدف واجهة واضحة وسريعة تتيح للزبائن إيجاد الأطباق بسهولة. هذا الوصف نص مؤقت قابل للتعديل.',
      role: ['تصميم واجهة القائمة', 'بناء الواجهة الأمامية المتجاوبة', 'تجهيز المشروع للنشر'],
      features: [['فئات واضحة', 'أطباق منظمة للوصول إليها بسرعة.'], ['تخطيط للهاتف أولًا', 'مصمم للتصفح عبر الهاتف.'], ['عرض نظيف', 'خطوط مقروءة وأسلوب بصري مركّز.']],
      challenges: [['قابلية القراءة على الشاشات الصغيرة', 'القائمة تحوي عناصر كثيرة في مساحة صغيرة.', 'تسلسل مدمج مع تنقل واضح بين الفئات.']],
    },
    velora: {
      type: 'عقارات · موقع ويب', desc: 'موقع عقاري احترافي يعرض العقارات بوضوح. الوصف قابل للتعديل.',
      intro: 'Velora موقع عقاري يعرض العقارات بشكل احترافي وسهل التصفح.',
      overview: 'يركّز Velora على الثقة والوضوح: صور قوية، وإعلانات منظمة، ومسار مباشر للتواصل. هذا الوصف نص مؤقت قابل للتعديل.',
      role: ['تصميم تخطيط الموقع', 'بناء الواجهة الأمامية المتجاوبة', 'تجهيز المشروع للنشر'],
      features: [['قوائم العقارات', 'بطاقات منظمة وسهلة المسح البصري.'], ['صفحات تفاصيل العقار', 'مساحة للصور والمعلومات الأساسية.'], ['تخطيط متجاوب', 'متناسق عبر الأجهزة.']],
      challenges: [['عرض عقارات كثيرة بوضوح', 'يجب أن تكون القوائم غنية بالمعلومات دون ازدحام.', 'نظام بطاقات بتسلسل بصري ثابت ومسافات سخية.']],
    },
  },
}

export const dicts: Record<Lang, Dict> = { en: en as unknown as Dict, fr, ar }
