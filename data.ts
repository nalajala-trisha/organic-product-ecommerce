import imgVeg from "@assets/generated_images/rustic_wooden_crate_with_fresh_vegetables.png";
import imgHoney from "@assets/generated_images/golden_organic_honey_in_a_glass_jar.png";
import imgEggs from "@assets/generated_images/fresh_organic_brown_eggs_in_carton.png";
import imgBread from "@assets/generated_images/artisan_sourdough_bread_loaf.png";

export const products = [
  {
    id: 1,
    name: "Seasonal Harvest Box",
    price: 35.00,
    category: "Vegetables",
    image: imgVeg,
    description: "A curated selection of this week's best organic vegetables from our fields.",
  },
  {
    id: 2,
    name: "Raw Wildflower Honey",
    price: 12.50,
    category: "Pantry",
    image: imgHoney,
    description: "Unfiltered, pure honey collected from our valley hives.",
  },
  {
    id: 3,
    name: "Pasture-Raised Eggs",
    price: 8.00,
    category: "Dairy & Eggs",
    image: imgEggs,
    description: "Dozen fresh brown eggs from happy, free-roaming hens.",
  },
  {
    id: 4,
    name: "Artisan Sourdough",
    price: 9.00,
    category: "Bakery",
    image: imgBread,
    description: "Slow-fermented sourdough bread with a crispy crust and soft crumb.",
  },
  {
    id: 5,
    name: "Organic Kale Bunch",
    price: 4.50,
    category: "Vegetables",
    image: imgVeg, // Reusing veg image for specific item
    description: "Nutrient-dense curly kale, perfect for salads or chips.",
  },
  {
    id: 6,
    name: "Heirloom Tomatoes",
    price: 6.50,
    category: "Vegetables",
    image: imgVeg,
    description: "Sweet and juicy heirloom tomatoes in various colors.",
  },
];
