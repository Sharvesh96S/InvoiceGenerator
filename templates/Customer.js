// -----------------------------
// CUSTOMER PAGE JS - Enhanced Version
// Added better error handling and validation
// -----------------------------

// Wait for DOM to be fully loaded
document.addEventListener("DOMContentLoaded", function() {
  // -----------------------------
  // AUTO DATE
  // -----------------------------
  const dateInput = document.getElementById("custDate");
  if (dateInput) {
    dateInput.value = new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  }

  // -----------------------------
  // GET INPUT ELEMENTS
  // -----------------------------
  const nameInput = document.getElementById("custName");
  const phoneInput = document.getElementById("custPhone");
  const vehicleInput = document.getElementById("custVehicle");
  const modelInput = document.getElementById("custModel");

  // Validate that all elements exist
  if (!nameInput || !phoneInput || !vehicleInput || !modelInput || !dateInput) {
    console.error("Required form elements not found");
    return;
  }

  // -----------------------------
  // ENTER KEY → MOVE FOCUS
  // -----------------------------
  nameInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      phoneInput.focus();
    }
  });

  phoneInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      vehicleInput.focus();
    }
  });

  vehicleInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      modelInput.focus();
    }
  });

  modelInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      goToInvoice();
    }
  });

  // -----------------------------
  // INPUT VALIDATION AND FORMATTING
  // -----------------------------
  
  // Name validation - allow only letters and spaces
  nameInput.addEventListener("input", function() {
    this.value = this.value.replace(/[^a-zA-Z\s]/g, "");
    if (this.value.length > 50) {
      this.value = this.value.slice(0, 50);
    }
  });

  // Phone number validation (10 digits only)
  phoneInput.addEventListener("input", function() {
    this.value = this.value.replace(/\D/g, "");  // Allow only numbers
    if (this.value.length > 10) {
      this.value = this.value.slice(0, 10);    // Max 10 digits
    }
  });

  // Vehicle number validation
  vehicleInput.addEventListener("input", function() {
    this.value = this.value.toUpperCase();
    if (this.value.length > 15) {
      this.value = this.value.slice(0, 15);
    }
  });

  // Vehicle model validation
  modelInput.addEventListener("input", function() {
    if (this.value.length > 30) {
      this.value = this.value.slice(0, 30);
    }
  });

  // -----------------------------
  // VISUAL FEEDBACK FOR VALIDATION
  // -----------------------------
  function addErrorStyles(input) {
    input.classList.add("error-input");
    setTimeout(() => {
      input.classList.remove("error-input");
    }, 2000);
  }

  function addSuccessStyles(input) {
    input.style.borderColor = "rgba(74, 222, 128, 0.5)";
    setTimeout(() => {
      input.style.borderColor = "";
    }, 1000);
  }

  // -----------------------------
  // ENHANCED VALIDATION FUNCTIONS
  // -----------------------------
  function validateName(name) {
    if (!name || name.trim().length < 2) {
      return "Please enter a valid name (minimum 2 characters)";
    }
    if (!/^[a-zA-Z\s]+$/.test(name.trim())) {
      return "Name should contain only letters and spaces";
    }
    return null;
  }

  function validatePhone(phone) {
    if (!phone || phone.length !== 10) {
      return "Phone number must be exactly 10 digits!";
    }
    if (!/^[6-9]/.test(phone)) {
      return "Please enter a valid Indian mobile number";
    }
    return null;
  }

  function validateVehicle(vehicle) {
    if (!vehicle || vehicle.trim().length < 4) {
      return "Please enter a valid vehicle number";
    }
    return null;
  }

  function validateModel(model) {
    if (!model || model.trim().length < 2) {
      return "Please enter a valid vehicle model";
    }
    return null;
  }

  // -----------------------------
  // SAVE CUSTOMER DETAILS & GO TO INVOICE PAGE
  // -----------------------------
  function goToInvoice() {
    try {
      const name = nameInput.value.trim();
      const phone = phoneInput.value.trim();
      const vehicle = vehicleInput.value.trim();
      const model = modelInput.value.trim();
      const date = dateInput.value;

      // VALIDATION
      const nameError = validateName(name);
      if (nameError) {
        alert(nameError);
        addErrorStyles(nameInput);
        nameInput.focus();
        return;
      }

      const phoneError = validatePhone(phone);
      if (phoneError) {
        alert(phoneError);
        addErrorStyles(phoneInput);
        phoneInput.focus();
        return;
      }

      const vehicleError = validateVehicle(vehicle);
      if (vehicleError) {
        alert(vehicleError);
        addErrorStyles(vehicleInput);
        vehicleInput.focus();
        return;
      }

      const modelError = validateModel(model);
      if (modelError) {
        alert(modelError);
        addErrorStyles(modelInput);
        modelInput.focus();
        return;
      }

      // Add success feedback
      [nameInput, phoneInput, vehicleInput, modelInput].forEach(input => {
        addSuccessStyles(input);
      });

      // STORE CUSTOMER DETAILS
      const customer = { 
        name: name.trim(), 
        phone: phone.trim(), 
        vehicle: vehicle.trim(), 
        model: model.trim(), 
        date: date 
      };

      try {
        localStorage.setItem("customerDetails", JSON.stringify(customer));
        console.log("Customer details saved successfully:", customer);
      } catch (storageError) {
        console.error("Failed to save customer details:", storageError);
        alert("Unable to save customer details. Please check your browser settings.");
        return;
      }

      // Add loading state to button
      const submitBtn = document.querySelector(".next-btn");
      if (submitBtn) {
        submitBtn.classList.add("loading");
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
        submitBtn.disabled = true;
      }

      // REDIRECT TO INVOICE PAGE with slight delay for UX
      setTimeout(() => {
        window.location.href = "./D-Invoice.html";
      }, 500);

    } catch (error) {
      console.error("Error in form submission:", error);
      alert("An error occurred while processing your request. Please try again.");
      
      // Remove loading state if error occurs
      const submitBtn = document.querySelector(".next-btn");
      if (submitBtn) {
        submitBtn.classList.remove("loading");
        submitBtn.innerHTML = '<i class="fas fa-file-invoice"></i> Generate Invoice';
        submitBtn.disabled = false;
      }
    }
  }

  // -----------------------------
  // EXPOSE FUNCTION TO GLOBAL SCOPE
  // -----------------------------
  window.goToInvoice = goToInvoice;

  // -----------------------------
  // AUTO-FILL EXAMPLES (for development/testing)
  // -----------------------------
  function fillSampleData() {
    nameInput.value = "JD";
    phoneInput.value = "9876543210";
    vehicleInput.value = "TN 01 CM 2026";
    modelInput.value = "Swift Dzire";
  }

  // For development - uncomment to auto-fill
  // fillSampleData();

  console.log("Customer page initialized successfully");
});