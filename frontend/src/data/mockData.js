/**
 * Mahdia Blue & Green - Mock Data
 */

import alaImage from '../assets/ala_amara.jpeg';
import azizImage from '../assets/aziz_jlasi.jpeg';
import ziedImage from '../assets/zied_fatnassi.jpeg';
import mokhtarImage from '../assets/mokhtar_rourou.jpeg';
import ranyaImage from '../assets/ranya_hammami.jpeg';
import IsraImage from '../assets/isra_ayadi.png';
import molkaImage from '../assets/molka_tlili.png';
import lealaImage from '../assets/leala_khelifi.jpeg';
import profileAvatar from '../assets/profile_avatar.png';

// Partner logos
import apiLogo from '../assets/images/partners/api.jpg';
import enspLogo from '../assets/images/partners/ensp.jpg';
import fsegLogo from '../assets/images/partners/fseg.jpg';
import isetLogo from '../assets/images/partners/iset.jpg';
import isimaLogo from '../assets/images/partners/isima.jpg';
import issatLogo from '../assets/images/partners/issat.jpg';
import logoCircle from '../assets/images/partners/logo_circle.png';
import logoDelfinLogo from '../assets/images/partners/logo_delfin.png';

export const categories = [
    { id: 1, key: 'blue', label: 'Économie Bleue', description: 'Exploitation durable des ressources océaniques', color: '#007d90', iconType: 'wave' },
    { id: 2, key: 'green', label: 'Économie Verte', description: 'Transition vers une économie sobre en carbone', color: '#b9fe1b', iconType: 'leaf' },
    { id: 3, key: 'circular', label: 'Économie Circulaire', description: 'Réduire le gaspillage et optimiser les ressources', color: '#e7fe25', iconType: 'recycle' }
];

