import React from "react";
import { Link } from "react-router-dom";

const OffcanvasExample = () => {
  return (
    <div>
      {/* Link to trigger the offcanvas */}
      <Link
        className="btn btn-outline-danger"
        style={{ borderRadius: "20px" }}
        data-bs-toggle="offcanvas"
        to="/admin/addarticle"
        role="button"
        aria-controls="offcanvasExample"
      >
        Ajouter un article
      </Link>
      <Link
        className="btn btn-outline-danger"
        style={{ borderRadius: "20px" }}
        data-bs-toggle="offcanvas"
        to="/admin/listArticle"
        role="button"
        aria-controls="offcanvasExample"
      >
        Liste des Articles
      </Link>

      {/* Offcanvas component */}
      <div
        className="offcanvas offcanvas-start"
        tabIndex="-1"
        id="offcanvasExample"
        aria-labelledby="offcanvasExampleLabel"
      >
        <div className="offcanvas-header">
          <h5 className="offcanvas-title" id="offcanvasExampleLabel">
            Offcanvas
          </h5>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body">
          <p>
            Some text as placeholder. In real life you can have the elements you
            have chosen, such as text, images, lists, etc.
          </p>

          {/* Dropdown within the offcanvas */}
          <div className="dropdown mt-3">
            <button
              className="btn btn-secondary dropdown-toggle"
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Dropdown button
            </button>
            <ul className="dropdown-menu">
              <li>
                <a className="dropdown-item" href="#">
                  Action
                </a>
              </li>
              <li>
                <a className="dropdown-item" href="#">
                  Another action
                </a>
              </li>
              <li>
                <a className="dropdown-item" href="#">
                  Something else here
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OffcanvasExample;
