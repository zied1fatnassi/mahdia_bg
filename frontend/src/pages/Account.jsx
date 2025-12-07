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
