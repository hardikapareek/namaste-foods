import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import Body from "./components/Body";
import RestaurantMenu from "./components/RestaurantMenu";
import AboutUs from "./components/AboutUs";
import ContactUs from "./components/ContactUs";
import Cart from "./components/Cart";

// AppLayout is the top-level component. `view` acts as a simple "router":
// it's just a string telling us which page to show. (A real multi-page app
// would use React Router instead, with real URLs - this is the lightweight
// version using just useState.)
const AppLayout = () => {
  const [view, setView] = useState("home"); // "home" | "menu" | "about" | "contact" | "cart"
  const [selectedRestaurantId, setSelectedRestaurantId] = useState(null);
  const [homeResetToken, setHomeResetToken] = useState(0);

  // The cart lives here, at the top of the tree, because both the menu page
  // (where items get added) and the Cart page (where they get viewed/edited)
  // need access to it. This is "lifting state up" - when two components need
  // to share state, it moves to their closest common ancestor and gets
  // passed down to both as props.
  const [cartItems, setCartItems] = useState([]);

  const goHome = () => {
    setSelectedRestaurantId(null);
    setView("home");
    setHomeResetToken((prev) => prev + 1);
  };

  const handleNavigate = (target) => {
    if (target === "home") {
      goHome();
    } else {
      setView(target);
    }
  };

  const openRestaurant = (resId) => {
    setSelectedRestaurantId(resId);
    setView("menu");
  };

  // Items are keyed by restaurantId + item id, since two different
  // restaurants' menus can reuse the same item id.
  const addToCart = (item, restaurantId, restaurantName) => {
    const cartKey = `${restaurantId}_${item.id}`;
    setCartItems((prev) => {
      const existing = prev.find((ci) => ci.cartKey === cartKey);
      if (existing) {
        return prev.map((ci) => (ci.cartKey === cartKey ? { ...ci, qty: ci.qty + 1 } : ci));
      }
      return [
        ...prev,
        { cartKey, id: item.id, name: item.name, price: item.price, qty: 1, restaurantId, restaurantName },
      ];
    });
  };

  const incrementCartItem = (cartKey) => {
    setCartItems((prev) => prev.map((ci) => (ci.cartKey === cartKey ? { ...ci, qty: ci.qty + 1 } : ci)));
  };

  const decrementCartItem = (cartKey) => {
    setCartItems((prev) =>
      prev
        .map((ci) => (ci.cartKey === cartKey ? { ...ci, qty: ci.qty - 1 } : ci))
        .filter((ci) => ci.qty > 0)
    );
  };

  const removeCartItem = (cartKey) => {
    setCartItems((prev) => prev.filter((ci) => ci.cartKey !== cartKey));
  };

  const cartCount = cartItems.reduce((sum, ci) => sum + ci.qty, 0);

  let page;
  if (view === "menu" && selectedRestaurantId) {
    page = (
      <RestaurantMenu
        resId={selectedRestaurantId}
        onBack={goHome}
        cartItems={cartItems}
        onAddToCart={addToCart}
        onIncrement={incrementCartItem}
        onDecrement={decrementCartItem}
      />
    );
  } else if (view === "about") {
    page = <AboutUs />;
  } else if (view === "contact") {
    page = <ContactUs />;
  } else if (view === "cart") {
    page = (
      <Cart
        cartItems={cartItems}
        onIncrement={incrementCartItem}
        onDecrement={decrementCartItem}
        onRemove={removeCartItem}
        onBrowse={goHome}
      />
    );
  } else {
    page = <Body key={homeResetToken} onSelectRestaurant={openRestaurant} />;
  }

  return (
    <>
      <Header view={view} cartCount={cartCount} onNavigate={handleNavigate} />
      {page}
    </>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppLayout />);
