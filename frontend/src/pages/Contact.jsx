import { useState } from 'react';
import { Stepper, Toast } from '../components/UI';

export default function Contact() {
    const [currentStep, setCurrentStep] = useState(0);
    const [formData, setFormData] = useState({
        profile: '',
        interests: [],
        name: '',
        email: '',
        phone: '',
        city: '',
        organization: '',
        message: '',
        consent: false,
        honeypot: ''
    });
    const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

    const steps = ['Profil', 'Intérêt', 'Coordonnées', 'Message'];

    const profiles = ['Entrepreneur', 'Étudiant', 'Institution', 'Autre'];
    const interestOptions = ['Économie bleue', 'Économie verte', 'Économie circulaire', 'Ateliers', 'Mentorat', 'Médias'];

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        if (type === 'checkbox' && name === 'interests') {
            setFormData(prev => ({
                ...prev,
                interests: checked
                    ? [...prev.interests, value]
                    : prev.interests.filter(i => i !== value)
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: type === 'checkbox' ? checked : value
            }));
        }
    };

    const validateStep = () => {
        switch (currentStep) {
            case 0: return formData.profile !== '';
            case 1: return formData.interests.length > 0;
            case 2: return formData.name && formData.email;
            case 3: return formData.message && formData.consent;
            default: return true;
        }
    };

    const nextStep = () => {
        if (validateStep()) {
            setCurrentStep(prev => Math.min(prev + 1, 3));
        } else {
            setToast({ show: true, message: 'Veuillez remplir les champs requis', type: 'error' });
            setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
        }
    };

    const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 0));

    const handleSubmit = (e) => {
        e.preventDefault();

        // Honeypot check
        if (formData.honeypot) return;

        if (!validateStep()) {
            setToast({ show: true, message: 'Veuillez remplir tous les champs requis', type: 'error' });
            return;
        }

        // Simulate submission
        console.log('Form submitted:', formData);
        setToast({ show: true, message: 'Message envoyé avec succès ! Nous vous répondrons bientôt.', type: 'success' });

        // Reset form
        setFormData({
            profile: '', interests: [], name: '', email: '', phone: '',
            city: '', organization: '', message: '', consent: false, honeypot: ''
        });
        setCurrentStep(0);

        setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 4000);
    };

    return (
        <section className="section">
            <div className="container container--narrow">
                <h1>Contact</h1>
                <p style={{ marginBottom: '3rem', color: 'var(--text-secondary)' }}>
                    Remplissez ce formulaire et nous vous recontacterons rapidement.
                </p>

                <Stepper steps={steps} currentStep={currentStep} />

                <form onSubmit={handleSubmit}>
                    {/* Honeypot */}
                    <input
                        type="text"
                        name="honeypot"
                        value={formData.honeypot}
                        onChange={handleInputChange}
                        style={{ display: 'none' }}
                        tabIndex="-1"
                        autoComplete="off"
                    />

                    {/* Step 0: Profile */}
                    {currentStep === 0 && (
                        <div>
                            <h2>Quel est votre profil ?</h2>
                            {profiles.map(profile => (
                                <label
                                    key={profile}
                                    className="form-radio"
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        padding: '0.75rem 1rem',
                                        border: `2px solid ${formData.profile === profile ? 'var(--color-primary)' : 'var(--border-color)'}`,
                                        borderRadius: '8px',
                                        marginBottom: '0.5rem',
                                        cursor: 'pointer',
                                        background: formData.profile === profile ? 'rgba(0, 150, 136, 0.08)' : 'transparent',
                                        transition: 'all 0.2s ease'
                                    }}
                                >
                                    <input
                                        type="radio"
                                        name="profile"
                                        value={profile}
                                        checked={formData.profile === profile}
                                        onChange={handleInputChange}
                                        style={{ marginRight: '0.75rem' }}
                                    />
                                    {profile}
                                </label>
                            ))}
                        </div>
                    )}

                    {/* Step 1: Interests */}
                    {currentStep === 1 && (
                        <div>
                            <h2>Domaines d'intérêt</h2>
                            <div style={{ display: 'grid', gap: '0.5rem' }}>
                                {interestOptions.map(interest => (
                                    <label
                                        key={interest}
                                        className="form-checkbox"
                                        style={{ 
                                            display: 'flex',
                                            alignItems: 'center',
                                            padding: '0.75rem 1rem',
                                            border: `2px solid ${formData.interests.includes(interest) ? 'var(--color-primary)' : 'var(--border-color)'}`,
                                            borderRadius: '8px',
                                            cursor: 'pointer',
                                            background: formData.interests.includes(interest) ? 'rgba(0, 150, 136, 0.08)' : 'transparent',
                                            transition: 'all 0.2s ease'
                                        }}
                                    >
                                        <input
                                            type="checkbox"
                                            name="interests"
                                            value={interest}
                                            checked={formData.interests.includes(interest)}
                                            onChange={handleInputChange}
                                            style={{ marginRight: '0.75rem' }}
                                        />
                                        {interest}
                                    </label>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Step 2: Contact Info */}
                    {currentStep === 2 && (
                        <div>
                            <h2>Vos coordonnées</h2>
                            <div className="form-group">
                                <label className="form-label form-label--required">Nom</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label form-label--required">Email</label>
                                <input
                                    type="email"
                                    className="form-input"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Téléphone</label>
                                <input
                                    type="tel"
                                    className="form-input"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                />
                            </div>
                            <div className="grid grid--2">
                                <div className="form-group">
                                    <label className="form-label">Ville</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        name="city"
                                        value={formData.city}
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Organisation</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        name="organization"
                                        value={formData.organization}
                                        onChange={handleInputChange}
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Message */}
                    {currentStep === 3 && (
                        <div>
                            <h2>Votre message</h2>
                            <div className="form-group">
                                <label className="form-label form-label--required">Message</label>
                                <textarea
                                    className="form-textarea"
                                    name="message"
                                    rows="5"
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    required
                                ></textarea>
                            </div>
                            <label className="form-checkbox">
                                <input
                                    type="checkbox"
                                    name="consent"
                                    checked={formData.consent}
                                    onChange={handleInputChange}
                                    required
                                />
                                <span>J'accepte la politique de confidentialité</span>
                            </label>
                        </div>
                    )}

                    {/* Navigation Buttons */}
                    <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                        {currentStep > 0 && (
                            <button type="button" className="btn btn--outline" onClick={prevStep}>
                                Précédent
                            </button>
                        )}
                        {currentStep < 3 && (
                            <button type="button" className="btn btn--primary" onClick={nextStep}>
                                Suivant
                            </button>
                        )}
                        {currentStep === 3 && (
                            <button type="submit" className="btn btn--primary">
                                Envoyer
                            </button>
                        )}
                    </div>
                </form>
            </div>

            <Toast message={toast.message} show={toast.show} type={toast.type} />
        </section>
    );
}
