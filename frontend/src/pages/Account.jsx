import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Settings, Shield, Calendar, LogOut, Trash2, Mail, MapPin, Camera, Upload } from 'lucide-react';
import { Toast } from '../components/UI';

export default function Account() {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [activeTab, setActiveTab] = useState('profile');
    const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
    const [registrations, setRegistrations] = useState([]);
    const [isEditingPhoto, setIsEditingPhoto] = useState(false);
    const fileInputRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        const stored = localStorage.getItem('mbg_user');
        if (stored) {
            const parsedData = JSON.parse(stored);
            // Handle structure { token, user: {...} } vs flat user object
            if (parsedData.user) {
                setUser(parsedData.user);
                setToken(parsedData.token);
            } else {
                setUser(parsedData);
            }
        } else {
            navigate('/auth');
        }

        const regs = localStorage.getItem('mbg_registrations');
        if (regs) setRegistrations(JSON.parse(regs));
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('mbg_user');
        navigate('/');
        window.location.reload();
    };

    const handleSaveProfile = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const updatedUser = {
            ...user,
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            // Keep full name for backward compatibility or rebuild it
            name: `${formData.get('firstName')} ${formData.get('lastName')}`.trim(),
            email: formData.get('email'),
            bio: formData.get('bio'),
            city: formData.get('city')
        };

        // Update local storage preserving structure
        const storedData = localStorage.getItem('mbg_user');
        if (storedData) {
            const parsed = JSON.parse(storedData);
            if (parsed.user) {
                parsed.user = updatedUser;
                localStorage.setItem('mbg_user', JSON.stringify(parsed));
            } else {
                localStorage.setItem('mbg_user', JSON.stringify(updatedUser));
            }
        }

        setUser(updatedUser);
        setToast({ show: true, message: 'Profil mis à jour !', type: 'success' });
        setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
    };

    const handlePhotoClick = () => {
        fileInputRef.current?.click();
    };

    const handlePhotoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) { // 5MB limit
                setToast({ show: true, message: 'L\'image est trop volumineuse (max 5Mo)', type: 'error' });
                return;
            }

            const reader = new FileReader();
            reader.onloadend = () => {
                const newPhotoUrl = reader.result;
                const updatedUser = { ...user, profilePicture: newPhotoUrl };

                // Persist
                const storedData = localStorage.getItem('mbg_user');
                if (storedData) {
                    const parsed = JSON.parse(storedData);
                    if (parsed.user) {
                        parsed.user = updatedUser;
                        localStorage.setItem('mbg_user', JSON.stringify(parsed));
                    } else {
                        localStorage.setItem('mbg_user', JSON.stringify(updatedUser));
                    }
                }

                setUser(updatedUser);
                setToast({ show: true, message: 'Photo de profil mise à jour !', type: 'success' });
                setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleDeleteAccount = () => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer votre compte ? Cette action est irréversible.')) {
            localStorage.removeItem('mbg_user');
            localStorage.removeItem('mbg_registrations');
            navigate('/');
            window.location.reload();
        }
    };

    if (!user) return null;

    // Helper to get initials
    const getInitials = () => {
        if (user.firstName && user.lastName) {
            return `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();
        }
        return user.name ? user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : 'U';
    };

    const tabs = [
        { id: 'profile', label: 'Profil', icon: User },
        { id: 'prefs', label: 'Préférences', icon: Settings },
        { id: 'registrations', label: 'Mes inscriptions', icon: Calendar },
        { id: 'security', label: 'Sécurité', icon: Shield },
    ];

    // Determine values for inputs (fallback to parsing name if first/last not set)
    const defaultFirstName = user.firstName || (user.name ? user.name.split(' ')[0] : '');
    const defaultLastName = user.lastName || (user.name ? user.name.split(' ').slice(1).join(' ') : '');

    return (
        <section className="section section--alt">
            <div className="container">
                <div className="dashboard-layout">
                    {/* Sidebar */}
                    <aside className="dashboard-sidebar">
                        <div className="user-snippet">
                            <div className="user-avatar-container" style={{ position: 'relative', width: '80px', margin: '0 auto 1rem' }}>
                                <div className="user-avatar" style={{ marginBottom: 0 }}>
                                    {user.profilePicture ? (
                                        <img src={user.profilePicture} alt="Profile" />
                                    ) : (
                                        getInitials()
                                    )}
                                </div>
                                <button
                                    className="avatar-edit-btn"
                                    onClick={handlePhotoClick}
                                    style={{
                                        position: 'absolute',
                                        bottom: 0,
                                        right: 0,
                                        background: 'var(--color-primary)',
                                        color: 'white',
                                        border: '2px solid var(--bg-surface)',
                                        borderRadius: '50%',
                                        width: '28px',
                                        height: '28px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        cursor: 'pointer',
                                        boxShadow: 'var(--shadow-sm)'
                                    }}
                                    title="Modifier la photo"
                                >
                                    <Camera size={14} />
                                </button>
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={handlePhotoChange}
                                    accept="image/*"
                                    style={{ display: 'none' }}
                                />
                            </div>
                            <h3 className="user-snippet__name">
                                {user.firstName && user.lastName ? `${user.firstName} ${user.lastName}` : user.name}
                            </h3>
                            <p className="user-snippet__email">{user.email}</p>
                        </div>

                        <nav className="dashboard-nav">
                            {tabs.map(tab => (
                                <button
                                    key={tab.id}
                                    className={`nav-item ${activeTab === tab.id ? 'nav-item--active' : ''}`}
                                    onClick={() => setActiveTab(tab.id)}
                                >
                                    <tab.icon />
                                    <span>{tab.label}</span>
                                </button>
                            ))}

                            <div style={{ height: '1px', background: 'var(--border-color)', margin: '1rem 0' }}></div>

                            <button className="nav-item" onClick={handleLogout}>
                                <LogOut />
                                <span>Déconnexion</span>
                            </button>
                            <button className="nav-item nav-item--danger" onClick={handleDeleteAccount}>
                                <Trash2 />
                                <span>Supprimer le compte</span>
                            </button>
                        </nav>
                    </aside>

                    {/* Content Area */}
                    <main className="dashboard-content">
                        {/* Profile Tab */}
                        {activeTab === 'profile' && (
                            <div className="content-card">
                                <div className="card-header">
                                    <h2 className="card-title">Informations personnelles</h2>
                                </div>
                                <form onSubmit={handleSaveProfile}>
                                    <div className="grid grid--2" style={{ gap: '2rem', marginBottom: '2rem' }}>
                                        <div>
                                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                                <div className="form-group">
                                                    <label className="form-label">Prénom</label>
                                                    <input
                                                        type="text"
                                                        className="form-input"
                                                        name="firstName"
                                                        defaultValue={defaultFirstName}
                                                        placeholder="Votre prénom"
                                                    />
                                                </div>
                                                <div className="form-group">
                                                    <label className="form-label">Nom</label>
                                                    <input
                                                        type="text"
                                                        className="form-input"
                                                        name="lastName"
                                                        defaultValue={defaultLastName}
                                                        placeholder="Votre nom"
                                                    />
                                                </div>
                                            </div>

                                            <div className="form-group">
                                                <label className="form-label">Email</label>
                                                <div style={{ position: 'relative' }}>
                                                    <input
                                                        type="email"
                                                        className="form-input"
                                                        name="email"
                                                        {...(user.authProvider !== 'local'
                                                            ? { value: user.email || '', readOnly: true }
                                                            : { defaultValue: user.email }
                                                        )}
                                                        style={{ paddingLeft: '2.5rem' }}
                                                        disabled={user.authProvider !== 'local'} // Prevent email change for OAuth users
                                                    />
                                                    <Mail style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', width: '18px', color: 'var(--text-muted)' }} />
                                                </div>
                                                {user.authProvider !== 'local' && (
                                                    <p className="form-help">Géré par {user.authProvider}</p>
                                                )}
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">Ville</label>
                                                <div style={{ position: 'relative' }}>
                                                    <input
                                                        type="text"
                                                        className="form-input"
                                                        name="city"
                                                        defaultValue={user.city || ''}
                                                        placeholder="Votre ville"
                                                        style={{ paddingLeft: '2.5rem' }}
                                                    />
                                                    <MapPin style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', width: '18px', color: 'var(--text-muted)' }} />
                                                </div>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="form-group">
                                                <label className="form-label">Bio (À propos de vous)</label>
                                                <textarea
                                                    className="form-textarea"
                                                    name="bio"
                                                    rows="8"
                                                    defaultValue={user.bio || ''}
                                                    placeholder="Dites-nous en plus sur vous..."
                                                ></textarea>
                                            </div>
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                                        <button type="submit" className="btn btn--primary btn--lg">
                                            Enregistrer les modifications
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}

                        {/* Preferences Tab */}
                        {activeTab === 'prefs' && (
                            <div className="content-card">
                                <div className="card-header">
                                    <h2 className="card-title">Préférences de notification</h2>
                                </div>
                                <div style={{ maxWidth: '600px' }}>
                                    <label className="form-checkbox" style={{ marginBottom: '1.5rem', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
                                        <input type="checkbox" defaultChecked />
                                        <div>
                                            <span style={{ display: 'block', fontWeight: '500', marginBottom: '0.25rem' }}>Newsletter</span>
                                            <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Recevez nos dernières actualités et mises à jour.</span>
                                        </div>
                                    </label>
                                    <label className="form-checkbox" style={{ marginBottom: '1.5rem', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
                                        <input type="checkbox" defaultChecked />
                                        <div>
                                            <span style={{ display: 'block', fontWeight: '500', marginBottom: '0.25rem' }}>Événements</span>
                                            <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Soyez notifié des nouveaux événements à venir.</span>
                                        </div>
                                    </label>
                                    <label className="form-checkbox" style={{ marginBottom: '2rem', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
                                        <input type="checkbox" />
                                        <div>
                                            <span style={{ display: 'block', fontWeight: '500', marginBottom: '0.25rem' }}>Articles de blog</span>
                                            <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Recevez une alerte lorsqu'un nouvel article est publié.</span>
                                        </div>
                                    </label>
                                    <button className="btn btn--primary">Sauvegarder mes préférences</button>
                                </div>
                            </div>
                        )}

                        {/* Registrations Tab */}
                        {activeTab === 'registrations' && (
                            <div className="content-card">
                                <div className="card-header">
                                    <h2 className="card-title">Mes inscriptions aux événements</h2>
                                </div>
                                {registrations.length > 0 ? (
                                    <div className="table-responsive">
                                        <table className="table">
                                            <thead>
                                                <tr>
                                                    <th>Événement</th>
                                                    <th>Date d'inscription</th>
                                                    <th>Statut</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {registrations.map((reg, i) => (
                                                    <tr key={i}>
                                                        <td>
                                                            <div style={{ fontWeight: '500' }}>{reg.eventTitle}</div>
                                                        </td>
                                                        <td>{new Date(reg.registeredAt).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}</td>
                                                        <td>
                                                            <span className="badge badge--green">Confirmé</span>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                ) : (
                                    <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)' }}>
                                        <Calendar style={{ width: '48px', height: '48px', marginBottom: '1rem', opacity: '0.5' }} />
                                        <p>Vous n'êtes inscrit à aucun événement pour le moment.</p>
                                        <button className="btn btn--outline btn--sm" style={{ marginTop: '1rem' }} onClick={() => navigate('/evenements')}>
                                            Voir l'agenda
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Security Tab */}
                        {activeTab === 'security' && (
                            <div className="content-card">
                                <div className="card-header">
                                    <h2 className="card-title">Sécurité et Connexion</h2>
                                </div>

                                <div className="info-grid">
                                    <div className="info-item">
                                        <div className="info-label">Méthode de connexion</div>
                                        <div className="info-value" style={{ textTransform: 'capitalize' }}>
                                            {user.authProvider || 'Email/Mot de passe'}
                                        </div>
                                    </div>
                                    <div className="info-item">
                                        <div className="info-label">Dernière connexion</div>
                                        <div className="info-value">Aujourd'hui</div>
                                    </div>
                                </div>

                                <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'var(--bg-base)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                                        <div>
                                            <h3 style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>Authentification à deux facteurs (2FA)</h3>
                                            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                                                Ajoutez une couche de sécurité supplémentaire à votre compte.
                                            </p>
                                            {user.twoFactorEnabled ? (
                                                <div className="security-status">
                                                    <Shield size={18} />
                                                    Authentification à deux facteurs activée
                                                </div>
                                            ) : (
                                                <div className="security-status security-status--warning">
                                                    <Shield size={18} />
                                                    Authentification à deux facteurs désactivée
                                                </div>
                                            )}
                                        </div>
                                        <button
                                            className="btn btn--primary"
                                            onClick={() => navigate('/compte/2fa')}
                                        >
                                            {user.twoFactorEnabled ? 'Gérer la 2FA' : 'Activer la 2FA'}
                                        </button>
                                    </div>
                                </div>

                                {(!user.authProvider || user.authProvider === 'local') && (
                                    <div style={{ marginTop: '2rem' }}>
                                        <h3 style={{ marginBottom: '1.5rem' }}>Changer de mot de passe</h3>
                                        <form onSubmit={(e) => {
                                            e.preventDefault();
                                            setToast({ show: true, message: 'Fonctionnalité à venir', type: 'info' });
                                            setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
                                        }}>
                                            <div className="grid grid--2" style={{ gap: '1.5rem' }}>
                                                <div className="form-group">
                                                    <label className="form-label">Mot de passe actuel</label>
                                                    <input type="password" className="form-input" required />
                                                </div>
                                                <div className="form-group">
                                                    <label className="form-label">Nouveau mot de passe</label>
                                                    <input type="password" className="form-input" required minLength="8" />
                                                </div>
                                            </div>
                                            <div style={{ textAlign: 'right', marginTop: '1rem' }}>
                                                <button type="submit" className="btn btn--outline">
                                                    Mettre à jour le mot de passe
                                                </button>
                                            </div>
                                        </form>
                                    </div>
                                )}
                            </div>
                        )}
                    </main>
                </div>
            </div>

            <Toast message={toast.message} show={toast.show} type={toast.type} />
        </section>
    );
}
