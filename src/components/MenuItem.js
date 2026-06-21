import React from "react";

// qty now comes from the cart (via props), not local state - so the same
// number shown here always matches what's in the Cart page. onAdd/onIncrement/
// onDecrement are handlers passed down that update the shared cart state.
const MenuItem = ({ item, qty, onAdd, onIncrement, onDecrement }) => {
  return (
    <div className="menu-item">
      <div className="menu-item-info">
        <span className={`veg-dot ${item.isVeg ? "veg" : "non-veg"}`} title={item.isVeg ? "Veg" : "Non-veg"} />
        <div>
          <h3 className="menu-item-name">{item.name}</h3>
          <p className="menu-item-price">₹{item.price}</p>
          {item.description && <p className="menu-item-desc">{item.description}</p>}
        </div>
      </div>
      <div className="menu-item-action">
        {qty === 0 ? (
          <button className="add-btn" onClick={onAdd}>
            ADD
          </button>
        ) : (
          <div className="qty-stepper">
            <button onClick={onDecrement}>−</button>
            <span>{qty}</span>
            <button onClick={onIncrement}>+</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MenuItem;
