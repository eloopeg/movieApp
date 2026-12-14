import { Link, useParams } from "react-router";
import { getTitleById } from "../../data/catalog";

export default function MovieDetails() {
  const { id } = useParams();
  const movies = getTitleById(id);
  const title = movies?.title || movies?.name;
  const releaseDate = movies?.release_date || movies?.first_air_date;
  const releaseYear = releaseDate ? new Date(releaseDate).getFullYear() : "—";
  const releaseDateLabel = releaseDate
    ? new Date(releaseDate).toLocaleDateString([], {
        month: "long",
        day: "2-digit",
        year: "numeric",
      })
    : "Not available";

  if (!movies) {
    return (
      <main className="movie-page">
        <div className="container py-5">
          <h1>Title unavailable</h1>
          <Link to="/" className="btn movie-btn-red text-black">
            Back to movies
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="movie-page">
      <section
        className="movie-hero"
        style={{
          backgroundImage: `url(https://image.tmdb.org/t/p/w500${movies.backdrop_path})`,
        }}
      >
        <div className="container py-5">
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-8 col-sm-6 col-md-4 col-lg-3 mx-auto mx-md-0">
              <img
                src={`https://image.tmdb.org/t/p/w500${movies.poster_path}`}
                alt={`${title} poster`}
                className="img-fluid movie-poster"
              />
            </div>

            <div className="col-md-8 col-lg-9 text-center text-md-start">
              <h1 className="display-4 fw-bold mb-2">
                {title}{" "}
                <span className="fw-light movie-muted text-white">
                  ({releaseYear})
                </span>
              </h1>

              <div className="d-flex flex-wrap gap-2 justify-content-center justify-content-md-start mb-4">
                <span className="badge rounded-pill movie-chip">
                  {movies.runtime
                    ? `${Math.trunc(movies.runtime / 60)}h ${movies.runtime % 60}m`
                    : ""}
                </span>
              </div>

              <div className="d-flex align-items-center gap-3 justify-content-center justify-content-md-start mb-4">
                <div
                  className="movie-score"
                  role="img"
                  aria-label={`User score ${Math.round(movies.vote_average * 10)}%`}
                >
                  <span>{movies.vote_average?.toFixed(1)}</span>
                </div>
                <div className="text-start">
                  <div className="fw-semibold">User score</div>
                  <small className="movie-muted">
                    {movies.vote_count} votes
                  </small>
                </div>
              </div>

              <h2 className="h4 movie-heading">Overview</h2>
              <p className="text-white movie-overview">{movies.overview}</p>

              <div className="d-flex flex-wrap gap-3 justify-content-center justify-content-md-start mt-4">
                <Link
                  to={movies.homepage}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-lg movie-btn-red text-black"
                >
                  Watch now
                </Link>
                <Link
                  to={`https://www.imdb.com/title/${movies.imdb_id}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-lg btn-outline-light"
                >
                  View on IMDb
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <h2 className="h4 movie-heading mb-4">Details</h2>
        <dl className="row row-cols-2 row-cols-lg-4 g-3 mb-5">
          <div className="col">
            <div className="card h-100 movie-card">
              <div className="card-body">
                <dt className="small text-uppercase movie-muted fw-normal">
                  Status
                </dt>
                <dd className="mb-0 fw-semibold">{movies.status}</dd>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card h-100 movie-card">
              <div className="card-body">
                <dt className="small text-uppercase movie-muted fw-normal">
                  Release date
                </dt>
                <dd className="mb-0 fw-semibold">
                  {releaseDateLabel}
                </dd>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card h-100 movie-card">
              <div className="card-body">
                <dt className="small text-uppercase movie-muted fw-normal">
                  Runtime
                </dt>
                <dd className="mb-0 fw-semibold">
                  {movies.runtime
                    ? `${Math.trunc(movies.runtime / 60)}h ${movies.runtime % 60}m`
                    : ""}
                </dd>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card h-100 movie-card">
              <div className="card-body">
                <dt className="small text-uppercase movie-muted fw-normal">
                  Original title
                </dt>
                <dd className="mb-0 fw-semibold">
                  {movies.original_title || movies.original_name}
                </dd>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card h-100 movie-card">
              <div className="card-body">
                <dt className="small text-uppercase movie-muted fw-normal">
                  Languages
                </dt>
                <dd className="mb-0 fw-semibold">
                  {movies.spoken_languages?.[0].name}
                </dd>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card h-100 movie-card">
              <div className="card-body">
                <dt className="small text-uppercase movie-muted fw-normal">
                  Countries
                </dt>
                <dd className="mb-0 fw-semibold">
                  {" "}
                  {movies.production_countries?.[0]?.name}
                </dd>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card h-100 movie-card">
              <div className="card-body">
                <dt className="small text-uppercase movie-muted fw-normal">
                  Budget
                </dt>
                <dd className="mb-0 fw-semibold">
                  {movies.budget == 0 ? "Not available" : movies.budget}
                </dd>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card h-100 movie-card">
              <div className="card-body">
                <dt className="small text-uppercase movie-muted fw-normal">
                  Revenue
                </dt>
                <dd className="mb-0 fw-semibold">
                  {" "}
                  {movies.revenue == 0 ? "Not available" : movies.revenue}
                </dd>
              </div>
            </div>
          </div>
        </dl>

        <h2 className="h4 movie-heading mb-4">Production</h2>
        <div className="d-flex">
          <div className="card movie-card">
            <div className="card-body d-flex align-items-center gap-3">
              <span className="movie-logo-letter" aria-hidden="true">
                G
              </span>
              <div>
                <div className="fw-semibold">
                  {movies.production_companies?.[0]?.name || "Independent"}
                </div>
                <small className="movie-muted">
                  {movies.production_countries?.[0]?.iso_3166_1 || "N/A"}
                </small>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
