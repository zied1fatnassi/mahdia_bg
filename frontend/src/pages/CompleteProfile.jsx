import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Toast } from '../components/UI';

export default function CompleteProfile() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
    const [user, setUser] = useState(null);

    // Form state
    const [isStudent, setIsStudent] = useState(false);

    useEffect(() => {
        const stored = localStorage.getItem('mbg_user');
        if (!stored) {
            navigate('/auth');
            return;
        }
        setUser(JSON.parse(stored));
    }, [navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData(e.target);
        const profileData = {
            phoneNumber: formData.get('phoneNumber'),
            isStudent: isStudent,
            institute: isStudent ? formData.get('institute') : '',
            studentLevel: isStudent ? formData.get('studentLevel') : ''
        };

        try {
            // Simulate API call to update user profile
            // In a real app: await authService.updateProfile(profileData);
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Update local user data
            if (user) {
                const updatedUser = { ...user, ...profileData };
                if (updatedUser.user) {
                    updatedUser.user = { ...updatedUser.user, ...profileData };
                }
                localStorage.setItem('mbg_user', JSON.stringify(updatedUser));
            }

            setToast({ show: true, message: 'Profil complété avec succès !', type: 'success' });
            
            setTimeout(() => {
                navigate('/compte');
                window.location.reload();
            }, 1500);

        } catch (error) {
            setToast({ show: true, message: 'Erreur lors de la mise à jour du profil', type: 'error' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="section">
            <div className="container" style={{ maxWidth: '600px' }}>
                <div className="card">
                    <div className="card__content">
                        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                            <h2 className="card__title">Finaliser votre inscription</h2>
                            <p className="card__excerpt" style={{ marginTop: '0.5rem' }}>
                                Quelques informations supplémentaires pour mieux vous connaître.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit}>
                            {/* Phone Number */}
                            <div className="form-group">
                                <label className="form-label">Numéro de téléphone</label>
                                <input
                                    type="tel"
                                    className="form-input"
                                    name="phoneNumber"
                                    placeholder="+216 00 000 000"
                                    pattern="[0-9+\s-]*"
                                    required
                                />
                            </div>

                            {/* Student Status */}
                            <div className="form-group">
                                <label className="form-label">Êtes-vous étudiant ?</label>
                                <div className="form-radio-group">
                                    <label className="form-radio">
                                        <input
                                            type="radio"
                                            name="isStudent"
                                            checked={isStudent === true}
                                            onChange={() => setIsStudent(true)}
                                        />
                                        <span>Oui</span>
                                    </label>
                                    <label className="form-radio">
                                        <input
                                            type="radio"
                                            name="isStudent"
                                            checked={isStudent === false}
                                            onChange={() => setIsStudent(false)}
                                        />
                                        <span>Non</span>
                                    </label>
                                </div>
                            </div>

                            {/* Student Specific Fields */}
                            {isStudent && (
                                <div style={{ 
                                    padding: '1.5rem', 
                                    background: 'var(--bg-base)', 
                                    borderRadius: 'var(--radius-md)',
                                    marginBottom: '1.5rem',
                                    border: '1px solid var(--border-color)',
                                    animation: 'fadeIn 0.3s ease-in-out'
                                }}>
                                    <div className="form-group">
                                        <label className="form-label">Établissement / Institut</label>
                                        <input
                                            type="text"
                                            className="form-input"
                                            name="institute"
                                            placeholder="Ex: ISIM Mahdia, ISET..."
                                            required={isStudent}
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Niveau d'études</label>
                                        <select 
                                            className="form-select" 
                                            name="studentLevel"
                                            required={isStudent}
                                        >
                                            <option value="">Sélectionner votre niveau</option>
                                            <option value="licence1">1ère année Licence</option>
                                            <option value="licence2">2ème année Licence</option>
                                            <option value="licence3">3ème année Licence</option>
                                            <option value="master1">1ère année Master</option>
                                            <option value="master2">2ème année Master</option>
                                            <option value="cycle_ingenieur">Cycle Ingénieur</option>
                                            <option value="doctorat">Doctorat</option>
                                            <option value="autre">Autre</option>
                                        </select>
                                    </div>
                                </div>
                            )}

                            <div style={{ marginTop: '2rem' }}>
                                <button
                                    type="submit"
                                    className="btn btn--primary btn--block"
                                    disabled={loading}
                                >
                                    {loading ? 'Enregistrement...' : 'Terminer l\'inscription'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            
            <Toast message={toast.message} show={toast.show} type={toast.type} />
            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(-10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </section>
    );
}
