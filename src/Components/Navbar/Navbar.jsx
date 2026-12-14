import { NavLink } from "react-router";

export default function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg movie-navbar sticky-top">
        <div className="container">
          <NavLink className="navbar-brand fw-bold" to="/">
            <i className="fa-solid fa-film me-2"></i>
           eLoop Movie<span>Zone</span>
          </NavLink>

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
            <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-4">
              <li className="nav-item">
                <NavLink className="nav-link" to="/" end>
                  Movies
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/tv">
                  Tv
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/series">
                  Series
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
