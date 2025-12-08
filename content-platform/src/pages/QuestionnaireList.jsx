import { useState } from 'react';
import { Plus, FileText, CheckCircle, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';

const QuestionnaireList = () => {
    const [questionnaires, setQuestionnaires] = useState([
        { id: 1, title: 'User Satisfaction Survey', description: 'Feedback on the new platform features.', status: 'Active', responses: 45, date: 'Oct 25, 2023' },
        { id: 2, title: 'Event Feedback', description: 'Feedback for the Web Dev Summit.', status: 'Closed', responses: 120, date: 'Nov 16, 2023' },
        { id: 3, title: 'Feature Request Poll', description: 'Vote on the next features to implement.', status: 'Draft', responses: 0, date: 'Nov 20, 2023' },
    ]);

    return (
        <div className="container mt-lg">
            <div className="flex justify-between items-center mb-lg">
                <div>
                    <h1 className="text-3xl font-bold mb-xs">Questionnaires</h1>
                    <p className="text-muted">Manage and create surveys and polls.</p>
                </div>
                <Link to="/questionnaires/new">
                    <Button><Plus size={18} /> Create New</Button>
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
                {questionnaires.map((q) => (
                    <Card key={q.id} className="flex flex-col h-full">
                        <div className="flex justify-between items-start mb-md">
                            <div className={`p-2 rounded-lg ${q.status === 'Active' ? 'bg-green-50 text-green-600' : q.status === 'Closed' ? 'bg-gray-100 text-gray-500' : 'bg-yellow-50 text-yellow-600'}`}>
                                <FileText size={24} />
                            </div>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${q.status === 'Active' ? 'bg-green-100 text-green-700' : q.status === 'Closed' ? 'bg-gray-100 text-gray-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                {q.status}
                            </span>
                        </div>

                        <h3 className="font-bold text-lg mb-xs">{q.title}</h3>
                        <p className="text-muted text-sm mb-lg flex-grow">{q.description}</p>

                        <div className="border-t border-border pt-md flex justify-between items-center text-sm text-muted">
                            <span>{q.responses} Responses</span>
                            <span>{q.date}</span>
                        </div>

                        <div className="mt-md grid grid-cols-2 gap-sm">
                            <Link to={`/questionnaires/${q.id}/responses`}>
                                <Button variant="outline" size="sm" className="w-full">Responses</Button>
                            </Link>
                            <Link to={`/questionnaires/${q.id}/edit`}>
                                <Button variant="ghost" size="sm" className="w-full">Edit</Button>
                            </Link>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default QuestionnaireList;
