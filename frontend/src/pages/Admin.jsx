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
import { adminService } from '../services';

// Dashboard icon
const DashboardIcon = ({ size = 20 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7"/>
        <rect x="14" y="3" width="7" height="7"/>
        <rect x="14" y="14" width="7" height="7"/>
        <rect x="3" y="14" width="7" height="7"/>
    </svg>
);

export default function Admin() {
    const [activeSection, setActiveSection] = useState('dashboard');
    const [dashboardData, setDashboardData] = useState(null);
    const [users, setUsers] = useState([]);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    // Fetch dashboard data
    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                setLoading(true);
                const response = await adminService.getDashboard();
                setDashboardData(response.data);
                setError(null);
            } catch (err) {
                console.error('Error fetching dashboard:', err);
                setError(err.response?.data?.message || 'Failed to load dashboard data');
                // If unauthorized, redirect to login
                if (err.response?.status === 401 || err.response?.status === 403) {
                    navigate('/auth');
                }
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, [navigate]);

    // Fetch users when users section is active
    useEffect(() => {
        if (activeSection === 'users') {
            const fetchUsers = async () => {
                try {
                    const response = await adminService.getAllUsers();
                    setUsers(response.data);
                } catch (err) {
                    console.error('Error fetching users:', err);
                }
            };
            fetchUsers();
        }
    }, [activeSection]);

    // Fetch posts when articles section is active
    useEffect(() => {
        if (activeSection === 'articles') {
            const fetchPosts = async () => {
                try {
                    const response = await adminService.getAllPosts();
                    setPosts(response.data);
                } catch (err) {
                    console.error('Error fetching posts:', err);
                }
            };
            fetchPosts();
        }
    }, [activeSection]);

    const navItems = [
        { key: 'dashboard', label: 'Dashboard', icon: <DashboardIcon size={18} /> },
        { key: 'articles', label: 'Articles', icon: <ArticlesIcon size={18} /> },
        { key: 'events', label: 'Événements', icon: <EventsIcon size={18} /> },
        { key: 'resources', label: 'Ressources', icon: <ResourcesIcon size={18} /> },
        { key: 'users', label: 'Utilisateurs', icon: <UsersIcon size={18} /> }
    ];

    return (
        <div className="admin-layout">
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
                                style={{ width: '100%', textAlign: 'left' }}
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
                            <div style={{ textAlign: 'center', padding: '2rem' }}>
                                <p>Chargement des données...</p>
                            </div>
                        )}

                        {error && (
                            <div style={{ padding: '1rem', background: '#fee', borderRadius: '8px', marginBottom: '1rem' }}>
                                <p style={{ color: '#c00' }}>⚠️ {error}</p>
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
                                </div>

                                {/* Recent Posts */}
                                <div className="table-container" style={{ marginBottom: '2rem' }}>
                                    <div className="table-header">
                                        <h2>Posts récents</h2>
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
                                                    <td colSpan="5" style={{ textAlign: 'center', padding: '2rem' }}>
                                                        Aucun post récent
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>

                                {/* Recent Users */}
                                <div className="table-container">
                                    <div className="table-header">
                                        <h2>Utilisateurs récents</h2>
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
                            <h1>Articles & Posts</h1>
                        </div>
                        <div className="table-container">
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
                                                    <span className={`badge badge--${
                                                        post.status === 'published' ? 'green' : 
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
                                            <td colSpan="6" style={{ textAlign: 'center', padding: '2rem' }}>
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
                            <h1>Événements</h1>
                            <button className="btn btn--primary">+ Nouvel événement</button>
                        </div>
                        <div className="table-container">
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
                                    {mockEvents.map(event => (
                                        <tr key={event.id}>
                                            <td>{event.title}</td>
                                            <td>{new Date(event.eventData.startDate).toLocaleDateString('fr-FR')}</td>
                                            <td>{event.eventData.location}</td>
                                            <td>{event.eventData.registeredCount} / {event.eventData.capacity}</td>
                                            <td className="table__actions">
                                                <button className="btn btn--sm btn--ghost" title="Modifier"><EditIcon size={16} /></button>
                                                <button className="btn btn--sm btn--ghost" title="Participants"><UsersIcon size={16} /></button>
                                                <button className="btn btn--sm btn--ghost" title="Supprimer"><TrashIcon size={16} /></button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}

                {/* Resources */}
                {activeSection === 'resources' && (
                    <>
                        <div className="admin-header">
                            <h1>Ressources</h1>
                            <button className="btn btn--primary">+ Nouvelle ressource</button>
                        </div>
                        <div className="table-container">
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
                            <h1>Utilisateurs</h1>
                        </div>
                        <div className="table-container">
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
                                                    <span className={`badge badge--${
                                                        user.role === 'superadmin' ? 'red' : 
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
            </main>
        </div>
    );
}
