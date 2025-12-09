import { useState } from 'react';
import { Link } from 'react-router-dom';
import { users } from '../data/mockData';
import { Toast } from '../components/UI';

export default function About() {
    const team = users; // All 11 team members
    const [selectedMember, setSelectedMember] = useState(null);
    const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

    const openMemberModal = (member) => {
        setSelectedMember(member);
        document.body.style.overflow = 'hidden';
    };

    const closeMemberModal = () => {
        setSelectedMember(null);
        document.body.style.overflow = '';
    };

    const showToast = (message, type = 'success') => {
        setToast({ show: true, message, type });
        // Auto-hide after 3 seconds
        setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
    };

    return (
        <>
            <Toast 
                show={toast.show} 
                message={toast.message} 
                type={toast.type} 
                onClose={() => setToast({ ...toast, show: false })} 
            />

            {/* Modal Overlay */}
            {selectedMember && (
                <div className="team-modal-overlay" onClick={closeMemberModal}>
                    <div className="team-modal" onClick={(e) => e.stopPropagation()}>
                        <button className="team-modal__close" onClick={closeMemberModal}>×</button>
                        <div className="team-modal__content">
                            <div className="team-modal__avatar">
                                <img src={selectedMember.avatar} alt={selectedMember.name} />
                            </div>
                            <h3 className="team-modal__name">{selectedMember.name}</h3>
                            <p className="team-modal__org">{selectedMember.organization}</p>
                            <p className="team-modal__bio">{selectedMember.fullBio || selectedMember.bio}</p>
                            {selectedMember.expertise && (
                                <div className="team-modal__expertise">
                                    {selectedMember.expertise.map((skill, i) => (
                                        <span key={i} className="team-modal__tag">{skill}</span>
                                    ))}
                                </div>
                            )}
                            <div className="team-modal__socials">
                                {selectedMember.email && (
                                    <button 
                                        className="team-modal__social team-modal__social--email" 
                                        title="Copier l'email"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            navigator.clipboard.writeText(selectedMember.email);
                                            showToast(`Email copié : ${selectedMember.email}`);
                                        }}
                                        style={{ cursor: 'pointer', border: 'none', outline: 'none' }}
                                    >
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
                                    </button>
                                )}
                                {selectedMember.linkedin && (
                                    <a href={selectedMember.linkedin} className="team-modal__social team-modal__social--linkedin" title="LinkedIn" target="_blank" rel="noopener noreferrer">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                                    </a>
                                )}
                                {selectedMember.instagram && (
                                    <a href={selectedMember.instagram} className="team-modal__social team-modal__social--instagram" title="Instagram" target="_blank" rel="noopener noreferrer">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                                    </a>
                                )}
                                {selectedMember.facebook && (
                                    <a href={selectedMember.facebook} className="team-modal__social team-modal__social--facebook" title="Facebook" target="_blank" rel="noopener noreferrer">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
                                    </a>
                                )}
                                {selectedMember.twitter && (
                                    <a href={selectedMember.twitter} className="team-modal__social team-modal__social--twitter" title="X (Twitter)" target="_blank" rel="noopener noreferrer">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                                    </a>
                                )}
                                {selectedMember.github && (
                                    <a href={selectedMember.github} className="team-modal__social team-modal__social--github" title="GitHub" target="_blank" rel="noopener noreferrer">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Hero */}
            <section className="hero" style={{ minHeight: '50vh' }}>
                <div className="container text-center" style={{ padding: '6rem 0' }}>
                    <h1>À propos du projet</h1>
                    <p style={{ maxWidth: '600px', margin: '1.5rem auto', color: 'var(--text-secondary)' }}>
                        Mahdia Blue & Green est une initiative de l'OIT visant à promouvoir le développement durable dans la région de Mahdia.
                    </p>
                </div>
            </section>

            {/* Vision & Objectives */}
            <section className="section">
                <div className="container">
                    <div className="grid grid--2" style={{ gap: '4rem', alignItems: 'center' }}>
                        <div>
                            <h2>Notre Vision</h2>
                            <p style={{ marginBottom: '1.5rem' }}>
                                Faire de Mahdia un modèle de transition vers une économie durable, créatrice d'emplois décents et respectueuse de l'environnement.
                            </p>
                            <h3 style={{ marginTop: '2rem' }}>Nos Objectifs</h3>
                            <ul style={{ paddingLeft: '1.5rem' }}>
                                <li>Accompagner 200 entrepreneurs vers l'économie durable</li>
                                <li>Former 500 personnes aux métiers verts et bleus</li>
                                <li>Créer 100 emplois durables d'ici 2025</li>
                                <li>Sensibiliser 5000 citoyens aux enjeux environnementaux</li>
                            </ul>
                        </div>
                        <div style={{ background: 'var(--bg-section)', padding: '2rem', borderRadius: '12px' }}>
                            <h3>Contexte</h3>
                            <p>
                                La région de Mahdia, avec son littoral riche et son patrimoine naturel, fait face à des défis environnementaux majeurs.
                                Notre programme vise à transformer ces défis en opportunités économiques pour la population locale.
                            </p>
                            <p style={{ marginTop: '1rem' }}>
                                En partenariat avec l'Organisation Internationale du Travail et les acteurs locaux, nous développons des solutions
                                innovantes pour une économie respectueuse de l'environnement.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="section section--alt">
                <div className="container">
                    <div className="section__header">
                        <h2 className="section__title">Notre Parcours</h2>
                    </div>
                    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                        {[
                            { year: '2022', title: 'Lancement du projet', desc: 'Début de l\'initiative avec les premiers ateliers de sensibilisation.' },
                            { year: '2023', title: 'Premiers entrepreneurs', desc: '50 entrepreneurs accompagnés dans leur transition vers l\'économie durable.' },
                            { year: '2024', title: 'Expansion', desc: 'Lancement des programmes d\'économie verte et circulaire.' },
                            { year: '2025', title: 'Objectifs', desc: 'Atteindre 200 entrepreneurs et 100 emplois créés.' }
                        ].map((item, i) => (
                            <div key={i} style={{ display: 'flex', gap: '2rem', marginBottom: '2rem' }}>
                                <div style={{
                                    width: '80px',
                                    height: '80px',
                                    background: 'var(--color-primary)',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: '#fff',
                                    fontWeight: 700,
                                    fontSize: '1.25rem',
                                    flexShrink: 0
                                }}>
                                    {item.year}
                                </div>
                                <div>
                                    <h4 style={{ marginBottom: '0.5rem' }}>{item.title}</h4>
                                    <p style={{ color: 'var(--text-secondary)' }}>{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="section">
                <div className="container">
                    <div className="section__header">
                        <h2 className="section__title">Notre Équipe</h2>
                        <p className="section__subtitle" style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                            Une équipe pluridisciplinaire engagée pour le développement durable de Mahdia
                        </p>
                    </div>
                    <div className="team-grid">
                        {team.map(member => (
                            <div 
                                key={member.id} 
                                className="team-card" 
                                onClick={() => openMemberModal(member)}
                                style={{ cursor: 'pointer' }}
                            >
                                <div className="team-card__inner">
                                    <div className="team-card__front">
                                        <div className="team-card__avatar">
                                            <img
                                                src={member.avatar}
                                                alt={member.name}
                                            />
                                        </div>
                                        <div className="team-card__info">
                                            <h4 className="team-card__name">{member.name}</h4>
                                            <p className="team-card__org">{member.organization}</p>
                                            <p className="team-card__bio">{member.bio}</p>
                                        </div>
                                    </div>
                                    <div className="team-card__hint">
                                        <span>Cliquez pour en savoir plus</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section section--alt">
                <div className="container text-center">
                    <h2>Envie de rejoindre l'aventure ?</h2>
                    <p style={{ marginBottom: '2rem', color: 'var(--text-secondary)' }}>
                        Contactez notre équipe pour en savoir plus sur nos programmes
                    </p>
                    <Link to="/contact" className="btn btn--primary btn--lg">Contacter l'équipe</Link>
                </div>
            </section>
        </>
    );
}
