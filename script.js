// =========================
// SMART MEAL PLANNER
// SCRIPT.JS PART 1
// =========================

// =========================
// STATE
// =========================

let favorites = [];

// =========================
// DOM
// =========================

const goalEl = document.getElementById("goal");
const dietEl = document.getElementById("diet");
const mealTypeEl = document.getElementById("mealType");
const activityEl = document.getElementById("activity");

const dislikesEl = document.getElementById("dislikes");
const searchEl = document.getElementById("searchInput");

const mealResultsEl = document.getElementById("mealResults");
const groceryEl = document.getElementById("groceryList");
const proteinEl = document.getElementById("proteinTip");
const favCounterEl = document.getElementById("favCounter");

const generateBtn = document.getElementById("generateBtn");
const randomBtn = document.getElementById("randomBtn");
const weeklyBtn = document.getElementById("weeklyBtn");

// =========================
// INITIALIZE
// =========================

window.addEventListener("load", () => {

    populateDropdowns();

    loadFavorites();

    loadDarkMode();

    updateFavoriteCounter();

    updateProteinTip();

    setupTabDefault();

});

// =========================
// DROPDOWNS
// =========================

function populateDropdowns(){

    fill(goalEl,[
        "balanced",
        "athletic",
        "muscle",
        "budget"
    ]);

    fill(dietEl,[
        "none",
        "vegetarian",
        "halal",
        "dairyfree"
    ]);

    fill(mealTypeEl,[
        "breakfast",
        "lunch",
        "dinner",
        "snack"
    ]);

    fill(activityEl,[
        "light",
        "moderate",
        "active"
    ]);
}

function fill(el,list){

    if(!el) return;

    el.innerHTML="";

    list.forEach(item=>{

        const option=document.createElement("option");

        option.value=item;

        option.textContent=
            item.charAt(0).toUpperCase()+
            item.slice(1);

        el.appendChild(option);

    });

}

// =========================
// FILTER SYSTEM
// (USED BY BOTH GENERATORS)
// =========================

function getDislikes(){

    return (dislikesEl.value || "")
    .toLowerCase()
    .split(",")
    .map(x=>x.trim())
    .filter(Boolean);

}

function mealMatches(meal,typeFilter=null){

    const goal=goalEl.value;
    const diet=dietEl.value;

    const dislikes=getDislikes();

    const goalMatch=
        meal.goals.includes(goal);

    const dietMatch=
        meal.diets.includes(diet);

    const typeMatch=
        typeFilter
        ? meal.type===typeFilter
        : true;

    const dislikeMatch=
        !meal.ingredients.some(i=>
            dislikes.includes(
                i.toLowerCase()
            )
        );

    return (
        goalMatch &&
        dietMatch &&
        typeMatch &&
        dislikeMatch
    );

}

// =========================
// TAB SYSTEM
// =========================

function showTab(tabName,btn){

    document
    .querySelectorAll(".tabSection")
    .forEach(tab=>
        tab.classList.remove("activeTab")
    );

    document
    .getElementById(tabName)
    .classList.add("activeTab");

    document
    .querySelectorAll(".tabBtn")
    .forEach(b=>
        b.classList.remove("active")
    );

    btn.classList.add("active");

    const indicator=
    document.getElementById(
        "tabIndicator"
    );

    requestAnimationFrame(()=>{

        indicator.style.width=
        btn.offsetWidth+"px";

        indicator.style.left=
        btn.offsetLeft+"px";

    });

}

function setupTabDefault(){

    const btn=
    document.querySelector(
        ".tabBtn[data-tab='planner']"
    );

    if(btn){

        showTab(
            "planner",
            btn
        );

    }

}

window.addEventListener(
    "resize",
    ()=>{

        const active=
        document.querySelector(
            ".tabBtn.active"
        );

        const indicator=
        document.getElementById(
            "tabIndicator"
        );

        if(active && indicator){

            indicator.style.width=
            active.offsetWidth+"px";

            indicator.style.left=
            active.offsetLeft+"px";

        }

    }
);
// =========================
// GENERATE MEALS
// =========================

function generateMeals(){

    const type = mealTypeEl.value;

    let results = meals.filter(
        meal => mealMatches(meal,type)
    );

    // fallback 1:
    // keep diet + dislikes
    // relax goal

    if(results.length < 3){

        results = meals.filter(meal=>{

            const dietMatch =
                meal.diets.includes(
                    dietEl.value
                );

            const typeMatch =
                meal.type===type;

            const dislikes =
                getDislikes();

            const dislikeMatch =
                !meal.ingredients.some(
                    i=>dislikes.includes(
                        i.toLowerCase()
                    )
                );

            return (
                dietMatch &&
                typeMatch &&
                dislikeMatch
            );

        });

    }

    // fallback 2:
    // keep diet
    // ignore meal type

    if(results.length < 3){

        results = meals.filter(meal=>{

            const dietMatch =
                meal.diets.includes(
                    dietEl.value
                );

            const dislikes =
                getDislikes();

            const dislikeMatch =
                !meal.ingredients.some(
                    i=>dislikes.includes(
                        i.toLowerCase()
                    )
                );

            return (
                dietMatch &&
                dislikeMatch
            );

        });

    }

    displayMeals(
        results.slice(0,6)
    );

    updateProteinTip();

}

