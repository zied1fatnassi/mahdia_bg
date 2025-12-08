import { Link } from 'react-router-dom';
import { categories, users } from '../data/mockData';
import { 
    CalendarIcon, 
    ClockIcon, 
    LocationIcon, 
    BookOpenIcon,
    FileTextIcon,
    VideoIcon,
    LinkIcon,
    FolderIcon,
    DownloadIcon,
    getResourceTypeIcon
} from './Icons';

// Monitor/Online icon
const MonitorIcon = ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
        <line x1="8" y1="21" x2="16" y2="21"/>
        <line x1="12" y1="17" x2="12" y2="21"/>
    </svg>
);

export function PostCard({ post }) {
    const author = users.find(u => u.id === post.authorId);
    const cat = categories.find(c => c.key === post.category);

    return (
        <Link to={`/article/${post.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
            <article className="card" style={{ cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s' }} 
                onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.1)';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '';
                }}>
                <img src={post.featuredImage} alt="" className="card__image" loading="lazy" />
                <div className="card__content">
                    <span className={`badge badge--${post.category}`}>{cat?.label || post.category}</span>
                    <h3 className="card__title">
                        {post.title}
                    </h3>
                    <p className="card__excerpt">{post.excerpt.slice(0, 100)}...</p>
                    <div className="card__meta">
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                            <BookOpenIcon size={14} /> {post.readTimeMinutes} min
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                            <CalendarIcon size={14} /> {new Date(post.createdAt).toLocaleDateString('fr-FR')}
                        </span>
                    </div>
                </div>
            </article>
        </Link>
    );
}

export function EventCard({ event }) {
    const d = event.eventData;
    const startDate = new Date(d.startDate);
    const isPastEvent = startDate < new Date();

    return (
        <article className="card">
            <img src={event.featuredImage} alt="" className="card__image" loading="lazy" />
            <div className="card__content">
                <span className={`badge badge--${event.category}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                    {d.isOnline ? <><MonitorIcon size={14} /> En ligne</> : <><LocationIcon size={14} /> {d.location.split(',')[0]}</>}
                </span>
                <h3 className="card__title">
                    <Link to={`/evenement/${event.slug}`}>{event.title}</Link>
                </h3>
                <p className="card__excerpt">{event.excerpt}</p>
                <div className="card__meta">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                        <CalendarIcon size={14} /> {startDate.toLocaleDateString('fr-FR')}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                        <ClockIcon size={14} /> {startDate.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                </div>
                {isPastEvent ? (
                    <Link to={`/evenement/${event.slug}`} className="btn btn--outline btn--sm btn--block" style={{ marginTop: '1rem' }}>
                        Voir détails
                    </Link>
                ) : (
                    <Link to={`/evenement/${event.slug}`} className="btn btn--primary btn--sm btn--block" style={{ marginTop: '1rem' }}>
                        S'inscrire
                    </Link>
                )}
            </div>
        </article>
    );
}

export function ResourceCard({ resource, onDownload }) {
    return (
        <div className="card">
            <div className="card__content">
                <span className="resource-icon" style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.5rem', color: 'var(--color-primary)' }}>
                    {getResourceTypeIcon(resource.type, 40)}
                </span>
                <h3 className="card__title" style={{ marginTop: '0.5rem' }}>{resource.title}</h3>
                <p className="card__excerpt">{resource.description}</p>
                <div className="card__meta">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                        <DownloadIcon size={14} /> {resource.downloadsCount}
                    </span>
                </div>
                <button
                    className="btn btn--outline btn--sm btn--block"
                    style={{ marginTop: '1rem' }}
                    onClick={() => onDownload && onDownload(resource.id)}
                >
                    {resource.type === 'link' ? 'Ouvrir' : 'Télécharger'}
                </button>
            </div>
        </div>
    );
}

export function Toast({ message, type = 'success', show, onClose }) {
    return (
        <div className={`toast toast--${type} ${show ? 'toast--show' : ''}`} role="alert" aria-live="polite">
            {message}
        </div>
    );
}

export function Modal({ isOpen, onClose, title, children }) {
    if (!isOpen) return null;

    return (
        <div className={`modal ${isOpen ? 'modal--open' : ''}`} onClick={onClose}>
            <div className="modal__content" onClick={e => e.stopPropagation()}>
                <div className="modal__header">
                    <h3 className="modal__title">{title}</h3>
                    <button className="modal__close" onClick={onClose} aria-label="Fermer">&times;</button>
                </div>
                <div className="modal__body">
                    {children}
                </div>
            </div>
        </div>
    );
}

export function Badge({ type, children }) {
    return <span className={`badge badge--${type}`}>{children}</span>;
}

export function Stepper({ steps, currentStep }) {
    return (
        <div className="stepper">
            {steps.map((step, i) => (
                <div
                    key={i}
                    className={`stepper__step ${i === currentStep ? 'stepper__step--active' : ''} ${i < currentStep ? 'stepper__step--completed' : ''}`}
                >
                    <span className="stepper__indicator">{i + 1}</span>
                    <span className="stepper__label">{step}</span>
                </div>
            ))}
        </div>
    );
}

export function ProgressBar({ percent }) {
    return (
        <div className="progress">
            <div className="progress__bar" style={{ width: `${percent}%` }} />
        </div>
    );
}
