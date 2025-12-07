import { useState } from 'react';
import { Link } from 'react-router-dom';
import { posts, events, resources, users } from '../data/mockData';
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
                        <div className="admin-kpi-grid">
                            <div className="admin-kpi">
                                <div className="admin-kpi__value">{posts.length}</div>
                                <div className="admin-kpi__label">Articles publiés</div>
                            </div>
                            <div className="admin-kpi">
                                <div className="admin-kpi__value">{events.length}</div>
                                <div className="admin-kpi__label">Événements</div>
                            </div>
                            <div className="admin-kpi">
                                <div className="admin-kpi__value">{resources.length}</div>
                                <div className="admin-kpi__label">Ressources</div>
                            </div>
                            <div className="admin-kpi">
                                <div className="admin-kpi__value">{users.length}</div>
                                <div className="admin-kpi__label">Utilisateurs</div>
                            </div>
                        </div>

                        <div className="table-container">
                            <div className="table-header">
                                <h2>Activité récente</h2>
                            </div>
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>Type</th>
                                        <th>Titre</th>
                                        <th>Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[...posts, ...events].slice(0, 5).map(item => (
                                        <tr key={item.id}>
                                            <td><span className={`badge badge--${item.category}`}>{item.type}</span></td>
                                            <td>{item.title}</td>
                                            <td>{item.createdAt}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}

                {/* Articles */}
                {activeSection === 'articles' && (
                    <>
                        <div className="admin-header">
                            <h1>Articles</h1>
                            <button className="btn btn--primary">+ Nouvel article</button>
                        </div>
                        <div className="table-container">
                            <div className="table-header">
                                <div className="table-filters">
                                    <select className="form-select" style={{ width: 'auto' }}>
                                        <option>Toutes catégories</option>
                                    </select>
                                    <input type="search" className="form-input" placeholder="Rechercher..." style={{ width: '200px' }} />
                                </div>
                            </div>
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>Titre</th>
                                        <th>Catégorie</th>
                                        <th>Statut</th>
                                        <th>Date</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {posts.map(post => (
                                        <tr key={post.id}>
                                            <td>{post.title}</td>
                                            <td><span className={`badge badge--${post.category}`}>{post.category}</span></td>
                                            <td><span className="badge badge--green">Publié</span></td>
                                            <td>{post.createdAt}</td>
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
                                    {events.map(event => (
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
                            <button className="btn btn--primary">+ Nouvel utilisateur</button>
                        </div>
                        <div className="table-container">
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>Nom</th>
                                        <th>Email</th>
                                        <th>Rôle</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map(user => (
                                        <tr key={user.id}>
                                            <td style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                                <img src={user.avatar} alt="" style={{ width: '32px', height: '32px', borderRadius: '50%' }} />
                                                {user.name}
                                            </td>
                                            <td>{user.email}</td>
                                            <td>
                                                <select className="form-select" defaultValue={user.role} style={{ width: 'auto', padding: '0.25rem 0.5rem' }}>
                                                    <option value="user">Utilisateur</option>
                                                    <option value="author">Auteur</option>
                                                    <option value="editor">Éditeur</option>
                                                    <option value="admin">Admin</option>
                                                </select>
                                            </td>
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
            </main>
        </div>
    );
}
