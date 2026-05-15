/* =========================
   AUTH / LOGIN
========================= */

const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (email === "" || password === "") {
      loginMessage.textContent = "Completa todos los campos.";
      loginMessage.style.color = "#dc2626";
      return;
    }

    if (email === "admin@nexapos.com" && password === "123456") {
      loginMessage.textContent = "Acceso correcto. Redirigiendo...";
      loginMessage.style.color = "#16a34a";

      localStorage.setItem("nexapos_user", email);

      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 900);
    } else {
      loginMessage.textContent = "Correo o contraseña incorrectos.";
      loginMessage.style.color = "#dc2626";
    }
  });
}



/* =========================
   GLOBAL SIDEBAR / LOGOUT
========================= */

const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");
const logoutBtn = document.getElementById("logoutBtn");

if (menuBtn && sidebar) {
  menuBtn.addEventListener("click", function () {
    sidebar.classList.toggle("show");
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", function () {
    localStorage.removeItem("nexapos_user");
    window.location.href = "login.html";
  });
}



/* =========================
   PRODUCTS MODULE
========================= */

const openProductModal = document.getElementById("openProductModal");
const closeProductModal = document.getElementById("closeProductModal");
const productModal = document.getElementById("productModal");
const productForm = document.getElementById("productForm");
const productsTableBody = document.getElementById("productsTableBody");
const productSearch = document.getElementById("productSearch");

let products = JSON.parse(localStorage.getItem("nexapos_products")) || [];

function saveProducts() {
  localStorage.setItem("nexapos_products", JSON.stringify(products));
}

function renderProducts(list = products) {
  if (!productsTableBody) return;

  if (list.length === 0) {
    productsTableBody.innerHTML = `
      <tr>
        <td colspan="5" class="empty-row">No hay productos registrados.</td>
      </tr>
    `;
    return;
  }

  productsTableBody.innerHTML = list.map(product => {
    const stockStatus = product.stock > 0
      ? `<span class="badge-success">Disponible</span>`
      : `<span class="badge-danger">Agotado</span>`;

    return `
      <tr>
        <td class="product-name-cell">${product.name}</td>
        <td>${product.category}</td>
        <td>${money(product.price)}</td>
        <td>${product.stock}</td>
        <td>${stockStatus}</td>
      </tr>
    `;
  }).join("");
}

if (openProductModal && productModal) {
  openProductModal.addEventListener("click", function () {
    productModal.classList.add("show");
  });
}

if (closeProductModal && productModal) {
  closeProductModal.addEventListener("click", function () {
    productModal.classList.remove("show");
  });
}

if (productModal) {
  productModal.addEventListener("click", function (event) {
    if (event.target === productModal) {
      productModal.classList.remove("show");
    }
  });
}


if (productForm) {
  productForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const newProduct = {
      id: Date.now(),
      name: document.getElementById("productName").value.trim(),
      category: document.getElementById("productCategory").value.trim(),
      price: Number(document.getElementById("productPrice").value),
      stock: Number(document.getElementById("productStock").value),
      sku: document.getElementById("productSku").value.trim() || "N/A",
      barcode: document.getElementById("productBarcode").value.trim() || "N/A",
      cost: Number(document.getElementById("productCost").value) || 0,
      createdAt: new Date().toLocaleString()
    };

    products.push(newProduct);
    saveProducts();
    renderProducts();

    if (typeof inventoryProducts !== "undefined") {
      inventoryProducts = JSON.parse(localStorage.getItem("nexapos_products")) || [];
    }

    if (typeof renderInventoryStats === "function") {
      renderInventoryStats();
    }

    if (typeof renderInventoryProducts === "function") {
      renderInventoryProducts();
    }

    if (typeof renderInventoryProductOptions === "function") {
      renderInventoryProductOptions();
    }

    productForm.reset();
    productModal.classList.remove("show");
  });
}


if (productSearch) {
  productSearch.addEventListener("input", function () {
    const term = productSearch.value.toLowerCase();

    const filteredProducts = products.filter(product =>
      product.name.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term)
    );

    renderProducts(filteredProducts);
  });
}

renderProducts();



/* =========================
   CLIENTS MODULE
========================= */

const openClientModal = document.getElementById("openClientModal");
const closeClientModal = document.getElementById("closeClientModal");
const clientModal = document.getElementById("clientModal");
const clientForm = document.getElementById("clientForm");
const clientsTableBody = document.getElementById("clientsTableBody");
const clientSearch = document.getElementById("clientSearch");

let clients = JSON.parse(localStorage.getItem("nexapos_clients")) || [];

function saveClients() {
  localStorage.setItem("nexapos_clients", JSON.stringify(clients));
}

function renderClients(list = clients) {
  if (!clientsTableBody) return;

  if (list.length === 0) {
    clientsTableBody.innerHTML = `
      <tr>
        <td colspan="5" class="empty-row">No hay clientes registrados.</td>
      </tr>
    `;
    return;
  }

  clientsTableBody.innerHTML = list.map(client => {
    return `
      <tr>
        <td class="client-name-cell">${client.name}</td>
        <td>${client.email || "Sin correo"}</td>
        <td>${client.phone}</td>
        <td>${client.invoice}</td>
        <td><span class="badge-neutral">Activo</span></td>
      </tr>
    `;
  }).join("");
}

