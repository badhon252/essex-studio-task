// src/components/RestaurantList.js
import React from "react";
import RestaurantCard from "./RestaurantCard";
import { useFetch } from "../hooks/useRestaurantApi";

const RestaurantList = () => {
  const { data: response, error, loading } = useFetch("https://gist.githubusercontent.com/deliveroo-interviews/fc29b2ae38280bf30f4d022a68f96a86/raw/497f74503512fc1a873c9d9eb7d3a655ebadf138/web_restaurant_list.json");

  // Display loading state while data is being fetched
  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  // Display error message if data fetching failed
  if (error) {
    return (
      <div className="restaurants">
        <div className="container">
          <div className="error-message">{error.message || "An error occurred"}</div>
        </div>
      </div>
    );
  }

  const { neighborhood, restaurants } = response?.body || { neighborhood: "", restaurants: [] };

  return (
    <div className="restaurants">
      <div className="container">
        <p className="restaurants__count">
          {restaurants.length} Restaurants
          {neighborhood ? ` in ${neighborhood}` : ""}
        </p>

        <div className="restaurants__list">
          {restaurants.map((restaurant) => (
            <RestaurantCard
              key={restaurant.id}
              name={restaurant.name}
              imageUrl={restaurant.image}
              price={restaurant.price}
              tags={restaurant.tags}
              url={restaurant.url}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default RestaurantList;