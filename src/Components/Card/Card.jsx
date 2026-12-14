import { Link } from "react-router";

export default function Card({product}) {
  const { title, backdrop_path, vote_average, media_type, overview  , name} = product;

  return (
    <>
      <Link to={`/movieDetails/${product.id}`} className="test">
        <div className="card movie-card mt-4 border-0 overflow-hidden position-relative">
          {/* Movie Image */}
          <div className="movie-image position-relative">
            <img
              src={`https://image.tmdb.org/t/p/w500${backdrop_path}`}
              className="card-img-top"
              alt={title || name}
            />

            {/* Rating */}
            <span className="badge rating-badge position-absolute top-0 end-0 m-3 px-3 py-2">
              <i className="fas fa-star text-warning me-1"></i>
              {vote_average?.toFixed(1)}
            </span>

            {/* Media Type */}
            <span className="badge media-badge position-absolute bottom-0 start-0 m-3 px-3 py-2">
              {media_type?.toUpperCase()}
            </span>
          </div>

          {/* Card Body */}
          <div className="card-body bg-dark p-3">
            <h5 className="card-title text-danger fw-bold mb-2">
              {title || name}
            </h5>

            <p className="card-text movie-overview mb-0">{overview}</p>
          </div>
        </div>
      </Link>
    </>
  );
}

// jsx
