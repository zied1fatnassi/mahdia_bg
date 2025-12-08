import { useState, useRef, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useTheme, THEMES } from '../context/ThemeContext';
import { User } from 'lucide-react';
import logoDark from '../assets/logo.png';
import logoLight from '../assets/logo_blanc.png';

// Theme icons as SVG components
const SunIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="5" />
        <line x1="12" y1="1" x2="12" y2="3" />
        <line x1="12" y1="21" x2="12" y2="23" />
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
        <line x1="1" y1="12" x2="3" y2="12" />
        <line x1="21" y1="12" x2="23" y2="12" />
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
);

const MoonIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
);

const SystemIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
);

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [themeMenuOpen, setThemeMenuOpen] = useState(false);
    const [economiesOpen, setEconomiesOpen] = useState(false);
    const themeMenuRef = useRef(null);
    const { theme, setTheme, resolvedTheme } = useTheme();
    const [user] = useState(() => {
        const stored = localStorage.getItem('mbg_user');
        return stored ? JSON.parse(stored) : null;
    });

    // Close theme menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (themeMenuRef.current && !themeMenuRef.current.contains(event.target)) {
                setThemeMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleThemeChange = (newTheme) => {
        setTheme(newTheme);
        setThemeMenuOpen(false);
    };

    const getCurrentThemeIcon = () => {
        if (theme === THEMES.SYSTEM) return <SystemIcon />;
        if (resolvedTheme === 'light') return <SunIcon />;
        return <MoonIcon />;
    };

    return (
        <>
            <a href="#main-content" className="skip-link">Aller au contenu principal</a>
            <header className="header" role="banner">
                <div className="header__container">
                    <Link to="/" className="header__logo" aria-label="Mahdia Blue & Green - Accueil">
                        <img src={resolvedTheme === 'light' ? logoDark : logoLight} alt="" width="80" height="80" />

                    </Link>

                    <nav className={`nav ${isOpen ? 'nav--open' : ''}`} role="navigation" aria-label="Navigation principale">
                        <button
                            className={`nav__toggle ${isOpen ? 'open' : ''}`}
                            aria-expanded={isOpen}
                            aria-controls="nav-list"
                            aria-label="Menu"
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            <span></span>
                            <span></span>
                            <span></span>
                        </button>

                        <ul className="nav__list" id="nav-list">
                            <li>
                                <NavLink to="/" className={({ isActive }) => `nav__link ${isActive ? 'nav__link--active' : ''}`} end>
                                    Accueil
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/a-propos" className={({ isActive }) => `nav__link ${isActive ? 'nav__link--active' : ''}`}>
                                    À propos
                                </NavLink>
                            </li>
                            <li className={`nav__dropdown ${economiesOpen ? 'nav__dropdown--open' : ''}`}>
                                <button
                                    className="nav__link nav__dropdown-toggle"
                                    aria-haspopup="true"
                                    aria-expanded={economiesOpen}
                                    onClick={() => setEconomiesOpen(!economiesOpen)}
                                >
                                    Économies
                                    <svg className="nav__dropdown-arrow" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <polyline points="6 9 12 15 18 9"></polyline>
                                    </svg>
                                </button>
                                {economiesOpen && (
                                    <ul className="nav__dropdown-menu" role="menu">
                                        <li><Link to="/economies/bleue" className="nav__dropdown-item" role="menuitem" onClick={() => { setEconomiesOpen(false); setIsOpen(false); }}>Économie Bleue</Link></li>
                                        <li><Link to="/economies/verte" className="nav__dropdown-item" role="menuitem" onClick={() => { setEconomiesOpen(false); setIsOpen(false); }}>Économie Verte</Link></li>
                                        <li><Link to="/economies/circulaire" className="nav__dropdown-item" role="menuitem" onClick={() => { setEconomiesOpen(false); setIsOpen(false); }}>Économie Circulaire</Link></li>
                                    </ul>
                                )}
                            </li>
                            <li>
                                <NavLink to="/blog" className={({ isActive }) => `nav__link ${isActive ? 'nav__link--active' : ''}`}>
                                    Blog
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/evenements" className={({ isActive }) => `nav__link ${isActive ? 'nav__link--active' : ''}`}>
                                    Événements
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/ressources" className={({ isActive }) => `nav__link ${isActive ? 'nav__link--active' : ''}`}>
                                    Ressources
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/entrepreneurs" className={({ isActive }) => `nav__link ${isActive ? 'nav__link--active' : ''}`}>
                                    Entrepreneurs
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/contact" className={({ isActive }) => `nav__link ${isActive ? 'nav__link--active' : ''}`}>
                                    Contact
                                </NavLink>
                            </li>

                            {/* Theme Switcher */}
                            <li className="nav__theme-switcher" ref={themeMenuRef}>
                                <button
                                    className="theme-toggle"
                                    onClick={() => setThemeMenuOpen(!themeMenuOpen)}
                                    aria-label="Changer le thème"
                                    aria-expanded={themeMenuOpen}
                                    aria-haspopup="true"
                                    title="Thème"
                                >
                                    {getCurrentThemeIcon()}
                                </button>
                                {themeMenuOpen && (
                                    <div className="theme-menu" role="menu">
                                        <button
                                            className={`theme-menu__item ${theme === THEMES.LIGHT ? 'theme-menu__item--active' : ''}`}
                                            onClick={() => handleThemeChange(THEMES.LIGHT)}
                                            role="menuitem"
                                        >
                                            <SunIcon />
                                            <span>Clair</span>
                                        </button>
                                        <button
                                            className={`theme-menu__item ${theme === THEMES.DARK ? 'theme-menu__item--active' : ''}`}
                                            onClick={() => handleThemeChange(THEMES.DARK)}
                                            role="menuitem"
                                        >
                                            <MoonIcon />
                                            <span>Sombre</span>
                                        </button>
                                        <button
                                            className={`theme-menu__item ${theme === THEMES.SYSTEM ? 'theme-menu__item--active' : ''}`}
                                            onClick={() => handleThemeChange(THEMES.SYSTEM)}
                                            role="menuitem"
                                        >
                                            <SystemIcon />
                                            <span>Système</span>
                                        </button>
                                    </div>
                                )}
                            </li>

                            {/* Admin Dashboard Button - Only for superadmin and analyst */}
                            {user && (user.role === 'superadmin' || user.role === 'analyst') && (
                                <li>
                                    <Link
                                        to="/admin"
                                        className="btn btn--sm"
                                        style={{
                                            background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-light))',
                                            color: '#ffffff',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem',
                                            padding: '0.5rem 1rem',
                                            fontSize: '0.875rem',
                                            fontWeight: '500',
                                            border: '1px solid rgba(185, 254, 27, 0.2)',
                                            boxShadow: '0 2px 8px rgba(0, 125, 144, 0.2)'
                                        }}
                                        title="Tableau de bord administrateur"
                                    >
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <rect x="3" y="3" width="7" height="7" />
                                            <rect x="14" y="3" width="7" height="7" />
                                            <rect x="14" y="14" width="7" height="7" />
                                            <rect x="3" y="14" width="7" height="7" />
                                        </svg>
                                        <span>Admin</span>
                                    </Link>
                                </li>
                            )}

                            <li>
                                {user ? (
                                    <Link
                                        to="/compte"
                                        className="btn btn--sm btn--primary"
                                        style={{
                                            padding: '0.4rem',
                                            lineHeight: 0,
                                            borderRadius: '50%',
                                            width: '32px',
                                            height: '32px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}
                                        title="Mon compte"
                                    >
                                        <User size={16} />
                                    </Link>
                                ) : (
                                    <Link to="/auth" className="btn btn--sm btn--primary">Connexion</Link>
                                )}
                            </li>
                        </ul>
                    </nav>
                </div>
            </header >
        </>
    );
}