if (openClientModal && clientModal) {
  openClientModal.addEventListener("click", function () {
    clientModal.classList.add("show");
  });
}

if (closeClientModal && clientModal) {
  closeClientModal.addEventListener("click", function () {
    clientModal.classList.remove("show");
  });
}

if (clientModal) {
  clientModal.addEventListener("click", function (event) {
    if (event.target === clientModal) {
      clientModal.classList.remove("show");
    }
  });
}

if (clientForm) {
  clientForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const newClient = {
      id: Date.now(),
      name: document.getElementById("clientName").value.trim(),
      email: document.getElementById("clientEmail").value.trim(),
      phone: document.getElementById("clientPhone").value.trim(),
      invoice: document.getElementById("clientInvoice").value,
      note: document.getElementById("clientNote").value.trim()
    };

    clients.push(newClient);
    saveClients();
    renderClients();

    clientForm.reset();
    clientModal.classList.remove("show");
  });
}

if (clientSearch) {
  clientSearch.addEventListener("input", function () {
    const term = clientSearch.value.toLowerCase();

    const filteredClients = clients.filter(client =>
      client.name.toLowerCase().includes(term) ||
      client.phone.toLowerCase().includes(term) ||
      client.email.toLowerCase().includes(term)
    );

    renderClients(filteredClients);
  });
}

renderClients();



/* =========================
   QUICK ORDER / POS MODULE
========================= */

const posProductsGrid = document.getElementById("posProductsGrid");
const posProductSearch = document.getElementById("posProductSearch");
const posClientSelect = document.getElementById("posClientSelect");
const cartItems = document.getElementById("cartItems");
const cartSubtotal = document.getElementById("cartSubtotal");
const cartTotal = document.getElementById("cartTotal");
const cartTax = document.getElementById("cartTax");
const cashReceived = document.getElementById("cashReceived");
const cashChange = document.getElementById("cashChange");
const finishSaleBtn = document.getElementById("finishSaleBtn");
const clearCartBtn = document.getElementById("clearCartBtn");
const saleMessage = document.getElementById("saleMessage");

let posProducts = JSON.parse(localStorage.getItem("nexapos_products")) || [];
let posClients = JSON.parse(localStorage.getItem("nexapos_clients")) || [];
let cart = [];

function getSettings() {
  return JSON.parse(localStorage.getItem("nexapos_settings")) || {
    name: "NexaPOS",
    legalName: "Sistema punto de venta",
    phone: "",
    email: "",
    currency: "C$",
    tax: 0,
    address: "",
    ticketMessage: "Gracias por su compra."
  };
}

function money(value) {
  const settings = getSettings();
  return `${settings.currency || "C$"} ${Number(value).toFixed(2)}`;
}

function renderPOSClients() {
  if (!posClientSelect) return;

  posClients.forEach(client => {
    const option = document.createElement("option");
    option.value = client.name;
    option.textContent = `${client.name} - ${client.phone}`;
    posClientSelect.appendChild(option);
  });
}

function renderPOSProducts(list = posProducts) {
  if (!posProductsGrid) return;

  const availableProducts = list.filter(product => product.stock > 0);

  if (availableProducts.length === 0) {
    posProductsGrid.innerHTML = `
      <div class="empty-state">
        <p>No hay productos disponibles.</p>
      </div>
    `;
    return;
  }

  posProductsGrid.innerHTML = availableProducts.map(product => `
    <div class="pos-product-card" onclick="addToCart(${product.id})">
      <h3>${product.name}</h3>
      <p>${product.category} · Stock: ${product.stock}</p>
      <strong>${money(product.price)}</strong>
    </div>
  `).join("");
}

function addToCart(productId) {
  const product = posProducts.find(item => item.id === productId);
  if (!product) return;

  const cartItem = cart.find(item => item.id === productId);

  if (cartItem) {
    if (cartItem.quantity < product.stock) {
      cartItem.quantity++;
    }
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1
    });
  }

  renderCart();
}

function increaseQty(productId) {
  const product = posProducts.find(item => item.id === productId);
  const item = cart.find(item => item.id === productId);

  if (item && product && item.quantity < product.stock) {
    item.quantity++;
  }

  renderCart();
}

function decreaseQty(productId) {
  const item = cart.find(item => item.id === productId);

  if (item && item.quantity > 1) {
    item.quantity--;
  } else {
    cart = cart.filter(item => item.id !== productId);
  }

  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  renderCart();
}

function getCartSubtotal() {
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}

function getCartTax() {
  const settings = getSettings();
  const subtotal = getCartSubtotal();
  const taxRate = Number(settings.tax) || 0;

  return subtotal * (taxRate / 100);
}

function getCartTotal() {
  return getCartSubtotal() + getCartTax();
} 

