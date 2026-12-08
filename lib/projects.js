export const PROJECTS = [
    {
    slug: "gestion-clinique",
    name: "Gestion Clinique",
    status: "Publié",
    role: "Développeur",
    description:
      "Plateforme de gestion pour cliniques en Côte d'Ivoire : admission, consultation, actes, facturation et paiements, avec accès par rôle.",
    long:
      "Gestion Clinique est une plateforme pour les cliniques en Côte d'Ivoire. Elle centralise les admissions, les consultations, les actes, la facturation et les paiements, avec des accès organisés selon le rôle de chaque utilisateur.",
    stack: ["Django", "REST Framework", "PostgreSQL", "JWT"],
    highlights: [
      "Gestion des admissions et des consultations",
      "Suivi des actes, de la facturation et des paiements",
      "Accès aux fonctionnalités selon le rôle utilisateur",
    ],
  },

{
    slug: "epihub",
    name: "EpiHub",
    status: "En ligne",
    role: "Fondateur",
    description:
      "Marque de produits numériques (ebooks, templates, scripts, formations) vendue sur Chariow, pour étudiants, développeurs et freelances francophones.",
    long:
      "EpiHub est né d'un constat simple : les ressources numériques francophones de qualité pour développeurs et étudiants sont rares. La marque privilégie peu de produits mais bien conçus plutôt qu'un catalogue massif. Le premier produit publié, « L'IA au service du développeur », est un guide sur l'usage professionnel de l'IA en développement (prompting technique, débogage, structuration de projet, intégration d'API IA), vendu sur Chariow au format formation.",
    stack: ["Chariow", "Contenu produit", "Positionnement"],
    highlights: [
      "Premier produit conçu, rédigé et publié de bout en bout",
      "Stratégie de lancement avec prix promotionnel limité aux 30 premiers acheteurs",
      "Vision de marque : qualité plutôt que quantité",
    ],
  },
  {
    slug: "marketplace-multi-boutiques",
    name: "Marketplace multi-boutiques",
    status: "En développement",
    role: "Développeur solo",
    description:
      "Plateforme PWA type marketplace pour commerçants locaux, avec commandes multi-vendeurs et paiement Mobile Money.",
    long:
      "Pensée pour les commerçants qui vendent aujourd'hui sur les réseaux sociaux, cette plateforme leur donne une vraie boutique en ligne au sein d'un marché commun, dans l'esprit de Jumia mais plus simple. Chaque vendeur gère sa boutique ; le client parcourt par catégories les articles de plusieurs vendeurs. Les paiements sont centralisés puis reversés à chaque vendeur et à la plateforme selon la commission. La livraison reste gérée par chaque vendeur, avec double confirmation (vendeur puis client) avant que le vendeur soit crédité.",
    stack: ["Next.js", "PWA", "CinetPay", "PostgreSQL"],
    highlights: [
      "Découpage automatique des commandes multi-vendeurs par boutique",
      "Intégration paiement CinetPay (initiation + webhook)",
      "Numéro du client masqué au vendeur, échanges via chat interne à l'app",
    ],
  },
  {
    slug: "govmarches-poro",
    name: "GovMarchés Poro",
    status: "En développement",
    role: "Chef de projet & développeur",
    description:
      "SaaS de digitalisation des marchés publics pour la DGMP, région du Poro (Korhogo).",
    long:
      "Ce projet vise à digitaliser le suivi des marchés publics pour la Direction Générale des Marchés Publics dans la région du Poro. Il s'accompagne d'un cahier des charges complet et d'un pilotage d'équipe : Patron y dirige une équipe de 6 personnes, de la définition du besoin jusqu'au développement.",
    stack: ["Lead d'équipe", "Cahier des charges", "GitHub"],
    highlights: [
      "Rédaction complète du cahier des charges",
      "Pilotage d'une équipe de 6 personnes",
      "Landing page livrée, dépôt GitHub privé mis en place",
    ],
  },
  {
    slug: "e-service-korhogo",
    name: "E-Service Korhogo",
    status: "Backend prêt",
    role: "Développeur full-stack",
    description:
      "Plateforme e-service pour la mairie de Korhogo : actes d'état civil, CNI, taxes, réclamations et suivi de dossier.",
    long:
      "Une plateforme citoyenne pour la mairie de Korhogo, couvrant 12 services (actes de naissance, CNI, mariage, décès, résidence, légalisation, permis, taxes, réclamations, rendez-vous, suivi de dossier, paiement). Le front-end web est complet avec formulaire et infos pratiques pour chaque service. Le backend Node.js/Express + PostgreSQL est construit et prêt à être déployé ; une version mobile Flutter existe en parallèle.",
    stack: ["Node.js", "Express", "PostgreSQL", "Flutter"],
    highlights: [
      "12 pages de service avec formulaires complets et pièces à fournir",
      "API prête pour création, suivi et paiement de dossier",
      "Déclinaison mobile en Flutter en parallèle du web",
    ],
  },
  {
    slug: "koko-bati",
    name: "Kôkô Bati",
    status: "MVP",
    role: "Développeur full-stack",
    description:
      "Plateforme pour les agences de résidences meublées en Côte d'Ivoire, au-delà d'Abidjan.",
    long:
      "Kôkô Bati donne à chaque agence ou gérant de résidence meublée un espace pour présenter ses biens : photos, informations, contact. Pensé pour couvrir plusieurs villes de Côte d'Ivoire, avec filtre par ville. Le lancement se concentre sur la vitrine, sans réservation ni paiement en ligne dans un premier temps, pour valider l'audience avant d'aller plus loin.",
    stack: ["Next.js", "Supabase", "Vercel"],
    highlights: [
      "Chaque agence gère son propre espace et ses photos",
      "Accueil avec filtres et fiche détail par résidence",
      "Stack Next.js + Supabase + Vercel, pensée pour un revenu récurrent",
    ],
  },
  {
    slug: "homecinema",
    name: "Homecinema",
    status: "Multi-plateforme",
    role: "Développeur solo",
    description:
      "Application personnelle de bibliothèque média, du navigateur jusqu'au bureau.",
    long:
      "Un projet personnel parti d'un besoin simple — organiser une bibliothèque de films et séries — et devenu un exercice de portabilité : d'abord en local, puis converti en PWA, puis en application de bureau via Electron pour macOS et Windows, avec récupération automatique des métadonnées via l'API TMDB.",
    stack: ["React", "Vite", "Node.js", "TMDB API"],
    highlights: [
      "Trois formes successives : local, PWA, puis app de bureau",
      "Résolution des blocages Gatekeeper sur macOS",
      "Adapté pour fonctionner sur Windows et Mac",
    ],
  },
];

export function getProject(slug) {
  return PROJECTS.find((p) => p.slug === slug);
}
