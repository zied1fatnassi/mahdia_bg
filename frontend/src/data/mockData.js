/**
 * Mahdia Blue & Green - Mock Data
 */

// Team member photos - using available images
import alaImage from '../assets/personal photo/Ala Amara.jpg';
import azizImage from '../assets/personal photo/mohamed aziz jlassi.jpg';
import ziedImage from '../assets/personal photo/zied fatnassi.jpeg';
import mokhtarImage from '../assets/personal photo/Mokhtar RouRou.jpg';
import ranyaImage from '../assets/personal photo/Ranya Hammami.jpg';
import IsraImage from '../assets/personal photo/Ayadi Israa.png';
import daliImage from '../assets/personal photo/Mohamed Ali Elheni.jpg';
import profileAvatar from '../assets/profile_avatar.png';
import molkaImage from '../assets/personal photo/molka tlili.png';
import ihsenImage from '../assets/personal photo/Ihsen Ben Brahim.png';
import chandoulImage from '../assets/personal photo/Oussema Chandoul.jpeg';
import harbiImage from '../assets/personal photo/mohamed harbi.jpg';
import amriImage from '../assets/personal photo/Amri Aidh.png';

// Partner logos
import apiLogo from '../assets/images/partners/api.jpg';
import enspLogo from '../assets/images/partners/ensp.jpg';
import fsegLogo from '../assets/images/partners/fseg.jpg';
import isetLogo from '../assets/images/partners/iset.jpg';
import isimaLogo from '../assets/images/partners/isima.jpg';
import issatLogo from '../assets/images/partners/issat.jpg';
import conectLogo from '../assets/images/partners/conect.jpg';
import vitailaitLogo from '../assets/images/partners/vitalait.png';

// Event images
import hackMingleImage from '../assets/images/hackmingel.jpg';



export const categories = [
    { id: 1, key: 'blue', label: 'Économie Bleue', description: 'Exploitation durable des ressources océaniques', color: '#007d90', iconType: 'wave' },
    { id: 2, key: 'green', label: 'Économie Verte', description: 'Transition vers une économie sobre en carbone', color: '#b9fe1b', iconType: 'leaf' },
    { id: 3, key: 'circular', label: 'Économie Circulaire', description: 'Réduire le gaspillage et optimiser les ressources', color: '#e7fe25', iconType: 'recycle' }
];