function renderCart() {
  if (!cartItems) return;

  if (cart.length === 0) {
    cartItems.innerHTML = `<p class="cart-empty">No hay productos en el carrito.</p>`;
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div>
          <h4>${item.name}</h4>
          <p>${item.quantity} x ${money(item.price)} = ${money(item.price * item.quantity)}</p>
        </div>

        <div class="cart-item-actions">
          <button class="qty-btn" onclick="decreaseQty(${item.id})">−</button>
          <strong>${item.quantity}</strong>
          <button class="qty-btn" onclick="increaseQty(${item.id})">+</button>
          <button class="remove-btn" onclick="removeFromCart(${item.id})">×</button>
        </div>
      </div>
    `).join("");
  }

  const subtotal = getCartSubtotal();
  const tax = getCartTax();
  const total = getCartTotal();

  cartSubtotal.textContent = money(subtotal);

  if (cartTax) {
    cartTax.textContent = money(tax);
  }

  cartTotal.textContent = money(total);
  calculateChange();
}

function calculateChange() {
  if (!cashReceived || !cashChange) return;

  const received = Number(cashReceived.value) || 0;
  const total = getCartTotal();
  const change = received - total;

  cashChange.textContent = money(change > 0 ? change : 0);
}

if (posProductSearch) {
  posProductSearch.addEventListener("input", function () {
    const term = posProductSearch.value.toLowerCase();

    const filtered = posProducts.filter(product =>
      product.name.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term)
    );

    renderPOSProducts(filtered);
  });
}

if (cashReceived) {
  cashReceived.addEventListener("input", calculateChange);
}

if (clearCartBtn) {
  clearCartBtn.addEventListener("click", function () {
    cart = [];
    cashReceived.value = "";
    saleMessage.textContent = "";
    renderCart();
  });
}

if (finishSaleBtn) {
  finishSaleBtn.addEventListener("click", function () {
    const total = getCartTotal();
    const received = Number(cashReceived.value) || 0;

    if (cart.length === 0) {
      saleMessage.textContent = "Agrega productos al carrito.";
      saleMessage.style.color = "#dc2626";
      return;
    }

    if (received < total) {
      saleMessage.textContent = "El efectivo recibido es menor al total.";
      saleMessage.style.color = "#dc2626";
      return;
    }

    const sale = {
       id: Date.now(),
       client: posClientSelect.value,
       items: cart,
       subtotal: getCartSubtotal(),
       tax: getCartTax(),
       total,
       received,
       change: received - total,
       date: new Date().toLocaleString()
    };

    const sales = JSON.parse(localStorage.getItem("nexapos_sales")) || [];
    sales.push(sale);
    localStorage.setItem("nexapos_sales", JSON.stringify(sales));

  const saleInventoryMovements =
      JSON.parse(localStorage.getItem("nexapos_inventory_movements")) || [];

    posProducts = posProducts.map(product => {
      const soldItem = cart.find(item => item.id === product.id);

      if (soldItem) {
        const newStock = product.stock - soldItem.quantity;

        saleInventoryMovements.push({
          id: Date.now() + Math.random(),
          product: product.name,
          type: "salida",
          quantity: soldItem.quantity,
          reason: `Venta #${sale.id}`,
          date: new Date().toLocaleString()
        });

        return {
          ...product,
          stock: newStock
        };
      }

      return product;
    });

    localStorage.setItem(
      "nexapos_inventory_movements",
      JSON.stringify(saleInventoryMovements)
    );

    localStorage.setItem("nexapos_products", JSON.stringify(posProducts));

    saleMessage.textContent = "Venta finalizada correctamente.";
    saleMessage.style.color = "#16a34a";

    cart = [];
    cashReceived.value = "";
    renderPOSProducts();
    renderCart();
  });
}

renderPOSClients();
renderPOSProducts();
renderCart();



/* =========================
   SALES / TICKETS MODULE
========================= */

const salesTableBody = document.getElementById("salesTableBody");
const saleSearch = document.getElementById("saleSearch");
const salesTotalAmount = document.getElementById("salesTotalAmount");
const salesTotalCount = document.getElementById("salesTotalCount");
const salesAverageTicket = document.getElementById("salesAverageTicket");
const lastSaleAmount = document.getElementById("lastSaleAmount");
const lastSaleDate = document.getElementById("lastSaleDate");
const saleDetailModal = document.getElementById("saleDetailModal");
const closeSaleDetailModal = document.getElementById("closeSaleDetailModal");
const saleDetailContent = document.getElementById("saleDetailContent");

let savedSales = JSON.parse(localStorage.getItem("nexapos_sales")) || [];

function renderSalesStats() {
  if (!salesTotalAmount) return;

  const totalAmount = savedSales.reduce((sum, sale) => sum + Number(sale.total), 0);
  const totalCount = savedSales.length;
  const average = totalCount > 0 ? totalAmount / totalCount : 0;
  const lastSale = savedSales[savedSales.length - 1];

  salesTotalAmount.textContent = money(totalAmount);
  salesTotalCount.textContent = totalCount;
  salesAverageTicket.textContent = money(average);

  if (lastSale) {
    lastSaleAmount.textContent = money(lastSale.total);
    lastSaleDate.textContent = lastSale.date;
  }
}

