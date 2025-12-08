import { ArrowRight, Calendar, FileText, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';
import '../styles/Home.css';

const Home = () => {
    const latestArticles = [
        { id: 1, title: 'Getting Started with React', date: 'Oct 24, 2023', excerpt: 'Learn the basics of React and how to build your first component.' },
        { id: 2, title: 'The Future of Web Development', date: 'Oct 22, 2023', excerpt: 'Trends and technologies shaping the future of the web.' },
        { id: 3, title: 'CSS Grid vs Flexbox', date: 'Oct 20, 2023', excerpt: 'When to use Grid and when to use Flexbox for your layouts.' },
    ];

    const upcomingEvents = [
        { id: 1, title: 'Web Dev Summit 2023', date: 'Nov 15, 2023', location: 'Online' },
        { id: 2, title: 'React Conf', date: 'Dec 05, 2023', location: 'San Francisco' },
    ];

    const latestResources = [
        { id: 1, title: 'React Cheatsheet', type: 'PDF' },
        { id: 2, title: 'Web Design Templates', type: 'ZIP' },
    ];

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="container hero-container">
                    <div className="hero-content">
                        <h1 className="hero-title">
                            Empower Your Knowledge with <span className="text-primary">ContentPlatform</span>
                        </h1>
                        <p className="hero-description">
                            Discover articles, join events, and access valuable resources to grow your skills and connect with the community.
                        </p>
                        <div className="hero-actions">
                            <Link to="/register">
                                <Button size="lg">Get Started</Button>
                            </Link>
                            <Link to="/articles">
                                <Button variant="outline" size="lg">Browse Articles</Button>
                            </Link>
                        </div>
                    </div>
                    <div className="hero-image">
                        <div className="hero-image-placeholder">
                            <FileText size={64} className="text-primary" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Latest Articles */}
            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Latest Articles</h2>
                        <Link to="/articles" className="section-link">
                            View all <ArrowRight size={16} />
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
                        {latestArticles.map((article) => (
                            <Card key={article.id} className="article-card">
                                <div className="card-header">
                                    <h3 className="card-title">{article.title}</h3>
                                    <span className="text-sm text-muted">{article.date}</span>
                                </div>
                                <div className="card-body">
                                    <p>{article.excerpt}</p>
                                </div>
                                <div className="card-footer">
                                    <Link to={`/articles/${article.id}`}>
                                        <Button variant="ghost" size="sm">Read More <ArrowRight size={14} /></Button>
                                    </Link>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Upcoming Events & Resources */}
            <section className="section bg-muted">
                <div className="container">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-xl">
                        {/* Events */}
                        <div>
                            <div className="section-header">
                                <h2 className="section-title">Upcoming Events</h2>
                                <Link to="/events" className="section-link">
                                    View all <ArrowRight size={16} />
                                </Link>
                            </div>
                            <div className="flex flex-col gap-md">
                                {upcomingEvents.map((event) => (
                                    <Card key={event.id} className="event-card">
                                        <div className="flex items-center gap-md">
                                            <div className="event-date-box">
                                                <Calendar size={24} />
                                            </div>
                                            <div>
                                                <h3 className="font-bold">{event.title}</h3>
                                                <p className="text-sm text-muted">{event.date} • {event.location}</p>
                                            </div>
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        </div>

                        {/* Resources */}
                        <div>
                            <div className="section-header">
                                <h2 className="section-title">Latest Resources</h2>
                                <Link to="/resources" className="section-link">
                                    View all <ArrowRight size={16} />
                                </Link>
                            </div>
                            <div className="flex flex-col gap-md">
                                {latestResources.map((resource) => (
                                    <Card key={resource.id} className="resource-card">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-md">
                                                <div className="resource-icon-box">
                                                    <Download size={24} />
                                                </div>
                                                <div>
                                                    <h3 className="font-bold">{resource.title}</h3>
                                                    <p className="text-sm text-muted">{resource.type}</p>
                                                </div>
                                            </div>
                                            <Button variant="outline" size="sm">Download</Button>
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
