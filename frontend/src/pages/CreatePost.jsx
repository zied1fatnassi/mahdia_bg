import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, X, ArrowLeft } from 'lucide-react';
import { categories } from '../data/mockData';
import { authService } from '../services';
import { Toast } from '../components/UI';

export default function CreatePost() {
    const [title, setTitle] = useState('');
    const [excerpt, setExcerpt] = useState('');
    const [content, setContent] = useState('');
    const [category, setCategory] = useState('');
    const [level, setLevel] = useState('beginner');
    const [coverImage, setCoverImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
    const navigate = useNavigate();

    // Check auth on mount
    useEffect(() => {
        if (!authService.isAuthenticated()) {
            setToast({ show: true, message: 'Veuillez vous connecter pour rédiger un article', type: 'info' });
            setTimeout(() => {
                navigate('/auth');
            }, 1500);
        }
    }, [navigate]);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                setToast({ show: true, message: 'L\'image est trop volumineuse (max 5Mo)', type: 'error' });
                return;
            }
            setCoverImage(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const removeImage = () => {
        setCoverImage(null);
        setImagePreview(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!title || !excerpt || !content || !category) {
            setToast({ show: true, message: 'Veuillez remplir tous les champs obligatoires', type: 'error' });
            return;
        }

        setIsSubmitting(true);

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // In a real app, you would send FormData to your backend
            console.log({
                title,
                excerpt,
                content,
                category,
                level,
                coverImage
            });

            setToast({ show: true, message: 'Article créé avec succès !', type: 'success' });
            setTimeout(() => {
                navigate('/blog');
            }, 1500);
        } catch (error) {
            setToast({ show: true, message: 'Une erreur est survenue lors de la création', type: 'error' });
            setIsSubmitting(false);
        }
    };

    return (
        <section className="section section--alt">
            <div className="container" style={{ maxWidth: '800px' }}>
                <button 
                    onClick={() => navigate('/blog')}
                    style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '0.5rem', 
                        border: 'none', 
                        background: 'none', 
                        color: 'var(--text-secondary)',
                        cursor: 'pointer',
                        marginBottom: '1.5rem',
                        fontSize: '0.9rem'
                    }}
                >
                    <ArrowLeft size={16} />
                    Retour au blog
                </button>

                <div className="content-card">
                    <div className="card-header">
                        <h1 className="card-title">Créer un nouvel article</h1>
                        <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                            Partagez vos connaissances avec la communauté
                        </p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        {/* Title */}
                        <div className="form-group">
                            <label className="form-label">Titre de l'article *</label>
                            <input
                                type="text"
                                className="form-input"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="Un titre accrocheur..."
                                required
                            />
                        </div>

                        {/* Cover Image */}
                        <div className="form-group">
                            <label className="form-label">Image de couverture</label>
                            <div 
                                style={{
                                    border: '2px dashed var(--border-color)',
                                    borderRadius: 'var(--radius-md)',
                                    padding: '2rem',
                                    textAlign: 'center',
                                    background: 'var(--bg-base)',
                                    cursor: 'pointer',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    minHeight: '200px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexDirection: 'column'
                                }}
                                onClick={() => !imagePreview && document.getElementById('cover-upload').click()}
                            >
                                {imagePreview ? (
                                    <>
                                        <img 
                                            src={imagePreview} 
                                            alt="Preview" 
                                            style={{ 
                                                position: 'absolute', 
                                                top: 0, 
                                                left: 0, 
                                                width: '100%', 
                                                height: '100%', 
                                                objectFit: 'cover' 
                                            }} 
                                        />
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                removeImage();
                                            }}
                                            style={{
                                                position: 'absolute',
                                                top: '1rem',
                                                right: '1rem',
                                                background: 'rgba(0,0,0,0.5)',
                                                color: 'white',
                                                border: 'none',
                                                borderRadius: '50%',
                                                width: '32px',
                                                height: '32px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                cursor: 'pointer'
                                            }}
                                        >
                                            <X size={16} />
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <Upload size={32} style={{ color: 'var(--text-muted)', marginBottom: '1rem' }} />
                                        <p style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                                            Cliquez ou glissez une image ici
                                        </p>
                                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                            PNG, JPG (max 5Mo)
                                        </p>
                                    </>
                                )}
                                <input
                                    id="cover-upload"
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    style={{ display: 'none' }}
                                />
                            </div>
                        </div>

                        {/* Excerpt */}
                        <div className="form-group">
                            <label className="form-label">Court résumé *</label>
                            <textarea
                                className="form-textarea"
                                value={excerpt}
                                onChange={(e) => setExcerpt(e.target.value)}
                                rows="3"
                                placeholder="Une brève description qui apparaîtra dans la liste..."
                                required
                            ></textarea>
                            <div style={{ textAlign: 'right', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                                {excerpt.length}/200 caractères
                            </div>
                        </div>

                        {/* Metadata Row */}
                        <div className="grid grid--2" style={{ gap: '1.5rem' }}>
                            <div className="form-group">
                                <label className="form-label">Catégorie *</label>
                                <select
                                    className="form-select"
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    required
                                >
                                    <option value="">Sélectionner une catégorie</option>
                                    {categories.map(c => (
                                        <option key={c.key} value={c.key}>{c.label}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Niveau</label>
                                <select
                                    className="form-select"
                                    value={level}
                                    onChange={(e) => setLevel(e.target.value)}
                                >
                                    <option value="beginner">Débutant</option>
                                    <option value="intermediate">Intermédiaire</option>
                                    <option value="advanced">Avancé</option>
                                </select>
                            </div>
                        </div>

                        {/* Main Content */}
                        <div className="form-group">
                            <label className="form-label">Contenu de l'article *</label>
                            <textarea
                                className="form-textarea"
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                rows="15"
                                placeholder="Rédigez votre article ici..."
                                required
                            ></textarea>
                        </div>

                        {/* Actions */}
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem' }}>
                            <button
                                type="button"
                                className="btn btn--outline"
                                onClick={() => navigate('/blog')}
                            >
                                Annuler
                            </button>
                            <button
                                type="submit"
                                className="btn btn--primary"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? 'Publication...' : 'Publier l\'article'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <Toast message={toast.message} show={toast.show} type={toast.type} />
        </section>
    );
}
