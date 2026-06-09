const meals = [

/* =========================
BREAKFAST
========================= */

{
    name: "Avocado Toast with Egg",
    type: "breakfast",
    goals: ["balanced", "muscle"],
    diets: ["none"],
    calories: 420,
    protein: 22,
    ingredients: ["bread", "avocado", "eggs"],
    description: "Healthy fats + protein for a strong start."
},
{
    name: "Peanut Butter Banana Toast",
    type: "breakfast",
    goals: ["budget", "balanced"],
    diets: ["vegetarian"],
    calories: 390,
    protein: 14,
    ingredients: ["bread", "peanut butter", "banana"],
    description: "Quick energy breakfast."
},
{
    name: "Chia Pudding",
    type: "breakfast",
    goals: ["balanced"],
    diets: ["vegetarian", "dairyfree"],
    calories: 300,
    protein: 10,
    ingredients: ["chia seeds", "almond milk", "honey"],
    description: "Light and nutrient-dense breakfast."
},

{
    name: "Greek Yogurt Parfait",
    type: "breakfast",
    goals: ["balanced","muscle"],
    diets: ["none","vegetarian"],
    calories: 350,
    protein: 25,
    ingredients: ["Greek yogurt","granola","berries","honey"],
    description: "A protein-rich breakfast with fruit and whole grains."
},

{
    name: "Veggie Omelet",
    type: "breakfast",
    goals: ["balanced","athletic"],
    diets: ["none","vegetarian"],
    calories: 400,
    protein: 28,
    ingredients: ["eggs","spinach","cheese","peppers"],
    description: "A filling breakfast packed with vegetables."
},

{
    name: "Oatmeal Power Bowl",
    type: "breakfast",
    goals: ["balanced","budget"],
    diets: ["none","vegetarian","dairyfree"],
    calories: 380,
    protein: 15,
    ingredients: ["oats","banana","peanut butter","almonds"],
    description: "A hearty breakfast for sustained energy."
},

{
    name: "Turkey Breakfast Wrap",
    type: "breakfast",
    goals: ["muscle","athletic"],
    diets: ["none","halal"],
    calories: 500,
    protein: 35,
    ingredients: ["turkey","eggs","tortilla","cheese"],
    description: "A high-protein breakfast wrap."
},

{
    name: "Fruit Smoothie Bowl",
    type: "breakfast",
    goals: ["balanced","athletic"],
    diets: ["vegetarian","dairyfree"],
    calories: 320,
    protein: 14,
    ingredients: ["banana","berries","almond milk","chia seeds"],
    description: "A refreshing fruit-based breakfast."
},

/* =========================
LUNCH
========================= */

{
    name: "Chicken Wrap",
    type: "lunch",
    goals: ["muscle", "athletic"],
    diets: ["none"],
    calories: 600,
    protein: 40,
    ingredients: ["chicken", "tortilla", "lettuce"],
    description: "High protein portable meal."
},
{
    name: "Falafel Bowl",
    type: "lunch",
    goals: ["balanced", "vegetarian"],
    diets: ["vegetarian"],
    calories: 580,
    protein: 22,
    ingredients: ["falafel", "rice", "hummus"],
    description: "Plant-based protein meal."
},
{
    name: "Egg Fried Rice",
    type: "lunch",
    goals: ["budget", "balanced"],
    diets: ["none"],
    calories: 650,
    protein: 25,
    ingredients: ["rice", "eggs", "vegetables"],
    description: "Cheap and filling meal."
},

{
    name: "Chicken Rice Bowl",
    type: "lunch",
    goals: ["muscle","athletic","balanced"],
    diets: ["none","halal"],
    calories: 650,
    protein: 42,
    ingredients: ["chicken","rice","lettuce","tomatoes"],
    description: "Balanced protein, vegetables, and carbohydrates."
},

{
    name: "Turkey Sandwich",
    type: "lunch",
    goals: ["budget","balanced"],
    diets: ["none","halal"],
    calories: 520,
    protein: 32,
    ingredients: ["turkey","bread","lettuce","cheese"],
    description: "Simple and affordable lunch."
},

{
    name: "Veggie Wrap",
    type: "lunch",
    goals: ["balanced"],
    diets: ["vegetarian"],
    calories: 450,
    protein: 20,
    ingredients: ["tortilla","spinach","cheese","tomatoes"],
    description: "Vegetarian wrap loaded with vegetables."
},

{
    name: "Tuna Salad",
    type: "lunch",
    goals: ["athletic","muscle"],
    diets: ["none"],
    calories: 500,
    protein: 40,
    ingredients: ["tuna","lettuce","celery","mayonnaise"],
    description: "A high-protein seafood lunch."
},

{
    name: "Bean Burrito Bowl",
    type: "lunch",
    goals: ["budget","balanced"],
    diets: ["vegetarian","dairyfree"],
    calories: 550,
    protein: 24,
    ingredients: ["beans","rice","corn","avocado"],
    description: "Affordable and nutritious."
},

/* =========================
DINNER
========================= */

{
    name: "Steak & Potatoes",
    type: "dinner",
    goals: ["muscle"],
    diets: ["none"],
    calories: 800,
    protein: 55,
    ingredients: ["steak", "potatoes"],
    description: "High protein recovery meal."
},
{
    name: "Shrimp Stir Fry",
    type: "dinner",
    goals: ["athletic", "balanced"],
    diets: ["none"],
    calories: 620,
    protein: 45,
    ingredients: ["shrimp", "rice", "vegetables"],
    description: "Lean seafood protein meal."
},
{
    name: "Vegetable Curry",
    type: "dinner",
    goals: ["balanced", "vegetarian"],
    diets: ["vegetarian", "dairyfree"],
    calories: 590,
    protein: 18,
    ingredients: ["vegetables", "coconut milk", "rice"],
    description: "Flavorful plant-based dinner."
},

{
    name: "Grilled Chicken Dinner",
    type: "dinner",
    goals: ["muscle","athletic"],
    diets: ["none","halal"],
    calories: 700,
    protein: 50,
    ingredients: ["chicken","potatoes","broccoli"],
    description: "Classic high-protein dinner."
},

{
    name: "Salmon with Rice",
    type: "dinner",
    goals: ["balanced","athletic"],
    diets: ["none"],
    calories: 680,
    protein: 45,
    ingredients: ["salmon","rice","asparagus"],
    description: "Healthy fats and lean protein."
},

{
    name: "Tofu Stir Fry",
    type: "dinner",
    goals: ["balanced"],
    diets: ["vegetarian","dairyfree"],
    calories: 580,
    protein: 28,
    ingredients: ["tofu","rice","broccoli","carrots"],
    description: "Vegetarian stir fry."
},

{
    name: "Turkey Pasta",
    type: "dinner",
    goals: ["athletic","muscle"],
    diets: ["none","halal"],
    calories: 720,
    protein: 46,
    ingredients: ["turkey","pasta","tomato sauce"],
    description: "A filling dinner for active lifestyles."
},

{
    name: "Veggie Pasta",
    type: "dinner",
    goals: ["budget","balanced"],
    diets: ["vegetarian"],
    calories: 600,
    protein: 22,
    ingredients: ["pasta","tomatoes","spinach","cheese"],
    description: "Affordable vegetarian dinner."
},

/* =========================
SNACKS
========================= */

{
    name: "Protein Bar",
    type: "snack",
    goals: ["muscle", "athletic"],
    diets: ["none"],
    calories: 250,
    protein: 20,
    ingredients: ["protein bar"],
    description: "Quick protein boost."
},
{
    name: "Greek Yogurt + Honey",
    type: "snack",
    goals: ["balanced"],
    diets: ["vegetarian"],
    calories: 220,
    protein: 18,
    ingredients: ["Greek yogurt", "honey"],
    description: "Simple high-protein snack."
},
{
    name: "Nuts Mix",
    type: "snack",
    goals: ["balanced", "budget"],
    diets: ["vegetarian", "dairyfree"],
    calories: 260,
    protein: 10,
    ingredients: ["almonds", "cashews", "peanuts"],
    description: "Energy-dense healthy fats."
},

{
    name: "Trail Mix",
    type: "snack",
    goals: ["athletic","balanced"],
    diets: ["vegetarian","dairyfree"],
    calories: 250,
    protein: 8,
    ingredients: ["almonds","cashews","raisins"],
    description: "Portable energy snack."
},

{
    name: "Apple and Peanut Butter",
    type: "snack",
    goals: ["balanced","budget"],
    diets: ["vegetarian","dairyfree"],
    calories: 280,
    protein: 9,
    ingredients: ["apple","peanut butter"],
    description: "Simple healthy snack."
},

{
    name: "Protein Yogurt",
    type: "snack",
    goals: ["muscle","athletic"],
    diets: ["vegetarian"],
    calories: 220,
    protein: 20,
    ingredients: ["Greek yogurt","berries"],
    description: "Quick protein boost."
},

{
    name: "Hummus and Veggies",
    type: "snack",
    goals: ["balanced"],
    diets: ["vegetarian","dairyfree"],
    calories: 240,
    protein: 10,
    ingredients: ["hummus","carrots","celery"],
    description: "Crunchy and nutritious."
},

{
    name: "Turkey Roll Ups",
    type: "snack",
    goals: ["muscle","athletic"],
    diets: ["none","halal"],
    calories: 260,
    protein: 24,
    ingredients: ["turkey","cheese"],
    description: "High-protein grab-and-go snack."
}

];