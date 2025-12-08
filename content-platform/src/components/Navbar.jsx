import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, User, LogOut } from 'lucide-react';
import Button from './Button';
import '../styles/Navbar.css';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const isActive = (path) => {
        return location.pathname === path ? 'active' : '';
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="container navbar-container">
                <Link to="/" className="navbar-logo">
                    ContentPlatform
                </Link>

                <div className="navbar-toggle" onClick={toggleMenu}>
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </div>

                <div className={`navbar-menu ${isOpen ? 'active' : ''}`}>
                    <Link to="/" className={`navbar-link ${isActive('/')}`} onClick={() => setIsOpen(false)}>
                        Home
                    </Link>
                    <Link to="/articles" className={`navbar-link ${isActive('/articles')}`} onClick={() => setIsOpen(false)}>
                        Articles
                    </Link>
                    <Link to="/events" className={`navbar-link ${isActive('/events')}`} onClick={() => setIsOpen(false)}>
                        Events
                    </Link>
                    <Link to="/resources" className={`navbar-link ${isActive('/resources')}`} onClick={() => setIsOpen(false)}>
                        Resources
                    </Link>

                    <div className="navbar-actions">
                        {user ? (
                            <>
                                <Link to="/dashboard" onClick={() => setIsOpen(false)}>
                                    <Button variant="ghost" size="sm" className="flex items-center gap-xs">
                                        <User size={18} /> Dashboard
                                    </Button>
                                </Link>
                                <Button variant="outline" size="sm" onClick={handleLogout} className="flex items-center gap-xs">
                                    <LogOut size={18} /> Logout
                                </Button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" onClick={() => setIsOpen(false)}>
                                    <Button variant="ghost" size="sm">Login</Button>
                                </Link>
                                <Link to="/register" onClick={() => setIsOpen(false)}>
                                    <Button variant="primary" size="sm">Get Started</Button>
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
