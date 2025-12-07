import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { posts, events, testimonials, partners } from '../data/mockData';
import { PostCard, EventCard, Toast } from '../components/UI';
import { useTheme } from '../context/ThemeContext';
import logoDark from '../assets/logo.png';
import logoLight from '../assets/logo_blanc.png';
import logo_oit from '../assets/logo_oit.png';

export default function Home() {
    const [currentTestimonial, setCurrentTestimonial] = useState(0);
    const [toast, setToast] = useState({ show: false, message: '' });
    const countersRef = useRef(null);
    const [countersAnimated, setCountersAnimated] = useState(false);
    const { resolvedTheme } = useTheme();

    const featuredPosts = posts.filter(p => p.type === 'article').slice(0, 4);
    const upcomingEvents = events.slice(0, 3);

    // Testimonial auto-rotate
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    // Counter animation
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !countersAnimated) {
                    setCountersAnimated(true);
                    animateCounters();
                }
            },
            { threshold: 0.5 }
        );

        if (countersRef.current) {
            observer.observe(countersRef.current);
        }

        return () => observer.disconnect();
    }, [countersAnimated]);

    const animateCounters = () => {
        const counters = document.querySelectorAll('.counter__number');
        counters.forEach(counter => {
            const target = +counter.dataset.target;
            let current = 0;
            const increment = target / 50;
            const timer = setInterval(() => {
                current += increment;
                counter.textContent = Math.floor(current);
                if (current >= target) {
                    counter.textContent = target;
                    clearInterval(timer);
                }
            }, 30);
        });
    };

    const handleNewsletterSubmit = (e) => {
        e.preventDefault();
        setToast({ show: true, message: 'Merci pour votre inscription !' });
        e.target.reset();
        setTimeout(() => setToast({ show: false, message: '' }), 3000);
    };

    return (
        
        <>
            {/* Hero Section */}
            <section className="hero">
                <div className="hero__container container">
                    <div className="hero__content">
                        <span className="hero__badge"> <img src={logo_oit} alt="" width="50" height="50" /> Initiative OIT Mahdia</span>
                        <h1 className="hero__title">
                            Mahdia <span>Blue</span> & <span>Green</span>
                        </h1>
                        <p className="hero__subtitle">
                            Accompagner la transition vers une économie durable à travers l'économie bleue, verte et circulaire.
                        </p>
                        <div className="hero__buttons">
                            <Link to="/contact" className="btn btn--secondary btn--lg">Rejoindre le mouvement</Link>
                            <Link to="/evenements" className="btn btn--outline btn--lg">
                                Découvrir les événements
                            </Link>
                        </div>
                    </div>
                    <div className="hero__visual">
                        <img src={resolvedTheme === 'light' ? logoDark : logoLight} alt="Mahdia Blue & Green" className="hero__image" />
                    </div>
                </div>
            </section>

            {/* Latest Articles */}
            <section className="section">
                <div className="container">
                    <div className="section__header">
                        <h2 className="section__title">Derniers Articles</h2>
                        <p className="section__subtitle">Restez informé sur l'économie durable à Mahdia</p>
                    </div>
                    <div className="grid grid--4">
                        {featuredPosts.map(post => (
                            <PostCard key={post.id} post={post} />
                        ))}
                    </div>
                    <div className="text-center" style={{ marginTop: '3rem' }}>
                        <Link to="/blog" className="btn btn--outline">Voir tous les articles</Link>
                    </div>
                </div>
            </section>

            {/* Upcoming Events */}
            <section className="section section--alt">
                <div className="container">
                    <div className="section__header">
                        <h2 className="section__title">Événements à venir</h2>
                        <p className="section__subtitle">Participez à nos ateliers et formations</p>
                    </div>
                    <div className="grid grid--3">
                        {upcomingEvents.map(event => (
                            <EventCard key={event.id} event={event} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Counters */}
            <section className="section section--dark" ref={countersRef}>
                <div className="container">
                    <div className="counters">
                        <div className="counter">
                            <div className="counter__number" data-target="150">0</div>
                            <div className="counter__label">Entrepreneurs accompagnés</div>
                        </div>
                        <div className="counter">
                            <div className="counter__number" data-target="45">0</div>
                            <div className="counter__label">Ateliers organisés</div>
                        </div>
                        <div className="counter">
                            <div className="counter__number" data-target="240">0</div>
                            <div className="counter__label">Ressources partagées</div>
                        </div>
                        <div className="counter">
                            <div className="counter__number" data-target="1200">0</div>
                            <div className="counter__label">Membres de la communauté</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="section">
                <div className="container">
                    <div className="section__header">
                        <h2 className="section__title">Témoignages</h2>
                        <p className="section__subtitle">Ce que disent nos partenaires</p>
                    </div>
                    <div className="testimonials">
                        <div className="testimonials__track" style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}>
                            {testimonials.map(t => (
                                <div key={t.id} className="testimonial">
                                    <p className="testimonial__quote">{t.quote}</p>
                                    <div className="testimonial__author">
                                        <img src={t.avatar} alt="" className="testimonial__avatar" />
                                        <div className="testimonial__info">
                                            <div className="testimonial__name">{t.name}</div>
                                            <div className="testimonial__role">{t.role}, {t.organization}</div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="testimonials__dots">
                            {testimonials.map((_, i) => (
                                <button
                                    key={i}
                                    className={`testimonials__dot ${i === currentTestimonial ? 'testimonials__dot--active' : ''}`}
                                    onClick={() => setCurrentTestimonial(i)}
                                    aria-label={`Témoignage ${i + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Partners */}
            <section className="section section--alt">
                <div className="container">
                    <div className="section__header">
                        <h2 className="section__title">Nos Partenaires</h2>
                    </div>
                    <div className="partners">
                        {partners.map(p => (
                            <div key={p.id} className="partner-logo" title={p.name}>
                                <img 
                                    src={p.logo} 
                                    alt={p.name} 
                                    className="partners__logo"
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                        e.target.nextSibling.style.display = 'flex';
                                    }}
                                />
                                <span className="partner-fallback" style={{ display: 'none' }}>
                                    {p.name}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter */}
            <section className="section">
                <div className="container">
                    <div className="section__header">
                        <h2 className="section__title">Newsletter</h2>
                        <p className="section__subtitle">Recevez nos actualités et événements</p>
                    </div>
                    <div className="newsletter">
                        <form className="newsletter__form" onSubmit={handleNewsletterSubmit}>
                            <input
                                type="email"
                                className="newsletter__input"
                                placeholder="Votre email"
                                required
                                aria-label="Adresse email"
                            />
                            <button type="submit" className="btn btn--primary">S'abonner</button>
                        </form>
                        <label className="newsletter__consent form-checkbox">
                            <input type="checkbox" required />
                            <span>J'accepte de recevoir des emails de Mahdia Blue & Green</span>
                        </label>
                    </div>
                </div>
            </section>

            <Toast message={toast.message} show={toast.show} type="success" />
        </>
    );
}
