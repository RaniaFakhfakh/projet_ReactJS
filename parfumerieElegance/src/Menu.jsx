import React, { useState } from "react";
import { Link } from "react-router-dom";
import { auth } from "./fireConfig";
import { onAuthStateChanged } from "firebase/auth";

function Menu() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  onAuthStateChanged(auth, (user) => {
    return user ? setIsLoggedIn(true) : setIsLoggedIn(false);
  });

  const logOut = () => {
    auth
      .signOut()
      .then(() => {
        console.log("singOut");
      })
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <>
      <nav
        className="navbar navbar-expand-lg navbar-light"
        style={{
          position: "fixed" /* Fixe la navbar en haut de l'écran */,
          top: 0,
          left: 0,
          height: "60px",
          width: "100%" /* S'étend sur toute la largeur */,
          backgroundColor: "#f8bbd0" /* Couleur de fond */,
          zIndex: 1050 /* Assure que la navbar est au-dessus des autres éléments */,
          borderRadius: "0" /* Pas de bords arrondis pour une pleine largeur */,
          padding: "5px 15px" /* Réduction de l'espacement interne */,
          boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)" /* Légère ombre */,
        }}
      >
        <div className="container-fluid">
          <a
            className="navbar-brand"
            href="#"
            style={{ color: "#d5006d", fontWeight: "bold", fontSize: "1.5rem" }}
          >
            Parfumerie Élégance
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link
                  className="nav-link active"
                  to="/"
                  style={{ color: "#d5006d", fontWeight: "bold" }}
                >
                  Accueil
                </Link>
              </li>
              {!isLoggedIn ? (
                <Link
                  className="btn btn-outline-danger"
                  type="submit"
                  style={{ borderRadius: "20px" }}
                  to="/loginClient"
                >
                  Log In
                </Link>
              ) : (
                <button
                  className="btn btn-outline-danger"
                  type="submit"
                  style={{ borderRadius: "20px" }}
                  onClick={() => logOut()}
                  to="/"
                >
                  Log Out
                </button>
              )}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Menu;