// =========================
// DISPLAY MEALS
// =========================

function displayMeals(list){

    mealResultsEl.innerHTML="";

    if(list.length===0){

        mealResultsEl.innerHTML=
        "<p>No meals found.</p>";

        return;

    }

    list.forEach(meal=>{

        const card=
        document.createElement("div");

        card.className=
        "mealCard";

        card.innerHTML=`

            <h3>${meal.name}</h3>

            <p>
            <strong>Type:</strong>
            ${meal.type}
            </p>

            <p>
            <strong>Calories:</strong>
            ${meal.calories}
            </p>

            <p>
            <strong>Protein:</strong>
            ${meal.protein}g
            </p>

            <p>
            ${meal.description}
            </p>

            <button
            class="favoriteBtn"
            onclick="toggleFavorite('${meal.name}')">

            ${
            isFavorite(meal.name)
            ?
            "❤️ Favorited"
            :
            "🤍 Favorite"
            }

            </button>

        `;

        mealResultsEl.appendChild(
            card
        );

    });

}

// =========================
// SEARCH
// =========================

if(searchEl){

searchEl.addEventListener(
"input",

function(){

    const q=
    this.value.toLowerCase();

    const filtered=
    meals.filter(meal=>{

        const nameMatch=
        meal.name
        .toLowerCase()
        .includes(q);

        const ingredientMatch=
        meal.ingredients.some(
            i=>
            i.toLowerCase()
            .includes(q)
        );

        return (
            nameMatch ||
            ingredientMatch
        );

    });

    displayMeals(filtered);

});

}

// =========================
// RANDOM MEAL
// =========================

function randomMeal(){

    let possible =
    meals.filter(
        meal=>mealMatches(meal)
    );

    if(
        possible.length===0
    ){

        possible=meals;

    }

    const meal=
    possible[
        Math.floor(
            Math.random()*
            possible.length
        )
    ];

    displayMeals([meal]);

}

// =========================
// WEEKLY PLANNER
// =========================

function generateWeeklyPlan(){

    const weekly =
    document.getElementById(
        "weeklyPlan"
    );

    weekly.innerHTML="";

    const days=[
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
    ];

    days.forEach(day=>{

        const breakfast=
        pickMeal("breakfast");

        const lunch=
        pickMeal("lunch");

        const dinner=
        pickMeal("dinner");

        const totalCalories=
            breakfast.calories+
            lunch.calories+
            dinner.calories;

        const totalProtein=
            breakfast.protein+
            lunch.protein+
            dinner.protein;

        const card=
        document.createElement(
            "div"
        );

        card.className=
        "dayCard";

        card.innerHTML=`

        <h3>${day}</h3>

        <br>

        <p>
        🌅
        <strong>Breakfast:</strong>
        ${breakfast.name}
        </p>

        <p>
        ${breakfast.calories}
        kcal •
        ${breakfast.protein}g
        protein
        </p>

        <br>

        <p>
        🥪
        <strong>Lunch:</strong>
        ${lunch.name}
        </p>

        <p>
        ${lunch.calories}
        kcal •
        ${lunch.protein}g
        protein
        </p>

        <br>

        <p>
        🍽
        <strong>Dinner:</strong>
        ${dinner.name}
        </p>

        <p>
        ${dinner.calories}
        kcal •
        ${dinner.protein}g
        protein
        </p>

        <hr>

        <p>

        <strong>Daily Total:</strong>

        ${totalCalories}
        kcal •

        ${totalProtein}g
        protein

        </p>

        `;

        weekly.appendChild(
            card
        );

    });

}

// =========================
// WEEKLY PICKER
// =========================

function pickMeal(type){

    let pool=
    meals.filter(
        meal=>
        mealMatches(
            meal,
            type
        )
    );

    // fallback:
    // keep diet

    if(pool.length===0){

        const dislikes=
        getDislikes();

        pool=
        meals.filter(meal=>{

            const dietMatch=
            meal.diets.includes(
                dietEl.value
            );

            const typeMatch=
            meal.type===type;

            const dislikeMatch=
            !meal.ingredients.some(
                i=>
                dislikes.includes(
                    i.toLowerCase()
                )
            );

            return(
                dietMatch &&
                typeMatch &&
                dislikeMatch
            );

        });

    }

    // emergency fallback

    if(pool.length===0){

        pool=
        meals.filter(
            meal=>
            meal.type===type
        );

    }

    return pool[
        Math.floor(
            Math.random()*
            pool.length
        )
    ];

}