function renderSalesTable(list = savedSales) {
  if (!salesTableBody) return;

  if (list.length === 0) {
    salesTableBody.innerHTML = `
      <tr>
        <td colspan="7" class="empty-row">No hay ventas registradas.</td>
      </tr>
    `;
    return;
  }

  salesTableBody.innerHTML = list.slice().reverse().map((sale, index) => `
    <tr>
      <td>#${sale.id}</td>
      <td>${sale.client}</td>
      <td>${sale.date}</td>
      <td>${money(sale.total)}</td>
      <td>${money(sale.received)}</td>
      <td>${money(sale.change)}</td>
      <td>
        <button class="action-btn" onclick="openSaleDetail(${sale.id})">Ver ticket</button>
      </td>
    </tr>
  `).join("");
}

function openSaleDetail(saleId) {
  const sale = savedSales.find(item => item.id === saleId);
  if (!sale || !saleDetailModal || !saleDetailContent) return;

  const itemsHTML = sale.items.map(item => `
    <div class="receipt-item">
      <div>
        <strong>${item.name}</strong>
        <p>${item.quantity} x ${money(item.price)}</p>
      </div>
      <strong>${money(item.quantity * item.price)}</strong>
    </div>
  `).join("");

  const settings = getSettings();

  saleDetailContent.innerHTML = `
    <div class="receipt-box">
      <h3>${settings.name || "NexaPOS"}</h3>
      <p class="receipt-subtitle">${settings.legalName || "Ticket de venta"}</p>

      <div class="receipt-line">
        <span>Teléfono</span>
        <strong>${settings.phone || "No definido"}</strong>
      </div>

      <div class="receipt-line">
        <span>Correo</span>
        <strong>${settings.email || "No definido"}</strong>
      </div>

      <div class="receipt-line">
        <span>Venta</span>
        <strong>#${sale.id}</strong>
      </div>

      <div class="receipt-line">
        <span>Cliente</span>
        <strong>${sale.client}</strong>
      </div>

      <div class="receipt-line">
        <span>Fecha</span>
        <strong>${sale.date}</strong>
      </div>

      <div class="receipt-items">
        <h4>Productos</h4>
        ${itemsHTML}
      </div>

      <div class="receipt-line">
        <span>Subtotal</span>
        <strong>${money(sale.subtotal || sale.total)}</strong>
      </div>

      <div class="receipt-line">
        <span>IVA / Impuesto</span>
        <strong>${money(sale.tax || 0)}</strong>
      </div>

      <div class="receipt-line receipt-total">
        <span>Total</span>
        <strong>${money(sale.total)}</strong>
      </div>

      <div class="receipt-line">
        <span>Recibido</span>
        <strong>${money(sale.received)}</strong>
      </div>

      <div class="receipt-line">
        <span>Cambio</span>
        <strong>${money(sale.change)}</strong>
      </div>

      <p class="settings-ticket-message">
        ${settings.ticketMessage || "Gracias por su compra."}
      </p>

      <div class="receipt-actions">
        <button class="btn-primary" onclick="printReceipt()">
  Imprimir ticket
</button>
      </div>
    </div>
  `;

  saleDetailModal.classList.add("show");
}

if (closeSaleDetailModal && saleDetailModal) {
  closeSaleDetailModal.addEventListener("click", function () {
    saleDetailModal.classList.remove("show");
  });
}

if (saleDetailModal) {
  saleDetailModal.addEventListener("click", function (event) {
    if (event.target === saleDetailModal) {
      saleDetailModal.classList.remove("show");
    }
  });
}

if (saleSearch) {
  saleSearch.addEventListener("input", function () {
    const term = saleSearch.value.toLowerCase();

    const filteredSales = savedSales.filter(sale =>
      sale.client.toLowerCase().includes(term) ||
      String(sale.id).includes(term)
    );

    renderSalesTable(filteredSales);
  });
}

renderSalesStats();
renderSalesTable();



/* =========================
   DASHBOARD MODULE
========================= */

const dashboardSalesTotal = document.getElementById("dashboardSalesTotal");
const dashboardProductsCount = document.getElementById("dashboardProductsCount");
const dashboardClientsCount = document.getElementById("dashboardClientsCount");
const dashboardSalesCount = document.getElementById("dashboardSalesCount");
const recentActivity = document.getElementById("recentActivity");

function renderDashboard() {
  if (!dashboardSalesTotal) return;

  const products =
    JSON.parse(localStorage.getItem("nexapos_products")) || [];

  const clients =
    JSON.parse(localStorage.getItem("nexapos_clients")) || [];

  const sales =
    JSON.parse(localStorage.getItem("nexapos_sales")) || [];

  const totalSales = sales.reduce(
    (sum, sale) => sum + Number(sale.total),
    0
  );

  dashboardSalesTotal.textContent = money(totalSales);
  dashboardProductsCount.textContent = products.length;
  dashboardClientsCount.textContent = clients.length;
  dashboardSalesCount.textContent = sales.length;

  renderRecentActivity(products, clients, sales);
}

