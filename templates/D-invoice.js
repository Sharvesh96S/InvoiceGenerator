// -----------------------------
// INVOICE PAGE JS - GST FIXED VERSION
// Fixed GST calculation and element ID matching
// -----------------------------

// Wait for DOM to be fully loaded
document.addEventListener("DOMContentLoaded", function() {
  console.log("Invoice page loading started...");
  
  // -----------------------------
  // GLOBAL VARIABLES
  // -----------------------------
  let invoiceData = {
    customer: null,
    brand: null,
    items: [],
    subtotal: 0,
    gst: 0,
    grandTotal: 0
  };

  // -----------------------------
  // UTILITY FUNCTIONS
  // -----------------------------
  function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2
    }).format(amount);
  }

  function generateInvoiceNumber() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `INV-${year}${month}${day}-${random}`;
  }

  function showError(message) {
    const container = document.querySelector(".invoice-container");
    if (container) {
      container.innerHTML = `
        <div class="error-message" style="
          background: rgba(239, 68, 68, 0.1);
          border: 2px solid rgba(239, 68, 68, 0.3);
          border-radius: 20px;
          padding: 40px;
          text-align: center;
          color: var(--text-primary);
          margin: 20px;
        ">
          <h2 style="color: #DC2626; margin-bottom: 15px;">
            <i class="fas fa-exclamation-triangle"></i> Error Loading Invoice
          </h2>
          <p>${message}</p>
          <button onclick="window.location.href='index.html'" style="
            background: var(--primary-gradient);
            color: white;
            border: none;
            padding: 15px 30px;
            border-radius: 20px;
            font-size: 1.1rem;
            font-weight: 600;
            cursor: pointer;
            margin-top: 20px;
          ">
            <i class="fas fa-home"></i> Go to Home
          </button>
        </div>
      `;
    }
  }

  // -----------------------------
  // DATA LOADING AND VALIDATION
  // -----------------------------
  function loadInvoiceData() {
    try {
      // Get customer details from localStorage
      const customerDetails = localStorage.getItem("customerDetails");
      if (!customerDetails) {
        throw new Error("No customer details found. Please fill the customer form first.");
      }
      invoiceData.customer = JSON.parse(customerDetails);

      // Get selected brand from localStorage
      const selectedBrand = localStorage.getItem("selectedBrand");
      if (selectedBrand) {
        invoiceData.brand = selectedBrand;
      }

      // Get invoice items from localStorage
      const invoiceItems = localStorage.getItem("invoiceItems");
      if (!invoiceItems) {
        throw new Error("No invoice items found. Please add items to generate invoice.");
      }
      invoiceData.items = JSON.parse(invoiceItems);

      // Validate that we have items
      if (!Array.isArray(invoiceData.items) || invoiceData.items.length === 0) {
        throw new Error("No valid items found in the invoice.");
      }

      // Calculate totals with GST
      calculateTotals();

      console.log("Invoice data loaded successfully:", invoiceData);
      return true;

    } catch (error) {
      console.error("Error loading invoice data:", error);
      showError(error.message || "Failed to load invoice data. Please try again.");
      return false;
    }
  }

  // -----------------------------
  // CALCULATE TOTALS WITH GST BREAKDOWN
  // -----------------------------
  function calculateTotals() {
    // Calculate subtotal from all items
    invoiceData.subtotal = invoiceData.items.reduce((total, item) => {
      return total + (parseFloat(item.total) || 0);
    }, 0);

    // Calculate SGST and CGST (9% each)
    invoiceData.sgst = invoiceData.subtotal * 0.09;
    invoiceData.cgst = invoiceData.subtotal * 0.09;
    
    // Calculate total GST (18%)
    invoiceData.gst = invoiceData.sgst + invoiceData.cgst;

    // Calculate grand total (subtotal + GST)
    invoiceData.grandTotal = invoiceData.subtotal + invoiceData.gst;

    console.log("Totals calculated with GST breakdown:", {
      subtotal: invoiceData.subtotal,
      sgst: invoiceData.sgst,
      cgst: invoiceData.cgst,
      totalGst: invoiceData.gst,
      grandTotal: invoiceData.grandTotal
    });
  }

  // -----------------------------
  // RENDER FUNCTIONS
  // -----------------------------
  function renderInvoiceHeader() {
    // Invoice number
    const invoiceNoEl = document.getElementById("invoiceNo");
    if (invoiceNoEl) {
      invoiceNoEl.textContent = `Invoice Number: ${generateInvoiceNumber()}`;
    }

    // Invoice date
    const invoiceDateEl = document.getElementById("invoiceDate");
    if (invoiceDateEl) {
      invoiceDateEl.textContent = `Date: ${new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      })}`;
    }
  }

  function renderCustomerDetails() {
    const customer = invoiceData.customer;
    if (!customer) return;

    // Customer name
    const custNameEl = document.getElementById("custName");
    if (custNameEl) custNameEl.textContent = customer.name || 'N/A';

    // Customer phone
    const custPhoneEl = document.getElementById("custPhone");
    if (custPhoneEl) custPhoneEl.textContent = customer.phone || 'N/A';

    // Vehicle number
    const custVehicleEl = document.getElementById("custVehicle");
    if (custVehicleEl) custVehicleEl.textContent = customer.vehicle || 'N/A';

    // Vehicle model
    const custModelEl = document.getElementById("custModel");
    if (custModelEl) custModelEl.textContent = customer.model || 'N/A';

    // Brand name
    const brandNameEl = document.getElementById("brandName");
    if (brandNameEl) {
      brandNameEl.textContent = invoiceData.brand || 'N/A';
    }
  }

  function renderItemsTable() {
    const tableBody = document.getElementById("invoiceItems");
    if (!tableBody || !invoiceData.items.length) return;

    let tableHTML = '';
    let serialNumber = 1;

    invoiceData.items.forEach(item => {
      const itemTotal = parseFloat(item.total) || 0;
      const itemPrice = parseFloat(item.price) || 0;
      const itemQty = parseInt(item.qty) || 0;

      tableHTML += `
        <tr>
          <td>${serialNumber}</td>
          <td>${item.name || 'Unknown Item'}</td>
          <td>₹${itemPrice.toFixed(2)}</td>
          <td>${itemQty}</td>
          <td><strong>₹${itemTotal.toFixed(2)}</strong></td>
        </tr>
      `;
      serialNumber++;
    });

    tableBody.innerHTML = tableHTML;
  }

  function renderTotals() {
    // Subtotal
    const subtotalEl = document.getElementById("subtotal");
    if (subtotalEl) {
      subtotalEl.textContent = `₹${invoiceData.subtotal.toFixed(2)}`;
    }

    // SGST (9%)
    const sgstEl = document.getElementById("sgst");
    if (sgstEl) {
      sgstEl.textContent = `₹${invoiceData.sgst.toFixed(2)}`;
    }

    // CGST (9%)
    const cgstEl = document.getElementById("cgst");
    if (cgstEl) {
      cgstEl.textContent = `₹${invoiceData.cgst.toFixed(2)}`;
    }

    // Total GST
    const gstEl = document.getElementById("gst");
    if (gstEl) {
      gstEl.textContent = `₹${invoiceData.gst.toFixed(2)}`;
      gstEl.style.fontWeight = '600';
      gstEl.style.color = 'var(--violet-secondary)';
    }

    // Grand Total
    const grandTotalEl = document.getElementById("grandTotal");
    if (grandTotalEl) {
      grandTotalEl.textContent = `₹${invoiceData.grandTotal.toFixed(2)}`;
      grandTotalEl.style.color = 'var(--violet-primary)';
      grandTotalEl.style.fontWeight = '700';
      grandTotalEl.style.fontSize = '1.4rem';
      grandTotalEl.style.textShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
    }

    console.log("GST totals rendered:", {
      subtotal: invoiceData.subtotal,
      sgst: invoiceData.sgst,
      cgst: invoiceData.cgst,
      gst: invoiceData.gst,
      grandTotal: invoiceData.grandTotal
    });
  }

  // -----------------------------
  // MAIN RENDER FUNCTION
  // -----------------------------
  function renderInvoice() {
    try {
      if (!loadInvoiceData()) {
        return; // Error already shown by loadInvoiceData
      }

      // Render all sections
      renderInvoiceHeader();
      renderCustomerDetails();
      renderItemsTable();
      renderTotals();

      console.log("Invoice rendered successfully");

    } catch (error) {
      console.error("Error rendering invoice:", error);
      showError("Failed to render invoice. Please try again.");
    }
  }

  // -----------------------------
  // ACTION FUNCTIONS
  // -----------------------------
  function startNewInvoice() {
    try {
      // Clear all localStorage data
      localStorage.removeItem("customerDetails");
      localStorage.removeItem("invoiceItems");
      localStorage.removeItem("selectedBrand");
      localStorage.removeItem("vehicleType");
      
      // Redirect to home page
      window.location.href = "index.html";
    } catch (error) {
      console.error("Error starting new invoice:", error);
      alert("An error occurred. Please try again.");
    }
  }

  function goHome() {
    window.location.href = "index.html";
  }

  function downloadInvoice() {
    window.print();
  }

  function sendWhatsApp() {
    const message = `Hello! Your vehicle service invoice is ready.\n\nInvoice Details:\nCustomer: ${invoiceData.customer?.name}\nVehicle: ${invoiceData.customer?.vehicle}\nGrand Total: ₹${invoiceData.grandTotal.toFixed(2)}\n\nThank you for your business!`;
    
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  }

  // -----------------------------
  // EXPOSE FUNCTIONS TO GLOBAL SCOPE
  // -----------------------------
  window.startNewInvoice = startNewInvoice;
  window.goHome = goHome;
  window.downloadInvoice = downloadInvoice;
  window.sendWhatsApp = sendWhatsApp;

  // -----------------------------
  // ENHANCEMENTS AND FEATURES
  // -----------------------------
  
  // Add keyboard shortcuts
  document.addEventListener("keydown", function(e) {
    // Ctrl+P for print
    if (e.ctrlKey && e.key === 'p') {
      e.preventDefault();
      window.print();
    }
    // Ctrl+N for new invoice
    if (e.ctrlKey && e.key === 'n') {
      e.preventDefault();
      startNewInvoice();
    }
    // Escape to go home
    if (e.key === 'Escape') {
      goHome();
    }
  });

  // Add print preview detection
  window.addEventListener("beforeprint", function() {
    console.log("Preparing document for printing...");
    // Hide action buttons for print
    const actions = document.querySelector(".actions");
    if (actions) actions.style.display = 'none';
  });

  window.addEventListener("afterprint", function() {
    console.log("Document printed");
    // Show action buttons after print
    const actions = document.querySelector(".actions");
    if (actions) actions.style.display = 'flex';
  });

  // -----------------------------
  // INITIALIZE
  // -----------------------------
  renderInvoice();

  console.log("Invoice page initialized successfully with GST calculations");
});