import { useState, useEffect } from 'react';
import { questionnaires } from '../data/mockData';
import { ProgressBar, Toast } from '../components/UI';
import { CheckCircleIcon, StarIcon } from '../components/Icons';

export default function Questionnaire() {
    const [answers, setAnswers] = useState({});
    const [submitted, setSubmitted] = useState(false);
    const [toast, setToast] = useState({ show: false, message: '' });

    const questionnaire = questionnaires[1]; // Satisfaction survey
    const totalQuestions = questionnaire.questions.length;

    // Calculate progress
    const answeredCount = Object.keys(answers).length;
    const progress = (answeredCount / totalQuestions) * 100;

    // Autosave to localStorage
    useEffect(() => {
        const saved = localStorage.getItem('mbg_questionnaire_' + questionnaire.id);
        if (saved) setAnswers(JSON.parse(saved));
    }, [questionnaire.id]);

    useEffect(() => {
        localStorage.setItem('mbg_questionnaire_' + questionnaire.id, JSON.stringify(answers));
    }, [answers, questionnaire.id]);

    const handleChange = (questionId, value) => {
        setAnswers(prev => ({ ...prev, [questionId]: value }));
    };

    const handleMultipleChoice = (questionId, option, checked) => {
        setAnswers(prev => {
            const current = prev[questionId] || [];
            return {
                ...prev,
                [questionId]: checked
                    ? [...current, option]
                    : current.filter(o => o !== option)
            };
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setToast({ show: true, message: 'Merci pour vos réponses !' });
        setTimeout(() => setToast({ show: false, message: '' }), 3000);
    };

    const renderQuestion = (question) => {
        switch (question.type) {
            case 'text':
                return (
                    <input
                        type="text"
                        className="form-input"
                        value={answers[question.id] || ''}
                        onChange={(e) => handleChange(question.id, e.target.value)}
                        required={question.required}
                    />
                );

            case 'textarea':
                return (
                    <textarea
                        className="form-textarea"
                        value={answers[question.id] || ''}
                        onChange={(e) => handleChange(question.id, e.target.value)}
                        required={question.required}
                    />
                );

            case 'rating':
                return (
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        {[1, 2, 3, 4, 5].map(n => (
                            <label key={n} className="form-radio" style={{ flexDirection: 'column', textAlign: 'center' }}>
                                <input
                                    type="radio"
                                    name={question.id}
                                    value={n}
                                    checked={answers[question.id] === n}
                                    onChange={() => handleChange(question.id, n)}
                                    required={question.required}
                                />
                                <span style={{ display: 'flex', gap: '2px', color: 'var(--accent)' }}>
                                    {Array.from({ length: n }, (_, i) => <StarIcon key={i} size={20} />)}
                                </span>
                            </label>
                        ))}
                    </div>
                );

            case 'single_choice':
                return (
                    <div>
                        {question.options.map(option => (
                            <label key={option} className="form-radio" style={{ display: 'block', marginBottom: '0.5rem' }}>
                                <input
                                    type="radio"
                                    name={question.id}
                                    value={option}
                                    checked={answers[question.id] === option}
                                    onChange={() => handleChange(question.id, option)}
                                    required={question.required}
                                />
                                {option}
                            </label>
                        ))}
                    </div>
                );

            case 'multiple_choice':
                return (
                    <div>
                        {question.options.map(option => (
                            <label key={option} className="form-checkbox" style={{ display: 'block', marginBottom: '0.5rem' }}>
                                <input
                                    type="checkbox"
                                    value={option}
                                    checked={(answers[question.id] || []).includes(option)}
                                    onChange={(e) => handleMultipleChoice(question.id, option, e.target.checked)}
                                />
                                {option}
                            </label>
                        ))}
                    </div>
                );

            case 'boolean':
                return (
                    <label className="form-checkbox">
                        <input
                            type="checkbox"
                            checked={answers[question.id] || false}
                            onChange={(e) => handleChange(question.id, e.target.checked)}
                            required={question.required}
                        />
                        <span>Oui</span>
                    </label>
                );

            default:
                return null;
        }
    };

    if (submitted) {
        return (
            <section className="section">
                <div className="container container--narrow text-center">
                    <div style={{ marginBottom: '1.5rem', color: 'var(--accent)' }}><CheckCircleIcon size={64} /></div>
                    <h1>Merci !</h1>
                    <p style={{ marginBottom: '2rem', color: 'var(--text-secondary)' }}>
                        Vos réponses ont été enregistrées.
                    </p>

                    <div style={{ textAlign: 'left', background: 'var(--bg-section)', padding: '2rem', borderRadius: '12px' }}>
                        <h3>Récapitulatif de vos réponses :</h3>
                        {questionnaire.questions.map(q => (
                            <div key={q.id} style={{ marginTop: '1rem' }}>
                                <strong>{q.label}</strong>
                                <p style={{ color: 'var(--text-secondary)' }}>
                                    {Array.isArray(answers[q.id])
                                        ? answers[q.id].join(', ')
                                        : answers[q.id]?.toString() || 'Non répondu'}
                                </p>
                            </div>
                        ))}
                    </div>

                    <button
                        className="btn btn--primary"
                        style={{ marginTop: '2rem' }}
                        onClick={() => { setSubmitted(false); setAnswers({}); }}
                    >
                        Nouveau questionnaire
                    </button>
                </div>
            </section>
        );
    }

    return (
        <section className="section">
            <div className="container container--narrow">
                <h1>{questionnaire.title}</h1>
                <p style={{ marginBottom: '2rem', color: 'var(--text-secondary)' }}>
                    {questionnaire.description}
                </p>

                <ProgressBar percent={progress} />
                <p style={{ textAlign: 'right', fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>
                    {answeredCount} / {totalQuestions} questions
                </p>

                <form onSubmit={handleSubmit}>
                    {questionnaire.questions.map((question, index) => (
                        <div key={question.id} className="form-group" style={{ marginBottom: '2rem' }}>
                            <label className={`form-label ${question.required ? 'form-label--required' : ''}`}>
                                {index + 1}. {question.label}
                            </label>
                            {renderQuestion(question)}
                        </div>
                    ))}

                    <button type="submit" className="btn btn--primary btn--lg">
                        Soumettre
                    </button>
                </form>
            </div>

            <Toast message={toast.message} show={toast.show} type="success" />
        </section>
    );
}
