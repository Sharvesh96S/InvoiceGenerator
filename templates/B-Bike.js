/* STEP 1 — BRAND SELECTION */
let selectedBrand = null;
let count = 1;
let grandTotal = 0;
let currentIndex = -1; // For arrow navigation
let currentMatches = [];

// DOM Elements - will be initialized
let searchBox, suggestionBox, itemFormBox, tableBody, totalAmountEl;

function selectBrand(brand) {
  selectedBrand = brand;
  document.querySelectorAll(".card").forEach(c => c.classList.remove("active"));
  const selectedCard = document.querySelector(`.card[onclick="selectBrand('${brand}')"]`);
  if (selectedCard) {
    selectedCard.classList.add("active");
  }
}

function goToItems() {
  if (!selectedBrand) {
    alert("Please select a bike company!");
    return;
  }

  const brandSection = document.getElementById("brandSection");
  const itemsSection = document.getElementById("itemsSection");
  const selectedBrandTitle = document.getElementById("selectedBrandTitle");

  if (brandSection) brandSection.style.display = "none";
  if (itemsSection) itemsSection.style.display = "block";
  if (selectedBrandTitle) selectedBrandTitle.innerText = "Brand: " + selectedBrand;
}

/* STEP 2 — ACCESSORY LIST */
const accessories = [
  { name: "Brake Cable", price: 250 },
  { name: "Clutch Cable", price: 220 },
  { name: "Engine Oil", price: 350 },
  { name: "Air Filter", price: 180 },
  { name: "Oil Filter", price: 160 },
  { name: "Chain Lube", price: 300 },
  { name: "Spark Plug", price: 120 },
  { name: "Headlight Bulb", price: 150 },
  { name: "Tail Light Bulb", price: 80 },
  { name: "Brake Shoe", price: 450 },
  { name: "Disc Pad", price: 550 },
  { name: "Clutch Plate Set", price: 950 },
  { name: "Coolant", price: 400 },
  { name: "Horn", price: 250 },
  { name: "Mirror Left", price: 180 },
  { name: "Mirror Right", price: 180 },
  { name: "Indicator", price: 100 },
  { name: "Wiring Fuse", price: 40 },
  { name: "Tyre Tube", price: 300 },
  { name: "Seat Cover", price: 450 }
];

/* STEP 3 — Initialize DOM elements and setup event listeners */
function initializeDOMElements() {
  searchBox = document.getElementById("searchItem");
  suggestionBox = document.getElementById("suggestions");
  itemFormBox = document.getElementById("itemFormBox");
  tableBody = document.getElementById("tableBody");
  totalAmountEl = document.getElementById("totalAmount");
  
  if (!searchBox || !suggestionBox || !itemFormBox || !tableBody || !totalAmountEl) {
    console.error("Required DOM elements not found");
    return false;
  }
  return true;
}

function setupEventListeners() {
  if (!searchBox || !suggestionBox) return;
  
  // SEARCH INPUT
  searchBox.addEventListener("input", function() {
    try {
      const keyword = searchBox.value.toLowerCase().trim();
      currentIndex = -1;

      if (keyword === "") {
        suggestionBox.style.display = "none";
        return;
      }

      currentMatches = accessories.filter(item =>
        item.name.toLowerCase().includes(keyword)
      );

      renderSuggestions();
    } catch (error) {
      console.error("Error in search input handler:", error);
    }
  });

  // KEYBOARD EVENTS
  searchBox.addEventListener("keydown", function(e) {
    try {
      const total = currentMatches.length;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (total > 0) {
          currentIndex = (currentIndex + 1) % total;
          renderSuggestions();
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (total > 0) {
          currentIndex = (currentIndex - 1 + total) % total;
          renderSuggestions();
        }
      } else if (e.key === "Enter") {
        e.preventDefault();

        // If arrow-selected item exists
        if (currentIndex >= 0 && currentMatches[currentIndex]) {
          selectItem(currentMatches[currentIndex].name, currentMatches[currentIndex].price);
          return;
        }

        // Else pick the first suggestion
        const first = suggestionBox.querySelector(".suggestion-item");
        if (first) first.click();
      }
    } catch (error) {
      console.error("Error in keyboard handler:", error);
    }
  });
}

function renderSuggestions() {
  if (!suggestionBox) return;
  
  try {
    suggestionBox.innerHTML = currentMatches
      .map((item, index) =>
        `<div class='suggestion-item ${index === currentIndex ? "active-suggest" : ""}'
             onclick="selectItem('${item.name}', ${item.price})">
          ${item.name} — ₹${item.price}
        </div>`
      )
      .join("");

    suggestionBox.style.display = currentMatches.length ? "block" : "none";
  } catch (error) {
    console.error("Error rendering suggestions:", error);
  }
}

/* STEP 4 — WHEN ITEM SELECTED */
function selectItem(name, price) {
  try {
    if (suggestionBox) suggestionBox.style.display = "none";
    if (searchBox) searchBox.value = "";

    const nameInput = document.getElementById("selectedItemName");
    const priceInput = document.getElementById("selectedItemPrice");
    const qtyInput = document.getElementById("selectedItemQty");

    if (nameInput) nameInput.value = name;
    if (priceInput) priceInput.value = price;
    if (itemFormBox) {
      itemFormBox.style.display = "flex";
      itemFormBox.style.background = "#E0F2FE";
      itemFormBox.style.borderRadius = "10px";
      itemFormBox.style.padding = "6px";
    }
    if (qtyInput) qtyInput.focus();
  } catch (error) {
    console.error("Error selecting item:", error);
  }
}

