import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { posts, users, categories } from '../data/mockData';
import { PostCard, Badge, Toast } from '../components/UI';
import { CalendarIcon, ClockIcon } from '../components/Icons';
import { postsService } from '../services';

export default function Article() {
    const { slug } = useParams();
    const [comments, setComments] = useState([]);
    const [toast, setToast] = useState({ show: false, message: '' });
    const [commentText, setCommentText] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const post = posts.find(p => p.slug === slug) || posts[0];
    const author = users.find(u => u.id === post.authorId);
    const cat = categories.find(c => c.key === post.category);
    const related = posts.filter(p => p.category === post.category && p.id !== post.id).slice(0, 3);

    // Get logged in user
    const getUser = () => {
        try {
            const userData = localStorage.getItem('mbg_user');
            return userData ? JSON.parse(userData) : null;
        } catch {
            return null;
        }
    };
    const currentUser = getUser();

    // Fetch comments on load
    useEffect(() => {
        const fetchComments = async () => {
            try {
                // For now use mock post ID, in real app use real post._id
                const response = await postsService.getComments(post.id);
                if (response?.data?.data) {
                    setComments(response.data.data);
                } else if (response?.data) {
                    setComments(Array.isArray(response.data) ? response.data : []);
                }
            } catch (err) {
                console.log('Using mock comments:', err.message);
                // Fallback to mock comments
                setComments([
                    { _id: 1, author: { username: 'Ali Karoui' }, content: 'Excellent article !', createdAt: '2024-11-16' },
                    { _id: 2, author: { username: 'Sana Mejri' }, content: 'Très instructif, merci !', createdAt: '2024-11-17' }
                ]);
            }
        };
        fetchComments();
    }, [post.id]);

    const handleCommentSubmit = async (e) => {
        e.preventDefault();
        if (!commentText.trim()) return;

        if (!currentUser) {
            setToast({ show: true, message: 'Connectez-vous pour commenter' });
            setTimeout(() => setToast({ show: false, message: '' }), 3000);
            return;
        }

        setSubmitting(true);
        try {
            const response = await postsService.addComment(post.id, { content: commentText });
            if (response?.data?.success) {
                // Add new comment to list
                const newComment = {
                    _id: Date.now(),
                    author: { username: currentUser.username || currentUser.email },
                    content: commentText,
                    createdAt: new Date().toISOString()
                };
                setComments([...comments, newComment]);
                setCommentText('');
                setToast({ show: true, message: 'Commentaire publié !' });
            }
        } catch (err) {
            console.error('Error posting comment:', err);
            // Add locally anyway for demo
            const newComment = {
                _id: Date.now(),
                author: { username: currentUser?.username || 'Vous' },
                content: commentText,
                createdAt: new Date().toISOString()
            };
            setComments([...comments, newComment]);
            setCommentText('');
            setToast({ show: true, message: 'Commentaire publié !' });
        } finally {
            setSubmitting(false);
            setTimeout(() => setToast({ show: false, message: '' }), 3000);
        }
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

            {/* Comments - Facebook/Instagram Style */}
            <section className="section section--alt">
                <div className="container container--narrow">
                    <h2 style={{ marginBottom: '1rem' }}>Commentaires ({comments.length})</h2>

                    {/* Scrollable Comments Container */}
                    <div style={{
                        maxHeight: '400px',
                        overflowY: 'auto',
                        background: 'var(--bg-elevated)',
                        borderRadius: '12px',
                        padding: '1rem',
                        border: '1px solid var(--glass-border)'
                    }}>
                        {comments.length === 0 ? (
                            <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '2rem' }}>
                                Soyez le premier à commenter !
                            </p>
                        ) : (
                            comments.map(c => {
                                const name = c.author?.username || c.name || 'Utilisateur';
                                return (
                                    <div key={c._id || c.id} style={{
                                        display: 'flex',
                                        gap: '0.75rem',
                                        padding: '0.75rem 0',
                                        borderBottom: '1px solid var(--glass-border)'
                                    }}>
                                        <div style={{
                                            width: '36px',
                                            height: '36px',
                                            borderRadius: '50%',
                                            background: 'linear-gradient(135deg, var(--primary-color), var(--accent-color))',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: '#fff',
                                            fontWeight: '600',
                                            fontSize: '0.875rem',
                                            flexShrink: 0
                                        }}>
                                            {name.charAt(0).toUpperCase()}
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                <strong style={{ color: 'var(--text-primary)', fontSize: '0.875rem' }}>{name}</strong>
                                                <span style={{ color: 'var(--text-secondary)', fontSize: '0.75rem' }}>{new Date(c.createdAt).toLocaleDateString('fr-FR')}</span>
                                            </div>
                                            <p style={{ margin: '0.25rem 0 0', color: 'var(--text-primary)', fontSize: '0.9rem', lineHeight: '1.4' }}>{c.content}</p>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>

                    {/* Comment Input - Like FB/Instagram */}
                    <form onSubmit={handleCommentSubmit} style={{
                        marginTop: '1rem',
                        background: 'var(--bg-elevated)',
                        padding: '1rem',
                        borderRadius: '12px',
                        border: '1px solid var(--glass-border)'
                    }}>
                        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                            <div style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                background: 'linear-gradient(135deg, var(--primary-color), var(--accent-color))',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#fff',
                                fontWeight: '600',
                                flexShrink: 0
                            }}>
                                👤
                            </div>
                            <input
                                type="text"
                                value={commentText}
                                onChange={(e) => setCommentText(e.target.value)}
                                placeholder={currentUser ? "Écrire un commentaire..." : "Connectez-vous pour commenter"}
                                disabled={!currentUser || submitting}
                                style={{
                                    flex: 1,
                                    padding: '0.75rem 1rem',
                                    borderRadius: '20px',
                                    border: '1px solid var(--glass-border)',
                                    background: 'var(--bg-surface)',
                                    color: 'var(--text-primary)',
                                    fontSize: '0.9rem',
                                    outline: 'none',
                                    opacity: currentUser ? 1 : 0.6
                                }}
                            />
                            <button
                                type="submit"
                                disabled={!currentUser || submitting || !commentText.trim()}
                                style={{
                                    background: '#3b82f6',
                                    color: '#fff',
                                    border: 'none',
                                    borderRadius: '50%',
                                    width: '44px',
                                    minWidth: '44px',
                                    height: '44px',
                                    minHeight: '44px',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexShrink: 0,
                                    opacity: (!currentUser || !commentText.trim()) ? 0.5 : 1
                                }}
                                title="Envoyer"
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="22" y1="2" x2="11" y2="13"></line>
                                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                                </svg>
                            </button>
                        </div>
                    </form>
                </div>
            </section >

            {/* Related Posts */}
            {
                related.length > 0 && (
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
                )
            }

            <Toast message={toast.message} show={toast.show} type="success" />
        </>
    );
}
