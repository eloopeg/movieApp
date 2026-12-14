import Card from "../Card/Card";
import { popularSeries } from "../../data/catalog";

export default function Popular() {
  return (
    <div className="row">
      {popularSeries.map((show) => (
        <div className="col-md-6 col-xl-4 mb-4" key={show.id}>
          <Card product={show} />
        </div>
      ))}
    </div>
  );
}
