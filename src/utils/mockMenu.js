// Fallback menu data, keyed by restaurant id (matches utils/mockData.js).
// Used whenever the live menu fetch fails or returns nothing usable.

const mockMenus = {
  "100001": {
    address: "Sector 18, Connaught Place, New Delhi",
    items: [
      { id: "m1", name: "Paneer Butter Masala", price: 220, description: "Cottage cheese cubes simmered in a rich, buttery tomato gravy", isVeg: true },
      { id: "m2", name: "Dal Makhani", price: 180, description: "Slow-cooked black lentils finished with cream and butter", isVeg: true },
      { id: "m3", name: "Butter Chicken", price: 280, description: "Tandoori chicken in a velvety tomato-butter sauce", isVeg: false },
      { id: "m4", name: "Tandoori Roti", price: 35, description: "Whole wheat flatbread baked in a clay oven", isVeg: true },
      { id: "m5", name: "Chicken Seekh Kebab", price: 260, description: "Minced chicken skewers grilled with spices", isVeg: false },
    ],
  },
  "100002": {
    address: "MG Road, Bangalore",
    items: [
      { id: "m1", name: "California Roll", price: 320, description: "Crab, avocado, and cucumber, rolled in sushi rice", isVeg: false },
      { id: "m2", name: "Vegetable Tempura", price: 260, description: "Lightly battered and fried seasonal vegetables", isVeg: true },
      { id: "m3", name: "Salmon Nigiri (4 pc)", price: 380, description: "Fresh salmon over seasoned sushi rice", isVeg: false },
      { id: "m4", name: "Miso Soup", price: 150, description: "Traditional fermented soybean broth with tofu and scallions", isVeg: true },
    ],
  },
  "100003": {
    address: "Koramangala, Bangalore",
    items: [
      { id: "m1", name: "Margherita Pizza", price: 300, description: "San Marzano tomato, fresh mozzarella, and basil", isVeg: true },
      { id: "m2", name: "Pepperoni Pizza", price: 380, description: "Loaded with spicy pepperoni and mozzarella", isVeg: false },
      { id: "m3", name: "Garlic Breadsticks", price: 150, description: "Baked dough sticks brushed with garlic butter", isVeg: true },
      { id: "m4", name: "Pasta Arrabbiata", price: 260, description: "Penne in a spicy tomato and chili sauce", isVeg: true },
    ],
  },
  "100004": {
    address: "Indiranagar, Bangalore",
    items: [
      { id: "m1", name: "Classic Cheeseburger", price: 220, description: "Beef patty, cheddar, lettuce, tomato, and house sauce", isVeg: false },
      { id: "m2", name: "Veggie Burger", price: 190, description: "Grilled vegetable patty with smoky mayo", isVeg: true },
      { id: "m3", name: "Loaded Fries", price: 160, description: "Crispy fries topped with cheese sauce and jalapenos", isVeg: true },
      { id: "m4", name: "Grilled Chicken Burger", price: 240, description: "Marinated chicken breast with lettuce and chipotle mayo", isVeg: false },
    ],
  },
  "100005": {
    address: "Jayanagar, Bangalore",
    items: [
      { id: "m1", name: "Masala Dosa", price: 90, description: "Crisp rice crepe filled with spiced potato masala", isVeg: true },
      { id: "m2", name: "Idli Sambar (4 pc)", price: 70, description: "Steamed rice cakes served with lentil sambar and chutney", isVeg: true },
      { id: "m3", name: "Medu Vada (3 pc)", price: 80, description: "Crispy fried lentil donuts served with chutney", isVeg: true },
      { id: "m4", name: "Filter Coffee", price: 40, description: "South Indian style strong filter coffee", isVeg: true },
    ],
  },
  "100006": {
    address: "HSR Layout, Bangalore",
    items: [
      { id: "m1", name: "Chocolate Truffle Cake (slice)", price: 120, description: "Rich layered chocolate sponge with ganache", isVeg: true },
      { id: "m2", name: "Red Velvet Cupcake", price: 90, description: "Soft cupcake topped with cream cheese frosting", isVeg: true },
      { id: "m3", name: "Croissant", price: 80, description: "Buttery, flaky, freshly baked", isVeg: true },
      { id: "m4", name: "Cheesecake (slice)", price: 150, description: "Creamy New York style cheesecake with berry compote", isVeg: true },
    ],
  },
  "100007": {
    address: "Lajpat Nagar, New Delhi",
    items: [
      { id: "m1", name: "Chicken Biryani", price: 280, description: "Fragrant basmati rice layered with spiced chicken", isVeg: false },
      { id: "m2", name: "Mutton Rogan Josh", price: 350, description: "Slow-cooked mutton in a rich Kashmiri-style gravy", isVeg: false },
      { id: "m3", name: "Veg Biryani", price: 220, description: "Basmati rice with mixed vegetables and whole spices", isVeg: true },
      { id: "m4", name: "Raita", price: 60, description: "Cooling yogurt with cucumber and spices", isVeg: true },
    ],
  },
  "100008": {
    address: "Whitefield, Bangalore",
    items: [
      { id: "m1", name: "Pad Thai", price: 240, description: "Stir-fried rice noodles with egg, peanuts, and tamarind sauce", isVeg: false },
      { id: "m2", name: "Veg Hakka Noodles", price: 200, description: "Wok-tossed noodles with crisp vegetables", isVeg: true },
      { id: "m3", name: "Chilli Chicken", price: 260, description: "Crispy chicken tossed in a spicy soy-chilli sauce", isVeg: false },
      { id: "m4", name: "Spring Rolls (4 pc)", price: 150, description: "Crispy rolls filled with vegetables", isVeg: true },
    ],
  },
};

export default mockMenus;
