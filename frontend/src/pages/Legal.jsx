import { useParams, Link } from 'react-router-dom';

export default function Legal() {
    const { page } = useParams();

    const pages = {
        'confidentialite': {
            title: 'Politique de confidentialité',
            content: `
        <h2>1. Collecte des données</h2>
        <p>Nous collectons les informations que vous nous fournissez directement, notamment lorsque vous vous inscrivez à notre newsletter, participez à un événement, ou nous contactez via le formulaire.</p>
        <p>Les données collectées peuvent inclure : nom, prénom, adresse email, numéro de téléphone, ville, organisation.</p>
        
        <h2>2. Utilisation des données</h2>
        <p>Vos données personnelles sont utilisées pour :</p>
        <ul>
          <li>Vous informer sur nos événements et actualités</li>
          <li>Gérer votre inscription aux événements</li>
          <li>Améliorer nos services</li>
          <li>Répondre à vos demandes de contact</li>
        </ul>
        
        <h2>3. Protection des données</h2>
        <p>Nous mettons en œuvre des mesures de sécurité appropriées pour protéger vos données personnelles contre tout accès, modification, divulgation ou destruction non autorisée.</p>
        
        <h2>4. Vos droits</h2>
        <p>Conformément au RGPD, vous disposez des droits suivants :</p>
        <ul>
          <li>Droit d'accès à vos données</li>
          <li>Droit de rectification</li>
          <li>Droit à l'effacement</li>
          <li>Droit à la portabilité</li>
          <li>Droit d'opposition</li>
        </ul>
        <p>Pour exercer ces droits, contactez-nous à : contact@mahdia-bg.tn</p>
        
        <h2>5. Durée de conservation</h2>
        <p>Vos données sont conservées pendant la durée nécessaire aux finalités pour lesquelles elles ont été collectées, et au maximum 3 ans après votre dernière interaction avec nous.</p>
      `
        },
        'mentions-legales': {
            title: 'Mentions légales',
            content: `
        <h2>Éditeur du site</h2>
        <p><strong>Mahdia Blue & Green</strong></p>
        <p>Initiative de l'Organisation Internationale du Travail (OIT)</p>
        <p>Adresse : Avenue Habib Bourguiba, Mahdia, Tunisie</p>
        <p>Email : contact@mahdia-bg.tn</p>
        <p>Téléphone : +216 73 123 456</p>
        
        <h2>Directeur de la publication</h2>
        <p>Dr. Amira Ben Salem</p>
        
        <h2>Hébergement</h2>
        <p>Ce site est hébergé par :</p>
        <p>Nom de l'hébergeur</p>
        <p>Adresse de l'hébergeur</p>
        
        <h2>Propriété intellectuelle</h2>
        <p>L'ensemble du contenu de ce site (textes, images, vidéos, logos) est protégé par le droit d'auteur. Toute reproduction sans autorisation préalable est interdite.</p>
        
        <h2>Limitation de responsabilité</h2>
        <p>Mahdia Blue & Green s'efforce d'assurer l'exactitude des informations diffusées sur ce site. Toutefois, elle ne peut garantir l'exactitude, la précision ou l'exhaustivité des informations mises à disposition.</p>
      `
        },
        'cookies': {
            title: 'Politique de cookies',
            content: `
        <h2>Qu'est-ce qu'un cookie ?</h2>
        <p>Un cookie est un petit fichier texte déposé sur votre terminal (ordinateur, tablette, smartphone) lors de la visite d'un site web.</p>
        
        <h2>Cookies utilisés sur ce site</h2>
        <h3>Cookies essentiels</h3>
        <p>Ces cookies sont nécessaires au fonctionnement du site et ne peuvent pas être désactivés. Ils sont généralement établis en réponse à des actions que vous effectuez, comme la connexion à votre compte.</p>
        
        <h3>Cookies de performance</h3>
        <p>Ces cookies nous permettent de compter les visites et les sources de trafic afin d'améliorer les performances de notre site.</p>
        
        <h3>Cookies fonctionnels</h3>
        <p>Ces cookies permettent d'améliorer la fonctionnalité et la personnalisation, comme le stockage de vos préférences.</p>
        
        <h2>Gestion des cookies</h2>
        <p>Vous pouvez à tout moment modifier vos préférences en matière de cookies via les paramètres de votre navigateur.</p>
        <p>Pour plus d'informations sur la gestion des cookies, consultez l'aide de votre navigateur.</p>
        
        <h2>Durée de conservation</h2>
        <p>Les cookies sont conservés pour une durée maximale de 13 mois.</p>
      `
        }
    };

    const currentPage = pages[page] || pages['confidentialite'];

    return (
        <section className="section">
            <div className="container container--narrow">
                <nav aria-label="Fil d'Ariane" style={{ marginBottom: '2rem' }}>
                    <Link to="/">Accueil</Link> / <span>{currentPage.title}</span>
                </nav>

                <h1>{currentPage.title}</h1>

                <div
                    dangerouslySetInnerHTML={{ __html: currentPage.content }}
                    style={{ marginTop: '2rem' }}
                />

                <div style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid #dde3e7' }}>
                    <h3>Autres pages légales</h3>
                    <ul style={{ marginTop: '1rem' }}>
                        {page !== 'confidentialite' && <li><Link to="/legal/confidentialite">Politique de confidentialité</Link></li>}
                        {page !== 'mentions-legales' && <li><Link to="/legal/mentions-legales">Mentions légales</Link></li>}
                        {page !== 'cookies' && <li><Link to="/legal/cookies">Politique de cookies</Link></li>}
                    </ul>
                </div>

                <p style={{ marginTop: '2rem' }}>
                    <Link to="/">← Retour à l'accueil</Link>
                </p>
            </div>
        </section>
    );
}
