// Mock data standing in for the real Swiggy API response. Used whenever the
// live fetch fails (almost always, due to CORS) or returns no results.
// Field names match what we normalize the live API response into, so the
// rest of the app doesn't care which source it's looking at.

const resList = [
  {
    id: "100001",
    name: "Punjabi Tadka",
    cuisines: ["North Indian", "Punjabi", "Tandoor"],
    avgRating: 4.4,
    costForTwo: "₹350 for two",
    deliveryTime: 28,
    imgUrl: "https://placehold.co/400x250/fc8019/ffffff?text=Punjabi+Tadka",
  },
  {
    id: "100002",
    name: "Sushi Central",
    cuisines: ["Japanese", "Sushi", "Asian"],
    avgRating: 4.6,
    costForTwo: "₹600 for two",
    deliveryTime: 35,
    imgUrl: "https://placehold.co/400x250/2b6777/ffffff?text=Sushi+Central",
  },
  {
    id: "100003",
    name: "Pizza Bros",
    cuisines: ["Italian", "Pizza", "Fast Food"],
    avgRating: 4.2,
    costForTwo: "₹400 for two",
    deliveryTime: 25,
    imgUrl: "https://placehold.co/400x250/c0392b/ffffff?text=Pizza+Bros",
  },
  {
    id: "100004",
    name: "The Burger Joint",
    cuisines: ["American", "Burgers", "Fast Food"],
    avgRating: 4.0,
    costForTwo: "₹300 for two",
    deliveryTime: 20,
    imgUrl: "https://placehold.co/400x250/16a085/ffffff?text=Burger+Joint",
  },
  {
    id: "100005",
    name: "South Spice",
    cuisines: ["South Indian", "Dosa", "Idli"],
    avgRating: 4.7,
    costForTwo: "₹250 for two",
    deliveryTime: 22,
    imgUrl: "https://placehold.co/400x250/8e44ad/ffffff?text=South+Spice",
  },
  {
    id: "100006",
    name: "Sweet Tooth Bakery",
    cuisines: ["Desserts", "Bakery", "Cakes"],
    avgRating: 4.5,
    costForTwo: "₹200 for two",
    deliveryTime: 18,
    imgUrl: "https://placehold.co/400x250/d35400/ffffff?text=Sweet+Tooth",
  },
  {
    id: "100007",
    name: "Curry House",
    cuisines: ["North Indian", "Mughlai", "Biryani"],
    avgRating: 4.3,
    costForTwo: "₹450 for two",
    deliveryTime: 30,
    imgUrl: "https://placehold.co/400x250/27ae60/ffffff?text=Curry+House",
  },
  {
    id: "100008",
    name: "Noodle Bar",
    cuisines: ["Chinese", "Thai", "Asian"],
    avgRating: 4.1,
    costForTwo: "₹350 for two",
    deliveryTime: 27,
    imgUrl: "https://placehold.co/400x250/2980b9/ffffff?text=Noodle+Bar",
  },
];

export default resList;
