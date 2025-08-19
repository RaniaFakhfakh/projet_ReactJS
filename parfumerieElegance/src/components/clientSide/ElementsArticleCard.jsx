import { useShoppingCart } from "use-shopping-cart";
import Button from "@mui/material/Button";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { Link } from "react-router-dom";

const ElementsArticleCard = (props) => {
  const { cartCount, addItem } = useShoppingCart();
  const addToCart = (article) => {
    const target = {
      id: article.id,
      title: article.nom,
      price: article.prix,
      image: article.image,
      qte: article.qte,
      quantity: 1,
    };
    addItem(target);
    console.log("Item added to cart:", target);
  };

  return (
    <>
      <AppBar position="static" color="default">
        <Toolbar>
          <Button color="inherit">
            <Link
              to="/cart"
            >
              <ShoppingCartIcon fontSize="large" />
              {cartCount}
            </Link>
          </Button>
        </Toolbar>
      </AppBar>

      <div className="row justify-content-center">
        {props.articles.map((article) => (
          <div className="col-md-4 mb-4" key={article.id}>
            <div
              className="card h-100 border-light shadow-sm"
              style={{ borderRadius: "15px" }}
            >
              <img
                src={article.image}
                className="card-img-top"
                alt={article.nom}
                style={{
                  borderTopLeftRadius: "15px",
                  borderTopRightRadius: "15px",
                  height: "250px",
                  objectFit: "cover",
                }}
              />
              <div className="card-body">
                <h5
                  className="card-title text-center"
                  style={{ color: "#d5006d", fontWeight: "bold" }}
                >
                  {article.nom}
                </h5>
                <p className="card-text text-center">
                  <span style={{ fontStyle: "italic" }}>
                    Marque: {article.marque}
                  </span>
                  <br />
                  <strong style={{ color: "#ff4081" }}>
                    Prix: {article.prix} TND
                  </strong>
                  <br />
                  Quantité: {article.qte}
                </p>
              </div>
              <div className="card-footer text-center">
                <div className="text-center">
                  <button
                    disabled={article.qte <= 1} // Remplacez product par article
                    className="btn btn-outline-danger"
                    style={{ borderRadius: "20px" }}
                    onClick={() => addToCart(article)} // Remplacez product par article
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};
export default ElementsArticleCard;
