// Food Controller - returns list of food items
// Using hardcoded data to keep things simple

const getAllFoods = (req, res) => {
  // Simple hardcoded food items
  const foodItems = [
    {
      id: "1",
      name: "Burger",
      price: 120,
      description: "Juicy beef burger with cheese and veggies",
      emoji: "🍔",
    },
    {
      id: "2",
      name: "Pizza",
      price: 250,
      description: "Classic margherita pizza with fresh toppings",
      emoji: "🍕",
    },
    {
      id: "3",
      name: "Pasta",
      price: 180,
      description: "Creamy white sauce pasta with herbs",
      emoji: "🍝",
    },
  ];

  res.json(foodItems);
};

module.exports = { getAllFoods };