export const users = [
    { id: 1, name: 'Ala Amara', role: 'admin', email: 'alaamara@gmail.com', avatar: alaImage, bio: 'Directrice du projet Mahdia Blue & Green.', fullBio: 'Docteur en économie du développement durable avec 15 ans d\'expérience dans les organisations internationales. Elle dirige la stratégie globale du programme.', organization: 'OIT Mahdia', expertise: ['Stratégie', 'Développement durable', 'Gestion de projet'], linkedin: 'https://www.linkedin.com/in/ala-amara-143a39281/' },
    { id: 2, name: 'Aziz Jlasi', role: 'author', email: 'mohamed@mahdia-bg.tn', avatar: azizImage, bio: 'Consultant en économie bleue.', fullBio: 'Expert international en économie maritime avec une spécialisation en aquaculture durable et gestion des ressources côtières.', organization: 'Consultant Indépendant', expertise: ['Économie bleue', 'Aquaculture', 'Pêche durable'], linkedin: 'https://www.linkedin.com/in/aziz-jlassi111/' },
    { id: 3, name: 'Zeid Fatnassi', role: 'editor', email: 'fatma@mahdia-bg.tn', avatar: ziedImage, bio: 'Spécialiste en communication.', fullBio: 'Responsable de la communication et des relations publiques. 10 ans d\'expérience en communication institutionnelle et digitale.', organization: 'OIT Mahdia', expertise: ['Communication', 'Médias sociaux', 'Relations presse'], linkedin: 'https://www.linkedin.com/in/zied-fatnassi-com/' },
    { id: 4, name: 'Aidh Amri', role: 'author', email: 'karim@mahdia-bg.tn', avatar: 'https://i.pravatar.cc/150?img=8', bio: 'Entrepreneur vert.', fullBio: 'Fondateur de Green Solutions, une startup spécialisée dans les technologies vertes pour l\'agriculture. Mentor pour jeunes entrepreneurs.', organization: 'Green Solutions', expertise: ['Entrepreneuriat', 'AgriTech', 'Innovation verte'], linkedin: 'https://www.linkedin.com/in/amri-aidh-a3149424b/' },
    { id: 5, name: 'Mokhtar Rourou', role: 'author', email: 'sonia@mahdia-bg.tn', avatar: mokhtarImage, bio: 'Experte en économie circulaire.', fullBio: 'Ingénieure environnement spécialisée dans la gestion des déchets et l\'économie circulaire. Consultante pour plusieurs municipalités.', organization: 'EcoCircular TN', expertise: ['Économie circulaire', 'Gestion déchets', 'Recyclage'], linkedin: 'https://www.linkedin.com/in/mokhtar-rourou-b26a001b1/' },
    { id: 6, name: 'Mohamed  Harbi', role: 'editor', email: 'youssef@mahdia-bg.tn', avatar: 'https://i.pravatar.cc/150?img=11', bio: 'Chargé de formation.', fullBio: 'Responsable du développement des programmes de formation. Formateur certifié en entrepreneuriat vert et économie sociale.', organization: 'OIT Mahdia', expertise: ['Formation', 'Entrepreneuriat', 'Coaching'], linkedin: '#' },
    { id: 7, name: 'Oussama Chandoul', role: 'author', email: 'rim@mahdia-bg.tn', avatar: 'https://i.pravatar.cc/150?img=10', bio: 'Spécialiste tourisme durable.', fullBio: 'Experte en écotourisme et développement touristique responsable. Collabore avec les acteurs locaux pour un tourisme bleu.', organization: 'Visit Mahdia', expertise: ['Tourisme durable', 'Écotourisme', 'Patrimoine'], linkedin: '#' },
    { id: 8, name: 'Mohamed Ali Hani  ', role: 'editor', email: 'youssef@mahdia-bg.tn', avatar: 'https://i.pravatar.cc/150?img=11', bio: 'Chargé de formation.', fullBio: 'Responsable du développement des programmes de formation. Formateur certifié en entrepreneuriat vert et économie sociale.', organization: 'OIT Mahdia', expertise: ['Formation', 'Entrepreneuriat', 'Coaching'], linkedin: '#' },
    { id: 9, name: 'Ranya Hammami', role: 'author', email: 'nabil@mahdia-bg.tn', avatar: ranyaImage, bio: 'Ingénieur énergies renouvelables.', fullBio: 'Ingénieur spécialisé en énergie solaire et éolienne. Accompagne les entreprises dans leur transition énergétique.', organization: 'SolarTech Tunisia', expertise: ['Énergie solaire', 'Éolien', 'Transition énergétique'], linkedin: 'https://www.linkedin.com/in/ranya-hammami-7b94472a8/' },
    { id: 10, name: 'Isra Ayadi', role: 'editor', email: 'ines@mahdia-bg.tn', avatar: IsraImage, bio: 'Coordinatrice projets.', fullBio: 'Coordinatrice des projets terrain avec 8 ans d\'expérience en gestion de projets de développement local et accompagnement des bénéficiaires.', organization: 'OIT Mahdia', expertise: ['Gestion de projet', 'Coordination', 'Suivi-évaluation'], linkedin: 'https://www.linkedin.com/in/ayadi-israa-822794299/' },
    { id: 11, name: 'Molka Tlili', role: 'author', email: 'hatem@mahdia-bg.tn', avatar: molkaImage, bio: 'Expert pêche durable.', fullBio: 'Ancien pêcheur reconverti en consultant, il accompagne les coopératives de pêche vers des pratiques plus durables et rentables.', organization: 'Coop Pêche Mahdia', expertise: ['Pêche artisanale', 'Coopératives', 'Durabilité'], linkedin: 'https://www.linkedin.com/in/molka-tlili-553195298/' },

    { id: 12, name: 'Ehsen Ben Brahim', role: 'author', email: 'hatem@mahdia-bg.tn', avatar: molkaImage, bio: 'Expert pêche durable.', fullBio: 'Ancien pêcheur reconverti en consultant, il accompagne les coopératives de pêche vers des pratiques plus durables et rentables.', organization: 'Coop Pêche Mahdia', expertise: ['Pêche artisanale', 'Coopératives', 'Durabilité'], linkedin: '#' },

];

