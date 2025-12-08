import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Download } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';

const ResponseView = () => {
    const { id } = useParams();

    // Mock data
    const questionnaire = {
        title: 'User Satisfaction Survey',
        totalResponses: 45,
        questions: [
            { id: 1, text: 'How satisfied are you with our service?', type: 'multiple_choice', data: { 'Very Satisfied': 20, 'Satisfied': 15, 'Neutral': 5, 'Dissatisfied': 5 } },
            { id: 2, text: 'What features would you like to see?', type: 'text', responses: ['Dark mode', 'Mobile app', 'More templates', 'API access'] }
        ]
    };

    return (
        <div className="container mt-lg">
            <div className="flex items-center justify-between mb-lg">
                <div className="flex items-center gap-md">
                    <Link to="/questionnaires" className="text-muted hover:text-primary">
                        <ArrowLeft size={24} />
                    </Link>
                    <div>
                        <h1 className="text-3xl font-bold">{questionnaire.title}</h1>
                        <p className="text-muted">{questionnaire.totalResponses} Responses</p>
                    </div>
                </div>
                <Button variant="outline"><Download size={18} /> Export CSV</Button>
            </div>

            <div className="grid grid-cols-1 gap-lg">
                {questionnaire.questions.map((q, index) => (
                    <Card key={q.id}>
                        <h3 className="font-bold text-lg mb-md">{index + 1}. {q.text}</h3>

                        {q.type === 'multiple_choice' ? (
                            <div className="space-y-sm">
                                {Object.entries(q.data).map(([option, count]) => (
                                    <div key={option}>
                                        <div className="flex justify-between text-sm mb-xs">
                                            <span>{option}</span>
                                            <span className="font-semibold">{count} ({Math.round((count / questionnaire.totalResponses) * 100)}%)</span>
                                        </div>
                                        <div className="w-full bg-gray-100 rounded-full h-2.5">
                                            <div
                                                className="bg-primary h-2.5 rounded-full"
                                                style={{ width: `${(count / questionnaire.totalResponses) * 100}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-gray-50 p-md rounded-lg max-h-60 overflow-y-auto">
                                <ul className="list-disc pl-md space-y-xs">
                                    {q.responses.map((resp, i) => (
                                        <li key={i} className="text-sm">{resp}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default ResponseView;
