import React, { useEffect, useState } from "react";
import RestaurantCard from "./RestaurantCard";
import resList from "../utils/mockData";

const Body = ({ onSelectRestaurant }) => {
  const [allRestaurants] = useState(resList);
  const [restaurants, setRestaurants] = useState(resList);
  const [searchText, setSearchText] = useState("");

  const applySearch = (text) => {
    const query = text.trim().toLowerCase();
    if (!query) {
      setRestaurants(allRestaurants);
      return;
    }

    const filteredList = allRestaurants.filter((res) =>
      res.name.toLowerCase().includes(query)
    );
    setRestaurants(filteredList);
  };

  useEffect(() => {
    applySearch(searchText);
  }, [searchText, allRestaurants]);

  return (
    <div className="body">
      <div className="filter">
        <form
          className="search"
          onSubmit={(e) => {
            e.preventDefault();
            applySearch(searchText);
          }}
        >
          <input
            type="text"
            className="search-box"
            placeholder="Search for a restaurant or cuisine..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <button
            type="submit"
            className="search-btn"
          >
            Search
          </button>
        </form>

        <button
          className="filter-btn"
          onClick={() => {
            const filteredList = allRestaurants.filter((res) => res.avgRating > 4.4);
            setRestaurants(filteredList);
          }}
        >
          Top Rated
        </button>

      </div>

      <div className="restaurant-list">
        {restaurants.length === 0 ? (
          <h2 className="empty-state">No restaurants match your search.</h2>
        ) : (
          restaurants.map((restaurant) => (
            // key tells React which DOM node corresponds to which array item
            // across re-renders, so reconciliation can reuse/reorder elements
            // efficiently instead of rebuilding the whole list every time.
            <RestaurantCard
              key={restaurant.id}
              resData={restaurant}
              onClick={() => onSelectRestaurant(restaurant.id)}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Body;
