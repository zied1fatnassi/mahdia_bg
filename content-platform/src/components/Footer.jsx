import '../styles/Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-section">
                    <h3 className="footer-title">ContentPlatform</h3>
                    <p className="footer-text">
                        Empowering communities with knowledge and resources.
                    </p>
                </div>

                <div className="footer-section">
                    <h4 className="footer-subtitle">Quick Links</h4>
                    <ul className="footer-links">
                        <li><a href="/">Home</a></li>
                        <li><a href="/articles">Articles</a></li>
                        <li><a href="/events">Events</a></li>
                        <li><a href="/resources">Resources</a></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h4 className="footer-subtitle">Contact</h4>
                    <ul className="footer-links">
                        <li><a href="mailto:contact@example.com">contact@example.com</a></li>
                        <li><a href="tel:+1234567890">+1 (234) 567-890</a></li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom">
                <div className="container">
                    <p>&copy; {new Date().getFullYear()} ContentPlatform. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
