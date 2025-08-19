import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function EditArticle() {
  const navigate = useNavigate();
  const { id } = useParams();

  // Définir les états nécessaires pour chaque champ
  const [nom, setNom] = useState("");
  const [marque, setMarque] = useState("");
  const [qte, setQte] = useState("");
  const [prix, setPrix] = useState("");
  const [image, setImage] = useState("");

  // Récupérer les données du produit au chargement du composant
  useEffect(() => {
    axios
      .get(`http://localhost:3001/produits/${id}`)
      .then((res) => {
        const article = res.data;
        setNom(article.nom);
        setMarque(article.marque);
        setPrix(article.prix);
        setQte(article.qte);
        setImage(article.image);
      })
      .catch((error) => {
        console.error("Erreur lors de la récupération de l'article", error);
        alert("Erreur lors de la récupération de l'article");
      });
  }, [id]);

  // Gérer la soumission du formulaire pour mettre à jour l'article
  const handleSubmit = (e) => {
    e.preventDefault();

    // Créer un objet produit avec les valeurs actuelles
    const updatedArticle = {
      nom,
      marque,
      qte,
      prix,
      image,
    };

    // Mettre à jour le produit via l'API
    axios
      .put(`http://localhost:3001/produits/${id}`, updatedArticle)
      .then((res) => {
        console.log(res);
        navigate("/admin/listArticle"); // Rediriger vers la liste des articles
      })
      .catch((error) => {
        console.log(error);
        alert("Erreur ! Modification non effectuée");
      });
  };

  return (
    <>
      <div className="container">
        <h2>Modification d'un produit</h2>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-3">
            <div className="col-sm-5 p-2 g-col-6">
              <input
                className="form-control"
                placeholder="Nom"
                type="text"
                value={nom}
                onChange={(e) => setNom(e.target.value)}
              />
            </div>
            <div className="col-sm-5 p-2 g-col-6">
              <input
                className="form-control"
                placeholder="Marque"
                type="text"
                value={marque}
                onChange={(e) => setMarque(e.target.value)}
              />
            </div>
            <div className="col-sm-5 p-2 g-col-6">
              <input
                className="form-control"
                placeholder="Quantité"
                type="number"
                value={qte}
                onChange={(e) => setQte(e.target.value)}
              />
            </div>
            <div className="col-sm-5 p-2 g-col-6">
              <input
                className="form-control"
                placeholder="Prix"
                type="number"
                value={prix}
                onChange={(e) => setPrix(e.target.value)}
              />
            </div>
            <div className="col-sm-5 p-2 g-col-6">
              <input
                className="form-control"
                placeholder="Image"
                type="text"
                value={image}
                onChange={(e) => setImage(e.target.value)}
              />
            </div>
            {image && (
              <div>
                <img
                  src={image}
                  alt="Produit"
                  width="70"
                  style={{ marginTop: "10px" }}
                />
              </div>
            )}
            <div>
              <button
                className="btn btn-outline-danger"
                style={{ borderRadius: "20px" }}
                type="submit"
              >
                Valider
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}

export default EditArticle;
