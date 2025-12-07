import { testimonials } from '../data/mockData';

export default function Entrepreneurs() {
    return (
        <>
            {/* Hero */}
            <section className="hero" style={{ minHeight: '40vh' }}>
                <div className="container text-center" style={{ padding: '4rem 0' }}>
                    <h1 style={{ color: 'var(--text-primary)' }}>Entrepreneurs</h1>
                    <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '1.5rem auto' }}>
                        Découvrez les success stories de notre communauté d'entrepreneurs engagés dans l'économie durable.
                    </p>
                </div>
            </section>

            {/* Entrepreneurs Grid */}
            <section className="section">
                <div className="container">
                    <div className="grid grid--3">
                        {testimonials.map(entrepreneur => (
                            <article key={entrepreneur.id} className="card">
                                <div className="card__content text-center">
                                    <img
                                        src={entrepreneur.avatar}
                                        alt={entrepreneur.name}
                                        style={{
                                            width: '120px',
                                            height: '120px',
                                            borderRadius: '50%',
                                            margin: '0 auto 1.5rem',
                                            border: '4px solid var(--color-accent-lime)'
                                        }}
                                    />
                                    <h3 style={{ marginBottom: '0.5rem' }}>{entrepreneur.name}</h3>
                                    <p style={{ color: 'var(--color-primary)', fontWeight: 600, marginBottom: '0.5rem' }}>
                                        {entrepreneur.role}
                                    </p>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                                        {entrepreneur.organization}
                                    </p>
                                    <blockquote style={{
                                        fontStyle: 'italic',
                                        fontSize: '0.9375rem',
                                        color: 'var(--text-primary)',
                                        position: 'relative',
                                        paddingTop: '1.5rem'
                                    }}>
                                        <span style={{
                                            position: 'absolute',
                                            top: 0,
                                            left: '50%',
                                            transform: 'translateX(-50%)',
                                            fontSize: '2rem',
                                            color: 'var(--color-accent-lime)'
                                        }}>"</span>
                                        {entrepreneur.quote}
                                    </blockquote>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section section--alt">
                <div className="container text-center">
                    <h2>Vous êtes entrepreneur ?</h2>
                    <p style={{ marginBottom: '2rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '1rem auto 2rem' }}>
                        Rejoignez notre communauté et bénéficiez d'un accompagnement personnalisé pour développer votre projet durable.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href="#/contact" className="btn btn--primary btn--lg">Nous contacter</a>
                        <a href="#/questionnaire" className="btn btn--outline btn--lg">Remplir le questionnaire</a>
                    </div>
                </div>
            </section>
        </>
    );
}
