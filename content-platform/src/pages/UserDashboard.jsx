import { useState } from 'react';
import { User, Calendar, FileText, Download, MessageSquare, Heart, Share2, Send } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import '../styles/Dashboard.css';

const UserDashboard = () => {
    const [activeTab, setActiveTab] = useState('feed');
    const [newPost, setNewPost] = useState('');

    const user = {
        name: 'John Doe',
        email: 'john.doe@example.com',
        role: 'User',
        avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=2563eb&color=fff',
        stats: {
            posts: 12,
            comments: 45,
            resources: 3
        }
    };

    const posts = [
        {
            id: 1,
            author: 'Sarah Connor',
            avatar: 'https://ui-avatars.com/api/?name=Sarah+Connor&background=ef4444&color=fff',
            date: '2 hours ago',
            content: 'Just finished reading the new article on React Hooks. Highly recommend it for anyone looking to level up their skills! 🚀',
            likes: 24,
            comments: 5,
            type: 'Post'
        },
        {
            id: 2,
            author: 'Tech Hub',
            avatar: 'https://ui-avatars.com/api/?name=Tech+Hub&background=10b981&color=fff',
            date: '5 hours ago',
            content: 'We are excited to announce our upcoming Web Dev Summit! Join us on Nov 15th for a day full of learning and networking.',
            likes: 156,
            comments: 32,
            type: 'Event'
        }
    ];

    const handlePostSubmit = (e) => {
        e.preventDefault();
        if (!newPost.trim()) return;
        // Mock post submission
        console.log('Posting:', newPost);
        setNewPost('');
    };

    return (
        <div className="container mt-lg dashboard-container">
            {/* Sidebar / Profile */}
            <div className="dashboard-sidebar">
                <Card className="text-center">
                    <div className="flex justify-center mb-md">
                        <img src={user.avatar} alt={user.name} className="w-24 h-24 rounded-full border-4 border-blue-50" />
                    </div>
                    <h2 className="text-xl font-bold">{user.name}</h2>
                    <p className="text-muted mb-md">{user.email}</p>

                    <div className="flex justify-around py-md border-t border-b border-border mb-md">
                        <div className="text-center">
                            <span className="block font-bold text-lg">{user.stats.posts}</span>
                            <span className="text-xs text-muted">Posts</span>
                        </div>
                        <div className="text-center">
                            <span className="block font-bold text-lg">{user.stats.comments}</span>
                            <span className="text-xs text-muted">Comments</span>
                        </div>
                        <div className="text-center">
                            <span className="block font-bold text-lg">{user.stats.resources}</span>
                            <span className="text-xs text-muted">Resources</span>
                        </div>
                    </div>

                    <div className="flex flex-col gap-sm text-left">
                        <Button variant="ghost" className="justify-start">
                            <User size={18} /> Edit Profile
                        </Button>
                        <Button variant="ghost" className="justify-start">
                            <FileText size={18} /> My Articles
                        </Button>
                        <Button variant="ghost" className="justify-start">
                            <Calendar size={18} /> My Events
                        </Button>
                        <Button variant="ghost" className="justify-start">
                            <Download size={18} /> Saved Resources
                        </Button>
                    </div>
                </Card>
            </div>

            {/* Main Content */}
            <div className="dashboard-content">
                {/* Post Creation */}
                <Card className="mb-lg">
                    <form onSubmit={handlePostSubmit}>
                        <div className="flex gap-md mb-md">
                            <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" />
                            <textarea
                                className="input-field resize-none"
                                rows="3"
                                placeholder="What's on your mind?"
                                value={newPost}
                                onChange={(e) => setNewPost(e.target.value)}
                            ></textarea>
                        </div>
                        <div className="flex justify-between items-center">
                            <div className="flex gap-sm">
                                <Button type="button" variant="ghost" size="sm"><FileText size={16} /> Article</Button>
                                <Button type="button" variant="ghost" size="sm"><Calendar size={16} /> Event</Button>
                                <Button type="button" variant="ghost" size="sm"><Download size={16} /> Resource</Button>
                            </div>
                            <Button type="submit" size="sm"><Send size={16} /> Post</Button>
                        </div>
                    </form>
                </Card>

                {/* Feed */}
                <div className="flex flex-col gap-md">
                    {posts.map((post) => (
                        <Card key={post.id}>
                            <div className="flex items-center gap-md mb-md">
                                <img src={post.avatar} alt={post.author} className="w-10 h-10 rounded-full" />
                                <div>
                                    <h3 className="font-bold text-sm">{post.author}</h3>
                                    <span className="text-xs text-muted">{post.date}</span>
                                </div>
                                {post.type !== 'Post' && (
                                    <span className="ml-auto text-xs bg-blue-50 text-primary px-2 py-1 rounded-full">
                                        {post.type}
                                    </span>
                                )}
                            </div>

                            <p className="mb-md">{post.content}</p>

                            <div className="flex gap-lg pt-md border-t border-border text-muted text-sm">
                                <button className="flex items-center gap-xs hover:text-primary transition-colors">
                                    <Heart size={18} /> {post.likes} Likes
                                </button>
                                <button className="flex items-center gap-xs hover:text-primary transition-colors">
                                    <MessageSquare size={18} /> {post.comments} Comments
                                </button>
                                <button className="flex items-center gap-xs hover:text-primary transition-colors ml-auto">
                                    <Share2 size={18} /> Share
                                </button>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>

            {/* Right Sidebar (Quick Access) */}
            <div className="dashboard-widgets hidden lg:block">
                <Card className="mb-md">
                    <h3 className="font-bold mb-md">Quick Access</h3>
                    <div className="flex flex-col gap-sm">
                        <Button variant="outline" className="justify-start w-full">Create Article</Button>
                        <Button variant="outline" className="justify-start w-full">Host Event</Button>
                        <Button variant="outline" className="justify-start w-full">Upload Resource</Button>
                    </div>
                </Card>

                <Card>
                    <h3 className="font-bold mb-md">Trending Topics</h3>
                    <div className="flex flex-wrap gap-xs">
                        <span className="bg-gray-100 text-xs px-2 py-1 rounded-full">#reactjs</span>
                        <span className="bg-gray-100 text-xs px-2 py-1 rounded-full">#webdev</span>
                        <span className="bg-gray-100 text-xs px-2 py-1 rounded-full">#javascript</span>
                        <span className="bg-gray-100 text-xs px-2 py-1 rounded-full">#css</span>
                        <span className="bg-gray-100 text-xs px-2 py-1 rounded-full">#design</span>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default UserDashboard;
