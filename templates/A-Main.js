document.addEventListener("DOMContentLoaded", () => {
  console.log("Index Page initialized");

  let selectedType = null;
  const continueBtn = document.getElementById("Continuebtn");

  // Select vehicle
  window.selectType = function (type) {
    selectedType = type;

    document.querySelectorAll(".card").forEach(card => {
      card.classList.remove("active");
      card.style.transform = "";
    });

    const selectedCard = document.querySelector(
      `.card[onclick="selectType('${type}')"]`
    );

    if (selectedCard) {
      selectedCard.classList.add("active");
      selectedCard.style.transform = "translateY(-10px) scale(1.05)";
    }

    continueBtn.disabled = false;
    continueBtn.innerHTML = `<i class="fas fa-arrow-right"></i> Continue with ${type.toUpperCase()}`;
  };

  // Go next page
  window.goNext = function () {
    if (!selectedType) {
      showError("Please select Bike or Car to continue!");
      return;
    }

    continueBtn.disabled = true;
    continueBtn.classList.add("loading");
    continueBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';

    localStorage.setItem("vehicleType", selectedType);

    setTimeout(() => {
      window.location.href =
        selectedType === "bike"
          ? "B-Bike.html"
          : "C-Car.html";
    }, 800);
  };

  // Error Toast
  function showError(message) {
    const errorBox = document.createElement("div");
    errorBox.className = "error-toast";
    errorBox.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
    document.body.appendChild(errorBox);

    setTimeout(() => errorBox.classList.add("show"), 50);
    setTimeout(() => {
      errorBox.classList.remove("show");
      setTimeout(() => errorBox.remove(), 300);
    }, 2500);
  }

  // Restore previous selection
  const previous = localStorage.getItem("vehicleType");
  if (previous) {
    selectType(previous);
  }
});
