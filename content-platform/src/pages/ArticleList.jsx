import { useState, useEffect } from 'react';
import { Search, Filter } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import { Link } from 'react-router-dom';
import articleService from '../services/articleService';

const ArticleList = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchArticles = async () => {
            try {
                const data = await articleService.getAll();
                setArticles(data);
            } catch (err) {
                console.error('Failed to fetch articles:', err);
                setError('Failed to load articles. Please try again later.');
                // Fallback to mock data if API fails (for demo purposes)
                setArticles([
                    { id: 1, title: 'Getting Started with React', date: 'Oct 24, 2023', category: 'Development', excerpt: 'Learn the basics of React and how to build your first component.' },
                    { id: 2, title: 'The Future of Web Development', date: 'Oct 22, 2023', category: 'Trends', excerpt: 'Trends and technologies shaping the future of the web.' },
                    { id: 3, title: 'CSS Grid vs Flexbox', date: 'Oct 20, 2023', category: 'Design', excerpt: 'When to use Grid and when to use Flexbox for your layouts.' },
                ]);
            } finally {
                setLoading(false);
            }
        };

        fetchArticles();
    }, []);

    const filteredArticles = articles.filter(article =>
        article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return <div className="container mt-lg text-center">Loading articles...</div>;

    return (
        <div className="container mt-lg">
            <div className="flex flex-col md:flex-row justify-between items-center mb-lg gap-md">
                <div>
                    <h1 className="text-3xl font-bold text-main mb-xs">Articles</h1>
                    <p className="text-muted">Explore our latest articles and tutorials.</p>
                </div>
                <div className="flex gap-sm w-full md:w-auto">
                    <div className="relative w-full md:w-64">
                        <Input
                            placeholder="Search articles..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="mb-0"
                        />
                        <Search size={18} className="absolute right-3 top-3 text-muted" />
                    </div>
                    <Button variant="outline"><Filter size={18} /> Filter</Button>
                </div>
            </div>

            {error && <div className="text-red-500 mb-md">{error}</div>}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
                {filteredArticles.map((article) => (
                    <Card key={article.id} className="h-full flex flex-col">
                        <div className="card-header">
                            <div className="flex justify-between items-center mb-xs">
                                <span className="text-xs font-semibold text-primary bg-blue-50 px-2 py-1 rounded-full">
                                    {article.category}
                                </span>
                                <span className="text-xs text-muted">{article.date}</span>
                            </div>
                            <h3 className="card-title">{article.title}</h3>
                        </div>
                        <div className="card-body flex-grow">
                            <p>{article.excerpt}</p>
                        </div>
                        <div className="card-footer mt-auto pt-md">
                            <Link to={`/articles/${article.id}`} className="w-full">
                                <Button variant="outline" className="w-full">Read Article</Button>
                            </Link>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default ArticleList;