/* STEP 5 — ADD ITEM TO TABLE */
function qtyEnter(e) {
  if (e.key === "Enter") {
    e.preventDefault();
    addSelectedItem();
  }
}

function addSelectedItem() {
  try {
    const nameInput = document.getElementById("selectedItemName");
    const priceInput = document.getElementById("selectedItemPrice");
    const qtyInput = document.getElementById("selectedItemQty");
    
    if (!nameInput || !priceInput || !qtyInput) {
      console.error("Form inputs not found");
      return;
    }

    const name = nameInput.value;
    const price = parseFloat(priceInput.value);
    const qty = parseInt(qtyInput.value);

    if (!qty || qty <= 0) {
      alert("Enter valid quantity!");
      return;
    }

    const total = price * qty;
    grandTotal += total;

    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${count}</td>
      <td>${name}</td>
      <td>₹${price}</td>
      <td>${qty}</td>
      <td>₹${total}</td>
      <td><button class='delete-btn'>X</button></td>
    `;

    tr.querySelector(".delete-btn").addEventListener("click", function() {
      try {
        grandTotal -= total;
        if (totalAmountEl) totalAmountEl.innerText = `₹${grandTotal}`;
        tr.remove();
        updateSerialNumbers();
      } catch (error) {
        console.error("Error deleting item:", error);
      }
    });

    if (tableBody) {
      tableBody.appendChild(tr);
      updateSerialNumbers();
      if (totalAmountEl) totalAmountEl.innerText = `₹${grandTotal}`;
    }

    if (itemFormBox) itemFormBox.style.display = "none";
    if (qtyInput) qtyInput.value = "";
  } catch (error) {
    console.error("Error adding selected item:", error);
  }
}

/* STEP 6 — FIX SERIAL NUMBERS */
function updateSerialNumbers() {
  try {
    if (!tableBody) return;
    let rows = tableBody.querySelectorAll("tr");
    let i = 1;
    rows.forEach(r => {
      if (r.children[0]) r.children[0].innerText = i++;
    });
    count = i;
  } catch (error) {
    console.error("Error updating serial numbers:", error);
  }
}

/* BUTTON - Generate Invoice */
document.addEventListener("DOMContentLoaded", function() {
  // Initialize DOM elements
  if (!initializeDOMElements()) {
    return;
  }
  
  // Setup event listeners
  setupEventListeners();
  
  // Click outside to hide dropdown
  document.addEventListener("click", function(e) {
    if (suggestionBox && !suggestionBox.contains(e.target) && e.target !== searchBox) {
      suggestionBox.style.display = "none";
    }
  });
  
  // Generate invoice button handler
  const btn = document.getElementById("goCustomerBtn");
  if (!btn) return;

  btn.addEventListener("click", function() {
    try {
      // gather table rows
      const rows = document.querySelectorAll("#tableBody tr");
      if (!rows || rows.length === 0) {
        alert("Please add at least one item before generating invoice!");
        return;
      }

      // build items array with proper data structure
      const items = [];
      rows.forEach(row => {
        try {
          const cols = row.children;
          if (!cols || cols.length < 5) return;
          
          // defensive parsing: remove non-digit except dot and minus
          const priceText = cols[2].innerText.replace(/[^\d.-]/g, "");
          const totalText = cols[4].innerText.replace(/[^\d.-]/g, "");

          const itemData = {
            name: cols[1].innerText.trim(),
            price: parseFloat(priceText) || 0,
            qty: parseInt(cols[3].innerText) || 0,
            total: parseFloat(totalText) || 0,
            // Include GST information for each item
            sgst: (parseFloat(priceText) || 0) * 0.09, // 9% SGST
            cgst: (parseFloat(priceText) || 0) * 0.09, // 9% CGST
            gstRate: 18 // Total GST rate
          };
          
          items.push(itemData);
          console.log("Added item to invoice:", itemData);
        } catch (error) {
          console.error("Error processing row:", error);
        }
      });

      // Save items and brand safely to localStorage
      try {
        localStorage.setItem("invoiceItems", JSON.stringify(items));

        if (typeof selectedBrand !== "undefined" && selectedBrand) {
          localStorage.setItem("selectedBrand", selectedBrand);
        } else {
          const savedBrand = localStorage.getItem("selectedBrand");
          if (!savedBrand) {
            const brandTitleEl = document.getElementById("selectedBrandTitle");
            if (brandTitleEl) {
              const text = brandTitleEl.innerText || "";
              const m = text.replace(/^Brand:\s*/i, "").trim();
              if (m) localStorage.setItem("selectedBrand", m);
            }
          }
        }
      } catch (err) {
        console.error("Failed to save invoice items:", err);
        alert("Unable to save invoice items in browser storage. Check console.");
        return;
      }

      // finally navigate to customer page
      window.location.href = "Customer.html";
    } catch (error) {
      console.error("Error in generate invoice handler:", error);
      alert("An error occurred while generating the invoice. Please try again.");
    }
  });
});