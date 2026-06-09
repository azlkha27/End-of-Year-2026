// =========================
// STATE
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

// buttons
const generateBtn = document.getElementById("generateBtn");
const randomBtn = document.getElementById("randomBtn");
const weeklyBtn = document.getElementById("weeklyBtn");

// =========================
// INIT (SAFE ORDER)
// =========================

window.addEventListener("load", () => {

    populateDropdowns();

    loadFavorites();
    loadDarkMode();
    updateFavoriteCounter();

    setupTabDefault();
});

// =========================
// DROPDOWNS (FIXED)
// =========================

function populateDropdowns(){

    fill(goalEl, ["balanced","athletic","muscle","budget"]);
    fill(dietEl, ["none","vegetarian","halal","dairyfree"]);
    fill(mealTypeEl, ["breakfast","lunch","dinner","snack"]);
    fill(activityEl, ["light","moderate","active"]);
}

function fill(el, arr){
    el.innerHTML = "";
    arr.forEach(v => {
        const opt = document.createElement("option");
        opt.value = v;
        opt.textContent = v;
        el.appendChild(opt);
    });
}

// =========================
// TAB SYSTEM (STABLE FIX)
// =========================

function showTab(tabName, btn){

    document.querySelectorAll(".tabSection")
        .forEach(t => t.classList.remove("activeTab"));

    const target = document.getElementById(tabName);
    if(target) target.classList.add("activeTab");

    document.querySelectorAll(".tabBtn")
        .forEach(b => b.classList.remove("active"));

    btn.classList.add("active");

    const indicator = document.getElementById("tabIndicator");

    requestAnimationFrame(() => {
        indicator.style.width = btn.offsetWidth + "px";
        indicator.style.left = btn.offsetLeft + "px";
    });
}

// ensures correct startup state (FIXED ORIGINAL BUG)
function setupTabDefault(){

    const btn = document.querySelector(".tabBtn[data-tab='planner']");

    if(btn){
        showTab("planner", btn);
    }
}

// resize safety
window.addEventListener("resize", () => {
    const active = document.querySelector(".tabBtn.active");
    const indicator = document.getElementById("tabIndicator");

    if(active && indicator){
        indicator.style.width = active.offsetWidth + "px";
        indicator.style.left = active.offsetLeft + "px";
    }
});

// =========================
// MEAL GENERATION (RESTORED + FIXED)
// =========================

function generateMeals(){

    const goal = goalEl.value;
    const diet = dietEl.value;
    const type = mealTypeEl.value;

    const dislikes = (dislikesEl.value || "")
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

    // fallback so it NEVER breaks
    if(results.length === 0){
        results = meals.filter(m => m.type === type);
    }

    if(results.length === 0){
        results = [...meals].slice(0, 6);
    }

    displayMeals(results.slice(0, 6));
    updateNutrition(results);
    updateGrocery();
    updateProteinTip();
}

// =========================
// DISPLAY
// =========================

function displayMeals(list){

    mealResultsEl.innerHTML = "";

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
// SEARCH FIXED
// =========================

if(searchEl){
    searchEl.addEventListener("input", function(){

        const q = this.value.toLowerCase();

        const filtered = meals.filter(m =>
            m.name.toLowerCase().includes(q) ||
            m.ingredients.some(i => i.toLowerCase().includes(q))
        );

        displayMeals(filtered);
    });
}

// =========================
// RANDOM
// =========================

function randomMeal(){

    const meal = meals[Math.floor(Math.random() * meals.length)];

    displayMeals([meal]);
    updateNutrition([meal]);
    updateGrocery();
}

// =========================
// WEEKLY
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
// GROCERY
// =========================

function updateGrocery(){

    const groceryEl = document.getElementById("groceryList");

    const items = new Set();

    // ONLY FAVORITES
    favorites.forEach(meal => {
        meal.ingredients.forEach(ing => items.add(ing));
    });

    groceryEl.innerHTML = "";

    if(items.size === 0){
        groceryEl.innerHTML = "<p>No items yet. Add favorites to build your grocery list.</p>";
        return;
    }

    [...items]
        .sort()
        .forEach(item => {

            const li = document.createElement("li");
            li.textContent = item;
            groceryEl.appendChild(li);

        });
}

// =========================
// PROTEIN TIP
// =========================

function updateProteinTip(){

    const a = activityEl.value;

    proteinEl.textContent =
        a === "light"
        ? "Light activity: include protein in 2 meals daily."
        : a === "moderate"
        ? "Moderate activity: aim for protein in every meal."
        : "High activity: prioritize protein in meals + snacks.";
}

// =========================
// FAVORITES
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
    updateGrocery(); // 🔥 NEW SYNC BEHAVIOR

    generateMeals();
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
// COUNTER
// =========================

function updateFavoriteCounter(){
    if(favCounterEl){
        favCounterEl.textContent = `❤️ ${favorites.length} favorites`;
    }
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
    updateGrocery(); // 🔥 ensures grocery list loads on refresh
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
// BUTTON EVENTS
// =========================

generateBtn?.addEventListener("click", generateMeals);
randomBtn?.addEventListener("click", randomMeal);
weeklyBtn?.addEventListener("click", generateWeeklyPlan);

document.getElementById("darkModeBtn")
?.addEventListener("click", toggleDarkMode);