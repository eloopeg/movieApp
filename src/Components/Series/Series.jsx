
import { NavLink, Outlet } from "react-router";

export default function Series() {

  return (
    <div className="container mt-4">
      <div className="row">
        {/* Sidebar */}
        <aside className="col-lg-3 mb-4">
          <div className="movie-sidebar p-3 rounded-3  bg-white bg-opacity-75">
            <h5 className="text-danger mb-4">Categories</h5>

            <ul className="list-unstyled text-dark">
              <li className="mb-3">
                <NavLink to={"popular"} className="nav-link">
                  Popular Series
                </NavLink>
              </li>
              <li className="mb-3">
                <NavLink to={"top-rating"} className="nav-link">
                  Top Rating Series
                </NavLink>
              </li>
              <li className="mb-3">
                <NavLink to={"on-the-air"} className="nav-link">
                  On The Air
                </NavLink>
              </li>
            </ul>
          </div>
        </aside>

        {/* Movies */}
        <div className="col-lg-9">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