function renderRecentActivity(products, clients, sales) {
  if (!recentActivity) return;

  const activity = [];

  sales.slice(-3).forEach(sale => {
    activity.push({
      type: "Venta",
      title: `Venta #${sale.id}`,
      description: `${sale.client} • ${money(sale.total)}`
    });
  });

  products.slice(-2).forEach(product => {
    activity.push({
      type: "Producto",
      title: product.name,
      description: `Stock: ${product.stock}`
    });
  });

  clients.slice(-2).forEach(client => {
    activity.push({
      type: "Cliente",
      title: client.name,
      description: client.phone
    });
  });

  if (activity.length === 0) {
    recentActivity.innerHTML = `
      <div class="empty-state">
        <p>No hay actividad reciente.</p>
      </div>
    `;
    return;
  }

  recentActivity.innerHTML = activity.reverse().map(item => `
    <div class="activity-item">
      <div>
        <strong>${item.title}</strong>
        <p>${item.description}</p>
      </div>

      <span class="activity-badge">${item.type}</span>
    </div>
  `).join("");
}

renderDashboard();



/* =========================
   INVENTORY MODULE
========================= */

const inventoryProductsCount = document.getElementById("inventoryProductsCount");
const inventoryTotalStock = document.getElementById("inventoryTotalStock");
const inventoryLowStock = document.getElementById("inventoryLowStock");
const inventoryMovementsCount = document.getElementById("inventoryMovementsCount");

const inventoryProductsTable = document.getElementById("inventoryProductsTable");
const inventoryMovementsList = document.getElementById("inventoryMovementsList");

const openInventoryModal = document.getElementById("openInventoryModal");
const closeInventoryModal = document.getElementById("closeInventoryModal");
const inventoryModal = document.getElementById("inventoryModal");

const inventoryForm = document.getElementById("inventoryForm");
const inventoryProductSelect = document.getElementById("inventoryProductSelect");
const inventoryType = document.getElementById("inventoryType");
const inventoryQuantity = document.getElementById("inventoryQuantity");
const inventoryReason = document.getElementById("inventoryReason");
const inventoryMessage = document.getElementById("inventoryMessage");

const inventorySearch = document.getElementById("inventorySearch");

let inventoryProducts =
  JSON.parse(localStorage.getItem("nexapos_products")) || [];

let inventoryMovements =
  JSON.parse(localStorage.getItem("nexapos_inventory_movements")) || [];

function renderInventoryStats() {
  if (!inventoryProductsCount) return;

  const totalStock = inventoryProducts.reduce(
    (sum, product) => sum + Number(product.stock),
    0
  );

  const lowStock = inventoryProducts.filter(
    product => product.stock <= 5
  ).length;

  inventoryProductsCount.textContent = inventoryProducts.length;
  inventoryTotalStock.textContent = totalStock;
  inventoryLowStock.textContent = lowStock;
  inventoryMovementsCount.textContent = inventoryMovements.length;
}

function getStockClass(stock) {
  if (stock <= 0) return "stock-empty";
  if (stock <= 5) return "stock-low";
  return "stock-good";
}

function getStockText(stock) {
  if (stock <= 0) return "Agotado";
  if (stock <= 5) return "Stock bajo";
  return "Disponible";
}

function renderInventoryProducts(list = inventoryProducts) {
  if (!inventoryProductsTable) return;

  if (list.length === 0) {
    inventoryProductsTable.innerHTML = `
      <tr>
        <td colspan="5" class="empty-row">
          No hay productos registrados.
        </td>
      </tr>
    `;
    return;
  }

  inventoryProductsTable.innerHTML = list.map(product => `
    <tr>
      <td class="product-name-cell">${product.name}</td>
      <td>${product.category}</td>
      <td>${money(product.price)}</td>
      <td class="${getStockClass(product.stock)}">
        ${product.stock}
      </td>
      <td>
        <span class="${getStockClass(product.stock)}">
          ${getStockText(product.stock)}
        </span>
      </td>
    </tr>
  `).join("");
}

function renderInventoryMovements() {
  if (!inventoryMovementsList) return;

  if (inventoryMovements.length === 0) {
    inventoryMovementsList.innerHTML = `
      <div class="empty-state">
        <p>No hay movimientos registrados.</p>
      </div>
    `;
    return;
  }

  inventoryMovementsList.innerHTML = inventoryMovements
    .slice()
    .reverse()
    .slice(0, 10)
    .map(movement => {
      let badgeClass = "movement-adjust";

      if (movement.type === "entrada") {
        badgeClass = "movement-entry";
      }

      if (movement.type === "salida") {
        badgeClass = "movement-exit";
      }

      return `
        <div class="activity-item">
          <div>
            <strong>${movement.product}</strong>
            <p>
              ${movement.reason || "Movimiento manual"}
              • ${movement.date}
            </p>
          </div>

          <span class="movement-badge ${badgeClass}">
            ${movement.type} (${movement.quantity})
          </span>
        </div>
      `;
    }).join("");
}

function renderInventoryProductOptions() {
  if (!inventoryProductSelect) return;

  inventoryProductSelect.innerHTML = `
    <option value="">Selecciona un producto</option>
  `;

  inventoryProducts.forEach(product => {
    inventoryProductSelect.innerHTML += `
      <option value="${product.id}">
        ${product.name}
      </option>
    `;
  });
}

