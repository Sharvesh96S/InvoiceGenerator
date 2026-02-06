/**************************************
 * CAR PAGE JS - Fixed Version
 * Single-page flow: brand select -> items
 * Added proper error handling and DOM initialization
 **************************************/

/* STEP 1: BRAND SELECTION */
let selectedBrand = null;
let count = 1;
let grandTotal = 0;
let currentMatches = [];
let currentIndex = -1;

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
    alert("Please select a car company!");
    return;
  }
  
  const brandSection = document.getElementById("brandSection");
  const itemsSection = document.getElementById("itemsSection");
  const selectedBrandTitle = document.getElementById("selectedBrandTitle");
  
  if (brandSection) brandSection.style.display = "none";
  if (itemsSection) itemsSection.style.display = "block";
  if (selectedBrandTitle) selectedBrandTitle.innerText = "Brand: " + selectedBrand;
}

/* STEP 2: Accessories list (20 items) */
const accessories = [
  { name: "Brake Pad", price: 900 },
  { name: "Oil Filter", price: 400 },
  { name: "Air Filter", price: 650 },
  { name: "Engine Oil (1L)", price: 600 },
  { name: "Spark Plug", price: 180 },
  { name: "Battery", price: 4500 },
  { name: "Headlight Bulb", price: 350 },
  { name: "Wiper Blade", price: 300 },
  { name: "Tyre (Tube)", price: 1200 },
  { name: "Wheel Nut", price: 60 },
  { name: "Radiator Coolant", price: 700 },
  { name: "Clutch Plate", price: 2500 },
  { name: "Alternator Belt", price: 800 },
  { name: "Fuel Filter", price: 420 },
  { name: "Brake Disc", price: 1800 },
  { name: "Shock Absorber", price: 2200 },
  { name: "Indicator Bulb", price: 120 },
  { name: "Door Mirror", price: 900 },
  { name: "Horn", price: 350 },
  { name: "Seat Cover", price: 1800 }
];

/* STEP 3: Initialize DOM elements and setup event listeners */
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
  
  // Search input event
  searchBox.addEventListener("input", function() {
    try {
      const keyword = searchBox.value.toLowerCase().trim();
      currentIndex = -1;
      if (keyword === "") {
        suggestionBox.style.display = "none";
        return;
      }
      currentMatches = accessories.filter(a => a.name.toLowerCase().includes(keyword));
      renderSuggestions();
    } catch (error) {
      console.error("Error in search input handler:", error);
    }
  });
  
  // Keyboard navigation
  searchBox.addEventListener("keydown", function(e) {
    try {
      const total = currentMatches.length;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (total > 0) {
          currentIndex = (currentIndex + 1) % total;
          renderSuggestions();
          scrollToActive();
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (total > 0) {
          currentIndex = (currentIndex - 1 + total) % total;
          renderSuggestions();
          scrollToActive();
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (currentIndex >= 0 && currentMatches[currentIndex]) {
          selectItem(currentMatches[currentIndex].name, currentMatches[currentIndex].price);
          return;
        }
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
    suggestionBox.innerHTML = currentMatches.map((item, idx) =>
      `<div class="suggestion-item ${idx === currentIndex ? 'active-suggest' : ''}" data-idx="${idx}"
            onclick="selectItem('${item.name}', ${item.price})">
          ${item.name} — ₹${item.price}
      </div>`
    ).join("");
    suggestionBox.style.display = currentMatches.length ? "block" : "none";
  } catch (error) {
    console.error("Error rendering suggestions:", error);
  }
}

function scrollToActive() {
  if (!suggestionBox) return;
  
  try {
    const active = suggestionBox.querySelector(".active-suggest");
    if (active) {
      const top = active.offsetTop;
      const h = suggestionBox.clientHeight;
      suggestionBox.scrollTop = Math.max(0, top - Math.floor(h / 2));
    }
  } catch (error) {
    console.error("Error scrolling to active:", error);
  }
}

/* STEP 4: when user picks a suggestion */
function selectItem(name, price) {
  try {
    if (suggestionBox) suggestionBox.style.display = "none";
    if (searchBox) searchBox.value = "";
    
    const nameInput = document.getElementById("selectedItemName");
    const priceInput = document.getElementById("selectedItemPrice");
    const qtyInput = document.getElementById("selectedItemQty");
    
    if (nameInput) nameInput.value = name;
    if (priceInput) priceInput.value = price;
    if (itemFormBox) itemFormBox.style.display = "flex";
    if (qtyInput) qtyInput.focus();
  } catch (error) {
    console.error("Error selecting item:", error);
  }
}

/* STEP 5: qty enter -> add */
function qtyEnter(e) {
  if (e.key === "Enter") {
    e.preventDefault();
    addSelectedItem();
  }
}

/* STEP 6: add item to table */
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
    const qty = parseInt(qtyInput.value, 10);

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
      <td><button class="delete-btn">X</button></td>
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

/* renumber */
function updateSerialNumbers() {
  try {
    if (!tableBody) return;
    let rows = tableBody.querySelectorAll("tr");
    let idx = 1;
    rows.forEach(r => {
      if (r.children[0]) r.children[0].innerText = idx++;
    });
    count = idx;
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
  
  // Click outside to hide suggestions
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