export const posts = [
    { id: 1, title: "L'aquaculture durable : une opportunité pour Mahdia", slug: 'aquaculture-durable', type: 'article', category: 'blue', level: 'beginner', excerpt: "Découvrez comment l'aquaculture durable peut transformer l'économie locale.", content: '<p>L\'aquaculture durable représente une véritable opportunité pour Mahdia...</p>', featuredImage: 'https://images.unsplash.com/photo-1559825481-12a05cc00344?w=800', authorId: 2, createdAt: '2024-11-15', tags: ['aquaculture', 'pêche', 'durable'], readTimeMinutes: 8, isFeatured: true },
    { id: 2, title: 'Agriculture régénérative : techniques et bénéfices', slug: 'agriculture-regenerative', type: 'article', category: 'green', level: 'intermediate', excerpt: "L'agriculture régénérative permet de restaurer les sols.", content: '<p>L\'agriculture régénérative est une philosophie...</p>', featuredImage: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800', authorId: 4, createdAt: '2024-11-10', tags: ['agriculture', 'sols'], readTimeMinutes: 12, isFeatured: true },
    { id: 3, title: 'Le recyclage des filets de pêche', slug: 'recyclage-filets', type: 'article', category: 'circular', level: 'beginner', excerpt: 'Initiative locale pour transformer les filets usagés.', content: '<p>À Mahdia, une initiative innovante...</p>', featuredImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', authorId: 3, createdAt: '2024-11-05', tags: ['recyclage', 'pêche'], readTimeMinutes: 6, isFeatured: false },
    { id: 4, title: "Énergies renouvelables : l'éolien offshore", slug: 'eolien-offshore', type: 'article', category: 'blue', level: 'advanced', excerpt: 'Analyse du potentiel éolien offshore tunisien.', content: '<p>Les énergies marines représentent un axe stratégique...</p>', featuredImage: 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=800', authorId: 1, createdAt: '2024-10-28', tags: ['énergie', 'éolien'], readTimeMinutes: 15, isFeatured: true },
    { id: 5, title: 'Création d\'emplois verts', slug: 'emplois-verts', type: 'article', category: 'green', level: 'beginner', excerpt: 'Rencontre avec des entrepreneurs locaux.', content: '<p>De plus en plus d\'entrepreneurs choisissent l\'économie verte...</p>', featuredImage: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800', authorId: 4, createdAt: '2024-10-20', tags: ['emploi', 'vert'], readTimeMinutes: 10, isFeatured: false },
    { id: 6, title: 'Économie circulaire : guide entreprises', slug: 'guide-circulaire', type: 'article', category: 'circular', level: 'intermediate', excerpt: 'Intégrer les principes circulaires dans votre modèle.', content: '<p>La transition vers l\'économie circulaire...</p>', featuredImage: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800', authorId: 1, createdAt: '2024-10-15', tags: ['entreprise', 'guide'], readTimeMinutes: 14, isFeatured: true },
    { id: 7, title: 'Tourisme bleu responsable', slug: 'tourisme-bleu', type: 'article', category: 'blue', level: 'beginner', excerpt: 'Développer un tourisme côtier durable.', content: '<p>Mahdia a tout pour devenir une destination phare...</p>', featuredImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', authorId: 3, createdAt: '2024-10-08', tags: ['tourisme', 'bleu'], readTimeMinutes: 7, isFeatured: false },
    { id: 8, title: 'Compostage communautaire', slug: 'compostage', type: 'article', category: 'circular', level: 'beginner', excerpt: 'Lancer un projet de compostage de quartier.', content: '<p>Le compostage communautaire crée du lien social...</p>', featuredImage: 'https://images.unsplash.com/photo-1558906078-c4a48e26e0bf?w=800', authorId: 4, createdAt: '2024-10-01', tags: ['compostage', 'déchets'], readTimeMinutes: 9, isFeatured: false }
];

export const events = [
    // Upcoming Events
    { id: 101, title: "Atelier : Introduction à l'économie bleue", slug: 'atelier-economie-bleue', type: 'event', category: 'blue', level: 'beginner', excerpt: 'Découvrez les fondamentaux de l\'économie bleue.', content: '<p>Cet atelier vous permettra de comprendre les enjeux...</p>', featuredImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800', authorId: 1, createdAt: '2024-11-01', tags: ['atelier', 'formation'], readTimeMinutes: 3, isFeatured: true, eventData: { startDate: '2025-12-15T09:00:00', endDate: '2025-12-15T13:00:00', location: 'Centre Culturel de Mahdia', isOnline: false, capacity: 30, registeredCount: 18, registrationOpen: true, price: 'Gratuit' } },
    { id: 102, title: 'Webinaire : Financement projets verts', slug: 'webinaire-financement', type: 'event', category: 'green', level: 'intermediate', excerpt: 'Sources de financement pour projets verts.', content: '<p>Ce webinaire présentera les financements disponibles...</p>', featuredImage: 'https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800', authorId: 4, createdAt: '2024-11-10', tags: ['webinaire', 'financement'], readTimeMinutes: 2, isFeatured: true, eventData: { startDate: '2025-12-20T14:00:00', endDate: '2025-12-20T16:00:00', location: 'En ligne (Zoom)', isOnline: true, capacity: 100, registeredCount: 45, registrationOpen: true, price: 'Gratuit' } },
    { id: 103, title: 'Journée nettoyage des plages', slug: 'nettoyage-plages', type: 'event', category: 'blue', level: 'beginner', excerpt: 'Action collective de nettoyage.', content: '<p>Participez à cette journée de sensibilisation...</p>', featuredImage: 'https://images.unsplash.com/photo-1618477247222-acbdb0e159b3?w=800', authorId: 3, createdAt: '2024-11-05', tags: ['environnement', 'plage'], readTimeMinutes: 2, isFeatured: false, eventData: { startDate: '2026-01-10T08:00:00', endDate: '2026-01-10T12:00:00', location: 'Plage de Corniche, Mahdia', isOnline: false, capacity: 50, registeredCount: 23, registrationOpen: true, price: 'Gratuit' } },
    { id: 104, title: "Forum de l'économie circulaire", slug: 'forum-circulaire', type: 'event', category: 'circular', level: 'advanced', excerpt: 'Rendez-vous annuel des acteurs circulaires.', content: '<p>Ce forum réunira les principaux acteurs...</p>', featuredImage: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800', authorId: 1, createdAt: '2024-10-20', tags: ['forum', 'networking'], readTimeMinutes: 3, isFeatured: true, eventData: { startDate: '2026-02-05T09:00:00', endDate: '2026-02-05T18:00:00', location: 'Hôtel El Mouradi, Mahdia', isOnline: false, capacity: 150, registeredCount: 87, registrationOpen: true, price: '50 TND' } },
    
    // Archived Events (Past)
    { id: 105, title: 'Conférence : Aquaculture durable', slug: 'conference-aquaculture', type: 'event', category: 'blue', level: 'intermediate', excerpt: 'Les innovations en aquaculture méditerranéenne.', content: '<p>Cette conférence a exploré les dernières innovations en aquaculture durable dans la région méditerranéenne.</p>', featuredImage: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800', authorId: 2, createdAt: '2024-09-15', tags: ['conférence', 'aquaculture'], readTimeMinutes: 4, isFeatured: false, eventData: { startDate: '2024-10-15T14:00:00', endDate: '2024-10-15T18:00:00', location: 'Port de Mahdia', isOnline: false, capacity: 80, registeredCount: 80, registrationOpen: false, price: 'Gratuit' } },
    { id: 106, title: 'Atelier : Compostage urbain', slug: 'atelier-compostage', type: 'event', category: 'circular', level: 'beginner', excerpt: 'Apprenez à composter en milieu urbain.', content: '<p>Atelier pratique sur les techniques de compostage adaptées aux espaces urbains.</p>', featuredImage: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800', authorId: 3, createdAt: '2024-08-20', tags: ['atelier', 'recyclage'], readTimeMinutes: 3, isFeatured: false, eventData: { startDate: '2024-09-20T09:00:00', endDate: '2024-09-20T12:00:00', location: 'Jardin Public de Mahdia', isOnline: false, capacity: 25, registeredCount: 25, registrationOpen: false, price: 'Gratuit' } },
    { id: 107, title: 'Webinaire : Énergies renouvelables', slug: 'webinaire-energies', type: 'event', category: 'green', level: 'intermediate', excerpt: 'Panorama des solutions solaires pour PME.', content: '<p>Ce webinaire a présenté les différentes solutions d\'énergie solaire accessibles aux petites et moyennes entreprises.</p>', featuredImage: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800', authorId: 4, createdAt: '2024-07-10', tags: ['webinaire', 'énergie'], readTimeMinutes: 2, isFeatured: false, eventData: { startDate: '2024-08-10T15:00:00', endDate: '2024-08-10T17:00:00', location: 'En ligne (Zoom)', isOnline: true, capacity: 120, registeredCount: 95, registrationOpen: false, price: 'Gratuit' } },
    { id: 108, title: 'Salon de l\'entrepreneuriat vert', slug: 'salon-entrepreneuriat', type: 'event', category: 'green', level: 'beginner', excerpt: 'Rencontre avec les entrepreneurs verts de la région.', content: '<p>Salon qui a réuni plus de 50 entrepreneurs verts et start-ups de Mahdia et ses environs.</p>', featuredImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800', authorId: 1, createdAt: '2024-06-01', tags: ['salon', 'networking'], readTimeMinutes: 5, isFeatured: false, eventData: { startDate: '2024-07-05T09:00:00', endDate: '2024-07-05T18:00:00', location: 'Salle des Fêtes, Mahdia', isOnline: false, capacity: 200, registeredCount: 185, registrationOpen: false, price: '20 TND' } },
    { id: 109, title: 'Formation : Gestion des déchets plastiques', slug: 'formation-plastiques', type: 'event', category: 'circular', level: 'advanced', excerpt: 'Techniques avancées de recyclage des plastiques.', content: '<p>Formation intensive sur les méthodes modernes de traitement et recyclage des déchets plastiques.</p>', featuredImage: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800', authorId: 2, createdAt: '2024-05-15', tags: ['formation', 'recyclage'], readTimeMinutes: 6, isFeatured: false, eventData: { startDate: '2024-06-18T09:00:00', endDate: '2024-06-20T17:00:00', location: 'Centre de Formation Mahdia', isOnline: false, capacity: 20, registeredCount: 20, registrationOpen: false, price: '150 TND' } }
];

export const resources = [
    { id: 1, title: "Guide de l'économie bleue en Tunisie", type: 'doc', theme: 'blue', description: 'Guide complet pour comprendre l\'économie bleue.', url: '#', fileSize: '2.4 MB', format: 'PDF', downloadsCount: 234 },
    { id: 2, title: 'Vidéo : Agriculture durable', type: 'video', theme: 'green', description: 'Formation vidéo de 45 minutes.', url: '#', duration: '45 min', format: 'MP4', downloadsCount: 189 },
    { id: 3, title: 'Infographie économie circulaire', type: 'image', theme: 'circular', description: 'Infographie explicative.', url: '#', fileSize: '1.2 MB', format: 'PNG', downloadsCount: 312 },
    { id: 4, title: 'Modèle business plan vert', type: 'doc', theme: 'green', description: 'Template complet pour business plan.', url: '#', fileSize: '850 KB', format: 'DOCX', downloadsCount: 445 },
    { id: 5, title: 'Liens financements européens', type: 'link', theme: 'green', description: 'Collection de liens vers programmes EU.', url: '#', downloadsCount: 156 },
    { id: 6, title: 'Étude de cas : Port durable', type: 'doc', theme: 'blue', description: 'Analyse du projet port de Mahdia.', url: '#', fileSize: '3.1 MB', format: 'PDF', downloadsCount: 178 },
    { id: 7, title: 'Checklist recyclage entreprise', type: 'file', theme: 'circular', description: 'Liste pratique pour le recyclage.', url: '#', fileSize: '320 KB', format: 'XLSX', downloadsCount: 267 },
    { id: 8, title: 'Webinaire : Innovation bleue', type: 'video', theme: 'blue', description: 'Replay du webinaire innovation.', url: '#', duration: '1h30', format: 'MP4', downloadsCount: 98 }
];

export const testimonials = [
    { id: 1, name: 'Habib Ataoui', role: 'Entrepreneur', organization: 'Mahdia Blue & Green', quote: "Un programme qui a transformé ma vision de l'entrepreneuriat durable.", avatar: profileAvatar },
    { id: 2, name: 'Imed Alaya', role: 'Entrepreneur', organization: 'Mahdia Blue & Green', quote: "Grâce à ce programme, j'ai pu développer mon projet avec un accompagnement de qualité.", avatar: profileAvatar },
    { id: 3, name: 'Rahma Essid', role: 'Entrepreneure', organization: 'Mahdia Blue & Green', quote: "Une expérience enrichissante qui m'a ouvert de nouvelles perspectives.", avatar: profileAvatar },
    { id: 4, name: 'Ramy Yahya', role: 'Entrepreneur', organization: 'Mahdia Blue & Green', quote: "Le réseau d'entrepreneurs m'a permis de trouver des partenaires précieux.", avatar: profileAvatar },
    { id: 5, name: 'Samahni Hafsa', role: 'Entrepreneure', organization: 'Mahdia Blue & Green', quote: "Les formations proposées sont d'une grande qualité et très pratiques.", avatar: profileAvatar },
    { id: 6, name: 'Hafedh Boukthir', role: 'Entrepreneur', organization: 'Mahdia Blue & Green', quote: "Je recommande vivement ce programme à tous les entrepreneurs de la région.", avatar: profileAvatar }
];

export const partners = [
    { id: 1, name: 'API', logo: apiLogo },
    { id: 2, name: 'ENSP', logo: enspLogo },
    { id: 3, name: 'FSEG', logo: fsegLogo },
    { id: 4, name: 'ISET', logo: isetLogo },
    { id: 5, name: 'ISIMA', logo: isimaLogo },
    { id: 6, name: 'ISSAT', logo: issatLogo },
    { id: 7, name: 'OIT', logo: logoCircle },
    { id: 8, name: 'Delfin', logo: logoDelfinLogo }
];

export const questionnaires = [
    {
        id: 1,
        title: 'Inscription aux événements',
        description: 'Formulaire d\'inscription standard.',
        questions: [
            { id: 'name', label: 'Nom complet', type: 'text', required: true },
            { id: 'email', label: 'Email', type: 'text', required: true },
            { id: 'organization', label: 'Organisation', type: 'text', required: false },
            { id: 'city', label: 'Ville', type: 'text', required: true },
            { id: 'interests', label: 'Domaines d\'intérêt', type: 'multiple_choice', options: ['Économie bleue', 'Économie verte', 'Économie circulaire'], required: true },
            { id: 'consent', label: 'J\'accepte de recevoir des informations', type: 'boolean', required: true }
        ]
    },
    {
        id: 2,
        title: 'Enquête de satisfaction',
        description: 'Donnez-nous votre avis.',
        questions: [
            { id: 'rating', label: 'Évaluez votre expérience', type: 'rating', required: true },
            { id: 'recommend', label: 'Recommanderiez-vous ?', type: 'single_choice', options: ['Certainement', 'Probablement', 'Non'], required: true },
            { id: 'improvements', label: 'Suggestions', type: 'textarea', required: false }
        ]
    }
];