if (openInventoryModal && inventoryModal) {
  openInventoryModal.addEventListener("click", function () {
    inventoryModal.classList.add("show");
  });
}

if (closeInventoryModal && inventoryModal) {
  closeInventoryModal.addEventListener("click", function () {
    inventoryModal.classList.remove("show");
  });
}

if (inventoryModal) {
  inventoryModal.addEventListener("click", function (event) {
    if (event.target === inventoryModal) {
      inventoryModal.classList.remove("show");
    }
  });
}

if (inventoryForm) {
  inventoryForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const productId = Number(inventoryProductSelect.value);
    const type = inventoryType.value;
    const quantity = Number(inventoryQuantity.value);

    const product = inventoryProducts.find(
      item => item.id === productId
    );

    if (!product) return;

    if (type === "entrada") {
      product.stock += quantity;
    }

    if (type === "salida") {
      if (product.stock < quantity) {
        inventoryMessage.textContent =
          "No hay suficiente stock.";
        inventoryMessage.style.color = "#dc2626";
        return;
      }

      product.stock -= quantity;
    }

    if (type === "ajuste") {
      product.stock = quantity;
    }

    const movement = {
      id: Date.now(),
      product: product.name,
      type,
      quantity,
      reason: inventoryReason.value.trim(),
      date: new Date().toLocaleString()
    };

    inventoryMovements.push(movement);

    localStorage.setItem(
      "nexapos_products",
      JSON.stringify(inventoryProducts)
    );

    localStorage.setItem(
      "nexapos_inventory_movements",
      JSON.stringify(inventoryMovements)
    );

    renderInventoryStats();
    renderInventoryProducts();
    renderInventoryMovements();

    inventoryForm.reset();

    inventoryMessage.textContent =
      "Movimiento registrado correctamente.";

    inventoryMessage.style.color = "#16a34a";

    setTimeout(() => {
      inventoryModal.classList.remove("show");
      inventoryMessage.textContent = "";
    }, 900);
  });
}

if (inventorySearch) {
  inventorySearch.addEventListener("input", function () {
    const term = inventorySearch.value.toLowerCase();

    const filtered = inventoryProducts.filter(product =>
      product.name.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term)
    );

    renderInventoryProducts(filtered);
  });
}

renderInventoryStats();
renderInventoryProducts();
renderInventoryMovements();
renderInventoryProductOptions();




/* =========================
   PAYMENTS MODULE
========================= */

const openPaymentModal = document.getElementById("openPaymentModal");
const closePaymentModal = document.getElementById("closePaymentModal");
const paymentModal = document.getElementById("paymentModal");
const paymentForm = document.getElementById("paymentForm");
const paymentClient = document.getElementById("paymentClient");
const paymentSearch = document.getElementById("paymentSearch");
const paymentsTableBody = document.getElementById("paymentsTableBody");

const paymentsTotalAmount = document.getElementById("paymentsTotalAmount");
const paymentsTotalCount = document.getElementById("paymentsTotalCount");
const paymentsCashTotal = document.getElementById("paymentsCashTotal");
const paymentsOtherTotal = document.getElementById("paymentsOtherTotal");

let savedPayments = JSON.parse(localStorage.getItem("nexapos_payments")) || [];
let paymentClients = JSON.parse(localStorage.getItem("nexapos_clients")) || [];
let paymentSales = JSON.parse(localStorage.getItem("nexapos_sales")) || [];

function syncSalesPayments() {
  if (!paymentsTableBody) return;

  paymentSales.forEach(sale => {
    const exists = savedPayments.some(payment => payment.saleId === sale.id);

    if (!exists) {
      savedPayments.push({
        id: Date.now() + Math.random(),
        saleId: sale.id,
        client: sale.client,
        method: "Efectivo",
        amount: Number(sale.total),
        reference: `Venta #${sale.id}`,
        note: "Pago generado automáticamente desde orden rápida.",
        date: sale.date,
        status: "Completado"
      });
    }
  });

  localStorage.setItem("nexapos_payments", JSON.stringify(savedPayments));
}

function renderPaymentClients() {
  if (!paymentClient) return;

  paymentClients.forEach(client => {
    paymentClient.innerHTML += `
      <option value="${client.name}">
        ${client.name} - ${client.phone}
      </option>
    `;
  });
}

function renderPaymentStats() {
  if (!paymentsTotalAmount) return;

  const total = savedPayments.reduce((sum, payment) => sum + Number(payment.amount), 0);

  const cash = savedPayments
    .filter(payment => payment.method === "Efectivo")
    .reduce((sum, payment) => sum + Number(payment.amount), 0);

  const other = total - cash;

  paymentsTotalAmount.textContent = money(total);
  paymentsTotalCount.textContent = savedPayments.length;
  paymentsCashTotal.textContent = money(cash);
  paymentsOtherTotal.textContent = money(other);
}

