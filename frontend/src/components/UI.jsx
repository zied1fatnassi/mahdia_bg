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
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
);

import { useState, useRef } from 'react';

// Custom LinkedIn-style reaction icons
const LinkedInLike = ({ size = 24 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="12" fill="#378FE9" />
        <path d="M8 11.5C8 11.5 8.5 7 12 7C14 7 15 8.5 15 10C15 11.5 14 12 14 12H16.5C17.328 12 18 12.672 18 13.5C18 14 17.5 14.5 17.5 14.5C17.828 14.672 18 15 18 15.5C18 16 17.5 16.5 17.5 16.5C17.828 16.672 18 17 18 17.5C18 18.328 17.328 19 16.5 19H11C9.5 19 8 18 8 16V11.5Z" fill="white" />
        <path d="M6 12H7.5V19H6C5.448 19 5 18.552 5 18V13C5 12.448 5.448 12 6 12Z" fill="white" />
    </svg>
);

const LinkedInCelebrate = ({ size = 24 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="12" fill="#44B553" />
        <path d="M7 9L9.5 11.5M17 9L14.5 11.5M8 6L9 8M16 6L15 8M12 5V7" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M8 13C8 13 9 17 12 17C15 17 16 13 16 13" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M8 13L6 15M16 13L18 15" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="9.5" cy="11" r="1" fill="white" />
        <circle cx="14.5" cy="11" r="1" fill="white" />
    </svg>
);

const LinkedInSupport = ({ size = 24 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="12" fill="#7A61D1" />
        <path d="M12 17C12 17 6 13.5 6 10C6 8 7.5 6.5 9.5 6.5C10.5 6.5 11.5 7 12 8C12.5 7 13.5 6.5 14.5 6.5C16.5 6.5 18 8 18 10C18 13.5 12 17 12 17Z" fill="white" />
        <path d="M6 14C5 15 5 16 6 17C7 18 9 18 10 17" stroke="white" strokeWidth="1" strokeLinecap="round" />
        <path d="M18 14C19 15 19 16 18 17C17 18 15 18 14 17" stroke="white" strokeWidth="1" strokeLinecap="round" />
    </svg>
);

const LinkedInLove = ({ size = 24 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="12" fill="#DF704D" />
        <path d="M12 18C12 18 5 13 5 9C5 6.5 7 5 9 5C10.5 5 11.5 6 12 7C12.5 6 13.5 5 15 5C17 5 19 6.5 19 9C19 13 12 18 12 18Z" fill="white" />
    </svg>
);

const LinkedInInsightful = ({ size = 24 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="12" fill="#F5A623" />
        <path d="M12 5C9 5 7 7 7 10C7 12 8 13 9 14V16C9 16.5 9.5 17 10 17H14C14.5 17 15 16.5 15 16V14C16 13 17 12 17 10C17 7 15 5 12 5Z" fill="white" />
        <path d="M10 18H14V19C14 19.5 13.5 20 13 20H11C10.5 20 10 19.5 10 19V18Z" fill="white" />
        <circle cx="10" cy="10" r="0.8" fill="#F5A623" />
        <circle cx="14" cy="10" r="0.8" fill="#F5A623" />
        <path d="M10.5 12C10.5 12 11 13 12 13C13 13 13.5 12 13.5 12" stroke="#F5A623" strokeWidth="0.8" strokeLinecap="round" />
    </svg>
);

export function PostCard({ post }) {
    const author = users.find(u => u.id === post.authorId);
    const cat = categories.find(c => c.key === post.category);

    const [reactions, setReactions] = useState(post.reactions || {
        like: 0, celebrate: 0, support: 0, love: 0, insightful: 0
    });
    const [userReaction, setUserReaction] = useState(null);
    const [showReactions, setShowReactions] = useState(false);
    
    // Long press for mobile
    const longPressTimer = useRef(null);
    const isLongPress = useRef(false);

    const handleTouchStart = (e) => {
        isLongPress.current = false;
        longPressTimer.current = setTimeout(() => {
            isLongPress.current = true;
            setShowReactions(true);
            // Vibrate on mobile if supported
            if (navigator.vibrate) navigator.vibrate(50);
        }, 500); // 500ms long press
    };

    const handleTouchEnd = (e) => {
        if (longPressTimer.current) {
            clearTimeout(longPressTimer.current);
        }
        // Don't close immediately to allow selecting a reaction
        if (!isLongPress.current) {
            // Short tap - toggle like
            e.preventDefault();
            if (!userReaction) handleReaction(e, 'like');
            else handleReaction(e, userReaction);
        }
    };

    const handleTouchMove = () => {
        // Cancel long press if user moves finger
        if (longPressTimer.current) {
            clearTimeout(longPressTimer.current);
        }
    };

    const reactionIcons = {
        like: { icon: LinkedInLike, color: '#378FE9', fill: '#378FE9', label: 'Like' },
        celebrate: { icon: LinkedInCelebrate, color: '#44B553', fill: '#44B553', label: 'Celebrate' },
        support: { icon: LinkedInSupport, color: '#7A61D1', fill: '#7A61D1', label: 'Support' },
        love: { icon: LinkedInLove, color: '#DF704D', fill: '#DF704D', label: 'Love' },
        insightful: { icon: LinkedInInsightful, color: '#F5A623', fill: '#F5A623', label: 'Insightful' }
    };

    const handleReaction = async (e, type) => {
        e.preventDefault(); // Prevent link navigation

        // Optimistic update
        const isRemoving = userReaction === type;
        const newReaction = isRemoving ? null : type;

        setUserReaction(newReaction);
        setReactions(prev => {
            const next = { ...prev };
            if (userReaction) next[userReaction] = Math.max(0, next[userReaction] - 1);
            if (!isRemoving) next[type] = (next[type] || 0) + 1;
            return next;
        });

        setShowReactions(false);

        // Call API if user is logged in (check token)
        const stored = localStorage.getItem('mbg_user');
        if (stored) {
            const { token } = JSON.parse(stored);
            try {
                // Determine API endpoint - handle mock data vs real usage
                // For now, we just simulate the UI update as requested
                // fetch(`/api/posts/${post.id}/react`, {
                //     method: 'POST',
                //     headers: {
                //         'Content-Type': 'application/json',
                //         'Authorization': `Bearer ${token}`
                //     },
                //     body: JSON.stringify({ type })
                // });
            } catch (error) {
                console.error('Reaction failed:', error);
                // Revert state if needed
            }
        }
    };

    const totalReactions = Object.values(reactions).reduce((a, b) => a + b, 0);

    return (
        <Link to={`/article/${post.slug}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block', height: '100%' }}>
            <article className="card" style={{ cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s', height: '100%', display: 'flex', flexDirection: 'column' }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.1)';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '';
                }}>
                <img src={post.featuredImage} alt="" className="card__image" loading="lazy" />
                <div className="card__content" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <span className={`badge badge--${post.category}`}>{cat?.label || post.category}</span>
                    <h3 className="card__title">
                        {post.title}
                    </h3>
                    <p className="card__excerpt">{post.excerpt.slice(0, 100)}...</p>
                    <div className="card__meta" style={{ marginTop: 'auto' }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                            <BookOpenIcon size={14} /> {post.readTimeMinutes} min
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                            <CalendarIcon size={14} /> {new Date(post.createdAt).toLocaleDateString('fr-FR')}
                        </span>
                    </div>

                    {/* Reactions Section */}
                    <div
                        className="card__reactions"
                        style={{ marginTop: '1rem', paddingTop: '0.5rem', borderTop: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', position: 'relative' }}
                    >
                        <div
                            style={{ position: 'relative' }}
                            onMouseEnter={() => setShowReactions(true)}
                            onMouseLeave={() => setShowReactions(false)}
                        >
                            {/* Reaction Picker - positioned absolutely above */}
                            {showReactions && (
                                <>
                                    {/* Mobile backdrop to close picker */}
                                    <div 
                                        onClick={(e) => { e.preventDefault(); e.stopPropagation(); setShowReactions(false); }}
                                        onTouchEnd={(e) => { e.preventDefault(); e.stopPropagation(); setShowReactions(false); }}
                                        style={{
                                            position: 'fixed',
                                            top: 0,
                                            left: 0,
                                            right: 0,
                                            bottom: 0,
                                            zIndex: 19,
                                            background: 'transparent'
                                        }}
                                    />
                                    <div 
                                        style={{
                                            position: 'absolute',
                                            bottom: '100%',
                                            right: '-10px',
                                            paddingBottom: '10px', // Invisible bridge to button
                                    zIndex: 20
                                }}>
                                    <div style={{
                                        background: 'white',
                                        boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                                        borderRadius: '50px',
                                        padding: '8px 12px',
                                        display: 'flex',
                                        gap: '12px',
                                        border: '1px solid rgba(0,0,0,0.05)',
                                        animation: 'fadeIn 0.2s ease-out'
                                    }}>
                                        {Object.entries(reactionIcons).map(([type, { icon: Icon, color, label }]) => (
                                            <div key={type} style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }} className="reaction-item">
                                                <button
                                                    onClick={(e) => handleReaction(e, type)}
                                                    style={{
                                                        background: 'none',
                                                        border: 'none',
                                                        cursor: 'pointer',
                                                        padding: '4px',
                                                        display: 'flex',
                                                        transition: 'transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                                                    }}
                                                    className="reaction-icon-btn"
                                                >
                                                    <Icon size={28} />
                                                </button>
                                                <span className="reaction-label">{label}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <style>{`
                                        @keyframes fadeIn {
                                            from { opacity: 0; transform: translateY(10px) scale(0.95); }
                                            to { opacity: 1; transform: translateY(0) scale(1); }
                                        }
                                        .reaction-icon-btn:hover {
                                            transform: scale(1.3) !important;
                                        }
                                        .reaction-item:hover .reaction-label {
                                            opacity: 1;
                                            transform: translateY(0);
                                        }
                                        .reaction-label {
                                            position: absolute;
                                            top: -25px;
                                            background: rgba(0,0,0,0.75);
                                            color: white;
                                            padding: 2px 8px;
                                            border-radius: 10px;
                                            font-size: 10px;
                                            white-space: nowrap;
                                            opacity: 0;
                                            transform: translateY(5px);
                                            transition: all 0.2s ease;
                                            pointer-events: none;
                                        }
                                    `}</style>
                                </div>
                                </>
                            )}

                            {/* Action Button with Count */}
                            <button
                                className="reaction-btn"
                                onClick={(e) => {
                                    e.preventDefault();
                                    // On desktop, toggle reaction
                                    if (!('ontouchstart' in window)) {
                                        if (!userReaction) handleReaction(e, 'like');
                                        else handleReaction(e, userReaction);
                                    }
                                }}
                                onTouchStart={handleTouchStart}
                                onTouchEnd={handleTouchEnd}
                                onTouchMove={handleTouchMove}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                    cursor: 'pointer',
                                    color: userReaction ? reactionIcons[userReaction].color : 'var(--text-secondary)',
                                    fontWeight: '600',
                                    padding: '6px 12px',
                                    borderRadius: '4px',
                                    transition: 'background 0.1s',
                                    WebkitTouchCallout: 'none',
                                    WebkitUserSelect: 'none',
                                    userSelect: 'none'
                                }}
                                onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.05)'}
                                onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                            >
                                {userReaction ? (
                                    <>
                                        {(() => {
                                            const Icon = reactionIcons[userReaction].icon;
                                            return <Icon size={20} />;
                                        })()}
                                        <span>{reactionIcons[userReaction].label}</span>
                                    </>
                                ) : (
                                    <>
                                        <LinkedInLike size={20} />
                                        <span>Like</span>
                                    </>
                                )}
                                {/* Reaction Count */}
                                {totalReactions > 0 && (
                                    <span style={{ marginLeft: '4px', color: 'var(--text-secondary)', fontWeight: '500' }}>
                                        {totalReactions >= 1000000
                                            ? (totalReactions / 1000000).toFixed(1).replace(/\.0$/, '') + 'm'
                                            : totalReactions >= 1000
                                                ? (totalReactions / 1000).toFixed(1).replace(/\.0$/, '') + 'k'
                                                : totalReactions
                                        }
                                    </span>
                                )}
                            </button>
                        </div>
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
    const imageUrl = d?.eventImage || event.featuredImage || '/images/placeholder-event.jpg';

    return (
        <article className="card">
            <img src={imageUrl} alt={event.title} className="card__image" loading="lazy" style={{ background: 'linear-gradient(135deg, #1a3a4a 0%, #0d1f29 100%)' }} />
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
