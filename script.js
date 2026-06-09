// =========================
// SMART MEAL PLANNER APP
// SCRIPT.JS - PART 1
// Core logic + filtering + display
// =========================


// =========================
// GLOBAL DATA
// =========================

let favorites = [];


// =========================
// DOM ELEMENTS
// =========================

const goalEl = document.getElementById("goal");
const dietEl = document.getElementById("diet");
const mealTypeEl = document.getElementById("mealType");
const activityEl = document.getElementById("activity");
const dislikesEl = document.getElementById("dislikes");

const mealResultsEl = document.getElementById("mealResults");
const nutritionEl = document.getElementById("nutritionSummary");
const groceryEl = document.getElementById("groceryList");
const proteinEl = document.getElementById("proteinTip");

const generateBtn = document.getElementById("generateBtn");
const randomBtn = document.getElementById("randomBtn");
const weeklyBtn = document.getElementById("weeklyBtn");


// =========================
// MAIN FUNCTION: GENERATE MEALS
// =========================

function generateMeals() {

    const goal = goalEl.value;
    const diet = dietEl.value;
    const type = mealTypeEl.value;

    const dislikes = dislikesEl.value
        .toLowerCase()
        .split(",")
        .map(x => x.trim())
        .filter(x => x !== "");

    const results = meals.filter(meal => {

        // Goal match
        const goalMatch = meal.goals.includes(goal);

        // Diet match
        const dietMatch = meal.diets.includes(diet);

        // Type match
        const typeMatch = meal.type === type;

        // Dislike filter
        const dislikeMatch = !meal.ingredients.some(ing =>
            dislikes.includes(ing.toLowerCase())
        );

        return goalMatch && dietMatch && typeMatch && dislikeMatch;
    });

    displayMeals(results);
    updateNutrition(results);
    updateGrocery(results);
    updateProteinTip();

}


// =========================
// DISPLAY MEALS
// =========================

function displayMeals(mealsList) {

    mealResultsEl.innerHTML = "";

    if (mealsList.length === 0) {
        mealResultsEl.innerHTML =
            "<p>No meals match your filters.</p>";
        return;
    }

    mealsList.forEach(meal => {

        const card = document.createElement("div");
        card.className = "mealCard";

        card.innerHTML = `
            <h3>${meal.name}</h3>

            <p><strong>Type:</strong> ${meal.type}</p>

            <p><strong>Calories:</strong> ${meal.calories}</p>

            <p><strong>Protein:</strong> ${meal.protein}g</p>

            <p><strong>Ingredients:</strong><br>
            ${meal.ingredients.join(", ")}</p>

            <p>${meal.description}</p>

            <button class="favoriteBtn"
                onclick="addFavorite('${meal.name}')">
                ❤️ Favorite
            </button>
        `;

        mealResultsEl.appendChild(card);

    });

}


// =========================
// NUTRITION SUMMARY
// =========================

function updateNutrition(list) {

    let calories = 0;
    let protein = 0;

    list.forEach(meal => {
        calories += meal.calories;
        protein += meal.protein;
    });

    nutritionEl.innerHTML = `
        <p><strong>Total Calories:</strong> ${calories}</p>
        <p><strong>Total Protein:</strong> ${protein}g</p>
    `;
}


// =========================
// GROCERY LIST
// =========================

function updateGrocery(list) {

    groceryEl.innerHTML = "";

    let items = [];

    list.forEach(meal => {
        meal.ingredients.forEach(ing => {
            if (!items.includes(ing)) {
                items.push(ing);
            }
        });
    });

    items.sort();

    items.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        groceryEl.appendChild(li);
    });

}


// =========================
// PROTEIN TIP
// =========================

function updateProteinTip() {

    const activity = activityEl.value;

    let message = "";

    if (activity === "light") {
        message = "Light activity: include protein in at least 2 meals daily.";
    }

    else if (activity === "moderate") {
        message = "Moderate activity: aim for protein in every main meal.";
    }

    else {
        message = "High activity: include protein in meals + snacks for recovery.";
    }

    proteinEl.textContent = message;
}

