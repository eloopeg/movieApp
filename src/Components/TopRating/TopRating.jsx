import Card from "../Card/Card";
import { topRatedSeries } from "../../data/catalog";

export default function TopRating() {
  return (
    <div className="row">
      {topRatedSeries.map((show) => (
        <div className="col-md-6 col-xl-4 mb-4" key={show.id}>
          <Card product={show} />
        </div>
      ))}
    </div>
  );
}
