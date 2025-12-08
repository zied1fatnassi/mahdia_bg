import { useState } from 'react';
import { Plus, Trash2, Save, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';

const QuestionnaireBuilder = () => {
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [questions, setQuestions] = useState([
        { id: 1, text: '', type: 'text', options: [] }
    ]);

    const addQuestion = () => {
        setQuestions([
            ...questions,
            { id: questions.length + 1, text: '', type: 'text', options: [] }
        ]);
    };

    const removeQuestion = (id) => {
        setQuestions(questions.filter(q => q.id !== id));
    };

    const updateQuestion = (id, field, value) => {
        setQuestions(questions.map(q =>
            q.id === id ? { ...q, [field]: value } : q
        ));
    };

    const handleSave = () => {
        console.log({ title, description, questions });
        navigate('/questionnaires');
    };

    return (
        <div className="container mt-lg max-w-4xl">
            <div className="flex items-center gap-md mb-lg">
                <Link to="/questionnaires" className="text-muted hover:text-primary">
                    <ArrowLeft size={24} />
                </Link>
                <h1 className="text-3xl font-bold">Create Questionnaire</h1>
            </div>

            <Card className="mb-lg">
                <Input
                    label="Title"
                    placeholder="Enter questionnaire title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="mb-md"
                />
                <div className="flex flex-col gap-xs">
                    <label className="text-sm font-medium">Description</label>
                    <textarea
                        className="input-field"
                        rows="3"
                        placeholder="Enter description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    ></textarea>
                </div>
            </Card>

            <div className="flex flex-col gap-md mb-xl">
                {questions.map((q, index) => (
                    <Card key={q.id} className="relative">
                        <div className="absolute right-4 top-4">
                            <button onClick={() => removeQuestion(q.id)} className="text-red-500 hover:text-red-700">
                                <Trash2 size={20} />
                            </button>
                        </div>
                        <h3 className="font-bold mb-md">Question {index + 1}</h3>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-md mb-md">
                            <div className="md:col-span-2">
                                <Input
                                    placeholder="Question text"
                                    value={q.text}
                                    onChange={(e) => updateQuestion(q.id, 'text', e.target.value)}
                                    className="mb-0"
                                />
                            </div>
                            <div>
                                <select
                                    className="input-field"
                                    value={q.type}
                                    onChange={(e) => updateQuestion(q.id, 'type', e.target.value)}
                                >
                                    <option value="text">Short Answer</option>
                                    <option value="paragraph">Paragraph</option>
                                    <option value="multiple_choice">Multiple Choice</option>
                                    <option value="checkbox">Checkbox</option>
                                </select>
                            </div>
                        </div>

                        {(q.type === 'multiple_choice' || q.type === 'checkbox') && (
                            <div className="pl-md border-l-2 border-border">
                                <p className="text-sm text-muted mb-sm">Options (comma separated)</p>
                                <Input
                                    placeholder="Option 1, Option 2, Option 3"
                                    value={q.options.join(', ')}
                                    onChange={(e) => updateQuestion(q.id, 'options', e.target.value.split(',').map(s => s.trim()))}
                                />
                            </div>
                        )}
                    </Card>
                ))}
            </div>

            <div className="flex justify-between items-center mb-2xl">
                <Button variant="outline" onClick={addQuestion}>
                    <Plus size={18} /> Add Question
                </Button>
                <Button size="lg" onClick={handleSave}>
                    <Save size={18} /> Save Questionnaire
                </Button>
            </div>
        </div>
    );
};

export default QuestionnaireBuilder;
