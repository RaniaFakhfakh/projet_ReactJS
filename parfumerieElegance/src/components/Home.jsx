import React from "react";
import "./Home.css"; // Assurez-vous que le fichier CSS est bien importé
import { Link } from "react-router-dom"; // Utilisation de Link pour la navigation

const Home = () => {
  return (
    <div className="home-container">
      {/* Navbar Fixée en haut avec fond transparent */}
      <nav
        className="navbar"
        style={{
          backgroundColor: "transparent", // Navbar avec fond transparent
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          zIndex: 1000,
          padding: "10px 20px",
        }}
      ></nav>

      {/* Section principale avec image de fond */}
      <div className="hero-section">
        <h1 className="hero-title">Parfumerie Élégance</h1>
        <Link to="/client/articles" className="hero-btn">
          Voir les articles
        </Link>
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>À propos</h3>
            <p>
              Parfumerie Élégance offre une large gamme de parfums exclusifs
              pour répondre à vos envies. Découvrez nos produits de qualité et
              notre service impeccable.
            </p>
          </div>
          <div className="footer-section">
            <h3>Liens rapides</h3>
            <ul>
              <li>
                <Link to="/">Accueil</Link>
              </li>
              <li>
                <Link to="/client/articles">Articles</Link>
              </li>
              <li>
                <Link to="/client/cart">Panier</Link>
              </li>
              <li>
                <Link to="/admin/dashboard">Admin</Link>
              </li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Contactez-nous</h3>
            <p>Email : contact@parfumerie-elegance.com</p>
            <p>Téléphone : +216 12 345 678</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2024 Parfumerie Élégance. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
