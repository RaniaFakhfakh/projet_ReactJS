import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import { CartProvider } from "use-shopping-cart"; // Assurez-vous que cela fonctionne correctement
import Menu from "./Menu"; // Importation de la navbar
import Home from "./components/Home"; // Importation de la page d'accueil
import ListArticlesCard from "./components/clientSide/ListCards"; // Liste des articles pour les clients
import Dashboard from "./components/admin/Dashboard"; // Dashboard pour l'admin
import AddArticle from "./components/admin/articles/addArticle"; // Ajout d'article pour l'admin
import EditArticle from "./components/EditArticle"; // Modification d'article pour l'admin
import Signup from "./components/authentificationClient/Signup";
import LoginClient from "./components/authentificationClient/loginClient";
import Cart from "./components/clientSide/Cart";
import PdfCart from "./components/clientSide/PdfCart";
import ListArticles from "./components/ListArticles";
function App() {
  return (
    <CartProvider>
      <Router>
        <Menu /> {/* Navbar visible sur toutes les pages */}
        <Routes>
          {/* Route pour la page d'accueil */}
          <Route path="/" element={<Home />} />
          <Route path="/signup" exact element={<Signup />} />
          {/* Route pour la partie client */}
          <Route path="/client/articles" element={<ListArticlesCard />} />
          <Route path="/loginClient" element={<LoginClient />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/pdfCart" element={<PdfCart />} />

          {/* Routes pour la partie admin */}
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/addarticle" element={<AddArticle />} />
          <Route path="/admin/editarticle/:id" element={<EditArticle />} />
          <Route path="/admin/listArticle" element={<ListArticles />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
