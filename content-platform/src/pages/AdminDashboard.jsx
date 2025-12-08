import { useState } from 'react';
import { Users, FileText, Calendar, Download, MessageSquare, BarChart2, Trash2, Edit, CheckCircle, XCircle } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import '../styles/AdminDashboard.css';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');

    const stats = [
        { label: 'Total Users', value: '1,234', icon: Users, color: 'text-blue-500', bg: 'bg-blue-50' },
        { label: 'Total Articles', value: '45', icon: FileText, color: 'text-green-500', bg: 'bg-green-50' },
        { label: 'Total Events', value: '12', icon: Calendar, color: 'text-purple-500', bg: 'bg-purple-50' },
        { label: 'Total Resources', value: '89', icon: Download, color: 'text-orange-500', bg: 'bg-orange-50' },
    ];

    const users = [
        { id: 1, name: 'John Doe', email: 'john@example.com', role: 'User', status: 'Active' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Admin', status: 'Active' },
        { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User', status: 'Inactive' },
    ];

    const content = [
        { id: 1, title: 'Getting Started with React', type: 'Article', author: 'Jane Smith', date: 'Oct 24, 2023', status: 'Published' },
        { id: 2, title: 'Web Dev Summit', type: 'Event', author: 'Admin', date: 'Nov 15, 2023', status: 'Published' },
        { id: 3, title: 'React Cheatsheet', type: 'Resource', author: 'John Doe', date: 'Oct 20, 2023', status: 'Pending' },
    ];

    const renderOverview = () => (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-md mb-xl">
            {stats.map((stat, index) => (
                <Card key={index} className="flex items-center gap-md">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${stat.bg} ${stat.color}`}>
                        <stat.icon size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-muted">{stat.label}</p>
                        <p className="text-2xl font-bold">{stat.value}</p>
                    </div>
                </Card>
            ))}

            <div className="col-span-1 md:col-span-2 lg:col-span-4 mt-lg">
                <Card>
                    <h3 className="font-bold mb-md flex items-center gap-sm">
                        <BarChart2 size={20} /> Analytics Overview
                    </h3>
                    <div className="h-64 bg-gray-50 rounded flex items-center justify-center text-muted border border-dashed border-gray-300">
                        Chart Placeholder (Visits, Engagement, etc.)
                    </div>
                </Card>
            </div>
        </div>
    );

    const renderUsers = () => (
        <Card>
            <div className="flex justify-between items-center mb-md">
                <h3 className="font-bold text-lg">User Management</h3>
                <Button size="sm">Add User</Button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-border">
                            <th className="p-sm font-semibold text-muted">Name</th>
                            <th className="p-sm font-semibold text-muted">Email</th>
                            <th className="p-sm font-semibold text-muted">Role</th>
                            <th className="p-sm font-semibold text-muted">Status</th>
                            <th className="p-sm font-semibold text-muted text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id} className="border-b border-border hover:bg-gray-50">
                                <td className="p-sm">{user.name}</td>
                                <td className="p-sm">{user.email}</td>
                                <td className="p-sm">
                                    <span className={`px-2 py-1 rounded-full text-xs ${user.role === 'Admin' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-700'}`}>
                                        {user.role}
                                    </span>
                                </td>
                                <td className="p-sm">
                                    <span className={`px-2 py-1 rounded-full text-xs ${user.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                        {user.status}
                                    </span>
                                </td>
                                <td className="p-sm text-right">
                                    <Button variant="ghost" size="sm" className="text-blue-600"><Edit size={16} /></Button>
                                    <Button variant="ghost" size="sm" className="text-red-600"><Trash2 size={16} /></Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Card>
    );

    const renderContent = () => (
        <Card>
            <div className="flex justify-between items-center mb-md">
                <h3 className="font-bold text-lg">Content Management</h3>
                <div className="flex gap-sm">
                    <Input placeholder="Search content..." className="mb-0 w-64" />
                    <Button size="sm">Filter</Button>
                </div>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-border">
                            <th className="p-sm font-semibold text-muted">Title</th>
                            <th className="p-sm font-semibold text-muted">Type</th>
                            <th className="p-sm font-semibold text-muted">Author</th>
                            <th className="p-sm font-semibold text-muted">Date</th>
                            <th className="p-sm font-semibold text-muted">Status</th>
                            <th className="p-sm font-semibold text-muted text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {content.map((item) => (
                            <tr key={item.id} className="border-b border-border hover:bg-gray-50">
                                <td className="p-sm font-medium">{item.title}</td>
                                <td className="p-sm">{item.type}</td>
                                <td className="p-sm">{item.author}</td>
                                <td className="p-sm">{item.date}</td>
                                <td className="p-sm">
                                    <span className={`px-2 py-1 rounded-full text-xs ${item.status === 'Published' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                        {item.status}
                                    </span>
                                </td>
                                <td className="p-sm text-right flex justify-end gap-xs">
                                    <Button variant="ghost" size="sm" className="text-green-600" title="Approve"><CheckCircle size={16} /></Button>
                                    <Button variant="ghost" size="sm" className="text-red-600" title="Reject"><XCircle size={16} /></Button>
                                    <Button variant="ghost" size="sm" className="text-blue-600"><Edit size={16} /></Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Card>
    );

    return (
        <div className="container mt-lg flex flex-col lg:flex-row gap-lg">
            {/* Sidebar Navigation */}
            <div className="w-full lg:w-64 flex-shrink-0">
                <Card className="p-sm">
                    <nav className="flex flex-col gap-xs">
                        <button
                            className={`text-left px-md py-sm rounded-md transition-colors ${activeTab === 'overview' ? 'bg-primary text-white' : 'hover:bg-gray-100'}`}
                            onClick={() => setActiveTab('overview')}
                        >
                            Overview
                        </button>
                        <button
                            className={`text-left px-md py-sm rounded-md transition-colors ${activeTab === 'users' ? 'bg-primary text-white' : 'hover:bg-gray-100'}`}
                            onClick={() => setActiveTab('users')}
                        >
                            User Management
                        </button>
                        <button
                            className={`text-left px-md py-sm rounded-md transition-colors ${activeTab === 'content' ? 'bg-primary text-white' : 'hover:bg-gray-100'}`}
                            onClick={() => setActiveTab('content')}
                        >
                            Content Management
                        </button>
                        <button
                            className={`text-left px-md py-sm rounded-md transition-colors ${activeTab === 'comments' ? 'bg-primary text-white' : 'hover:bg-gray-100'}`}
                            onClick={() => setActiveTab('comments')}
                        >
                            Comment Moderation
                        </button>
                        <button
                            className={`text-left px-md py-sm rounded-md transition-colors ${activeTab === 'settings' ? 'bg-primary text-white' : 'hover:bg-gray-100'}`}
                            onClick={() => setActiveTab('settings')}
                        >
                            Settings
                        </button>
                    </nav>
                </Card>
            </div>

            {/* Main Content Area */}
            <div className="flex-grow">
                {activeTab === 'overview' && renderOverview()}
                {activeTab === 'users' && renderUsers()}
                {activeTab === 'content' && renderContent()}
                {activeTab === 'comments' && (
                    <Card>
                        <h3 className="font-bold text-lg mb-md">Comment Moderation</h3>
                        <p className="text-muted">No pending comments to moderate.</p>
                    </Card>
                )}
                {activeTab === 'settings' && (
                    <Card>
                        <h3 className="font-bold text-lg mb-md">Platform Settings</h3>
                        <p className="text-muted">General configuration options.</p>
                    </Card>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
