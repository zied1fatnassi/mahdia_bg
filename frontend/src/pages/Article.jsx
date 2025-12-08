import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { posts, users, categories } from '../data/mockData';
import { PostCard, Badge, Toast } from '../components/UI';
import { CalendarIcon, ClockIcon } from '../components/Icons';

export default function Article() {
    const { slug } = useParams();
    const [comments, setComments] = useState([
        { id: 1, name: 'Ali Karoui', content: 'Excellent article !', createdAt: '2024-11-16' },
        { id: 2, name: 'Sana Mejri', content: 'Très instructif, merci !', createdAt: '2024-11-17' }
    ]);
    const [toast, setToast] = useState({ show: false, message: '' });

    const post = posts.find(p => p.slug === slug) || posts[0];
    const author = users.find(u => u.id === post.authorId);
    const cat = categories.find(c => c.key === post.category);
    const related = posts.filter(p => p.category === post.category && p.id !== post.id).slice(0, 3);

    const navigate = useNavigate();

    const handleCommentSubmit = (e) => {
        e.preventDefault();
        
        // Check authentication
        const user = localStorage.getItem('mbg_user');
        if (!user) {
            navigate('/auth');
            return;
        }

        const formData = new FormData(e.target);
        const newComment = {
            id: Date.now(),
            name: formData.get('name'),
            content: formData.get('content'),
            createdAt: new Date().toISOString().split('T')[0]
        };
        setComments([...comments, newComment]);
        setToast({ show: true, message: 'Commentaire publié !' });
        e.target.reset();
        setTimeout(() => setToast({ show: false, message: '' }), 3000);
    };

    return (
        <>
            <article className="section">
                <div className="container container--narrow">
                    {/* Breadcrumb */}
                    <nav aria-label="Fil d'Ariane" style={{ marginBottom: '1.5rem' }}>
                        <Link to="/">Accueil</Link> / <Link to="/blog">Blog</Link> / <span>{post.title}</span>
                    </nav>

                    {/* Header */}
                    <header>
                        <Badge type={post.category}>{cat?.label}</Badge>
                        <Badge type={post.level} style={{ marginLeft: '0.5rem' }}>{post.level}</Badge>
                        <h1 style={{ margin: '1.5rem 0' }}>{post.title}</h1>
                        <div className="card__meta" style={{ marginBottom: '2rem' }}>
                            <img src={author?.avatar} alt="" style={{ width: '40px', height: '40px', borderRadius: '50%' }} />
                            <span>{author?.name}</span>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                                <CalendarIcon size={14} /> {new Date(post.createdAt).toLocaleDateString('fr-FR')}
                            </span>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                                <ClockIcon size={14} /> {post.readTimeMinutes} min
                            </span>
                        </div>
                    </header>

                    {/* Featured Image */}
                    <img
                        src={post.featuredImage}
                        alt=""
                        style={{ width: '100%', borderRadius: '12px', marginBottom: '2rem' }}
                    />

                    {/* Content */}
                    <div
                        className="article-content"
                        dangerouslySetInnerHTML={{ __html: post.content }}
                        style={{ fontSize: '1.125rem', lineHeight: 1.8 }}
                    />

                    {/* Tags */}
                    <div style={{ marginTop: '3rem', padding: '1.5rem', background: 'var(--bg-section)', borderRadius: '12px' }}>
                        <strong>Tags:</strong>
                        {post.tags.map(tag => (
                            <span key={tag} className="badge" style={{ marginLeft: '0.5rem' }}>{tag}</span>
                        ))}
                    </div>
                </div>
            </article>

            {/* Comments */}
            <section className="section section--alt">
                <div className="container container--narrow">
                    <h2>Commentaires ({comments.length})</h2>

                    <div id="comments-list">
                        {comments.map(c => (
                            <div key={c.id} style={{ padding: '1.5rem', background: '#fff', borderRadius: '8px', margin: '1rem 0' }}>
                                <strong>{c.name}</strong>
                                <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginLeft: '1rem' }}>
                                    {c.createdAt}
                                </span>
                                <p style={{ marginTop: '0.5rem' }}>{c.content}</p>
                            </div>
                        ))}
                    </div>

                    <form onSubmit={handleCommentSubmit} style={{ marginTop: '2rem' }}>
                        <h3>Laisser un commentaire</h3>
                        <div className="grid grid--2">
                            <div className="form-group">
                                <label className="form-label">Nom</label>
                                <input type="text" className="form-input" name="name" required />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Email</label>
                                <input type="email" className="form-input" name="email" required />
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Commentaire</label>
                            <textarea className="form-textarea" name="content" required></textarea>
                        </div>
                        <button type="submit" className="btn btn--primary">Publier</button>
                    </form>
                </div>
            </section>

            {/* Related Posts */}
            {related.length > 0 && (
                <section className="section">
                    <div className="container">
                        <h2>Articles similaires</h2>
                        <div className="grid grid--3" style={{ marginTop: '2rem' }}>
                            {related.map(p => (
                                <PostCard key={p.id} post={p} />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <Toast message={toast.message} show={toast.show} type="success" />
        </>
    );
}
