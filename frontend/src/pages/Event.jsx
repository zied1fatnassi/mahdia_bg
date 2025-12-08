import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { events } from '../data/mockData';
import { Modal, Toast } from '../components/UI';
import { CalendarIcon, ClockIcon, LocationIcon, UsersIcon } from '../components/Icons';

// Price icon
const PriceIcon = ({ size = 20 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23"/>
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
    </svg>
);

export default function Event() {
    const { slug } = useParams();
    const [showModal, setShowModal] = useState(false);
    const [toast, setToast] = useState({ show: false, message: '' });

    const event = events.find(e => e.slug === slug) || events[0];
    const d = event.eventData;
    const remaining = d.capacity - d.registeredCount;
    const startDate = new Date(d.startDate);
    const endDate = new Date(d.endDate);
    const isPastEvent = startDate < new Date();

    const handleRegistration = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const registration = {
            eventId: event.id,
            eventTitle: event.title,
            name: formData.get('name'),
            email: formData.get('email'),
            registeredAt: new Date().toISOString()
        };

        // Store in localStorage
        const registrations = JSON.parse(localStorage.getItem('mbg_registrations') || '[]');
        registrations.push(registration);
        localStorage.setItem('mbg_registrations', JSON.stringify(registrations));

        setShowModal(false);
        setToast({ show: true, message: 'Inscription confirmée ! Vous recevrez un email de confirmation.' });
        setTimeout(() => setToast({ show: false, message: '' }), 4000);
    };

    return (
        <>
            <section className="section">
                <div className="container container--narrow">
                    {/* Breadcrumb */}
                    <nav aria-label="Fil d'Ariane" style={{ marginBottom: '1.5rem' }}>
                        <Link to="/">Accueil</Link> / <Link to="/evenements">Événements</Link> / <span>{event.title}</span>
                    </nav>

                    <h1>{event.title}</h1>

                    <div className="grid grid--2" style={{ gap: '3rem', marginTop: '2rem' }}>
                        <div>
                            <img
                                src={event.featuredImage}
                                alt=""
                                style={{ width: '100%', borderRadius: '12px' }}
                            />
                        </div>

                        <div>
                            <div style={{ background: 'var(--bg-section)', padding: '2rem', borderRadius: '12px' }}>
                                <p style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <CalendarIcon size={18} />
                                    <strong>Date:</strong> {startDate.toLocaleDateString('fr-FR', {
                                        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
                                    })}
                                </p>
                                <p style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <ClockIcon size={18} />
                                    <strong>Heure:</strong> {startDate.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                                    - {endDate.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                                </p>
                                <p style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <LocationIcon size={18} />
                                    <strong>Lieu:</strong> {d.location}
                                </p>
                                <p style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <UsersIcon size={18} />
                                    <strong>Places restantes:</strong> {remaining} / {d.capacity}
                                </p>
                                <p style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <PriceIcon size={18} />
                                    <strong>Prix:</strong> {d.price}
                                </p>

                                {isPastEvent ? (
                                    <div style={{ 
                                        padding: '1rem', 
                                        background: 'rgba(158, 158, 158, 0.1)', 
                                        borderRadius: '8px',
                                        textAlign: 'center',
                                        color: 'var(--text-secondary)'
                                    }}>
                                        <p style={{ fontWeight: 600 }}>Événement terminé</p>
                                    </div>
                                ) : d.registrationOpen ? (
                                    <button
                                        className="btn btn--primary btn--lg btn--block"
                                        onClick={() => setShowModal(true)}
                                    >
                                        S'inscrire à cet événement
                                    </button>
                                ) : (
                                    <p style={{ color: '#c62828', fontWeight: 600 }}>Inscriptions fermées</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div
                        style={{ marginTop: '3rem' }}
                        dangerouslySetInnerHTML={{ __html: event.content }}
                    />

                    {/* Tags */}
                    <div style={{ marginTop: '2rem' }}>
                        <strong>Tags:</strong>
                        {event.tags.map(tag => (
                            <span key={tag} className="badge" style={{ marginLeft: '0.5rem' }}>{tag}</span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Registration Modal */}
            <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Inscription">
                <form onSubmit={handleRegistration}>
                    <div className="form-group">
                        <label className="form-label form-label--required">Nom complet</label>
                        <input type="text" className="form-input" name="name" required />
                    </div>
                    <div className="form-group">
                        <label className="form-label form-label--required">Email</label>
                        <input type="email" className="form-input" name="email" required />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Organisation</label>
                        <input type="text" className="form-input" name="organization" />
                    </div>
                    <div className="form-group">
                        <label className="form-label form-label--required">Ville</label>
                        <input type="text" className="form-input" name="city" required />
                    </div>
                    <div className="form-group">
                        <label className="form-checkbox">
                            <input type="checkbox" name="consent" required />
                            <span>J'accepte les conditions d'inscription</span>
                        </label>
                    </div>
                    <button type="submit" className="btn btn--primary btn--block">
                        Confirmer l'inscription
                    </button>
                </form>
            </Modal>

            <Toast message={toast.message} show={toast.show} type="success" />
        </>
    );
}
