// =============================
// FOOD PICKER
// =============================

// =============================
// Ambil Elemen HTML
// =============================

const foodInput = document.getElementById("foodInput");
const addBtn = document.getElementById("addBtn");
const foodList = document.getElementById("foodList");

const randomBtn = document.getElementById("randomBtn");
const result = document.getElementById("result");
const historyList = document.getElementById("historyList");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");
const themeBtn = document.getElementById("themeBtn");

// =============================
// Data
// =============================

let foods = [];
let history = [];
let isRolling = false;

// =============================
// Event
// =============================

addBtn.addEventListener("click", addFood);

foodInput.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {
        addFood();
    }

});

randomBtn.addEventListener("click", randomFood);

themeBtn.addEventListener("click", toggleTheme);
clearHistoryBtn.addEventListener("click", clearHistory);
// =============================
// Tambah Makanan
// =============================

function addFood() {

    const foodName = foodInput.value.trim();

    if (foodName === "") {

        alert("Masukkan nama makanan!");
        return;

    }

    const food = {

        id: Date.now(),

        name: foodName,

        favorite: false

    };

    foods.push(food);

    foodInput.value = "";

   renderFoods();

saveData();

}

// =============================
// Tampilkan Daftar
// =============================

function renderFoods() {

    foodList.innerHTML = "";

    if (foods.length === 0) {

        foodList.innerHTML = `
            <li class="empty">
                Belum ada makanan.
            </li>
        `;

        return;

    }

    foods.forEach(food => {

        const li = document.createElement("li");

        li.innerHTML = `

            <span>

                ${food.favorite ? "⭐" : "🍽️"}

                ${food.name}

            </span>

            <div class="action">

                <button
                    class="favoriteBtn"
                    onclick="toggleFavorite(${food.id})">

                    ${food.favorite ? "💛" : "🤍"}

                </button>

                <button
                    class="editBtn"
                    onclick="editFood(${food.id})">

                    ✏️

                </button>

                <button
                    class="deleteBtn"
                    onclick="deleteFood(${food.id})">

                    🗑️

                </button>

            </div>

        `;

        foodList.appendChild(li);

    });

}

// =============================
// Hapus
// =============================

function deleteFood(id) {

    foods = foods.filter(food => food.id !== id);

    renderFoods();

    saveData();

}

// =============================
// Favorit
// =============================

function toggleFavorite(id) {

    foods = foods.map(food => {

        if (food.id === id) {

            food.favorite = !food.favorite;

        }

        return food;

    });

   renderFoods();

saveData();

}

// =============================
// Edit
// =============================

function editFood(id) {

    const food = foods.find(item => item.id === id);

    const newName = prompt("Edit nama makanan", food.name);

    if (newName === null) return;

    if (newName.trim() === "") return;

    food.name = newName.trim();

    renderFoods();
    saveData();

}
// =============================
// RANDOM PICKER
// =============================

function randomFood() {

    if (foods.length === 0) {

        alert("Belum ada makanan!");

        return;

    }

    if (isRolling) return;

    isRolling = true;

    randomBtn.disabled = true;

    let counter = 0;

    const animation = setInterval(() => {

        const randomIndex = Math.floor(Math.random() * foods.length);

        result.innerHTML = `
            🍽️ ${foods[randomIndex].name}
        `;

        counter++;

        if (counter >= 20) {

            clearInterval(animation);

            finishRandom();

        }

    }, 100);

}

function finishRandom() {

    const randomIndex = Math.floor(Math.random() * foods.length);

    const selectedFood = foods[randomIndex];

    result.innerHTML = `
        🎉<br><br>

        Hari ini kamu makan

        <br><br>

        <span style="font-size:38px;">
            🍜 ${selectedFood.name}
        </span>
    `;

    history.unshift({

        food: selectedFood.name,

        date: new Date().toLocaleString("id-ID")

    });

    renderHistory();
    saveData();

    isRolling = false;

    randomBtn.disabled = false;

}
// =============================
// HISTORY
// =============================

function renderHistory() {

    historyList.innerHTML = "";

    if (history.length === 0) {

        historyList.innerHTML = `
            <li class="empty">
                Belum ada riwayat.
            </li>
        `;

        return;

    }

    history.forEach(item => {

        const li = document.createElement("li");

        li.innerHTML = `

            <div>

                <strong>🍽️ ${item.food}</strong>

                <br>

                <small>${item.date}</small>

            </div>

        `;

        historyList.appendChild(li);

    });

}
// =============================
// HAPUS RIWAYAT
// =============================

function clearHistory() {

    if (history.length === 0) {

        alert("Riwayat masih kosong.");

        return;

    }

    const confirmDelete = confirm("Yakin ingin menghapus semua riwayat?");

    if (!confirmDelete) return;

    history = [];

    renderHistory();

    saveData();

    alert("Riwayat berhasil dihapus.");

}
// =============================
// SIMPAN DATA
// =============================

function saveData() {

    localStorage.setItem(
        "foods",
        JSON.stringify(foods)
    );

    localStorage.setItem(
        "history",
        JSON.stringify(history)
    );

}
// =============================
// LOAD DATA
// =============================

function loadData() {

    const savedFoods = localStorage.getItem("foods");

    const savedHistory = localStorage.getItem("history");

    if (savedFoods) {

        foods = JSON.parse(savedFoods);

    }

    if (savedHistory) {

        history = JSON.parse(savedHistory);

    }

    renderFoods();

    renderHistory();
    const theme = localStorage.getItem("theme");

if(theme==="dark"){

    document.body.classList.add("dark");

    themeBtn.innerHTML="☀️ Light Mode";

}

}
// =============================
// DARK MODE
// =============================

function toggleTheme(){

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        localStorage.setItem("theme","dark");

        themeBtn.innerHTML="☀️ Light Mode";

    }else{

        localStorage.setItem("theme","light");

        themeBtn.innerHTML="🌙 Dark Mode";

    }

}
loadData();