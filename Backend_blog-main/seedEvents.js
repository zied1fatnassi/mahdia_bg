require('dotenv').config();
const mongoose = require('mongoose');
const Post = require('./models/Post');
const User = require('./models/User');

const sampleEvents = [
    {
        type: 'event',
        title: 'Festival Culturel de Mahdia',
        body: 'Célébrez la riche culture de Mahdia avec de la musique traditionnelle, des danses folkloriques et une gastronomie locale. Un événement incontournable pour tous les amoureux du patrimoine tunisien.',
        status: 'published',
        eventData: {
            startDate: new Date('2025-12-20T18:00:00'),
            endDate: new Date('2025-12-20T23:00:00'),
            location: 'Centre Culturel de Mahdia',
            venue: 'Place centrale',
            isOnline: false,
            capacity: 200,
            registeredUsers: [],
            eventImage: '/images/events/event_cultural.png'
        }
    },
    {
        type: 'event',
        title: 'Atelier Artisanat Traditionnel',
        body: 'Découvrez les techniques ancestrales de l\'artisanat mahdois. Apprenez à créer des objets traditionnels avec des artisans locaux expérimentés.',
        status: 'published',
        eventData: {
            startDate: new Date('2025-12-22T10:00:00'),
            endDate: new Date('2025-12-22T16:00:00'),
            location: 'Médina de Mahdia',
            venue: 'Atelier des Artisans',
            isOnline: false,
            capacity: 30,
            registeredUsers: [],
            eventImage: '/images/events/event_workshop.png'
        }
    },
    {
        type: 'event',
        title: 'Conférence Économie Bleue',
        body: 'Rejoignez des experts pour discuter du développement durable de l\'économie maritime et des opportunités pour la région de Mahdia.',
        status: 'published',
        eventData: {
            startDate: new Date('2025-12-25T09:00:00'),
            endDate: new Date('2025-12-25T17:00:00'),
            location: 'Hôtel Mahdia Palace',
            venue: 'Salle de conférence',
            isOnline: false,
            capacity: 100,
            registeredUsers: [],
            eventImage: '/images/events/event_conference.png'
        }
    }
];

async function seedEvents() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        // Find an admin user to set as author
        const admin = await User.findOne({ role: { $in: ['superadmin', 'admin'] } });
        if (!admin) {
            console.log('No admin user found, creating events without author');
        }

        // Delete existing sample events (optional)
        await Post.deleteMany({ type: 'event', title: { $in: sampleEvents.map(e => e.title) } });
        console.log('Cleared old sample events');

        // Insert new events
        for (const event of sampleEvents) {
            if (admin) {
                event.author = admin._id;
            }
            await Post.create(event);
            console.log(`✅ Created: ${event.title}`);
        }

        console.log('\n🎉 All sample events created successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
}

seedEvents();
