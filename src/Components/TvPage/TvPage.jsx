import React from "react";
import Card from "../Card/Card";
import { tvShows } from "../../data/catalog";

export default function TvPage() {
  return (
    <div className="container">
      <div className="row">
        {tvShows.map((prod) => {
          return (
            <React.Fragment key={prod.id}>
              <div className="col-md-3">
                <Card product={prod} />
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
