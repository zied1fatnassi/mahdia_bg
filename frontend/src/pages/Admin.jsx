import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { posts as mockPosts, events as mockEvents, resources, users as mockUsers } from '../data/mockData';
import logo from '../assets/logo.png';
import {
    ArticlesIcon,
    EventsIcon,
    ResourcesIcon,
    UsersIcon,
    EditIcon,
    TrashIcon,
    EyeIcon
} from '../components/Icons';
import { adminService, visitService } from '../services';

// Dashboard icon
const DashboardIcon = ({ size = 20 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
    </svg>
);

export default function Admin() {
    const [activeSection, setActiveSection] = useState('dashboard');
    const [dashboardData, setDashboardData] = useState(null);
    const [users, setUsers] = useState([]);
    const [staffUsers, setStaffUsers] = useState([]);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [checkingAuth, setCheckingAuth] = useState(true);
    const [updatingRole, setUpdatingRole] = useState(null);
    const [visitStats, setVisitStats] = useState(null);
    const [showEventForm, setShowEventForm] = useState(false);
    const [events, setEvents] = useState([]);
    const [eventFormData, setEventFormData] = useState({
        title: '', body: '', startDate: '', endDate: '', location: '', capacity: '', eventImage: ''
    });
    const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
    const [quickDelete, setQuickDelete] = useState(false);
    const navigate = useNavigate();

    // Toast helper function
    const showToast = (message, type = 'success') => {
        setToast({ show: true, message, type });
        setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 4000);
    };

    // Check authentication on mount
    useEffect(() => {
        const checkAuth = () => {
            const user = localStorage.getItem('mbg_user');
            console.log('Checking auth, user:', user ? 'found' : 'not found');

            if (!user) {
                console.log('No user found, redirecting to login');
                setTimeout(() => {
                    navigate('/auth', { replace: true });
                }, 100);
            } else {
                try {
                    const userData = JSON.parse(user);
                    const userObj = userData.user || userData;
                    const allowedRoles = ['superadmin', 'moderator', 'analyst'];
                    if (!allowedRoles.includes(userObj.role)) {
                        console.log('User role not authorized for admin:', userObj.role);
                        navigate('/', { replace: true });
                        return;
                    }
                    console.log('User authenticated:', userData);
                    setIsAuthenticated(true);
                } catch (err) {
                    console.error('Invalid user data:', err);
                    localStorage.removeItem('mbg_user');
                    navigate('/auth', { replace: true });
                }
            }
            setCheckingAuth(false);
        };

        checkAuth();
    }, [navigate]);

    // Fetch dashboard data
    useEffect(() => {
        if (!isAuthenticated) {
            console.log('Not authenticated, skipping dashboard fetch');
            return;
        }

        const fetchDashboardData = async () => {
            try {
                console.log('Fetching dashboard data...');
                console.log('LocalStorage user:', localStorage.getItem('mbg_user'));
                setLoading(true);
                setError(null);

                const response = await adminService.getDashboard();
                console.log('Dashboard response:', response);

                if (response && response.success && response.data) {
                    console.log('Dashboard data loaded successfully');
                    setDashboardData(response.data);
                    setLoading(false);
                } else {
                    console.error('Invalid response format:', response);
                    throw new Error('Invalid response format');
                }
            } catch (err) {
                console.error('Error fetching dashboard:', err);
                const errorMessage = err.message || 'Failed to load dashboard data';
                setError(errorMessage);
                setLoading(false);

                if (err.message && (err.message.includes('401') || err.message.includes('403') || err.message.includes('Unauthorized'))) {
                    console.log('Unauthorized, redirecting to login');
                    localStorage.removeItem('mbg_user');
                    setTimeout(() => {
                        navigate('/auth', { replace: true });
                    }, 2000);
                }
            }
        };

        fetchDashboardData();
    }, [isAuthenticated, navigate]);

    // Fetch visit stats when dashboard is active
    useEffect(() => {
        if (activeSection === 'dashboard' && isAuthenticated) {
            const fetchVisitStats = async () => {
                try {
                    const response = await visitService.getStats();
                    if (response.success) {
                        setVisitStats(response.data);
                    }
                } catch (err) {
                    console.error('Error fetching visit stats:', err);
                }
            };
            fetchVisitStats();
        }
    }, [activeSection, isAuthenticated]);

    // Fetch users when users section is active
    useEffect(() => {
        if (activeSection === 'users' && isAuthenticated) {
            const fetchUsers = async () => {
                try {
                    const response = await adminService.getAllUsers();
                    if (response.success) {
                        setUsers(response);
                    }
                } catch (err) {
                    console.error('Error fetching users:', err);
                }
            };
            fetchUsers();
        }
    }, [activeSection, isAuthenticated]);

    // Fetch staff users when staff section is active
    useEffect(() => {
        if (activeSection === 'staff' && isAuthenticated) {
            const fetchStaffUsers = async () => {
                try {
                    const response = await adminService.getAllUsers();
                    if (response.success) {
                        // Filter to only show non-user roles
                        const staff = response.data.filter(u =>
                            ['superadmin', 'analyst', 'moderator'].includes(u.role)
                        );
                        setStaffUsers(staff);
                    }
                } catch (err) {
                    console.error('Error fetching staff:', err);
                }
            };
            fetchStaffUsers();
        }
    }, [activeSection, isAuthenticated]);

    // Handle role change
    const handleRoleChange = async (userId, newRole) => {
        setUpdatingRole(userId);
        try {
            const response = await adminService.updateUserRole(userId, newRole);
            if (response.success) {
                // Update local state
                setStaffUsers(prev => prev.map(u =>
                    u._id === userId ? { ...u, role: newRole } : u
                ));
            }
        } catch (err) {
            console.error('Error updating role:', err);
            alert('Erreur lors de la mise à jour du rôle');
        } finally {
            setUpdatingRole(null);
        }
    };

    // Reusable function to fetch events
    const fetchEvents = async () => {
        try {
            const { eventsService } = await import('../services');
            const response = await eventsService.getAll();
            console.log('Events response:', response);
            if (response?.data?.data) {
                setEvents(response.data.data);
            } else if (response?.data) {
                setEvents(Array.isArray(response.data) ? response.data : []);
            }
        } catch (err) {
            console.error('Error fetching events:', err);
        }
    };

    // Fetch events when events section is active
    useEffect(() => {
        if (activeSection === 'events' && isAuthenticated) {
            fetchEvents();
        }
    }, [activeSection, isAuthenticated]);

    // Fetch posts when articles section is active
    useEffect(() => {
        if (activeSection === 'articles' && isAuthenticated) {
            const fetchPosts = async () => {
                try {
                    const response = await adminService.getAllPosts();
                    if (response.success) {
                        setPosts(response);
                    }
                } catch (err) {
                    console.error('Error fetching posts:', err);
                }
            };
            fetchPosts();
        }
    }, [activeSection, isAuthenticated]);

    // Show loading while checking authentication
    if (checkingAuth) {
        return (
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                height: '100vh',
                gap: '1rem'
            }}>
                <p>Vérification de l'authentification...</p>
                <div className="spinner"></div>
            </div>
        );
    }

    // Don't render if not authenticated (will redirect)
    if (!isAuthenticated) {
        return (
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                height: '100vh',
                gap: '1rem'
            }}>
                <p>Redirection vers la page de connexion...</p>
            </div>
        );
    }

    const navItems = [
        { key: 'dashboard', label: 'Dashboard', icon: <DashboardIcon size={18} /> },
        { key: 'articles', label: 'Articles', icon: <ArticlesIcon size={18} /> },
        { key: 'events', label: 'Événements', icon: <EventsIcon size={18} /> },
        { key: 'resources', label: 'Ressources', icon: <ResourcesIcon size={18} /> },
        { key: 'users', label: 'Utilisateurs', icon: <UsersIcon size={18} /> },
        { key: 'staff', label: 'Équipe Admin', icon: <UsersIcon size={18} /> }
    ];

    return (
        <div className="admin-layout">
            {/* Toast Notification */}
            {toast.show && (
                <div style={{
                    position: 'fixed',
                    top: '20px',
                    right: '20px',
                    zIndex: 9999,
                    padding: '1rem 1.5rem',
                    borderRadius: '12px',
                    background: toast.type === 'success'
                        ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                        : 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                    color: 'white',
                    fontWeight: '500',
                    fontSize: '0.95rem',
                    boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
                    animation: 'slideIn 0.3s ease-out',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                }}>
                    {toast.message}
                </div>
            )}
            <style>{`
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            `}</style>
            {/* Sidebar */}
            <aside className="admin-sidebar">
                <div className="admin-sidebar__logo">
                    <img src={logo} alt="" height="40" />
                    <span className="admin-sidebar__title">Admin</span>
                </div>
                <ul className="admin-nav">
                    {navItems.map(item => (
                        <li key={item.key} className="admin-nav__item">
                            <button
                                className={`admin-nav__link ${activeSection === item.key ? 'admin-nav__link--active' : ''}`}
                                onClick={() => setActiveSection(item.key)}
                                onMouseEnter={(e) => {
                                    if (activeSection !== item.key) {
                                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                                        e.currentTarget.style.backdropFilter = 'blur(10px)';
                                        e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.2)';
                                        e.currentTarget.style.transform = 'translateX(5px)';
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    if (activeSection !== item.key) {
                                        e.currentTarget.style.background = 'transparent';
                                        e.currentTarget.style.backdropFilter = 'none';
                                        e.currentTarget.style.border = '1px solid transparent';
                                        e.currentTarget.style.transform = 'translateX(0)';
                                    }
                                }}
                                style={{
                                    width: '100%',
                                    textAlign: 'left',
                                    border: activeSection === item.key ? '1px solid rgba(185, 254, 27, 0.3)' : '1px solid transparent',
                                    background: activeSection === item.key ? 'linear-gradient(135deg, var(--color-primary), var(--color-primary-light))' : 'transparent',
                                    color: '#ffffff',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                    boxShadow: activeSection === item.key ? '0 4px 12px rgba(0, 125, 144, 0.3)' : 'none'
                                }}
                            >
                                {item.icon}
                                <span>{item.label}</span>
                            </button>
                        </li>
                    ))}
                    <li className="admin-nav__item" style={{ marginTop: '2rem' }}>
                        <Link to="/" className="admin-nav__link">
                            ← Retour au site
                        </Link>
                    </li>
                </ul>
            </aside>

            {/* Main Content */}
            <main className="admin-main">
                {/* Dashboard */}
                {activeSection === 'dashboard' && (
                    <>
                        <div className="admin-header">
                            <h1>Dashboard</h1>
                        </div>

                        {loading && (
                            <div style={{ textAlign: 'center', padding: '3rem' }}>
                                <div className="spinner" style={{ margin: '0 auto 1rem', width: '40px', height: '40px', border: '4px solid #f3f3f3', borderTop: '4px solid #3498db', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
                                <p>Chargement des données du tableau de bord...</p>
                                <p style={{ fontSize: '0.875rem', color: '#666', marginTop: '0.5rem' }}>Si cela prend trop de temps, vérifiez la console du navigateur (F12)</p>
                            </div>
                        )}

                        {error && !loading && (
                            <div style={{ padding: '1.5rem', background: '#fee', borderRadius: '8px', marginBottom: '1rem', border: '1px solid #fcc' }}>
                                <p style={{ color: '#c00', fontWeight: 'bold', marginBottom: '0.5rem' }}>⚠️ Erreur</p>
                                <p style={{ color: '#c00' }}>{error}</p>
                                <button
                                    onClick={() => window.location.reload()}
                                    style={{ marginTop: '1rem', padding: '0.5rem 1rem', background: '#c00', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                                >
                                    Réessayer
                                </button>
                            </div>
                        )}

                        {!loading && dashboardData && (
                            <>
                                <div className="admin-kpi-grid">
                                    <div className="admin-kpi">
                                        <div className="admin-kpi__value">{dashboardData.stats.totalUsers}</div>
                                        <div className="admin-kpi__label">Utilisateurs actifs</div>
                                    </div>
                                    <div className="admin-kpi">
                                        <div className="admin-kpi__value">{dashboardData.stats.totalPosts}</div>
                                        <div className="admin-kpi__label">Total des posts</div>
                                    </div>
                                    <div className="admin-kpi">
                                        <div className="admin-kpi__value">{dashboardData.stats.publishedPosts}</div>
                                        <div className="admin-kpi__label">Posts publiés</div>
                                    </div>
                                    <div className="admin-kpi">
                                        <div className="admin-kpi__value">{dashboardData.stats.totalArticles}</div>
                                        <div className="admin-kpi__label">Articles</div>
                                    </div>
                                    <div className="admin-kpi">
                                        <div className="admin-kpi__value">{dashboardData.stats.totalEvents}</div>
                                        <div className="admin-kpi__label">Événements</div>
                                    </div>
                                    <div className="admin-kpi">
                                        <div className="admin-kpi__value">{dashboardData.stats.totalResponses}</div>
                                        <div className="admin-kpi__label">Réponses questionnaires</div>
                                    </div>
                                    {visitStats && (
                                        <>
                                            <div className="admin-kpi" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
                                                <div className="admin-kpi__value">{visitStats.uniqueVisitors}</div>
                                                <div className="admin-kpi__label" style={{ color: 'rgba(255,255,255,0.9)' }}>👁️ Visiteurs uniques</div>
                                            </div>
                                            <div className="admin-kpi" style={{ background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)', color: 'white' }}>
                                                <div className="admin-kpi__value">{visitStats.todayVisits}</div>
                                                <div className="admin-kpi__label" style={{ color: 'rgba(255,255,255,0.9)' }}>📅 Visites aujourd'hui</div>
                                            </div>
                                        </>
                                    )}
                                </div>

                                {/* Recent Posts */}
                                <div className="table-container" style={{ marginBottom: '2rem', background: 'var(--bg-elevated)', border: '1px solid var(--glass-border)' }}>
                                    <div className="table-header" style={{ background: 'var(--bg-surface)' }}>
                                        <h2 style={{ color: 'var(--text-primary)', fontWeight: '600', fontSize: '1.25rem' }}>Posts récents</h2>
                                    </div>
                                    <table className="table">
                                        <thead>
                                            <tr>
                                                <th>Titre</th>
                                                <th>Type</th>
                                                <th>Statut</th>
                                                <th>Auteur</th>
                                                <th>Date</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {dashboardData.recentPosts.length > 0 ? (
                                                dashboardData.recentPosts.map(post => (
                                                    <tr key={post._id}>
                                                        <td>{post.title}</td>
                                                        <td><span className={`badge badge--${post.type}`}>{post.type}</span></td>
                                                        <td><span className={`badge badge--${post.status === 'published' ? 'green' : 'yellow'}`}>{post.status}</span></td>
                                                        <td>{post.author?.username || 'N/A'}</td>
                                                        <td>{new Date(post.createdAt).toLocaleDateString('fr-FR')}</td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)', fontSize: '1rem' }}>
                                                        Aucun post récent
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>

                                {/* Recent Users */}
                                <div className="table-container" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--glass-border)' }}>
                                    <div className="table-header" style={{ background: 'var(--bg-surface)' }}>
                                        <h2 style={{ color: 'var(--text-primary)', fontWeight: '600', fontSize: '1.25rem' }}>Utilisateurs récents</h2>
                                    </div>
                                    <table className="table">
                                        <thead>
                                            <tr>
                                                <th>Nom d'utilisateur</th>
                                                <th>Email</th>
                                                <th>Rôle</th>
                                                <th>Date d'inscription</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {dashboardData.recentUsers.length > 0 ? (
                                                dashboardData.recentUsers.map(user => (
                                                    <tr key={user._id}>
                                                        <td>{user.username}</td>
                                                        <td>{user.email}</td>
                                                        <td><span className={`badge badge--${user.role === 'superadmin' ? 'red' : 'blue'}`}>{user.role}</span></td>
                                                        <td>{new Date(user.createdAt).toLocaleDateString('fr-FR')}</td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="4" style={{ textAlign: 'center', padding: '2rem' }}>
                                                        Aucun utilisateur récent
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </>
                        )}
                    </>
                )}

                {/* Articles */}
                {activeSection === 'articles' && (
                    <>
                        <div className="admin-header">
                            <h1 style={{ color: 'var(--text-primary)', fontSize: '1.75rem' }}>Articles & Posts</h1>
                        </div>
                        <div className="table-container" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--glass-border)' }}>
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>Titre</th>
                                        <th>Type</th>
                                        <th>Statut</th>
                                        <th>Auteur</th>
                                        <th>Date</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {posts.data && posts.data.length > 0 ? (
                                        posts.data.map(post => (
                                            <tr key={post._id}>
                                                <td>{post.title}</td>
                                                <td><span className={`badge badge--${post.type}`}>{post.type}</span></td>
                                                <td>
                                                    <span className={`badge badge--${post.status === 'published' ? 'green' :
                                                        post.status === 'draft' ? 'yellow' :
                                                            'gray'
                                                        }`}>
                                                        {post.status}
                                                    </span>
                                                </td>
                                                <td>{post.author?.username || 'N/A'}</td>
                                                <td>{new Date(post.createdAt).toLocaleDateString('fr-FR')}</td>
                                                <td className="table__actions">
                                                    <button className="btn btn--sm btn--ghost" title="Voir"><EyeIcon size={16} /></button>
                                                    <button className="btn btn--sm btn--ghost" title="Modifier"><EditIcon size={16} /></button>
                                                    <button className="btn btn--sm btn--ghost" title="Supprimer"><TrashIcon size={16} /></button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="6" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)', fontSize: '1rem' }}>
                                                {loading ? 'Chargement...' : 'Aucun post trouvé'}
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}

                {/* Events */}
                {activeSection === 'events' && (
                    <>
                        <div className="admin-header">
                            <h1 style={{ color: 'var(--text-primary)', fontSize: '1.75rem' }}>Événements</h1>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button
                                    className="btn btn--ghost"
                                    onClick={() => {
                                        fetchEvents();
                                        showToast('🔄 Liste actualisée', 'success');
                                    }}
                                    title="Actualiser"
                                >
                                    🔄 Actualiser
                                </button>
                                <button
                                    className="btn btn--primary"
                                    onClick={() => setShowEventForm(true)}
                                >
                                    + Nouvel événement
                                </button>
                            </div>
                        </div>

                        {/* Event Creation Modal */}
                        {showEventForm && (
                            <div style={{
                                position: 'fixed',
                                top: 0,
                                left: 0,
                                right: 0,
                                bottom: 0,
                                background: 'rgba(0,0,0,0.5)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                zIndex: 1000
                            }}>
                                <div style={{
                                    background: 'var(--bg-elevated)',
                                    borderRadius: '12px',
                                    padding: '2rem',
                                    width: '90%',
                                    maxWidth: '500px',
                                    maxHeight: '80vh',
                                    overflow: 'auto'
                                }}>
                                    <h2 style={{ marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Créer un événement</h2>
                                    <form onSubmit={async (e) => {
                                        e.preventDefault();
                                        try {
                                            const { eventsService } = await import('../services');

                                            // Convert datetime-local to ISO format
                                            const startDateISO = new Date(eventFormData.startDate).toISOString();
                                            const endDateISO = eventFormData.endDate
                                                ? new Date(eventFormData.endDate).toISOString()
                                                : startDateISO;

                                            console.log('Creating event with:', {
                                                title: eventFormData.title,
                                                startDate: startDateISO,
                                                location: eventFormData.location
                                            });

                                            const response = await eventsService.create({
                                                title: eventFormData.title,
                                                body: eventFormData.body || 'Description de l\'événement',
                                                startDate: startDateISO,
                                                endDate: endDateISO,
                                                location: eventFormData.location,
                                                capacity: parseInt(eventFormData.capacity) || 50,
                                                eventImage: eventFormData.eventImage || '',
                                                status: 'published'
                                            });
                                            console.log('Event creation response:', response);
                                            // Check for success in response.data (axios wraps response)
                                            if (response?.data?.success || response?.success) {
                                                showToast('✅ Événement créé avec succès!', 'success');
                                                setShowEventForm(false);
                                                setEventFormData({ title: '', body: '', startDate: '', endDate: '', location: '', capacity: '', eventImage: '' });
                                                // Refresh events list
                                                await fetchEvents();
                                            } else {
                                                showToast('✅ Événement créé!', 'success');
                                                setShowEventForm(false);
                                                setEventFormData({ title: '', body: '', startDate: '', endDate: '', location: '', capacity: '' });
                                                // Refresh events list
                                                await fetchEvents();
                                            }
                                        } catch (err) {
                                            console.error('Error creating event:', err);
                                            console.error('Error response:', err.response?.data);
                                            const errorMsg = err.response?.data?.message || err.message || 'Erreur inconnue';
                                            showToast('❌ ' + errorMsg, 'error');
                                        }
                                    }}>
                                        <div style={{ marginBottom: '1rem' }}>
                                            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Titre *</label>
                                            <input
                                                type="text"
                                                required
                                                value={eventFormData.title}
                                                onChange={(e) => setEventFormData({ ...eventFormData, title: e.target.value })}
                                                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-surface)', color: 'var(--text-primary)' }}
                                            />
                                        </div>
                                        <div style={{ marginBottom: '1rem' }}>
                                            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Description</label>
                                            <textarea
                                                value={eventFormData.body}
                                                onChange={(e) => setEventFormData({ ...eventFormData, body: e.target.value })}
                                                rows={3}
                                                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-surface)', color: 'var(--text-primary)', resize: 'vertical' }}
                                            />
                                        </div>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                                            <div>
                                                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Date début *</label>
                                                <input
                                                    type="datetime-local"
                                                    required
                                                    value={eventFormData.startDate}
                                                    onChange={(e) => setEventFormData({ ...eventFormData, startDate: e.target.value })}
                                                    style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-surface)', color: 'var(--text-primary)' }}
                                                />
                                            </div>
                                            <div>
                                                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Date fin</label>
                                                <input
                                                    type="datetime-local"
                                                    value={eventFormData.endDate}
                                                    onChange={(e) => setEventFormData({ ...eventFormData, endDate: e.target.value })}
                                                    style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-surface)', color: 'var(--text-primary)' }}
                                                />
                                            </div>
                                        </div>
                                        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                                            <div>
                                                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Lieu *</label>
                                                <input
                                                    type="text"
                                                    required
                                                    value={eventFormData.location}
                                                    onChange={(e) => setEventFormData({ ...eventFormData, location: e.target.value })}
                                                    style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-surface)', color: 'var(--text-primary)' }}
                                                />
                                            </div>
                                            <div>
                                                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Capacité</label>
                                                <input
                                                    type="number"
                                                    value={eventFormData.capacity}
                                                    onChange={(e) => setEventFormData({ ...eventFormData, capacity: e.target.value })}
                                                    placeholder="50"
                                                    style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-surface)', color: 'var(--text-primary)' }}
                                                />
                                            </div>
                                        </div>
                                        <div style={{ marginBottom: '1.5rem' }}>
                                            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Image (URL)</label>
                                            <input
                                                type="url"
                                                value={eventFormData.eventImage}
                                                onChange={(e) => setEventFormData({ ...eventFormData, eventImage: e.target.value })}
                                                placeholder="https://exemple.com/image.jpg"
                                                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-surface)', color: 'var(--text-primary)' }}
                                            />
                                        </div>
                                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                                            <button type="button" onClick={() => setShowEventForm(false)} className="btn btn--ghost">Annuler</button>
                                            <button type="submit" className="btn btn--primary">Créer l'événement</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}

                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem', alignItems: 'center', gap: '0.75rem' }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', fontSize: '0.875rem', color: quickDelete ? '#ef4444' : 'var(--text-secondary)', padding: '0.5rem 1rem', borderRadius: '8px', background: quickDelete ? 'rgba(239, 68, 68, 0.1)' : 'var(--bg-surface)', border: `1px solid ${quickDelete ? 'rgba(239, 68, 68, 0.3)' : 'var(--border-color)'}`, transition: 'all 0.2s ease' }}>
                                <div
                                    onClick={() => setQuickDelete(!quickDelete)}
                                    style={{
                                        width: '40px',
                                        height: '22px',
                                        borderRadius: '11px',
                                        background: quickDelete ? 'linear-gradient(135deg, #ef4444, #dc2626)' : 'var(--bg-elevated)',
                                        border: `2px solid ${quickDelete ? '#ef4444' : 'var(--border-color)'}`,
                                        position: 'relative',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s ease'
                                    }}
                                >
                                    <div style={{
                                        width: '16px',
                                        height: '16px',
                                        borderRadius: '50%',
                                        background: quickDelete ? '#fff' : 'var(--text-secondary)',
                                        position: 'absolute',
                                        top: '1px',
                                        left: quickDelete ? '20px' : '1px',
                                        transition: 'all 0.2s ease',
                                        boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                                    }} />
                                </div>
                                <span style={{ fontWeight: quickDelete ? '600' : '400' }}>
                                    {quickDelete ? '⚡ Mode rapide activé' : '⚡ Suppression rapide'}
                                </span>
                            </label>
                        </div>
                        <div className="table-container" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--glass-border)' }}>
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>Titre</th>
                                        <th>Date</th>
                                        <th>Lieu</th>
                                        <th>Inscrits</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {events.length > 0 ? (
                                        events.map(event => (
                                            <tr key={event._id}>
                                                <td>{event.title}</td>
                                                <td>{event.eventData?.startDate ? new Date(event.eventData.startDate).toLocaleDateString('fr-FR') : 'N/A'}</td>
                                                <td>{event.eventData?.location || 'N/A'}</td>
                                                <td>{event.eventData?.registeredUsers?.length || 0} / {event.eventData?.capacity || '∞'}</td>
                                                <td className="table__actions">
                                                    <button className="btn btn--sm btn--ghost" title="Modifier"><EditIcon size={16} /></button>
                                                    <button className="btn btn--sm btn--ghost" title="Participants"><UsersIcon size={16} /></button>
                                                    <button
                                                        className="btn btn--sm btn--ghost"
                                                        title="Supprimer"
                                                        style={{ color: quickDelete ? '#ef4444' : 'inherit' }}
                                                        onClick={async () => {
                                                            if (quickDelete || window.confirm('Êtes-vous sûr de vouloir supprimer cet événement?')) {
                                                                try {
                                                                    const { eventsService } = await import('../services');
                                                                    await eventsService.delete(event._id);
                                                                    showToast('🗑️ Événement supprimé', 'success');
                                                                    await fetchEvents();
                                                                } catch (err) {
                                                                    console.error('Delete error:', err);
                                                                    showToast('❌ Erreur lors de la suppression', 'error');
                                                                }
                                                            }
                                                        }}
                                                    >
                                                        <TrashIcon size={16} />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
                                                Aucun événement trouvé. Créez-en un nouveau!
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}

                {/* Resources */}
                {activeSection === 'resources' && (
                    <>
                        <div className="admin-header">
                            <h1 style={{ color: 'var(--text-primary)', fontSize: '1.75rem' }}>Ressources</h1>
                            <button className="btn btn--primary">+ Nouvelle ressource</button>
                        </div>
                        <div className="table-container" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--glass-border)' }}>
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>Titre</th>
                                        <th>Type</th>
                                        <th>Thème</th>
                                        <th>Téléchargements</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {resources.map(resource => (
                                        <tr key={resource.id}>
                                            <td>{resource.title}</td>
                                            <td>{resource.type}</td>
                                            <td><span className={`badge badge--${resource.theme}`}>{resource.theme}</span></td>
                                            <td>{resource.downloadsCount}</td>
                                            <td className="table__actions">
                                                <button className="btn btn--sm btn--ghost" title="Modifier"><EditIcon size={16} /></button>
                                                <button className="btn btn--sm btn--ghost" title="Supprimer"><TrashIcon size={16} /></button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}

                {/* Users */}
                {activeSection === 'users' && (
                    <>
                        <div className="admin-header">
                            <h1 style={{ color: 'var(--text-primary)', fontSize: '1.75rem' }}>Utilisateurs</h1>
                        </div>
                        <div className="table-container" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--glass-border)' }}>
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>Nom d'utilisateur</th>
                                        <th>Email</th>
                                        <th>Rôle</th>
                                        <th>Statut</th>
                                        <th>Questionnaire</th>
                                        <th>Date</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.data && users.data.length > 0 ? (
                                        users.data.map(user => (
                                            <tr key={user._id}>
                                                <td>{user.username}</td>
                                                <td>{user.email}</td>
                                                <td>
                                                    <span className={`badge badge--${user.role === 'superadmin' ? 'red' :
                                                        user.role === 'analyst' ? 'blue' :
                                                            user.role === 'moderator' ? 'purple' :
                                                                'gray'
                                                        }`}>
                                                        {user.role}
                                                    </span>
                                                </td>
                                                <td>
                                                    <span className={`badge badge--${user.isActive ? 'green' : 'gray'}`}>
                                                        {user.isActive ? 'Actif' : 'Inactif'}
                                                    </span>
                                                </td>
                                                <td>
                                                    <span className={`badge badge--${user.questionnaireCompleted ? 'green' : 'yellow'}`}>
                                                        {user.questionnaireCompleted ? 'Complété' : 'En attente'}
                                                    </span>
                                                </td>
                                                <td>{new Date(user.createdAt).toLocaleDateString('fr-FR')}</td>
                                                <td className="table__actions">
                                                    <button className="btn btn--sm btn--ghost" title="Voir détails"><EyeIcon size={16} /></button>
                                                    <button className="btn btn--sm btn--ghost" title="Supprimer"><TrashIcon size={16} /></button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="7" style={{ textAlign: 'center', padding: '2rem' }}>
                                                {loading ? 'Chargement...' : 'Aucun utilisateur trouvé'}
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                            {users.total > 0 && (
                                <div style={{ padding: '1rem', textAlign: 'center', borderTop: '1px solid var(--border-color)' }}>
                                    <p style={{ color: 'var(--text-secondary)' }}>
                                        {users.count} sur {users.total} utilisateurs
                                    </p>
                                </div>
                            )}
                        </div>
                    </>
                )}

                {/* Staff Management */}
                {activeSection === 'staff' && (
                    <>
                        <div className="admin-header">
                            <h1 style={{ color: 'var(--text-primary)', fontSize: '1.75rem' }}>Équipe Administrative</h1>
                            <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                                Gérer les rôles des administrateurs, analystes et modérateurs
                            </p>
                        </div>
                        <div className="table-container" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--glass-border)' }}>
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>Nom d'utilisateur</th>
                                        <th>Email</th>
                                        <th>Rôle actuel</th>
                                        <th>Changer le rôle</th>
                                        <th>Date d'inscription</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {staffUsers.length > 0 ? (
                                        staffUsers.map(user => (
                                            <tr key={user._id}>
                                                <td style={{ fontWeight: '500' }}>{user.username}</td>
                                                <td>{user.email}</td>
                                                <td>
                                                    <span className={`badge badge--${user.role === 'superadmin' ? 'red' :
                                                        user.role === 'analyst' ? 'blue' :
                                                            user.role === 'moderator' ? 'purple' :
                                                                'gray'
                                                        }`}>
                                                        {user.role === 'superadmin' ? '👑 Super Admin' :
                                                            user.role === 'analyst' ? '📊 Analyste' :
                                                                user.role === 'moderator' ? '🛡️ Modérateur' :
                                                                    user.role}
                                                    </span>
                                                </td>
                                                <td>
                                                    <select
                                                        value={user.role}
                                                        onChange={(e) => handleRoleChange(user._id, e.target.value)}
                                                        disabled={updatingRole === user._id}
                                                        style={{
                                                            padding: '0.5rem',
                                                            borderRadius: '6px',
                                                            border: '1px solid var(--border-color)',
                                                            background: 'var(--bg-surface)',
                                                            color: 'var(--text-primary)',
                                                            cursor: updatingRole === user._id ? 'wait' : 'pointer',
                                                            minWidth: '140px'
                                                        }}
                                                    >
                                                        <option value="user">Utilisateur</option>
                                                        <option value="moderator">Modérateur</option>
                                                        <option value="analyst">Analyste</option>
                                                        <option value="superadmin">Super Admin</option>
                                                    </select>
                                                    {updatingRole === user._id && (
                                                        <span style={{ marginLeft: '0.5rem', color: 'var(--text-secondary)' }}>⏳</span>
                                                    )}
                                                </td>
                                                <td>{new Date(user.createdAt).toLocaleDateString('fr-FR')}</td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
                                                {loading ? 'Chargement...' : 'Aucun membre de l\'équipe administrative'}
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}
            </main>
        </div>
    );
}
