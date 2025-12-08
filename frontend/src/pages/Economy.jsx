import { useParams, Link } from 'react-router-dom';
import { posts, resources, categories } from '../data/mockData';
import { PostCard, ResourceCard } from '../components/UI';

export default function Economy() {
    const { type } = useParams();

    // Map URL param to category key
    const keyMap = { bleue: 'blue', verte: 'green', circulaire: 'circular' };
    const key = keyMap[type] || 'blue';

    const cat = categories.find(c => c.key === key);
    const catPosts = posts.filter(p => p.category === key).slice(0, 4);
    const catResources = resources.filter(r => r.theme === key).slice(0, 4);

    const colors = {
        blue: { primary: '#007d90', secondary: '#005f70' },
        green: { primary: '#b9fe1b', secondary: '#8bc500' },
        circular: { primary: '#e7fe25', secondary: '#c5d400' }
    };

    // Background images for each economy type
    const backgroundImages = {
        blue: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1920&q=80',
        green: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=1920&q=80',
        circular: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=1920&q=80&v=1'
    };

    const heroStyle = {
        backgroundColor: '#1a3a1a', // Fallback color
        background: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.6)), url('${backgroundImages[key]}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '50vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden'
    };

    const descriptions = {
        blue: "L'économie bleue à Mahdia exploite durablement les ressources marines : pêche responsable, aquaculture durable, tourisme bleu et énergies marines renouvelables.",
        green: "L'économie verte favorise une croissance sobre en carbone : agriculture durable, énergies renouvelables, éco-construction et emplois verts.",
        circular: "L'économie circulaire minimise le gaspillage : recyclage, réemploi, éco-conception et valorisation des déchets en ressources."
    };

    // Check if background image is used
    const hasBackgroundImage = true;

    return (
        <>
            {/* Hero */}
            <section className="hero" style={heroStyle}>
                <div className="container text-center" style={{ padding: '6rem 0', position: 'relative', zIndex: 1 }}>
                    <span style={{ fontSize: '4rem' }}>{cat?.icon}</span>
                    <h1 style={{
                        color: '#fff',
                        marginTop: '1.5rem',
                        textShadow: '0 2px 4px rgba(0,0,0,0.3)'
                    }}>
                        {cat?.label}
                    </h1>
                    <p style={{
                        color: 'rgba(255,255,255,0.95)',
                        maxWidth: '600px',
                        margin: '1.5rem auto 0',
                        fontWeight: 500,
                        textShadow: '0 1px 3px rgba(0,0,0,0.3)'
                    }}>
                        {cat?.description}
                    </p>
                </div>
            </section>

            {/* Why section */}
            <section className="section">
                <div className="container">
                    <div className="grid grid--2" style={{ gap: '4rem', alignItems: 'center' }}>
                        <div>
                            <h2>Pourquoi {cat?.label} à Mahdia ?</h2>
                            <p style={{ marginBottom: '1.5rem' }}>{descriptions[key]}</p>
                            <p>
                                Mahdia dispose d'atouts uniques pour développer cette économie. Découvrez les opportunités
                                et les initiatives locales qui transforment notre région.
                            </p>
                            <Link to="/contact" className="btn btn--primary" style={{ marginTop: '1.5rem' }}>
                                Nous rejoindre
                            </Link>
                        </div>
                        <div style={{
                            background: `linear-gradient(135deg, ${colors[key].primary}20, ${colors[key].primary}10)`,
                            padding: '3rem',
                            borderRadius: '12px',
                            border: `2px solid ${colors[key].primary}30`
                        }}>
                            <h3>Chiffres clés</h3>
                            <div style={{ marginTop: '1.5rem' }}>
                                <p style={{ fontSize: '2rem', fontWeight: 700, color: colors[key].primary }}>
                                    {key === 'blue' ? '50+' : key === 'green' ? '35+' : '25+'}
                                </p>
                                <p>Entrepreneurs accompagnés</p>
                            </div>
                            <div style={{ marginTop: '1rem' }}>
                                <p style={{ fontSize: '2rem', fontWeight: 700, color: colors[key].primary }}>
                                    {key === 'blue' ? '15' : key === 'green' ? '12' : '8'}
                                </p>
                                <p>Ateliers organisés</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Articles */}
            <section className="section section--alt">
                <div className="container">
                    <div className="section__header">
                        <h2 className="section__title">Articles sur {cat?.label}</h2>
                    </div>
                    {catPosts.length > 0 ? (
                        <div className="grid grid--4">
                            {catPosts.map(p => (
                                <PostCard key={p.id} post={p} />
                            ))}
                        </div>
                    ) : (
                        <p className="text-center">Aucun article disponible pour le moment.</p>
                    )}
                    <div className="text-center" style={{ marginTop: '2rem' }}>
                        <Link to="/blog" className="btn btn--outline">Voir tous les articles</Link>
                    </div>
                </div>
            </section>

            {/* Resources */}
            <section className="section">
                <div className="container">
                    <div className="section__header">
                        <h2 className="section__title">Ressources</h2>
                    </div>
                    {catResources.length > 0 ? (
                        <div className="grid grid--4">
                            {catResources.map(r => (
                                <ResourceCard key={r.id} resource={r} />
                            ))}
                        </div>
                    ) : (
                        <p className="text-center">Aucune ressource disponible pour le moment.</p>
                    )}
                    <div className="text-center" style={{ marginTop: '2rem' }}>
                        <Link to="/ressources" className="btn btn--outline">Toutes les ressources</Link>
                    </div>
                </div>
            </section>
        </>
    );
}
