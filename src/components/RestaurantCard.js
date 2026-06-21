import React from "react";

// RestaurantCard receives data + an onClick handler via props - this is how
// data and behavior flow parent (Body) -> child (RestaurantCard).
const RestaurantCard = ({ resData, onClick }) => {
  const { name, cuisines, avgRating, costForTwo, deliveryTime, imgUrl } =
    resData;

  return (
    <div className="card" onClick={onClick}>
      <div className="card-img-wrapper">
        <img className="res-logo" alt={name} src={imgUrl} />
        <span className={`rating-badge ${avgRating >= 4.3 ? "rating-good" : "rating-ok"}`}>
          {avgRating} ★
        </span>
      </div>
      <div className="card-body">
        <h3 className="card-title">{name}</h3>

        {/*
          React.Fragment groups elements without adding an extra DOM node.
          It needs the explicit (non-shorthand) form here because we're
          giving it a `key` while mapping - the <></> shorthand can't take one.
        */}
        <p className="card-cuisines">
          {cuisines.map((cuisine, index) => (
            <React.Fragment key={cuisine + index}>
              {cuisine}
              {index !== cuisines.length - 1 && ", "}
            </React.Fragment>
          ))}
        </p>
        <div className="card-meta">
          <span>⏱ {deliveryTime} mins</span>
          <span>{costForTwo}</span>
        </div>
      </div>
    </div>
  );
};

export default RestaurantCard;
