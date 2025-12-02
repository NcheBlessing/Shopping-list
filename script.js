// Sample database (can be expanded or stored in backend later)
const productList = [
  "Milk", "Bread", "Eggs", "Rice", "Sugar", 
  "Butter", "Yam", "Tomatoes", "Indomie", "Chicken", 
  "Custard", "Pepper", "Meat", "Fruits", "Fish", "Afang",
  "Garlic", "Ginger", "Honey", "Ice", "Oil", "Onions",
  "Seasoning Cubes", "Salt", "Garri", "Avocado", "Broccoli",
  "Daikon radish", "Jam", "Kiwi", "Lettuce", "Lemon", "Mushroom",
  "Nuts", "Okra", "Peas", "Pear", "Quince", "Raisins", "Raspberries",
  "Spinach", "Strawberries", "Turnips", "Ugwu", "Vine ripe tomatoes",
  "Walnut", "Watermelon", "Xylitol", "Zucchini"
];

const searchInput = document.getElementById("search-input");
const suggestionsBox = document.getElementById("suggestions");
const shoppingList = document.getElementById("shopping-list");

// Load existing user list from LocalStorage
let savedList = JSON.parse(localStorage.getItem("shoppingItems")) || [];
renderList(savedList);

// Listen while user types
searchInput.addEventListener("input", () => {
  const inputValue = searchInput.value.toLowerCase();
  suggestionsBox.innerHTML = "";

  if (inputValue === "") {
    suggestionsBox.style.display = "none";
    return;
  }

  const filtered = productList.filter(item =>
    item.toLowerCase().startsWith(inputValue)
  );

  filtered.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    li.addEventListener("click", () => addItem(item));
    suggestionsBox.appendChild(li);
  });

  suggestionsBox.style.display = filtered.length ? "block" : "none";
});

// Add item using Enter key
searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && searchInput.value.trim() !== "") {
    addItem(searchInput.value.trim());
  }
});

// Add item function
function addItem(item) {
  if (!savedList.includes(item)) {
    savedList.push(item);
    localStorage.setItem("shoppingItems", JSON.stringify(savedList));
    renderList(savedList);
  }

  searchInput.value = "";
  suggestionsBox.innerHTML = "";
  suggestionsBox.style.display = "none";
}

// Render list UI
function renderList(list) {
  shoppingList.innerHTML = "";
  list.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = item;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "X";
    removeBtn.className = "remove-btn";
    removeBtn.onclick = () => removeItem(index);

    li.appendChild(removeBtn);
    shoppingList.appendChild(li);
  });
}

// Remove item
function removeItem(index) {
  savedList.splice(index, 1);
  localStorage.setItem("shoppingItems", JSON.stringify(savedList));
  renderList(savedList);
}
