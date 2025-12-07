import { useState } from 'react';
import { resources, categories } from '../data/mockData';
import { ResourceCard, Toast } from '../components/UI';

export default function Resources() {
    const [typeFilter, setTypeFilter] = useState('');
    const [themeFilter, setThemeFilter] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [resourceList, setResourceList] = useState(resources);
    const [toast, setToast] = useState({ show: false, message: '' });

    const filteredResources = resourceList.filter(r => {
        const matchesType = !typeFilter || r.type === typeFilter;
        const matchesTheme = !themeFilter || r.theme === themeFilter;
        const matchesSearch = !searchQuery ||
            r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            r.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesType && matchesTheme && matchesSearch;
    });

    // Sort by downloads for "Most Downloaded" section
    const mostDownloaded = [...resourceList].sort((a, b) => b.downloadsCount - a.downloadsCount).slice(0, 4);

    const handleDownload = (id) => {
        setResourceList(prev => prev.map(r =>
            r.id === id ? { ...r, downloadsCount: r.downloadsCount + 1 } : r
        ));
        setToast({ show: true, message: 'Téléchargement démarré !' });
        setTimeout(() => setToast({ show: false, message: '' }), 3000);
    };

    return (
        <>
            <section className="section">
                <div className="container">
                    <h1>Ressources</h1>
                    <p className="section__subtitle" style={{ marginBottom: '2rem', textAlign: 'left' }}>
                        Guides, vidéos, documents et outils pour l'économie durable
                    </p>

                    {/* Filters */}
                    <div className="table-filters" style={{ marginBottom: '2rem' }}>
                        <select
                            className="form-select"
                            style={{ width: 'auto' }}
                            value={typeFilter}
                            onChange={(e) => setTypeFilter(e.target.value)}
                            aria-label="Filtrer par type"
                        >
                            <option value="">Tous types</option>
                            <option value="doc">Documents</option>
                            <option value="video">Vidéos</option>
                            <option value="link">Liens</option>
                            <option value="image">Images</option>
                            <option value="file">Fichiers</option>
                        </select>

                        <select
                            className="form-select"
                            style={{ width: 'auto' }}
                            value={themeFilter}
                            onChange={(e) => setThemeFilter(e.target.value)}
                            aria-label="Filtrer par thème"
                        >
                            <option value="">Tous thèmes</option>
                            {categories.map(c => (
                                <option key={c.key} value={c.key}>{c.label}</option>
                            ))}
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
                    {filteredResources.length > 0 ? (
                        <div className="grid grid--4">
                            {filteredResources.map(resource => (
                                <ResourceCard
                                    key={resource.id}
                                    resource={resource}
                                    onDownload={handleDownload}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center" style={{ padding: '4rem' }}>
                            <p>Aucune ressource trouvée.</p>
                            <button
                                className="btn btn--outline"
                                style={{ marginTop: '1rem' }}
                                onClick={() => { setTypeFilter(''); setThemeFilter(''); setSearchQuery(''); }}
                            >
                                Réinitialiser les filtres
                            </button>
                        </div>
                    )}
                </div>
            </section>

            {/* Most Downloaded */}
            <section className="section section--alt">
                <div className="container">
                    <div className="section__header">
                        <h2 className="section__title">Les plus téléchargées</h2>
                    </div>
                    <div className="grid grid--4">
                        {mostDownloaded.map(resource => (
                            <ResourceCard
                                key={resource.id}
                                resource={resource}
                                onDownload={handleDownload}
                            />
                        ))}
                    </div>
                </div>
            </section>

            <Toast message={toast.message} show={toast.show} type="success" />
        </>
    );
}
