import Card from "../Card/Card";
import { onAirSeries } from "../../data/catalog";

export default function OnAir() {
  return (
    <div className="row">
      {onAirSeries.map((show) => (
        <div className="col-md-6 col-xl-4 mb-4" key={show.id}>
          <Card product={show} />
        </div>
      ))}
    </div>
  );
}
