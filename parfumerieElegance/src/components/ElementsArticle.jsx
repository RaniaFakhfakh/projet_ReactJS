import { Link } from "react-router-dom";

function ElementsArticle(props) {
  return (
    <>
      {props.articles && (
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
                  <Link
                    exact
                    to={`/admin/editarticle/${article.id}`}
                    className="btn btn-outline-danger"
                    style={{ borderRadius: "20px" }}
                  >
                    Modifier
                  </Link>
                  <button
                    onClick={() => {
                      props.deleteProd(article.id);
                    }}
                    className="btn btn-outline-warning ms-2"
                    style={{ borderRadius: "20px" }}
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
export default ElementsArticle;
