// =========================
// SMART MEAL PLANNER
// FINAL POLISHED SCRIPT
// =========================


// =========================
// GLOBAL STATE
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
const searchEl = document.getElementById("searchInput");

const mealResultsEl = document.getElementById("mealResults");
const nutritionEl = document.getElementById("nutritionSummary");
const groceryEl = document.getElementById("groceryList");
const proteinEl = document.getElementById("proteinTip");
const favCounterEl = document.getElementById("favCounter");

const generateBtn = document.getElementById("generateBtn");
const randomBtn = document.getElementById("randomBtn");
const weeklyBtn = document.getElementById("weeklyBtn");


// =========================
// INIT
// =========================

window.addEventListener("load", initApp);

function initApp(){
    loadFavorites();
    loadDarkMode();
    updateFavoriteCounter();
    updateProteinTip();
}


// =========================
// MAIN GENERATION (SMART FALLBACK SYSTEM)
// ALWAYS RETURNS RESULTS
// =========================

function generateMeals(){

    const goal = goalEl.value;
    const diet = dietEl.value;
    const type = mealTypeEl.value;

    const dislikes = dislikesEl.value
        .toLowerCase()
        .split(",")
        .map(x => x.trim())
        .filter(Boolean);

    let results = meals.filter(meal => {

        const goalMatch = meal.goals.includes(goal);
        const dietMatch = meal.diets.includes(diet);
        const typeMatch = meal.type === type;

        const dislikeMatch = !meal.ingredients.some(i =>
            dislikes.includes(i.toLowerCase())
        );

        return goalMatch && dietMatch && typeMatch && dislikeMatch;
    });

    // fallback system (prevents empty results)
    if(results.length < 3){

        results = meals.filter(meal =>
            meal.type === type
        );
    }

    if(results.length < 3){
        results = [...meals].sort(() => Math.random() - 0.5).slice(0,3);
    }

    displayMeals(results.slice(0,6));
    updateNutrition(results);
    updateGrocery(results);
    updateProteinTip();
}


// =========================
// DISPLAY MEALS (SMART UI RENDER)
// =========================

function displayMeals(list){

    mealResultsEl.innerHTML = "";

    if(list.length === 0){
        mealResultsEl.innerHTML = "<p>No meals found.</p>";
        return;
    }

    list.forEach(meal => {

        const card = document.createElement("div");
        card.className = "mealCard";

        card.innerHTML = `
            <h3>${meal.name}</h3>

            <p><strong>Type:</strong> ${meal.type}</p>
            <p><strong>Calories:</strong> ${meal.calories}</p>
            <p><strong>Protein:</strong> ${meal.protein}g</p>

            <p>${meal.description}</p>

            <button class="favoriteBtn"
                onclick="toggleFavorite('${meal.name}')">

                ${isFavorite(meal.name) ? "❤️ Favorited" : "🤍 Favorite"}

            </button>
        `;

        mealResultsEl.appendChild(card);
    });
}


// =========================
// SEARCH (REAL-TIME FILTER)
// =========================

searchEl.addEventListener("input", function(){

    const q = this.value.toLowerCase();

    const filtered = meals.filter(m =>
        m.name.toLowerCase().includes(q) ||
        m.ingredients.some(i => i.toLowerCase().includes(q))
    );

    displayMeals(filtered);
});


// =========================
// RANDOM MEAL
// =========================

function randomMeal(){

    const meal = meals[Math.floor(Math.random() * meals.length)];

    displayMeals([meal]);
    updateNutrition([meal]);
    updateGrocery([meal]);
}


// =========================
// WEEKLY PLAN
// =========================

function generateWeeklyPlan(){

    const weekly = document.getElementById("weeklyPlan");
    weekly.innerHTML = "";

    const days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

    days.forEach(day => {

        const meal = meals[Math.floor(Math.random() * meals.length)];

        const div = document.createElement("div");
        div.className = "dayCard";

        div.innerHTML = `
            <h3>${day}</h3>
            <p><strong>${meal.name}</strong></p>
            <p>${meal.calories} kcal • ${meal.protein}g protein</p>
        `;

        weekly.appendChild(div);
    });
}


// =========================
// NUTRITION
// =========================

function updateNutrition(list){

    let cal = 0;
    let protein = 0;

    list.forEach(m => {
        cal += m.calories;
        protein += m.protein;
    });

    nutritionEl.innerHTML = `
        <p><strong>Total Calories:</strong> ${cal}</p>
        <p><strong>Total Protein:</strong> ${protein}g</p>
    `;
}


// =========================
// GROCERY LIST
// =========================

function updateGrocery(list){

    const items = new Set();

    list.forEach(m => {
        m.ingredients.forEach(i => items.add(i));
    });

    groceryEl.innerHTML = "";

    [...items].forEach(i => {
        const li = document.createElement("li");
        li.textContent = i;
        groceryEl.appendChild(li);
    });
}


// =========================
// PROTEIN TIP
// =========================

function updateProteinTip(){

    const a = activityEl.value;

    const msg =
        a === "light"
        ? "Light activity: include protein in 2 meals daily."
        : a === "moderate"
        ? "Moderate activity: aim for protein in every meal."
        : "High activity: prioritize protein in meals + snacks.";

    proteinEl.textContent = msg;
}


// =========================
// FAVORITES SYSTEM (TOGGLE)
// =========================

function isFavorite(name){
    return favorites.some(f => f.name === name);
}

function toggleFavorite(name){

    const meal = meals.find(m => m.name === name);

    if(!meal) return;

    if(isFavorite(name)){
        favorites = favorites.filter(f => f.name !== name);
    } else {
        favorites.push(meal);
    }

    saveFavorites();
    renderFavorites();
    updateFavoriteCounter();

    generateMeals(); // refresh UI state
}

function renderFavorites(){

    const el = document.getElementById("favorites");

    if(favorites.length === 0){
        el.innerHTML = "<p>No favorites yet.</p>";
        return;
    }

    el.innerHTML = "";

    favorites.forEach(m => {

        const div = document.createElement("div");
        div.className = "favoriteCard";

        div.innerHTML = `
            <h3>${m.name}</h3>
            <p>${m.calories} kcal • ${m.protein}g protein</p>

            <button onclick="toggleFavorite('${m.name}')">
                Remove
            </button>
        `;

        el.appendChild(div);
    });
}


// =========================
// COUNTER (REAL APP FEEL)
// =========================

function updateFavoriteCounter(){

    if(!favCounterEl) return;

    favCounterEl.textContent = `❤️ ${favorites.length} favorites`;
}


// =========================
// STORAGE
// =========================

function saveFavorites(){
    localStorage.setItem("favorites", JSON.stringify(favorites));
}

function loadFavorites(){

    const data = localStorage.getItem("favorites");

    if(data){
        favorites = JSON.parse(data);
    }

    renderFavorites();
}


// =========================
// DARK MODE
// =========================

function toggleDarkMode(){

    document.body.classList.toggle("dark");

    localStorage.setItem(
        "darkMode",
        document.body.classList.contains("dark")
    );
}

function loadDarkMode(){

    if(localStorage.getItem("darkMode") === "true"){
        document.body.classList.add("dark");
    }
}


// =========================
// EVENTS
// =========================

generateBtn.addEventListener("click", generateMeals);
randomBtn.addEventListener("click", randomMeal);
weeklyBtn.addEventListener("click", generateWeeklyPlan);

document.getElementById("darkModeBtn")
.addEventListener("click", toggleDarkMode);