function renderPaymentsTable(list = savedPayments) {
  if (!paymentsTableBody) return;

  if (list.length === 0) {
    paymentsTableBody.innerHTML = `
      <tr>
        <td colspan="7" class="empty-row">No hay pagos registrados.</td>
      </tr>
    `;
    return;
  }

  paymentsTableBody.innerHTML = list.slice().reverse().map(payment => `
    <tr>
      <td>#${payment.id}</td>
      <td>${payment.client}</td>
      <td>${payment.method}</td>
      <td>${money(payment.amount)}</td>
      <td>${payment.reference || "Sin referencia"}</td>
      <td>${payment.date}</td>
      <td><span class="badge-success">${payment.status}</span></td>
    </tr>
  `).join("");
}

if (openPaymentModal && paymentModal) {
  openPaymentModal.addEventListener("click", function () {
    paymentModal.classList.add("show");
  });
}

if (closePaymentModal && paymentModal) {
  closePaymentModal.addEventListener("click", function () {
    paymentModal.classList.remove("show");
  });
}

if (paymentModal) {
  paymentModal.addEventListener("click", function (event) {
    if (event.target === paymentModal) {
      paymentModal.classList.remove("show");
    }
  });
}

if (paymentForm) {
  paymentForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const payment = {
      id: Date.now(),
      saleId: null,
      client: document.getElementById("paymentClient").value,
      method: document.getElementById("paymentMethod").value,
      amount: Number(document.getElementById("paymentAmount").value),
      reference: document.getElementById("paymentReference").value.trim(),
      note: document.getElementById("paymentNote").value.trim(),
      date: new Date().toLocaleString(),
      status: "Completado"
    };

    savedPayments.push(payment);
    localStorage.setItem("nexapos_payments", JSON.stringify(savedPayments));

    renderPaymentStats();
    renderPaymentsTable();

    paymentForm.reset();
    paymentModal.classList.remove("show");
  });
}

if (paymentSearch) {
  paymentSearch.addEventListener("input", function () {
    const term = paymentSearch.value.toLowerCase();

    const filteredPayments = savedPayments.filter(payment =>
      payment.client.toLowerCase().includes(term) ||
      payment.method.toLowerCase().includes(term) ||
      String(payment.reference).toLowerCase().includes(term) ||
      String(payment.id).includes(term)
    );

    renderPaymentsTable(filteredPayments);
  });
}

syncSalesPayments();
renderPaymentClients();
renderPaymentStats();
renderPaymentsTable();



/* =========================
   USERS / ROLES MODULE
========================= */

const openUserModal = document.getElementById("openUserModal");
const closeUserModal = document.getElementById("closeUserModal");
const userModal = document.getElementById("userModal");
const userForm = document.getElementById("userForm");
const userSearch = document.getElementById("userSearch");
const usersTableBody = document.getElementById("usersTableBody");

const usersTotalCount = document.getElementById("usersTotalCount");
const usersActiveCount = document.getElementById("usersActiveCount");
const usersAdminCount = document.getElementById("usersAdminCount");
const usersCashierCount = document.getElementById("usersCashierCount");

let savedUsers = JSON.parse(localStorage.getItem("nexapos_users")) || [];

function getRolePermissions(role) {
  const permissions = {
    Administrador: "Todo el sistema",
    Cajero: "Ventas, clientes y pagos",
    Inventario: "Productos e inventario",
    Vendedor: "Clientes y ventas"
  };

  return permissions[role] || "Permisos básicos";
}

function renderUsersStats() {
  if (!usersTotalCount) return;

  usersTotalCount.textContent = savedUsers.length;
  usersActiveCount.textContent = savedUsers.filter(user => user.status === "Activo").length;
  usersAdminCount.textContent = savedUsers.filter(user => user.role === "Administrador").length;
  usersCashierCount.textContent = savedUsers.filter(user => user.role === "Cajero").length;
}

function renderUsersTable(list = savedUsers) {
  if (!usersTableBody) return;

  if (list.length === 0) {
    usersTableBody.innerHTML = `
      <tr>
        <td colspan="6" class="empty-row">No hay usuarios registrados.</td>
      </tr>
    `;
    return;
  }

  usersTableBody.innerHTML = list.slice().reverse().map(user => {
    const badgeClass = user.status === "Activo" ? "badge-success" : "badge-danger";

    return `
      <tr>
        <td class="client-name-cell">${user.name}</td>
        <td>${user.email}</td>
        <td>${user.role}</td>
        <td>${getRolePermissions(user.role)}</td>
        <td><span class="${badgeClass}">${user.status}</span></td>
        <td>${user.date}</td>
      </tr>
    `;
  }).join("");
}

if (openUserModal && userModal) {
  openUserModal.addEventListener("click", function () {
    userModal.classList.add("show");
  });
}

if (closeUserModal && userModal) {
  closeUserModal.addEventListener("click", function () {
    userModal.classList.remove("show");
  });
}

if (userModal) {
  userModal.addEventListener("click", function (event) {
    if (event.target === userModal) {
      userModal.classList.remove("show");
    }
  });
}

