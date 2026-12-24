export const CV = {
  name: 'NATANAEL YAZACHEW',
  title: 'Full-Stack & SaaS Developer',
  location: 'Addis Ababa, Ethiopia',
  phone: '+251 972 692 781',
  email: 'natnaelyaza23@gmail.com',
  github: 'https://github.com/natiman52',
  portfolio: 'https://natiman.dev',
  summary:
    'Full-Stack and SaaS Developer experienced in architecting and shipping production web applications, REST APIs, and data-driven business workflows using Python, Django, React, Next.js, and MySQL. Proven track record delivering multi-role ERP systems, containerized Telegram Mini Apps serving ~130,000 monthly visits, and offline-capable desktop POS software, backed by hands-on Linux VPS deployment, Docker containerization, and AI-assisted development workflows.',
  experience: [
    {
      role: 'Founder & Full-Stack Developer — Telegram Channel Ad Marketplace (SaaS)',
      bullets: [
        'Built and launched a Telegram Mini App ad marketplace enabling channel owners to list channels and connect with advertisers, integrating the Telegram Public API and Telegram Bot workflows.',
        'Scaled to ~90 active users and ~130,000 monthly visits within its first month of live operation.',
        'Architected a Django REST API backend and React frontend with i18n multi-language localization and Celery background task scheduling.',
        'Containerized services using Docker and Docker Compose for consistent development and production environments.',
      ],
    },
    {
      role: 'Software Engineer — Offline-Capable Desktop POS & Inventory System (Clothing Retail)',
      bullets: [
        'Developing a desktop Point-of-Sale (POS) application and web management system for a clothing retailer operating in low-connectivity environments.',
        'Designed an offline-first synchronization mechanism that records local sales and inventory changes on the POS desktop client and reconciles state with a central Django API when connectivity is available.',
      ],
    },
    {
      role: 'Freelance Full-Stack Developer — Role-Based HR & ERP System (Metal Engineering Firm)',
      note: 'Production (Paused for Client Restructuring)',
      bullets: [
        'Engineered a multi-account ERP and HR workflow platform enforcing strict task routing and accountability across Marketer, Designer, Operator, Delivery, and Accountant roles—handling order intake, design review loops, cutting/production verification, and delivery tracking.',
        'Supported 80 registered customers, 26 staff accounts (with dual-role assignments), 13 vendors, and ~240 processed products per month prior to a temporary client restructuring pause before a planned v2 redesign.',
        'Built sheet material inventory tracking (quantity and material type) alongside customer/vendor credit and debt management under Accountant role controls.',
        'Implemented with Django, HTMX for responsive server-driven UI updates, MySQL, and Pandas for complex numerical calculations and chart generation.',
      ],
    },
    {
      role: 'Freelance Infrastructure & Deployment Operations',
      bullets: [
        'Deployed and maintained multiple production applications—including the SaaS platform, ERP/HR system, and client web projects—on a shared Linux VPS.',
        'Isolated workloads using Docker containers and configured Nginx reverse proxies to route and manage multiple domains reliably.',
      ],
    },
  ],
  skills: [
    {
      label: 'Languages & Frameworks',
      value: 'Python, Django, Django REST Framework, JavaScript/TypeScript, React, Next.js, HTMX, Bootstrap, TailwindCSS',
    },
    {
      label: 'Data, Async & Real-Time',
      value: 'Pandas, MySQL, Celery, Django Channels, WebSockets',
    },
    {
      label: 'DevOps & Infrastructure',
      value: 'Docker, Docker Compose, Linux VPS Administration, Nginx (Reverse Proxy & Multi-Domain Routing), Git',
    },
    {
      label: 'Integrations & Workflows',
      value:
        'Telegram Mini Apps, Telegram Bot & Public APIs, i18n Localization, Offline-First Sync Architecture, Role-Based Access Control (RBAC), Third-Party Auth (django-allauth)',
    },
    {
      label: 'AI Development Tools',
      value: 'Cursor, Antigravity',
    },
  ],
  education: 'Addis Ababa University (AAU) — B.Sc. in Software Engineering (3rd Year) | Addis Ababa, Ethiopia',
  languages: 'English, Amharic',
}