// =========================
// PROTEIN TIP
// =========================

function updateProteinTip(){

    const level=
    activityEl.value;

    if(level==="light"){

        proteinEl.textContent=
        "Light activity: include protein in at least 2 meals each day.";

    }

    else if(
        level==="moderate"
    ){

        proteinEl.textContent=
        "Moderate activity: aim for protein with every meal.";

    }

    else{

        proteinEl.textContent=
        "High activity: prioritize protein at meals and snacks for recovery.";

    }

}

// =========================
// FAVORITES
// =========================

function isFavorite(name){

    return favorites.some(
        meal=>meal.name===name
    );

}

function toggleFavorite(name){

    const meal=
    meals.find(
        m=>m.name===name
    );

    if(!meal) return;

    if(isFavorite(name)){

        favorites=
        favorites.filter(
            m=>m.name!==name
        );

    }

    else{

        favorites.push(meal);

    }

    saveFavorites();

    renderFavorites();

    updateFavoriteCounter();

    updateGrocery();

    generateMeals();

}

// =========================
// RENDER FAVORITES
// =========================

function renderFavorites(){

    const container=
    document.getElementById(
        "favorites"
    );

    if(
        favorites.length===0
    ){

        container.innerHTML=
        "<p>No favorites yet.</p>";

        return;

    }

    container.innerHTML="";

    favorites.forEach(meal=>{

        const card=
        document.createElement(
            "div"
        );

        card.className=
        "favoriteCard";

        card.innerHTML=`

        <h3>
        ${meal.name}
        </h3>

        <p>

        ${meal.calories}
        kcal •

        ${meal.protein}g
        protein

        </p>

        <button
        onclick="toggleFavorite('${meal.name}')">

        Remove

        </button>

        `;

        container.appendChild(
            card
        );

    });

}

// =========================
// GROCERY LIST
// =========================

function updateGrocery(){

    groceryEl.innerHTML="";

    const ingredients=
    new Set();

    favorites.forEach(meal=>{

        meal.ingredients.forEach(
            ingredient=>
            ingredients.add(
                ingredient
            )
        );

    });

    if(
        ingredients.size===0
    ){

        groceryEl.innerHTML=

        "<p>Add favorite meals to build your grocery list.</p>";

        return;

    }

    [...ingredients]
    .sort()
    .forEach(item=>{

        const li=
        document.createElement(
            "li"
        );

        li.textContent=item;

        groceryEl.appendChild(
            li
        );

    });

}

// =========================
// FAVORITE COUNTER
// =========================

function updateFavoriteCounter(){

    if(!favCounterEl)
    return;

    favCounterEl.textContent=

    `❤️ ${favorites.length} favorites`;

}

// =========================
// STORAGE
// =========================

function saveFavorites(){

    localStorage.setItem(

        "favorites",

        JSON.stringify(
            favorites
        )

    );

}

function loadFavorites(){

    const data=

    localStorage.getItem(
        "favorites"
    );

    if(data){

        favorites=
        JSON.parse(data);

    }

    renderFavorites();

    updateFavoriteCounter();

    updateGrocery();

}

// =========================
// DARK MODE
// =========================

function toggleDarkMode(){

    document.body.classList.toggle(
        "dark"
    );

    localStorage.setItem(

        "darkMode",

        document.body.classList.contains(
            "dark"
        )

    );

}

function loadDarkMode(){

    if(

    localStorage.getItem(
        "darkMode"
    )==="true"

    ){

        document.body.classList.add(
            "dark"
        );

    }

}

// =========================
// BUTTON EVENTS
// =========================

generateBtn?.addEventListener(

    "click",

    generateMeals

);

randomBtn?.addEventListener(

    "click",

    randomMeal

);

weeklyBtn?.addEventListener(

    "click",

    generateWeeklyPlan

);

activityEl?.addEventListener(

    "change",

    updateProteinTip

);

document
.getElementById(
    "darkModeBtn"
)

?.addEventListener(

    "click",

    toggleDarkMode

);

// =========================
// STICKY NAVBAR
// =========================

window.addEventListener(

    "scroll",

    ()=>{

        const bar=

        document.getElementById(
            "topBar"
        );

        if(
            window.scrollY>5
        ){

            bar.classList.add(
                "scrolled"
            );

        }

        else{

            bar.classList.remove(
                "scrolled"
            );

        }

    }

);

// =========================
// INITIAL PROTEIN TIP
// =========================

updateProteinTip();