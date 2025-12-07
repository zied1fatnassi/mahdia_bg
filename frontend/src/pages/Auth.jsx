import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Toast } from '../components/UI';
import { CheckCircleIcon } from '../components/Icons';
import { authService, questionnaireService } from '../services';

export default function Auth() {
    const [activeTab, setActiveTab] = useState('login');
    const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // Multi-step registration
    const [registrationStep, setRegistrationStep] = useState(1); // 1 = credentials, 2 = questionnaire
    const [questionnaire, setQuestionnaire] = useState(null);
    const [questionnaireAnswers, setQuestionnaireAnswers] = useState({});
    const [registrationData, setRegistrationData] = useState(null);

    // Fetch questionnaire on mount
    useEffect(() => {
        const fetchQuestionnaire = async () => {
            try {
                const response = await questionnaireService.getRegistrationQuestionnaire();
                if (response.success && response.data) {
                    setQuestionnaire(response.data);
                }
            } catch (error) {
                console.log('No registration questionnaire found');
            }
        };
        fetchQuestionnaire();
    }, []);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        const formData = new FormData(e.target);
        const credentials = {
            email: formData.get('email'),
            password: formData.get('password')
        };

        try {
            const response = await authService.login(credentials);
            
            if (response.success) {
                if (response.requires2FA) {
                    // Redirect to 2FA verification
                    setToast({ show: true, message: 'Code 2FA requis', type: 'info' });
                    setTimeout(() => {
                        navigate(`/auth/2fa?email=${encodeURIComponent(response.email)}`);
                    }, 1000);
                } else if (response.requiresQuestionnaire || response.data?.tempToken) {
                    setToast({ show: true, message: 'Veuillez compléter le questionnaire', type: 'info' });
                    setTimeout(() => {
                        navigate('/questionnaire');
                    }, 1000);
                } else {
                    // Check if user is admin/superadmin
                    const userRole = response.data?.role || response.data?.user?.role;
                    const isAdmin = userRole === 'superadmin' || userRole === 'admin' || userRole === 'analyst' || userRole === 'moderator';
                    
                    setToast({ show: true, message: 'Connexion réussie !', type: 'success' });
                    setTimeout(() => {
                        if (isAdmin) {
                            navigate('/admin');
                        } else {
                            navigate('/compte');
                        }
                        window.location.reload();
                    }, 1000);
                }
            }
        } catch (error) {
            setToast({ show: true, message: error.message || 'Erreur de connexion', type: 'error' });
            setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
        } finally {
            setLoading(false);
        }
    };

    // Step 1: Handle credentials submission
    const handleCredentialsSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        const formData = new FormData(e.target);

        if (formData.get('password') !== formData.get('confirmPassword')) {
            setToast({ show: true, message: 'Les mots de passe ne correspondent pas', type: 'error' });
            setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
            setLoading(false);
            return;
        }

        const userData = {
            username: formData.get('name'),
            email: formData.get('email'),
            password: formData.get('password')
        };

        try {
            const response = await authService.register(userData);
            
            if (response.success) {
                setRegistrationData(response);
                
                // If questionnaire is required and available, show step 2
                if ((response.requiresQuestionnaire || response.data?.tempToken) && response.questionnaire) {
                    setQuestionnaire(response.questionnaire);
                    setRegistrationStep(2);
                    setToast({ show: true, message: 'Compte créé ! Veuillez compléter le formulaire', type: 'success' });
                } else if (questionnaire) {
                    // Use pre-fetched questionnaire
                    setRegistrationStep(2);
                    setToast({ show: true, message: 'Compte créé ! Veuillez compléter le formulaire', type: 'success' });
                } else {
                    // No questionnaire, registration complete
                    setToast({ show: true, message: 'Compte créé avec succès !', type: 'success' });
                    setTimeout(() => {
                        navigate('/compte');
                        window.location.reload();
                    }, 1000);
                }
            }
        } catch (error) {
            setToast({ show: true, message: error.message || 'Erreur lors de la création du compte', type: 'error' });
            setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
        } finally {
            setLoading(false);
        }
    };

    // Step 2: Handle questionnaire submission
    const handleQuestionnaireSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        // Convert answers object to array format expected by backend
        // Backend expects { question: questionId, answer: value }
        const answers = Object.entries(questionnaireAnswers).map(([questionId, answer]) => ({
            question: questionId,
            answer
        }));

        try {
            const response = await authService.completeQuestionnaire(answers);
            
            if (response.success) {
                setToast({ show: true, message: 'Inscription terminée avec succès !', type: 'success' });
                setTimeout(() => {
                    navigate('/compte');
                    window.location.reload();
                }, 1000);
            }
        } catch (error) {
            setToast({ show: true, message: error.message || 'Erreur lors de la soumission', type: 'error' });
            setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
        } finally {
            setLoading(false);
        }
    };

    // Handle answer change
    const handleAnswerChange = (questionId, value) => {
        setQuestionnaireAnswers(prev => ({
            ...prev,
            [questionId]: value
        }));
    };

    // Render question based on type
    const renderQuestion = (question) => {
        const questionId = question._id || question.id;
        
        switch (question.type) {
            case 'text':
                return (
                    <input
                        type="text"
                        className="form-input"
                        value={questionnaireAnswers[questionId] || ''}
                        onChange={(e) => handleAnswerChange(questionId, e.target.value)}
                        required={question.isRequired}
                    />
                );
            
            case 'single_choice':
                return (
                    <div className="form-radio-group">
                        {question.options?.map((option, idx) => (
                            <label key={idx} className="form-radio">
                                <input
                                    type="radio"
                                    name={questionId}
                                    value={option}
                                    checked={questionnaireAnswers[questionId] === option}
                                    onChange={(e) => handleAnswerChange(questionId, e.target.value)}
                                    required={question.isRequired}
                                />
                                <span>{option}</span>
                            </label>
                        ))}
                    </div>
                );
            
            case 'multiple_choice':
                return (
                    <div className="form-checkbox-group">
                        {question.options?.map((option, idx) => (
                            <label key={idx} className="form-checkbox">
                                <input
                                    type="checkbox"
                                    value={option}
                                    checked={(questionnaireAnswers[questionId] || []).includes(option)}
                                    onChange={(e) => {
                                        const current = questionnaireAnswers[questionId] || [];
                                        if (e.target.checked) {
                                            handleAnswerChange(questionId, [...current, option]);
                                        } else {
                                            handleAnswerChange(questionId, current.filter(v => v !== option));
                                        }
                                    }}
                                />
                                <span>{option}</span>
                            </label>
                        ))}
                    </div>
                );
            
            case 'boolean':
                return (
                    <div className="form-radio-group">
                        <label className="form-radio">
                            <input
                                type="radio"
                                name={questionId}
                                value="true"
                                checked={questionnaireAnswers[questionId] === 'true'}
                                onChange={(e) => handleAnswerChange(questionId, e.target.value)}
                                required={question.isRequired}
                            />
                            <span>Oui</span>
                        </label>
                        <label className="form-radio">
                            <input
                                type="radio"
                                name={questionId}
                                value="false"
                                checked={questionnaireAnswers[questionId] === 'false'}
                                onChange={(e) => handleAnswerChange(questionId, e.target.value)}
                            />
                            <span>Non</span>
                        </label>
                    </div>
                );
            
            case 'date':
                return (
                    <input
                        type="date"
                        className="form-input"
                        value={questionnaireAnswers[questionId] || ''}
                        onChange={(e) => handleAnswerChange(questionId, e.target.value)}
                        required={question.isRequired}
                    />
                );
            
            case 'rating':
                return (
                    <div className="form-rating">
                        {[1, 2, 3, 4, 5].map((num) => (
                            <label key={num} className="form-rating-option">
                                <input
                                    type="radio"
                                    name={questionId}
                                    value={num}
                                    checked={questionnaireAnswers[questionId] === String(num)}
                                    onChange={(e) => handleAnswerChange(questionId, e.target.value)}
                                    required={question.isRequired}
                                />
                                <span>{num}</span>
                            </label>
                        ))}
                    </div>
                );
            
            default:
                return (
                    <input
                        type="text"
                        className="form-input"
                        value={questionnaireAnswers[questionId] || ''}
                        onChange={(e) => handleAnswerChange(questionId, e.target.value)}
                        required={question.isRequired}
                    />
                );
        }
    };

    // Reset to step 1 when switching tabs
    const handleTabChange = (tab) => {
        setActiveTab(tab);
        setRegistrationStep(1);
        setQuestionnaireAnswers({});
    };

    return (
        <section className="section">
            <div className="container container--narrow">
                <div className="tabs">
                    <ul className="tabs__list" role="tablist">
                        <li>
                            <button
                                className={`tabs__tab ${activeTab === 'login' ? 'tabs__tab--active' : ''}`}
                                onClick={() => handleTabChange('login')}
                                role="tab"
                            >
                                Connexion
                            </button>
                        </li>
                        <li>
                            <button
                                className={`tabs__tab ${activeTab === 'register' ? 'tabs__tab--active' : ''}`}
                                onClick={() => handleTabChange('register')}
                                role="tab"
                            >
                                Créer un compte
                            </button>
                        </li>
                    </ul>
                </div>

                {/* Login Form */}
                {activeTab === 'login' && (
                    <div>
                        {/* OAuth Buttons */}
                        <div style={{ marginBottom: '1.5rem' }}>
                            <a 
                                href="http://localhost:5000/api/auth/google"
                                className="btn btn--block"
                                style={{ 
                                    marginBottom: '0.75rem',
                                    backgroundColor: 'white',
                                    border: '1px solid #ddd',
                                    color: '#333',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.5rem'
                                }}
                            >
                                <svg width="18" height="18" viewBox="0 0 18 18">
                                    <path fill="#4285F4" d="M16.51 8H8.98v3h4.3c-.18 1-.74 1.48-1.6 2.04v2.01h2.6a7.8 7.8 0 0 0 2.38-5.88c0-.57-.05-.66-.15-1.18z"/>
                                    <path fill="#34A853" d="M8.98 17c2.16 0 3.97-.72 5.3-1.94l-2.6-2a4.8 4.8 0 0 1-7.18-2.54H1.83v2.07A8 8 0 0 0 8.98 17z"/>
                                    <path fill="#FBBC05" d="M4.5 10.52a4.8 4.8 0 0 1 0-3.04V5.41H1.83a8 8 0 0 0 0 7.18l2.67-2.07z"/>
                                    <path fill="#EA4335" d="M8.98 4.18c1.17 0 2.23.4 3.06 1.2l2.3-2.3A8 8 0 0 0 1.83 5.4L4.5 7.49a4.77 4.77 0 0 1 4.48-3.3z"/>
                                </svg>
                                Continuer avec Google
                            </a>
                            <a 
                                href="http://localhost:5000/api/auth/microsoft"
                                className="btn btn--block"
                                style={{ 
                                    backgroundColor: 'white',
                                    border: '1px solid #ddd',
                                    color: '#333',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.5rem'
                                }}
                            >
                                <svg width="18" height="18" viewBox="0 0 23 23">
                                    <path fill="#f25022" d="M0 0h11v11H0z"/>
                                    <path fill="#00a4ef" d="M12 0h11v11H12z"/>
                                    <path fill="#7fba00" d="M0 12h11v11H0z"/>
                                    <path fill="#ffb900" d="M12 12h11v11H12z"/>
                                </svg>
                                Continuer avec Microsoft
                            </a>
                        </div>

                        {/* Divider */}
                        <div style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            margin: '1.5rem 0',
                            gap: '1rem'
                        }}>
                            <div style={{ flex: 1, height: '1px', backgroundColor: '#ddd' }}></div>
                            <span style={{ color: '#666', fontSize: '0.875rem' }}>OU</span>
                            <div style={{ flex: 1, height: '1px', backgroundColor: '#ddd' }}></div>
                        </div>

                        <form onSubmit={handleLogin}>
                            <div className="form-group">
                                <label className="form-label">Email</label>
                                <input type="email" className="form-input" name="email" required />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Mot de passe</label>
                                <input type="password" className="form-input" name="password" required />
                            </div>
                            <label className="form-checkbox" style={{ marginBottom: '1.5rem' }}>
                                <input type="checkbox" name="remember" />
                                <span>Se souvenir de moi</span>
                            </label>
                            <button type="submit" className="btn btn--primary btn--block" disabled={loading}>
                                {loading ? 'Connexion...' : 'Se connecter'}
                            </button>
                            <p style={{ marginTop: '1rem', textAlign: 'center' }}>
                                <a href="#" style={{ fontSize: '0.875rem' }}>Mot de passe oublié ?</a>
                            </p>
                        </form>
                    </div>
                )}

                {/* Register Form - Step 1: Credentials */}
                {activeTab === 'register' && registrationStep === 1 && (
                    <form onSubmit={handleCredentialsSubmit}>
                        <div className="form-group">
                            <label className="form-label">Nom complet</label>
                            <input type="text" className="form-input" name="name" required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Email</label>
                            <input type="email" className="form-input" name="email" required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Mot de passe</label>
                            <input type="password" className="form-input" name="password" required minLength="8" />
                            <p className="form-hint">Minimum 8 caractères</p>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Confirmer le mot de passe</label>
                            <input type="password" className="form-input" name="confirmPassword" required />
                        </div>
                        <button type="submit" className="btn btn--primary btn--block" disabled={loading}>
                            {loading ? 'Création...' : 'Continuer'}
                        </button>
                    </form>
                )}

                {/* Register Form - Step 2: Questionnaire */}
                {activeTab === 'register' && registrationStep === 2 && questionnaire && (
                    <form onSubmit={handleQuestionnaireSubmit}>
                        <div style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
                            <h3 style={{ marginBottom: '0.5rem' }}>{questionnaire.title || 'Complétez votre profil'}</h3>
                            {questionnaire.description && (
                                <p style={{ color: '#666', fontSize: '0.9rem' }}>{questionnaire.description}</p>
                            )}
                        </div>

                        {/* Progress indicator */}
                        <div style={{ 
                            display: 'flex', 
                            justifyContent: 'center', 
                            gap: '0.5rem', 
                            marginBottom: '2rem' 
                        }}>
                            <span style={{ 
                                width: '30px', 
                                height: '30px', 
                                borderRadius: '50%', 
                                background: '#4CAF50', 
                                color: 'white',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '0.875rem'
                            }}><CheckCircleIcon size={18} /></span>
                            <span style={{ 
                                width: '50px', 
                                height: '2px', 
                                background: '#4CAF50', 
                                alignSelf: 'center' 
                            }}></span>
                            <span style={{ 
                                width: '30px', 
                                height: '30px', 
                                borderRadius: '50%', 
                                background: '#2196F3', 
                                color: 'white',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '0.875rem'
                            }}>2</span>
                        </div>

                        {(questionnaire.questions || []).map((question, index) => (
                            <div className="form-group" key={question._id || question.id || index}>
                                <label className="form-label">
                                    {question.text}
                                    {question.isRequired && <span style={{ color: 'red' }}> *</span>}
                                </label>
                                {renderQuestion(question)}
                            </div>
                        ))}

                        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                            <button 
                                type="button" 
                                className="btn btn--secondary"
                                onClick={() => setRegistrationStep(1)}
                                style={{ flex: 1 }}
                            >
                                Retour
                            </button>
                            <button 
                                type="submit" 
                                className="btn btn--primary"
                                disabled={loading}
                                style={{ flex: 2 }}
                            >
                                {loading ? 'Envoi...' : 'Terminer l\'inscription'}
                            </button>
                        </div>
                    </form>
                )}
            </div>

            <Toast message={toast.message} show={toast.show} type={toast.type} />
        </section>
    );
}
