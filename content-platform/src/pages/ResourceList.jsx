import { useState } from 'react';
import { Search, Download, FileText, File, Video } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import { Link } from 'react-router-dom';

const ResourceList = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const resources = [
        { id: 1, title: 'React Cheatsheet', type: 'PDF', size: '2.5 MB', downloads: 1200, description: 'Quick reference guide for React hooks and lifecycle methods.' },
        { id: 2, title: 'Web Design Templates', type: 'ZIP', size: '45 MB', downloads: 850, description: 'Collection of modern UI templates for your next project.' },
        { id: 3, title: 'Intro to TypeScript', type: 'Video', size: '1.2 GB', downloads: 500, description: 'Video tutorial covering the basics of TypeScript.' },
        { id: 4, title: 'Icon Set Pack', type: 'ZIP', size: '12 MB', downloads: 2300, description: 'Over 500 open source icons for web and mobile.' },
        { id: 5, title: 'SEO Checklist', type: 'PDF', size: '1.1 MB', downloads: 3400, description: 'Complete checklist for optimizing your website for search engines.' },
    ];

    const filteredResources = resources.filter(resource =>
        resource.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getIcon = (type) => {
        switch (type) {
            case 'PDF': return <FileText size={24} />;
            case 'Video': return <Video size={24} />;
            default: return <File size={24} />;
        }
    };

    return (
        <div className="container mt-lg">
            <div className="flex flex-col md:flex-row justify-between items-center mb-lg gap-md">
                <div>
                    <h1 className="text-3xl font-bold text-main mb-xs">Resources</h1>
                    <p className="text-muted">Download tools, templates, and guides.</p>
                </div>
                <div className="relative w-full md:w-64">
                    <Input
                        placeholder="Search resources..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="mb-0"
                    />
                    <Search size={18} className="absolute right-3 top-3 text-muted" />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                {filteredResources.map((resource) => (
                    <Card key={resource.id} className="flex items-center gap-md">
                        <div className="w-16 h-16 rounded-lg bg-blue-50 text-primary flex items-center justify-center flex-shrink-0">
                            {getIcon(resource.type)}
                        </div>
                        <div className="flex-grow">
                            <h3 className="font-bold text-lg">{resource.title}</h3>
                            <p className="text-sm text-muted mb-xs">{resource.description}</p>
                            <div className="flex gap-md text-xs text-muted">
                                <span>{resource.type}</span>
                                <span>{resource.size}</span>
                                <span>{resource.downloads} downloads</span>
                            </div>
                        </div>
                        <div className="flex-shrink-0">
                            <Link to={`/resources/${resource.id}`}>
                                <Button variant="outline" size="sm"><Download size={16} /></Button>
                            </Link>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default ResourceList;