if (userForm) {
  userForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const user = {
      id: Date.now(),
      name: document.getElementById("userName").value.trim(),
      email: document.getElementById("userEmail").value.trim(),
      role: document.getElementById("userRole").value,
      status: document.getElementById("userStatus").value,
      date: new Date().toLocaleString()
    };

    savedUsers.push(user);
    localStorage.setItem("nexapos_users", JSON.stringify(savedUsers));

    renderUsersStats();
    renderUsersTable();

    userForm.reset();
    userModal.classList.remove("show");
  });
}

if (userSearch) {
  userSearch.addEventListener("input", function () {
    const term = userSearch.value.toLowerCase();

    const filteredUsers = savedUsers.filter(user =>
      user.name.toLowerCase().includes(term) ||
      user.email.toLowerCase().includes(term) ||
      user.role.toLowerCase().includes(term)
    );

    renderUsersTable(filteredUsers);
  });
}

renderUsersStats();
renderUsersTable();



/* =========================
   SETTINGS MODULE
========================= */

const settingsForm = document.getElementById("settingsForm");
const saveSettingsBtn = document.getElementById("saveSettingsBtn");
const settingsMessage = document.getElementById("settingsMessage");

const businessName = document.getElementById("businessName");
const businessLegalName = document.getElementById("businessLegalName");
const businessPhone = document.getElementById("businessPhone");
const businessEmail = document.getElementById("businessEmail");
const businessCurrency = document.getElementById("businessCurrency");
const businessTax = document.getElementById("businessTax");
const businessAddress = document.getElementById("businessAddress");
const ticketMessage = document.getElementById("ticketMessage");

const previewBusinessName = document.getElementById("previewBusinessName");
const previewLegalName = document.getElementById("previewLegalName");
const previewPhone = document.getElementById("previewPhone");
const previewEmail = document.getElementById("previewEmail");
const previewCurrency = document.getElementById("previewCurrency");
const previewTax = document.getElementById("previewTax");
const previewAddress = document.getElementById("previewAddress");
const previewTicketMessage = document.getElementById("previewTicketMessage");

let savedSettings =
  JSON.parse(localStorage.getItem("nexapos_settings")) || {
    name: "NexaPOS",
    legalName: "Sistema punto de venta",
    phone: "",
    email: "",
    currency: "C$",
    tax: 0,
    address: "",
    ticketMessage: "Gracias por su compra."
  };

function loadSettings() {
  if (!settingsForm) return;

  businessName.value = savedSettings.name || "";
  businessLegalName.value = savedSettings.legalName || "";
  businessPhone.value = savedSettings.phone || "";
  businessEmail.value = savedSettings.email || "";
  businessCurrency.value = savedSettings.currency || "C$";
  businessTax.value = savedSettings.tax || 0;
  businessAddress.value = savedSettings.address || "";
  ticketMessage.value = savedSettings.ticketMessage || "";

  renderSettingsPreview();
}

function renderSettingsPreview() {
  if (!previewBusinessName) return;

  previewBusinessName.textContent = savedSettings.name || "NexaPOS";
  previewLegalName.textContent = savedSettings.legalName || "Sistema punto de venta";
  previewPhone.textContent = savedSettings.phone || "No definido";
  previewEmail.textContent = savedSettings.email || "No definido";
  previewCurrency.textContent = savedSettings.currency || "C$";
  previewTax.textContent = `${savedSettings.tax || 0}%`;
  previewAddress.textContent = savedSettings.address || "No definida";
  previewTicketMessage.textContent =
    savedSettings.ticketMessage || "Gracias por su compra.";
}

function saveSettings() {
  if (!settingsForm) return;

  savedSettings = {
    name: businessName.value.trim() || "NexaPOS",
    legalName: businessLegalName.value.trim() || "Sistema punto de venta",
    phone: businessPhone.value.trim(),
    email: businessEmail.value.trim(),
    currency: businessCurrency.value,
    tax: Number(businessTax.value) || 0,
    address: businessAddress.value.trim(),
    ticketMessage: ticketMessage.value.trim() || "Gracias por su compra."
  };

  localStorage.setItem("nexapos_settings", JSON.stringify(savedSettings));

  renderSettingsPreview();

  settingsMessage.textContent = "Configuración guardada correctamente.";
  settingsMessage.style.color = "#16a34a";
}

if (settingsForm) {
  settingsForm.addEventListener("submit", function (event) {
    event.preventDefault();
    saveSettings();
  });
}

if (saveSettingsBtn) {
  saveSettingsBtn.addEventListener("click", function () {
    saveSettings();
  });
}

[
  businessName,
  businessLegalName,
  businessPhone,
  businessEmail,
  businessCurrency,
  businessTax,
  businessAddress,
  ticketMessage
].forEach(field => {
  if (field) {
    field.addEventListener("input", function () {
      savedSettings = {
        name: businessName.value.trim(),
        legalName: businessLegalName.value.trim(),
        phone: businessPhone.value.trim(),
        email: businessEmail.value.trim(),
        currency: businessCurrency.value,
        tax: Number(businessTax.value) || 0,
        address: businessAddress.value.trim(),
        ticketMessage: ticketMessage.value.trim()
      };

      renderSettingsPreview();
    });
  }
});

loadSettings();

/* =========================
   PRINT RECEIPT
========================= */

function printReceipt() {
  window.print();
}
