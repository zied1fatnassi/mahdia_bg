import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Toast } from '../components/UI';

export default function Account() {
    const [user, setUser] = useState(null);
    const [activeTab, setActiveTab] = useState('profile');
    const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
    const [registrations, setRegistrations] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const stored = localStorage.getItem('mbg_user');
        if (stored) {
            setUser(JSON.parse(stored));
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
            name: formData.get('name'),
            email: formData.get('email'),
            bio: formData.get('bio'),
            city: formData.get('city')
        };
        localStorage.setItem('mbg_user', JSON.stringify(updatedUser));
        setUser(updatedUser);
        setToast({ show: true, message: 'Profil mis à jour !', type: 'success' });
        setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
    };

    const handleDeleteAccount = () => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer votre compte ? Cette action est irréversible.')) {
            localStorage.removeItem('mbg_user');
            localStorage.removeItem('mbg_registrations');
            navigate('/');
            window.location.reload();
        }
    };

    if (!user) {
        return (
            <section className="section">
                <div className="container text-center">
                    <h1>Accès refusé</h1>
                    <p>Veuillez vous connecter pour accéder à cette page.</p>
                </div>
            </section>
        );
    }

    return (
        <section className="section">
            <div className="container">
                <h1>Mon compte</h1>

                <div className="tabs">
                    <ul className="tabs__list" role="tablist">
                        <li>
                            <button
                                className={`tabs__tab ${activeTab === 'profile' ? 'tabs__tab--active' : ''}`}
                                onClick={() => setActiveTab('profile')}
                            >
                                Profil
                            </button>
                        </li>
                        <li>
                            <button
                                className={`tabs__tab ${activeTab === 'prefs' ? 'tabs__tab--active' : ''}`}
                                onClick={() => setActiveTab('prefs')}
                            >
                                Préférences
                            </button>
                        </li>
                        <li>
                            <button
                                className={`tabs__tab ${activeTab === 'registrations' ? 'tabs__tab--active' : ''}`}
                                onClick={() => setActiveTab('registrations')}
                            >
                                Mes inscriptions
                            </button>
                        </li>
                        <li>
                            <button
                                className={`tabs__tab ${activeTab === 'security' ? 'tabs__tab--active' : ''}`}
                                onClick={() => setActiveTab('security')}
                            >
                                Sécurité
                            </button>
                        </li>
                    </ul>
                </div>

                {/* Profile Tab */}
                {activeTab === 'profile' && (
                    <form onSubmit={handleSaveProfile}>
                        <div className="grid grid--2" style={{ gap: '2rem' }}>
                            <div>
                                <div className="form-group">
                                    <label className="form-label">Nom</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        name="name"
                                        defaultValue={user.name}
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Email</label>
                                    <input
                                        type="email"
                                        className="form-input"
                                        name="email"
                                        defaultValue={user.email}
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Ville</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        name="city"
                                        defaultValue={user.city || ''}
                                    />
                                </div>
                            </div>
                            <div>
                                <div className="form-group">
                                    <label className="form-label">Bio</label>
                                    <textarea
                                        className="form-textarea"
                                        name="bio"
                                        rows="5"
                                        defaultValue={user.bio || ''}
                                    ></textarea>
                                </div>
                            </div>
                        </div>
                        <button type="submit" className="btn btn--primary">Sauvegarder</button>
                    </form>
                )}

                {/* Preferences Tab */}
                {activeTab === 'prefs' && (
                    <div>
                        <h3>Notifications</h3>
                        <label className="form-checkbox" style={{ display: 'block', marginBottom: '1rem' }}>
                            <input type="checkbox" defaultChecked />
                            <span>Recevoir la newsletter</span>
                        </label>
                        <label className="form-checkbox" style={{ display: 'block', marginBottom: '1rem' }}>
                            <input type="checkbox" defaultChecked />
                            <span>Notifications des événements</span>
                        </label>
                        <label className="form-checkbox" style={{ display: 'block', marginBottom: '2rem' }}>
                            <input type="checkbox" />
                            <span>Notifications des nouveaux articles</span>
                        </label>
                        <button className="btn btn--primary">Sauvegarder</button>
                    </div>
                )}

                {/* Registrations Tab */}
                {activeTab === 'registrations' && (
                    <div>
                        {registrations.length > 0 ? (
                            <div className="table-container">
                                <table className="table">
                                    <thead>
                                        <tr>
                                            <th>Événement</th>
                                            <th>Date d'inscription</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {registrations.map((reg, i) => (
                                            <tr key={i}>
                                                <td>{reg.eventTitle}</td>
                                                <td>{new Date(reg.registeredAt).toLocaleDateString('fr-FR')}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <p style={{ color: 'var(--text-secondary)' }}>
                                Vous n'êtes inscrit à aucun événement.
                            </p>
                        )}
                    </div>
                )}

                {/* Security Tab */}
                {activeTab === 'security' && (
                    <div>
                        <h2 style={{ marginBottom: '1.5rem' }}>Sécurité du compte</h2>
                        
                        {/* 2FA Section */}
                        <div style={{ 
                            padding: '1.5rem', 
                            backgroundColor: '#f8f9fa', 
                            borderRadius: '8px',
                            marginBottom: '2rem'
                        }}>
                            <div style={{ 
                                display: 'flex', 
                                justifyContent: 'space-between', 
                                alignItems: 'center',
                                flexWrap: 'wrap',
                                gap: '1rem'
                            }}>
                                <div>
                                    <h3 style={{ marginBottom: '0.5rem' }}>Authentification à deux facteurs (2FA)</h3>
                                    <p style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                                        Renforcez la sécurité de votre compte avec une deuxième couche de protection
                                    </p>
                                    {user?.user?.twoFactorEnabled && (
                                        <span style={{ 
                                            display: 'inline-block',
                                            padding: '0.25rem 0.75rem',
                                            backgroundColor: '#4caf50',
                                            color: 'white',
                                            borderRadius: '4px',
                                            fontSize: '0.875rem',
                                            fontWeight: '500'
                                        }}>
                                            ✓ Activé
                                        </span>
                                    )}
                                    {!user?.user?.twoFactorEnabled && (
                                        <span style={{ 
                                            display: 'inline-block',
                                            padding: '0.25rem 0.75rem',
                                            backgroundColor: '#ff9800',
                                            color: 'white',
                                            borderRadius: '4px',
                                            fontSize: '0.875rem',
                                            fontWeight: '500'
                                        }}>
                                            Désactivé
                                        </span>
                                    )}
                                </div>
                                <button 
                                    className="btn btn--primary"
                                    onClick={() => navigate('/compte/2fa')}
                                >
                                    Gérer 2FA
                                </button>
                            </div>
                        </div>

                        {/* OAuth Provider Info */}
                        {user?.user?.authProvider && user.user.authProvider !== 'local' && (
                            <div style={{ 
                                padding: '1.5rem', 
                                backgroundColor: '#e3f2fd', 
                                borderRadius: '8px',
                                marginBottom: '2rem'
                            }}>
                                <h3 style={{ marginBottom: '0.5rem' }}>Fournisseur d'authentification</h3>
                                <p style={{ color: 'var(--text-secondary)' }}>
                                    Vous vous connectez avec <strong style={{ textTransform: 'capitalize' }}>{user.user.authProvider}</strong>
                                </p>
                            </div>
                        )}

                        {/* Password Change (for local auth only) */}
                        {(!user?.user?.authProvider || user.user.authProvider === 'local') && (
                            <div>
                                <h3 style={{ marginBottom: '1rem' }}>Modifier le mot de passe</h3>
                                <form onSubmit={(e) => {
                                    e.preventDefault();
                                    setToast({ show: true, message: 'Fonctionnalité à venir', type: 'info' });
                                    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
                                }}>
                                    <div className="form-group">
                                        <label className="form-label">Mot de passe actuel</label>
                                        <input
                                            type="password"
                                            className="form-input"
                                            name="currentPassword"
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Nouveau mot de passe</label>
                                        <input
                                            type="password"
                                            className="form-input"
                                            name="newPassword"
                                            required
                                            minLength="8"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Confirmer le nouveau mot de passe</label>
                                        <input
                                            type="password"
                                            className="form-input"
                                            name="confirmPassword"
                                            required
                                            minLength="8"
                                        />
                                    </div>
                                    <button type="submit" className="btn btn--primary">
                                        Modifier le mot de passe
                                    </button>
                                </form>
                            </div>
                        )}
                    </div>
                )}

                {/* Danger Zone */}
                <div style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid #dde3e7' }}>
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        <button className="btn btn--outline" onClick={handleLogout}>
                            Déconnexion
                        </button>
                        <button
                            className="btn btn--ghost"
                            style={{ color: '#c62828' }}
                            onClick={handleDeleteAccount}
                        >
                            Supprimer mon compte
                        </button>
                    </div>
                </div>
            </div>

            <Toast message={toast.message} show={toast.show} type={toast.type} />
        </section>
    );
}