// =========================
// SCRIPT.JS - PART 2
// Random meal + Weekly planner + Helpers
// =========================


// =========================
// RANDOM MEAL (SURPRISE ME)
// =========================

function randomMeal() {

    const meal = meals[Math.floor(Math.random() * meals.length)];

    displayMeals([meal]);
    updateNutrition([meal]);
    updateGrocery([meal]);
    updateProteinTip();
}


// =========================
// WEEKLY MEAL PLANNER
// =========================

function generateWeeklyPlan() {

    const weekly = document.getElementById("weeklyPlan");

    weekly.innerHTML = "";

    const days = [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
    ];

    days.forEach(day => {

        const meal = meals[Math.floor(Math.random() * meals.length)];

        const card = document.createElement("div");
        card.className = "dayCard";

        card.innerHTML = `
            <h3>${day}</h3>
            <p><strong>${meal.name}</strong></p>
            <p>${meal.type} • ${meal.calories} kcal • ${meal.protein}g protein</p>
        `;

        weekly.appendChild(card);
    });
}


// =========================
// SMALL HELPER: CLEAR RESULTS
// =========================

function clearResults() {

    mealResultsEl.innerHTML = "";
    nutritionEl.innerHTML = "<p>Total Calories: 0</p><p>Total Protein: 0g</p>";
    groceryEl.innerHTML = "";
    proteinEl.textContent = "Select your preferences and generate meals.";
}


// =========================
// EVENT LISTENERS (CORE)
// =========================

generateBtn.addEventListener("click", generateMeals);

randomBtn.addEventListener("click", randomMeal);

weeklyBtn.addEventListener("click", generateWeeklyPlan);


// =========================
// SCRIPT.JS - PART 3
// Favorites + Dark Mode + Initialization
// =========================


// =========================
// FAVORITES SYSTEM
// =========================

function addFavorite(mealName) {

    const meal = meals.find(m => m.name === mealName);

    if (!meal) return;

    // Prevent duplicates
    if (favorites.some(f => f.name === mealName)) {
        alert("Already in favorites!");
        return;
    }

    favorites.push(meal);

    saveFavorites();
    renderFavorites();
}


// =========================
// REMOVE FAVORITE
// =========================

function removeFavorite(mealName) {

    favorites = favorites.filter(m => m.name !== mealName);

    saveFavorites();
    renderFavorites();
}


// =========================
// DISPLAY FAVORITES
// =========================

function renderFavorites() {

    const favEl = document.getElementById("favorites");

    if (favorites.length === 0) {
        favEl.innerHTML = "<p>No favorites yet.</p>";
        return;
    }

    favEl.innerHTML = "";

    favorites.forEach(meal => {

        const card = document.createElement("div");
        card.className = "favoriteCard";

        card.innerHTML = `
            <h3>${meal.name}</h3>
            <p>${meal.calories} kcal • ${meal.protein}g protein</p>

            <button onclick="removeFavorite('${meal.name}')">
                🗑 Remove
            </button>
        `;

        favEl.appendChild(card);
    });
}


// =========================
// SAVE FAVORITES (LOCAL STORAGE)
// =========================

function saveFavorites() {

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );
}


// =========================
// LOAD FAVORITES
// =========================

function loadFavorites() {

    const data = localStorage.getItem("favorites");

    if (data) {
        favorites = JSON.parse(data);
    }

    renderFavorites();
}


// =========================
// DARK MODE
// =========================

function toggleDarkMode() {

    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    localStorage.setItem("darkMode", isDark);
}


// =========================
// LOAD DARK MODE
// =========================

function loadDarkMode() {

    const isDark = localStorage.getItem("darkMode") === "true";

    if (isDark) {
        document.body.classList.add("dark");
    }
}


// =========================
// INIT APP
// =========================

function initApp() {

    loadFavorites();
    loadDarkMode();
    renderFavorites();
}


// =========================
// EXTRA EVENT LISTENER
// =========================

document
.getElementById("darkModeBtn")
.addEventListener("click", toggleDarkMode);


// =========================
// RUN APP ON START
// =========================

window.addEventListener("load", initApp);