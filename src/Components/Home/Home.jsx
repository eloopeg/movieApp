import Card from "../Card/Card";
import React from "react";
import { movies } from "../../data/catalog";

export default function Home() {
  return (
    <>
      <div className="container">
        <div className="row">
          {movies.map((prod) => {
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
    </>
  );
}
