import React from "react";

const AboutUs = () => (
  <div className="static-page">
    <h1>About Namaste Foods</h1>
    <p>
      Namaste Foods started as a small practice project while learning React -
      and grew into a full food ordering experience along the way. The goal
      was simple: bring great local restaurants together in one clean,
      fast interface.
    </p>

    <div className="about-grid">
      <div className="about-card">
        <h3>🍴 Curated restaurants</h3>
        <p>From comfort-food classics to global cuisine, all in one place.</p>
      </div>
      <div className="about-card">
        <h3>⚡ Fast delivery</h3>
        <p>Most orders are out the door and on their way in under 30 minutes.</p>
      </div>
      <div className="about-card">
        <h3>🌱 Clearly marked menus</h3>
        <p>Veg and non-veg indicators on every item, so you always know what you're ordering.</p>
      </div>
    </div>

    <p>
      Under the hood, this app is built entirely with React function
      components and hooks - <code>useState</code> for cart and search state,
      <code> useEffect</code> for fetching restaurant data, and props for
      passing data and behavior between components.
    </p>
  </div>
);

export default AboutUs;
