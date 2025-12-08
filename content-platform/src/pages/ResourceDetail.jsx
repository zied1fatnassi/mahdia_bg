import { useParams } from 'react-router-dom';
import { Download, FileText, ShieldCheck } from 'lucide-react';
import CommentSection from '../components/CommentSection';
import Card from '../components/Card';
import Button from '../components/Button';

const ResourceDetail = () => {
    const { id } = useParams();

    const resource = {
        title: 'React Cheatsheet',
        type: 'PDF',
        size: '2.5 MB',
        downloads: 1200,
        description: 'A comprehensive quick reference guide for React hooks, lifecycle methods, and common patterns.',
        features: [
            'Complete Hooks API reference',
            'Common patterns and best practices',
            'Print-ready PDF format',
            'Updated for React 18'
        ]
    };

    return (
        <div className="container mt-lg">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-xl">
                <div className="lg:col-span-2">
                    <div className="flex items-start gap-lg mb-lg">
                        <div className="w-24 h-24 bg-blue-50 rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                            <FileText size={48} />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold mb-xs">{resource.title}</h1>
                            <p className="text-muted mb-sm">{resource.type} • {resource.size}</p>
                            <p className="text-lg">{resource.description}</p>
                        </div>
                    </div>

                    <h2 className="text-2xl font-bold mb-md">What's Inside</h2>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-md mb-xl">
                        {resource.features.map((feature, index) => (
                            <li key={index} className="flex items-center gap-sm">
                                <ShieldCheck className="text-success" size={20} />
                                <span>{feature}</span>
                            </li>
                        ))}
                    </ul>

                    <CommentSection />
                </div>

                <div className="lg:col-span-1">
                    <Card className="sticky top-24 text-center">
                        <h3 className="text-xl font-bold mb-xs">Download Resource</h3>
                        <p className="text-muted mb-lg">{resource.downloads} downloads so far</p>
                        <Button className="w-full mb-sm" size="lg">
                            <Download size={20} /> Download Now
                        </Button>
                        <p className="text-xs text-muted">
                            By downloading, you agree to our terms of service.
                        </p>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default ResourceDetail;
