const meals = [

/* =========================
BREAKFAST
========================= */

{
    name:"Avocado Toast with Egg",
    type:"breakfast",
    goals:["balanced","muscle"],
    diets:["none"],
    calories:420,
    protein:22,
    ingredients:["bread","avocado","eggs"],
    description:"Healthy fats and protein."
},

{
    name:"Peanut Butter Banana Toast",
    type:"breakfast",
    goals:["budget","balanced"],
    diets:["vegetarian"],
    calories:390,
    protein:14,
    ingredients:["bread","peanut butter","banana"],
    description:"Quick energy breakfast."
},

{
    name:"Chia Pudding",
    type:"breakfast",
    goals:["balanced"],
    diets:["vegetarian","dairyfree"],
    calories:300,
    protein:10,
    ingredients:["chia seeds","almond milk","honey"],
    description:"Light nutrient dense breakfast."
},

{
    name:"Greek Yogurt Parfait",
    type:"breakfast",
    goals:["balanced","muscle"],
    diets:["none","vegetarian"],
    calories:350,
    protein:25,
    ingredients:["Greek yogurt","granola","berries","honey"],
    description:"Protein packed yogurt parfait."
},

{
    name:"Veggie Omelet",
    type:"breakfast",
    goals:["balanced","athletic"],
    diets:["none","vegetarian"],
    calories:400,
    protein:28,
    ingredients:["eggs","spinach","cheese","peppers"],
    description:"Vegetable loaded omelet."
},

{
    name:"Oatmeal Power Bowl",
    type:"breakfast",
    goals:["balanced","budget"],
    diets:["none","vegetarian","dairyfree"],
    calories:380,
    protein:15,
    ingredients:["oats","banana","peanut butter","almonds"],
    description:"Hearty whole grain breakfast."
},

{
    name:"Turkey Breakfast Wrap",
    type:"breakfast",
    goals:["muscle","athletic"],
    diets:["none","halal"],
    calories:500,
    protein:35,
    ingredients:["turkey","eggs","tortilla","cheese"],
    description:"High protein breakfast wrap."
},

{
    name:"Fruit Smoothie Bowl",
    type:"breakfast",
    goals:["balanced","athletic"],
    diets:["vegetarian","dairyfree"],
    calories:320,
    protein:14,
    ingredients:["banana","berries","almond milk","chia seeds"],
    description:"Refreshing fruit smoothie bowl."
},

/* NEW BREAKFASTS */

{
    name:"Protein Pancakes",
    type:"breakfast",
    goals:["muscle","athletic"],
    diets:["vegetarian"],
    calories:450,
    protein:32,
    ingredients:["oats","eggs","Greek yogurt"],
    description:"High protein pancakes."
},

{
    name:"Cottage Cheese Bowl",
    type:"breakfast",
    goals:["balanced","muscle"],
    diets:["vegetarian"],
    calories:340,
    protein:30,
    ingredients:["cottage cheese","berries","honey"],
    description:"Protein rich cottage cheese."
},

{
    name:"Breakfast Burrito",
    type:"breakfast",
    goals:["athletic","muscle"],
    diets:["none","halal"],
    calories:560,
    protein:38,
    ingredients:["eggs","turkey","cheese","tortilla"],
    description:"Filling breakfast burrito."
},

{
    name:"Apple Cinnamon Oats",
    type:"breakfast",
    goals:["budget","balanced"],
    diets:["vegetarian","dairyfree"],
    calories:360,
    protein:14,
    ingredients:["oats","apple","cinnamon"],
    description:"Warm comforting oatmeal."
},

{
    name:"Tofu Scramble",
    type:"breakfast",
    goals:["balanced"],
    diets:["vegetarian","dairyfree"],
    calories:340,
    protein:22,
    ingredients:["tofu","spinach","peppers"],
    description:"Plant based scramble."
},

{
    name:"Breakfast Sandwich",
    type:"breakfast",
    goals:["balanced","athletic"],
    diets:["none","halal"],
    calories:480,
    protein:32,
    ingredients:["bread","eggs","turkey","cheese"],
    description:"Classic breakfast sandwich."
},

{
    name:"Berry Yogurt Bowl",
    type:"breakfast",
    goals:["balanced"],
    diets:["vegetarian"],
    calories:310,
    protein:20,
    ingredients:["Greek yogurt","berries","granola"],
    description:"Simple yogurt bowl."
},

{
    name:"Almond Overnight Oats",
    type:"breakfast",
    goals:["budget","balanced"],
    diets:["vegetarian","dairyfree"],
    calories:350,
    protein:15,
    ingredients:["oats","almond milk","almonds"],
    description:"Easy overnight oats."
},

/* =========================
LUNCH
========================= */

{
    name:"Chicken Wrap",
    type:"lunch",
    goals:["muscle","athletic"],
    diets:["none"],
    calories:600,
    protein:40,
    ingredients:["chicken","tortilla","lettuce"],
    description:"High protein portable meal."
},

{
    name:"Falafel Bowl",
    type:"lunch",
    goals:["balanced","budget"],
    diets:["vegetarian"],
    calories:580,
    protein:22,
    ingredients:["falafel","rice","hummus"],
    description:"Plant based protein bowl."
},

{
    name:"Egg Fried Rice",
    type:"lunch",
    goals:["budget","balanced"],
    diets:["none"],
    calories:650,
    protein:25,
    ingredients:["rice","eggs","vegetables"],
    description:"Affordable filling lunch."
},

{
    name:"Chicken Rice Bowl",
    type:"lunch",
    goals:["muscle","athletic","balanced"],
    diets:["none","halal"],
    calories:650,
    protein:42,
    ingredients:["chicken","rice","lettuce","tomatoes"],
    description:"Balanced protein and carbs."
},

{
    name:"Turkey Sandwich",
    type:"lunch",
    goals:["budget","balanced"],
    diets:["none","halal"],
    calories:520,
    protein:32,
    ingredients:["turkey","bread","lettuce","cheese"],
    description:"Classic turkey sandwich."
},

{
    name:"Veggie Wrap",
    type:"lunch",
    goals:["balanced"],
    diets:["vegetarian"],
    calories:450,
    protein:20,
    ingredients:["tortilla","spinach","cheese","tomatoes"],
    description:"Vegetable packed wrap."
},

{
    name:"Tuna Salad",
    type:"lunch",
    goals:["athletic","muscle"],
    diets:["none"],
    calories:500,
    protein:40,
    ingredients:["tuna","lettuce","celery","mayonnaise"],
    description:"Lean seafood lunch."
},

{
    name:"Bean Burrito Bowl",
    type:"lunch",
    goals:["budget","balanced"],
    diets:["vegetarian","dairyfree"],
    calories:550,
    protein:24,
    ingredients:["beans","rice","corn","avocado"],
    description:"Affordable nutritious bowl."
},

/* NEW LUNCHES */

{
    name:"Grilled Chicken Salad",
    type:"lunch",
    goals:["balanced","muscle"],
    diets:["none","halal"],
    calories:480,
    protein:40,
    ingredients:["chicken","lettuce","tomatoes","cheese"],
    description:"Fresh high protein salad."
},

{
    name:"Turkey Rice Bowl",
    type:"lunch",
    goals:["muscle","athletic"],
    diets:["none","halal"],
    calories:620,
    protein:44,
    ingredients:["turkey","rice","broccoli"],
    description:"Lean turkey and rice."
},

{
    name:"Mediterranean Bowl",
    type:"lunch",
    goals:["balanced"],
    diets:["vegetarian"],
    calories:540,
    protein:22,
    ingredients:["hummus","rice","falafel","tomatoes"],
    description:"Mediterranean inspired meal."
},

{
    name:"Tofu Rice Bowl",
    type:"lunch",
    goals:["balanced"],
    diets:["vegetarian","dairyfree"],
    calories:530,
    protein:26,
    ingredients:["tofu","rice","broccoli","carrots"],
    description:"Plant based lunch."
},

{
    name:"Chicken Pasta Salad",
    type:"lunch",
    goals:["athletic","balanced"],
    diets:["none","halal"],
    calories:610,
    protein:38,
    ingredients:["chicken","pasta","spinach","cheese"],
    description:"Protein packed pasta salad."
},

{
    name:"Black Bean Wrap",
    type:"lunch",
    goals:["budget","balanced"],
    diets:["vegetarian","dairyfree"],
    calories:500,
    protein:22,
    ingredients:["beans","tortilla","corn","lettuce"],
    description:"Simple vegetarian wrap."
},

{
    name:"Turkey Club Wrap",
    type:"lunch",
    goals:["athletic","muscle"],
    diets:["none","halal"],
    calories:590,
    protein:40,
    ingredients:["turkey","tortilla","lettuce","cheese"],
    description:"High protein turkey wrap."
},

{
    name:"Chickpea Salad",
    type:"lunch",
    goals:["balanced","budget"],
    diets:["vegetarian","dairyfree"],
    calories:460,
    protein:20,
    ingredients:["chickpeas","tomatoes","cucumber","olive oil"],
    description:"Refreshing plant based salad."
},

/* =========================
DINNER
========================= */

{
    name:"Steak & Potatoes",
    type:"dinner",
    goals:["muscle"],
    diets:["none"],
    calories:800,
    protein:55,
    ingredients:["steak","potatoes"],
    description:"High protein recovery meal."
},

{
    name:"Shrimp Stir Fry",
    type:"dinner",
    goals:["athletic","balanced"],
    diets:["none"],
    calories:620,
    protein:45,
    ingredients:["shrimp","rice","vegetables"],
    description:"Lean seafood dinner."
},

{
    name:"Vegetable Curry",
    type:"dinner",
    goals:["balanced"],
    diets:["vegetarian","dairyfree"],
    calories:590,
    protein:18,
    ingredients:["vegetables","coconut milk","rice"],
    description:"Flavorful plant based curry."
},

{
    name:"Grilled Chicken Dinner",
    type:"dinner",
    goals:["muscle","athletic"],
    diets:["none","halal"],
    calories:700,
    protein:50,
    ingredients:["chicken","potatoes","broccoli"],
    description:"Classic high protein dinner."
},

{
    name:"Salmon with Rice",
    type:"dinner",
    goals:["balanced","athletic"],
    diets:["none"],
    calories:680,
    protein:45,
    ingredients:["salmon","rice","asparagus"],
    description:"Healthy fats and lean protein."
},

{
    name:"Tofu Stir Fry",
    type:"dinner",
    goals:["balanced"],
    diets:["vegetarian","dairyfree"],
    calories:580,
    protein:28,
    ingredients:["tofu","rice","broccoli","carrots"],
    description:"Vegetarian stir fry."
},

{
    name:"Turkey Pasta",
    type:"dinner",
    goals:["athletic","muscle"],
    diets:["none","halal"],
    calories:720,
    protein:46,
    ingredients:["turkey","pasta","tomato sauce"],
    description:"Filling dinner for active lifestyles."
},

{
    name:"Veggie Pasta",
    type:"dinner",
    goals:["budget","balanced"],
    diets:["vegetarian"],
    calories:600,
    protein:22,
    ingredients:["pasta","tomatoes","spinach","cheese"],
    description:"Affordable vegetarian dinner."
},

/* NEW DINNERS */

{
    name:"Chicken Alfredo",
    type:"dinner",
    goals:["muscle","athletic"],
    diets:["none","halal"],
    calories:760,
    protein:48,
    ingredients:["chicken","pasta","cheese"],
    description:"Creamy high protein pasta."
},

{
    name:"Turkey Meatballs",
    type:"dinner",
    goals:["balanced","muscle"],
    diets:["none","halal"],
    calories:690,
    protein:44,
    ingredients:["turkey","pasta","tomato sauce"],
    description:"Lean turkey meatballs."
},

{
    name:"Black Bean Chili",
    type:"dinner",
    goals:["budget","balanced"],
    diets:["vegetarian","dairyfree"],
    calories:560,
    protein:24,
    ingredients:["beans","tomatoes","corn"],
    description:"Hearty vegetarian chili."
},

{
    name:"Stuffed Peppers",
    type:"dinner",
    goals:["balanced"],
    diets:["vegetarian"],
    calories:540,
    protein:22,
    ingredients:["peppers","rice","cheese","beans"],
    description:"Vegetable stuffed peppers."
},

{
    name:"Chicken Stir Fry",
    type:"dinner",
    goals:["athletic","muscle"],
    diets:["none","halal"],
    calories:670,
    protein:46,
    ingredients:["chicken","rice","broccoli","carrots"],
    description:"Quick healthy stir fry."
},

{
    name:"Lentil Curry",
    type:"dinner",
    goals:["budget","balanced"],
    diets:["vegetarian","dairyfree"],
    calories:550,
    protein:25,
    ingredients:["lentils","rice","coconut milk"],
    description:"Protein packed lentil curry."
},

{
    name:"Baked Cod Dinner",
    type:"dinner",
    goals:["balanced","athletic"],
    diets:["none"],
    calories:640,
    protein:44,
    ingredients:["cod","rice","asparagus"],
    description:"Light seafood dinner."
},

{
    name:"Turkey Rice Skillet",
    type:"dinner",
    goals:["muscle","athletic","budget"],
    diets:["none","halal"],
    calories:710,
    protein:48,
    ingredients:["turkey","rice","peppers"],
    description:"One pan turkey and rice meal."
},

/* =========================
SNACKS
========================= */

{
    name:"Protein Bar",
    type:"snack",
    goals:["muscle","athletic"],
    diets:["none"],
    calories:250,
    protein:20,
    ingredients:["protein bar"],
    description:"Quick protein boost."
},

{
    name:"Greek Yogurt + Honey",
    type:"snack",
    goals:["balanced"],
    diets:["vegetarian"],
    calories:220,
    protein:18,
    ingredients:["Greek yogurt","honey"],
    description:"Simple high protein snack."
},

{
    name:"Nuts Mix",
    type:"snack",
    goals:["balanced","budget"],
    diets:["vegetarian","dairyfree"],
    calories:260,
    protein:10,
    ingredients:["almonds","cashews","peanuts"],
    description:"Healthy fats and energy."
},

{
    name:"Trail Mix",
    type:"snack",
    goals:["athletic","balanced"],
    diets:["vegetarian","dairyfree"],
    calories:250,
    protein:8,
    ingredients:["almonds","cashews","raisins"],
    description:"Portable energy snack."
},

{
    name:"Apple and Peanut Butter",
    type:"snack",
    goals:["balanced","budget"],
    diets:["vegetarian","dairyfree"],
    calories:280,
    protein:9,
    ingredients:["apple","peanut butter"],
    description:"Classic healthy snack."
},

{
    name:"Protein Yogurt",
    type:"snack",
    goals:["muscle","athletic"],
    diets:["vegetarian"],
    calories:220,
    protein:20,
    ingredients:["Greek yogurt","berries"],
    description:"Protein packed yogurt."
},

{
    name:"Hummus and Veggies",
    type:"snack",
    goals:["balanced"],
    diets:["vegetarian","dairyfree"],
    calories:240,
    protein:10,
    ingredients:["hummus","carrots","celery"],
    description:"Crunchy healthy snack."
},

{
    name:"Turkey Roll Ups",
    type:"snack",
    goals:["muscle","athletic"],
    diets:["none","halal"],
    calories:260,
    protein:24,
    ingredients:["turkey","cheese"],
    description:"Grab and go protein snack."
},

/* NEW SNACKS */

{
    name:"Cottage Cheese Cup",
    type:"snack",
    goals:["muscle","balanced"],
    diets:["vegetarian"],
    calories:210,
    protein:24,
    ingredients:["cottage cheese","berries"],
    description:"Protein rich dairy snack."
},

{
    name:"Banana Smoothie",
    type:"snack",
    goals:["athletic","balanced"],
    diets:["vegetarian","dairyfree"],
    calories:280,
    protein:12,
    ingredients:["banana","almond milk","peanut butter"],
    description:"Creamy fruit smoothie."
},

{
    name:"Cheese and Crackers",
    type:"snack",
    goals:["budget","balanced"],
    diets:["vegetarian"],
    calories:250,
    protein:11,
    ingredients:["cheese","crackers"],
    description:"Simple afternoon snack."
},

{
    name:"Roasted Chickpeas",
    type:"snack",
    goals:["budget","balanced"],
    diets:["vegetarian","dairyfree"],
    calories:230,
    protein:12,
    ingredients:["chickpeas"],
    description:"Crunchy roasted chickpeas."
},

{
    name:"Hard Boiled Eggs",
    type:"snack",
    goals:["muscle","balanced"],
    diets:["none","vegetarian"],
    calories:180,
    protein:15,
    ingredients:["eggs"],
    description:"Simple protein snack."
},

{
    name:"Turkey Jerky",
    type:"snack",
    goals:["muscle","athletic"],
    diets:["none","halal"],
    calories:190,
    protein:22,
    ingredients:["turkey"],
    description:"Lean protein snack."
},

{
    name:"Fruit and Almonds",
    type:"snack",
    goals:["balanced","budget"],
    diets:["vegetarian","dairyfree"],
    calories:240,
    protein:8,
    ingredients:["apple","almonds"],
    description:"Fruit with healthy fats."
},

{
    name:"Rice Cakes with Peanut Butter",
    type:"snack",
    goals:["athletic","budget"],
    diets:["vegetarian","dairyfree"],
    calories:260,
    protein:10,
    ingredients:["rice cakes","peanut butter"],
    description:"Light and energizing snack."
}

];