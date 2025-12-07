import { useState } from 'react';
import { Link } from 'react-router-dom';
import { posts, categories } from '../data/mockData';
import { PostCard } from '../components/UI';

export default function Blog() {
    const [categoryFilter, setCategoryFilter] = useState('');
    const [levelFilter, setLevelFilter] = useState('');
    const [searchQuery, setSearchQuery] = useState('');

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
                <h1>Blog</h1>
                <p className="section__subtitle" style={{ marginBottom: '2rem', textAlign: 'left' }}>
                    Articles et actualités sur l'économie durable
                </p>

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
