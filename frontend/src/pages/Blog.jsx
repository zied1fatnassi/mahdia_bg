import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { posts, categories } from '../data/mockData';
import { PostCard } from '../components/UI';
import { PlusCircle } from 'lucide-react';

export default function Blog() {
    const [categoryFilter, setCategoryFilter] = useState('');
    const [levelFilter, setLevelFilter] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const stored = localStorage.getItem('mbg_user');
        if (stored) {
            const parsedData = JSON.parse(stored);
            // Handle structure { token, user: {...} } vs flat user object
            if (parsedData.user) {
                setUser(parsedData.user);
            } else {
                setUser(parsedData);
            }
        }
    }, []);

    const articles = posts.filter(p => p.type === 'article');

    const filteredArticles = articles.filter(article => {
        const matchesCategory = !categoryFilter || article.category === categoryFilter;
        const matchesLevel = !levelFilter || article.level === levelFilter;
        const matchesSearch = !searchQuery ||
            article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesLevel && matchesSearch;
    });

    return (
        <section className="section">
            <div className="container">
                {/* Header with Title and Create Button */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                    <div>
                        <h1>Blog</h1>
                        <p className="section__subtitle" style={{ marginBottom: 0, textAlign: 'left' }}>
                            Articles et actualités sur l'économie durable
                        </p>
                    </div>
                    <button 
                        className="btn btn--primary"
                        onClick={() => {
                            if (user) {
                                navigate('/blog/creer');
                            } else {
                                navigate('/auth');
                            }
                        }}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                    >
                        <PlusCircle size={20} />
                        Créer un article
                    </button>
                </div>

                {/* Filters */}
                <div className="table-filters" style={{ marginBottom: '2rem' }}>
                    <select
                        className="form-select"
                        style={{ width: 'auto' }}
                        value={categoryFilter}
                        onChange={(e) => setCategoryFilter(e.target.value)}
                        aria-label="Filtrer par catégorie"
                    >
                        <option value="">Toutes catégories</option>
                        {categories.map(c => (
                            <option key={c.key} value={c.key}>{c.label}</option>
                        ))}
                    </select>

                    <select
                        className="form-select"
                        style={{ width: 'auto' }}
                        value={levelFilter}
                        onChange={(e) => setLevelFilter(e.target.value)}
                        aria-label="Filtrer par niveau"
                    >
                        <option value="">Tous niveaux</option>
                        <option value="beginner">Débutant</option>
                        <option value="intermediate">Intermédiaire</option>
                        <option value="advanced">Avancé</option>
                    </select>

                    <input
                        type="search"
                        className="form-input"
                        style={{ width: '250px' }}
                        placeholder="Rechercher..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        aria-label="Rechercher"
                    />
                </div>

                {/* Results */}
                {filteredArticles.length > 0 ? (
                    <div className="grid grid--3">
                        {filteredArticles.map(post => (
                            <PostCard key={post.id} post={post} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center" style={{ padding: '4rem' }}>
                        <p>Aucun article trouvé avec ces critères.</p>
                        <button
                            className="btn btn--outline"
                            style={{ marginTop: '1rem' }}
                            onClick={() => { setCategoryFilter(''); setLevelFilter(''); setSearchQuery(''); }}
                        >
                            Réinitialiser les filtres
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}