export const users = [
    {
        id: 1,
        name: 'Ala Amara',
        role: 'Backend Team',
        email: 'amara.ala404@gmail.com',
        avatar: alaImage,
        bio: 'Membre de l\'équipe Backend',
        linkedin: 'https://www.linkedin.com/in/ala-amara-143a39281/',
        github: 'https://github.com/Alap06',
        facebook: 'https://www.facebook.com/ala.boxer.169'
    },
    {
        id: 2,
        name: 'Mohamed Aziz Jlassi',
        role: 'Backend Team',
        email: 'azizzizoujlassi@gmail.com',
        avatar: azizImage,
        bio: 'Membre de l\'équipe Backend',
        linkedin: 'https://www.linkedin.com/in/aziz-jlassi111/',
        github: 'https://github.com/REFLX0',
        facebook: 'https://www.facebook.com/aziz.jl.0'
    },
    {
        id: 3,
        name: 'Zied Fatnassi',
        role: 'Frontend Team',
        email: 'ziedfatnassi42@gmail.com',
        avatar: ziedImage,
        bio: 'Membre de l\'équipe Frontend',
        linkedin: 'https://www.linkedin.com/in/zied-fatnassi-com',
        github: 'https://github.com/zied1fatnassi',
        facebook: 'https://www.facebook.com/share/1A3KCm9hta/?mibextid=wwXIfr'
    },
    {
        id: 5,
        name: 'Rourou Mokhtar',
        role: 'Frontend Team',
        email: 'rmokhtarrourou@gmail.com',
        avatar: mokhtarImage,
        bio: 'Membre de l\'équipe Frontend',
        linkedin: 'https://www.linkedin.com/in/mokhtar-rourou-b26a001b1/',
        github: 'https://github.com/RourouMokhtar',
        facebook: '#'
    },
    {
        id: 4,
        name: 'Amri Aidh',
        role: 'Frontend Team',
        email: 'amriaidh715@gmail.com',
        avatar: amriImage,
        bio: 'Membre de l\'équipe Frontend',
        linkedin: 'https://www.linkedin.com/in/amri-aidh-a3149424b/',
        github: 'https://github.com/aidh04',
        facebook: 'https://www.facebook.com/aidh.amri.92'
    },
    {
        id: 7,
        name: 'Oussema Chandoul',
        role: 'Backend Team',
        email: 'ochandoul76@gmail.com',
        avatar: chandoulImage,
        bio: 'Membre de l\'équipe Backend',
        linkedin: 'https://www.linkedin.com/in/oussema-chandoul-b92297399/',
        github: 'https://github.com/OSsch',
        facebook: 'https://www.facebook.com/oussama.chandoul.35'
    },
    {
        id: 6,
        name: 'Mohamed Harbi',
        role: 'Backend Team',
        email: 'hrbim756@gmail.com',
        avatar: harbiImage,
        bio: 'Membre de l\'équipe Backend',
        linkedin: 'https://www.linkedin.com/in/mohamed-harbi-4385471ab/',
        github: 'https://github.com/Mharbi187',
        facebook: 'https://www.facebook.com/mohamed.harbi.371662'
    }, {
        id: 9,
        name: 'Ranya Hammami',
        role: 'Backend Team',
        email: 'ranyahammami57@gmail.com',
        avatar: ranyaImage,
        bio: 'Membre de l\'équipe Backend',
        linkedin: '#',
        github: 'https://github.com/ranya3',
        facebook: '#'
    },
    {
        id: 10,
        name: 'Israa Ayadi',
        role: 'Frontend Team',
        email: 'israaayadi06@gmail.com',
        avatar: IsraImage,
        bio: 'Membre de l\'équipe Frontend',
        linkedin: 'https://www.linkedin.com/in/ayadi-israa-822794299/',
        github: 'https://github.com/israa642004',
        facebook: 'https://www.facebook.com/israa.ayedi'
    },
    {
        id: 11,
        name: 'Molka Tlili',
        role: 'Frontend Team',
        email: 'molkatlili@gmail.com',
        avatar: molkaImage,
        bio: 'Membre de l\'équipe Frontend',
        linkedin: 'https://www.linkedin.com/in/molka-tlili-553195298',
        github: 'https://github.com/molkatlili',
        facebook: '#'
    },
    {
        id: 8,
        name: 'Mohamed Ali Heni',
        role: 'Backend Team',
        email: 'mohamedalielheni.04@gmail.com',
        avatar: daliImage,
        bio: 'Membre de l\'équipe Backend',
        linkedin: 'https://www.linkedin.com/in/mohamed-ali-heni-4738b5299',
        github: 'https://github.com/monjila3wer01',
        facebook: 'https://www.facebook.com/mohamedali.heni12345'
    },

    {
        id: 12,
        name: 'Ihsen Ben Brahim',
        role: 'Frontend Team',
        email: 'ihsenbenbrahim509@gmail.com',
        avatar: ihsenImage,
        bio: 'Membre de l\'équipe Frontend',
        linkedin: 'https://www.linkedin.com/in/ihsen-ben-brahim-3a09b429a',
        github: 'https://github.com/ihsen504',
        facebook: 'https://www.facebook.com/ihsen.benbrahim.5/'
    }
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
    { id: 110, title: "HackMingle 3", slug: 'hackmingle-3', type: 'event', category: 'green', level: 'intermediate', excerpt: 'Session Challenges Hackathon - Google Developer Student Clubs ISI Mahdia', content: '<p>✨ The countdown is on, and the vibe is getting real!</p><p>HackMingle 3 is almost here, and the energy is already rising. Places are becoming limited, so if you haven\'t secured your spot yet, this is your moment - the payment deadline is 11 December.</p><p>👉 Registration form: <a href="https://tally.so/r/kdbqYo" target="_blank">https://tally.so/r/kdbqYo</a></p><p>Be part of the experience, feel the vibe... don\'t miss out on one of the most exciting and unforgettable events of the year! 🎯🔥</p><p>#HackMingle3 #HackathonVibes #TechEvent #Innovation #CodingLife #TechCommunity</p>', featuredImage: hackMingleImage, authorId: 1, createdAt: '2024-12-09', tags: ['hackathon', 'coding', 'innovation', 'tech'], readTimeMinutes: 3, isFeatured: true, eventData: { startDate: '2025-12-14T09:00:00', endDate: '2025-12-15T18:00:00', location: 'ISI Mahdia', isOnline: false, capacity: 100, registeredCount: 75, registrationOpen: true, price: 'Payant (Deadline: 11 Dec)', registrationDeadline: '2025-12-11T23:59:00' } },
    { id: 112, title: "Mahdia Blue & Green", slug: 'mahdia-blue-green', type: 'event', category: 'blue', level: 'intermediate', excerpt: 'Manifestation régionale sur l\'économie verte, bleue et circulaire durable.', content: '<p>🌊💚 Mahdia Blue & Green</p><p>Vers une économie verte, bleue et circulaire durable</p><p>Nous avons le plaisir de vous inviter à participer à la manifestation régionale sur l\'économie verte, bleue et circulaire.</p><p>📅 Date : Mercredi 10 décembre 2025<br/>🕐 Heure : 08h30<br/>📍 Lieu : Hôtel Mahdia Place</p><p>✨ Objectifs de l\'événement :</p><ul><li>Promouvoir l\'économie verte, les énergies renouvelables et l\'efficacité énergétique</li><li>Valoriser l\'économie bleue et développer les chaînes de valeur maritimes dans la région de Mahdia</li><li>Encourager l\'innovation dans l\'économie circulaire et la gestion des déchets</li></ul><p>📝 Inscrivez-vous dès maintenant via le lien ci-dessous pour garantir votre participation : <a href="https://forms.gle/3qNN7KQ59m1njzv3A" target="_blank">https://forms.gle/3qNN7KQ59m1njzv3A</a></p><p>Cet événement est organisé par l\'Ordre régional des Ingénieurs de Mahdia, en partenariat avec l\'Agence de Promotion de l\'Industrie et de l\'Innovation de Mahdia et le Centre d\'Affaires de Mahdia.</p><p>Votre présence contribuera à soutenir cette initiative et à renforcer l\'engagement vers une économie moderne, innovante et durable. 🌊💚💚</p>', featuredImage: '/images/events/event_conference.png', authorId: 2, createdAt: '2024-12-07', tags: ['économie verte', 'économie bleue', 'économie circulaire', 'développement durable'], readTimeMinutes: 6, isFeatured: true, eventData: { startDate: '2025-12-20T08:30:00', endDate: '2025-12-20T17:00:00', location: 'Hôtel Mahdia Place', isOnline: false, capacity: 200, registeredCount: 85, registrationOpen: true, price: 'Gratuit' } },
  
    // Archived Events (Past)
    { id: 111, title: "Blue Waves – Green Dreams", slug: 'blue-waves-green-dreams', type: 'event', category: 'green', level: 'beginner', excerpt: 'Journée de sensibilisation à l\'économie verte et bleu organisée par l\'ordre des ingénieurs de Mahdia.', content: '<p>Journée de sensibilisation à l\'économie verte et bleu organisée par l\'ordre des ingénieurs de Mahdia en partenariat avec le centre d\'affaires Mahdia et la Fseg Mahdia.</p><p>Le programme s\'est articulé autour de trois interventions:</p><ul><li>🎤 Mme Imen BElkhouja - Directrice du centre d\'affaires de Mahdia<br/>📌 « Du challenges à l\'innovation: entreprendre durablement dans la Tunisie d\'aujourd\'hui »</li><li>🎤 Redstart Tunisie<br/>📌 Présentation officielle de l\'appel à candidatures Women Go Green2</li><li>🎤 Mme Asma Hamza - Experte internationale en biodiversité<br/>📌 « L\'économie bleue: opportunités et défis »<br/>Focus sur le potentiel des écosystèmes marins, des filières innovantes et des défis environnementaux.</li></ul><p>📹 En somme, cette journée de sensibilisation a permis aux étudiants d\'élargir leurs connaissances, de découvrir de nouvelles perspectives et de renforcer leur engagement envers une économie plus verte et plus bleue. Une initiative qui marque un pas vers la construction d\'une génération consciente, responsable et porteuse de solutions durables.</p><p>#entrepreneuriatdurable #partenariat #economieverte #economiebleue</p>', featuredImage: '/images/events/event_workshop.png', authorId: 1, createdAt: '2024-12-04', tags: ['économie verte', 'économie bleue', 'innovation', 'entrepreneuriat'], readTimeMinutes: 5, isFeatured: true, eventData: { startDate: '2024-12-04T16:48:00', endDate: '2024-12-04T19:00:00', location: 'FSEG Mahdia', isOnline: false, capacity: 150, registeredCount: 120, registrationOpen: false, price: 'Gratuit' } },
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
    { id: 7, name: 'CONECT', logo: conectLogo },
    { id: 8, name: 'VITALAIT', logo: vitailaitLogo },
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
