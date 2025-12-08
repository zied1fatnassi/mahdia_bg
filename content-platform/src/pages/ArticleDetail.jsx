import { useParams } from 'react-router-dom';
import { Calendar, User, Tag } from 'lucide-react';
import CommentSection from '../components/CommentSection';
import Card from '../components/Card';
import Button from '../components/Button';

const ArticleDetail = () => {
    const { id } = useParams();

    // Mock data - in a real app, fetch based on ID
    const article = {
        title: 'Getting Started with React',
        date: 'Oct 24, 2023',
        author: 'Sarah Connor',
        category: 'Development',
        content: `
      <p>React is a JavaScript library for building user interfaces. It is maintained by Facebook and a community of individual developers and companies.</p>
      <p>React allows developers to create large web applications that can change data, without reloading the page. The main purpose of React is to be fast, scalable, and simple.</p>
      <h3>Why React?</h3>
      <p>React makes it painless to create interactive UIs. Design simple views for each state in your application, and React will efficiently update and render just the right components when your data changes.</p>
      <h3>Components</h3>
      <p>React is all about components. You need to think of everything as a component. This will help you maintain the code when working on larger scale projects.</p>
    `,
        relatedResources: [
            { id: 1, title: 'React Documentation', type: 'Link' },
            { id: 2, title: 'Source Code', type: 'GitHub' },
        ]
    };

    return (
        <div className="container mt-lg">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-xl">
                <div className="lg:col-span-2">
                    <article>
                        <h1 className="text-3xl font-bold mb-md">{article.title}</h1>
                        <div className="flex flex-wrap gap-md text-muted mb-lg pb-md border-b border-border">
                            <div className="flex items-center gap-xs">
                                <Calendar size={18} /> {article.date}
                            </div>
                            <div className="flex items-center gap-xs">
                                <User size={18} /> {article.author}
                            </div>
                            <div className="flex items-center gap-xs">
                                <Tag size={18} /> {article.category}
                            </div>
                        </div>

                        <div
                            className="prose max-w-none mb-xl"
                            dangerouslySetInnerHTML={{ __html: article.content }}
                        />

                        <CommentSection />
                    </article>
                </div>

                <div className="lg:col-span-1">
                    <Card className="sticky top-24">
                        <h3 className="text-xl font-bold mb-md">Related Resources</h3>
                        <ul className="flex flex-col gap-sm">
                            {article.relatedResources.map((resource) => (
                                <li key={resource.id}>
                                    <Button variant="ghost" className="w-full justify-start">
                                        {resource.title}
                                    </Button>
                                </li>
                            ))}
                        </ul>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default ArticleDetail;
