export const cakeCategories = [
  "Custom Cakes",
  "Theme Cakes",
  "Wedding Cakes",
  "Bride-to-be Cakes",
  "Vintage Cakes",
  "Bento Cakes"
];

export const brownieCategories = [
  "Milk Cake",
  "Cupcakes",
  "Brownies",
  "Hampers",
  "Gift Boxes",
  "Corporate Orders"
];

export const products = [
  // Cakes
  {
    id: "cake-1",
    name: "Classic Chocolate Truffle",
    category: "Birthday Cakes",
    description: "Rich, dense chocolate sponge layered with premium dark chocolate ganache and finished with chocolate curls.",
    price: 150, // in AED
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=600",
    weightOptions: ["0.5 KG", "1 KG", "1.5 KG", "2 KG"],
    flavorOptions: ["Classic Dark Chocolate", "Milk Chocolate", "Mint Chocolate"],
    rating: 4.9,
    reviews: 124
  },
  {
    id: "cake-2",
    name: "Vintage Heart Cake",
    category: "Vintage Cakes",
    description: "A beautifully piped vintage style heart cake, perfect for anniversaries or birthdays. Elegant and delicious.",
    price: 180,
    image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&q=80&w=600",
    weightOptions: ["1 KG", "1.5 KG", "2 KG"],
    flavorOptions: ["Classic Cream Cheese", "Red Velvet White Chocolate"],
    rating: 4.8,
    reviews: 98
  },
  {
    id: "cake-3",
    name: "Elegant Wedding Tier Cake",
    category: "Anniversary Cakes",
    description: "An elegant, bespoke tier cake decorated with fresh, organic edible flowers and delicate details.",
    price: 500,
    image: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&q=80&w=600",
    weightOptions: ["3 KG", "5 KG", "7 KG"],
    flavorOptions: ["Vanilla Bean & Raspberry", "Chocolate & Salted Caramel"],
    rating: 5.0,
    reviews: 36
  },
  {
    id: "cake-4",
    name: "Princess Castle Theme Cake",
    category: "Kids Theme Cakes",
    description: "A whimsical, hand-sculpted fondant castle cake perfect for your little princess's birthday celebration.",
    price: 250,
    image: "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&q=80&w=600",
    weightOptions: ["1.5 KG", "2 KG", "3 KG"],
    flavorOptions: ["Chocolate Fudge", "Strawberry Cream"],
    rating: 4.9,
    reviews: 45
  },
  {
    id: "cake-5",
    name: "Corporate Celebration Cake",
    category: "Special Occasion Cakes",
    description: "Your brand colors and logo seamlessly integrated into a delicious centerpiece for your corporate events.",
    price: 220,
    image: "https://images.unsplash.com/photo-1562440499-64c9a111f713?auto=format&fit=crop&q=80&w=600",
    weightOptions: ["1 KG", "1.5 KG", "2 KG"],
    flavorOptions: ["Black Forest", "White Forest"],
    rating: 4.7,
    reviews: 76
  },
  
  // Brownies & Cupcakes
  {
    id: "brownie-1",
    name: "Classic Fudgy Brownie Box",
    category: "Brownies",
    description: "Box of 6 or 12 signature fudgy brownies, with a perfectly crinkly top and rich, chewy center.",
    price: 80,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=600",
    weightOptions: ["Box of 6", "Box of 12"],
    flavorOptions: ["Classic Fudgy", "Walnut Fudge"],
    rating: 4.9,
    reviews: 142
  },
  {
    id: "brownie-2",
    name: "Assorted Cupcake Box",
    category: "Cupcakes",
    description: "Beautifully swirled cupcakes in a variety of flavors, perfect for sharing.",
    price: 100,
    image: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&q=80&w=600",
    weightOptions: ["Box of 6", "Box of 12"],
    flavorOptions: ["Vanilla", "Chocolate", "Red Velvet"],
    rating: 4.8,
    reviews: 110
  },
  {
    id: "brownie-3",
    name: "Premium Dessert Box",
    category: "Dessert Boxes",
    description: "A mix of our best brownies, cupcakes, and cookies, perfect for gifting.",
    price: 150,
    image: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&q=80&w=600",
    weightOptions: ["Standard Box"],
    flavorOptions: ["Assorted"],
    rating: 4.9,
    reviews: 87
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Sarah Ahmed",
    location: "Sharjah",
    rating: 5,
    text: "Ordered a Princess Castle theme cake for my daughter's 5th birthday. The design was absolutely magical, exactly like the reference image I sent. And it tasted heavenly! Highly recommend!",
    date: "May 15, 2026"
  },
  {
    id: 2,
    name: "Mohammed Al Mansoori",
    location: "Dubai",
    rating: 5,
    text: "The Brownies are out of this world! They were delivered fresh and fudgy all the way from Sharjah. Best quality I've had in the UAE.",
    date: "May 28, 2026"
  },
  {
    id: 3,
    name: "Fatima Khalid",
    location: "Dubai",
    rating: 5,
    text: "Best red velvet cake I have ever had. Extremely moist layers and the cream cheese frosting was perfectly balanced. Thank you The Bake Home for making our anniversary so special!",
    date: "June 02, 2026"
  }
];
