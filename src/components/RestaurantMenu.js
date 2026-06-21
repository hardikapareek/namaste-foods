import React from "react";
import MenuItem from "./MenuItem";
import resList from "../utils/mockData";
import mockMenus from "../utils/mockMenu";

// cartItems / onAddToCart / onIncrement / onDecrement are passed all the way
// down from AppLayout - the cart itself lives there since both the menu page
// and the Cart page need to read and change it. This is "lifting state up":
// when two components need to share state, it moves to their closest common
// ancestor (AppLayout) and gets passed down as props.
const RestaurantMenu = ({ resId, onBack, cartItems, onAddToCart, onIncrement, onDecrement }) => {
  const restaurantInfo = resList.find((r) => r.id === resId) || {};
  const fallbackMenu = mockMenus[resId];
  const menuItems = fallbackMenu?.items || [];

  return (
    <div className="menu-page">
      <button className="back-btn" onClick={onBack}>
        ← Back to restaurants
      </button>

      <div className="menu-banner">
        <h1>{restaurantInfo.name}</h1>
        <p className="menu-meta">
          {restaurantInfo.cuisines?.join(", ")} · {restaurantInfo.costForTwo}
        </p>
        <p className="menu-meta">
          {restaurantInfo.avgRating} ★ · {restaurantInfo.deliveryTime} mins
        </p>
        {fallbackMenu?.address && <p className="menu-address">{fallbackMenu.address}</p>}
      </div>

      <h2 className="menu-heading">Menu</h2>
      <div className="menu-list">
        {menuItems.length === 0 ? (
          <p className="empty-state">No menu items found.</p>
        ) : (
          menuItems.map((item) => {
            const cartKey = `${resId}_${item.id}`;
            const cartEntry = cartItems.find((ci) => ci.cartKey === cartKey);
            const qty = cartEntry ? cartEntry.qty : 0;

            return (
              <MenuItem
                key={item.id}
                item={item}
                qty={qty}
                onAdd={() => onAddToCart(item, resId, restaurantInfo.name)}
                onIncrement={() => onIncrement(cartKey)}
                onDecrement={() => onDecrement(cartKey)}
              />
            );
          })
        )}
      </div>
    </div>
  );
};

export default RestaurantMenu;
