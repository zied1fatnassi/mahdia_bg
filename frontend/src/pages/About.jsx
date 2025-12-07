import { Link } from 'react-router-dom';
import { users } from '../data/mockData';

export default function About() {
    const team = users.filter(u => ['admin', 'author', 'editor'].includes(u.role));

    return (
        <>
            {/* Hero */}
            <section className="hero" style={{ minHeight: '50vh' }}>
                <div className="container text-center" style={{ padding: '6rem 0' }}>
                    <h1 style={{ color: '#fff' }}>À propos du projet</h1>
                    <p style={{ color: 'rgba(255,255,255,0.9)', maxWidth: '600px', margin: '1.5rem auto' }}>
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
                    </div>
                    <div className="grid grid--4">
                        {team.map(member => (
                            <div key={member.id} className="card text-center">
                                <img
                                    src={member.avatar}
                                    alt={member.name}
                                    style={{ width: '120px', height: '120px', borderRadius: '50%', margin: '1.5rem auto' }}
                                />
                                <div className="card__content">
                                    <h4 style={{ marginBottom: '0.5rem' }}>{member.name}</h4>
                                    <p style={{ color: 'var(--color-primary)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                                        {member.organization}
                                    </p>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                                        {member.bio}
                                    </p>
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
