const menuItems = [
  // RICE & SAUCES
  { id: 1, name: "Fried Rice", category: "Rice & Sauces", price: 1000 },
  { id: 2, name: "Coconut Rice", category: "Rice & Sauces", price: 1400 },
  { id: 3, name: "Xtabel Jollof Rice", category: "Rice & Sauces", price: 1800 },
  { id: 4, name: "Ofada Rice", category: "Rice & Sauces", price: 800 },
  { id: 5, name: "Ofada Rice & Sauce", category: "Rice & Sauces", price: 1800 },
  { id: 6, name: "Rice & Beans", category: "Rice & Sauces", price: 750 },
  { id: 7, name: "Special Rice", category: "Rice & Sauces", price: 2000 },
  { id: 8, name: "Village Rice", category: "Rice & Sauces", price: 1400 },
  { id: 9, name: "White Rice", category: "Rice & Sauces", price: 700 },
  { id: 10, name: "Egg Sauce", category: "Rice & Sauces", price: 2000 },

  // COMBO
  { id: 11, name: "Fried Rice Lunch Combo", category: "Combo", price: 5500 },
  { id: 12, name: "Jollof Rice Lunch", category: "Combo", price: 5500 },

  // YAM
  { id: 13, name: "Yamarita", category: "Yam", price: 2000 },
  { id: 14, name: "Yamarita & Sauce", category: "Yam", price: 3000 },
  { id: 15, name: "Yam & Egg", category: "Yam", price: 5300 },
  { id: 16, name: "Yam", category: "Yam", price: 3500 },

  // PROTEINS
  { id: 17, name: "Assorted Meat", category: "Proteins", price: 1000 },
  { id: 18, name: "Beef (Big)", category: "Proteins", price: 1200 },
  { id: 19, name: "Boiled Egg", category: "Proteins", price: 500 },
  { id: 20, name: "Bokoto (Big)", category: "Proteins", price: 3500 },
  { id: 21, name: "Chicken", category: "Proteins", price: 2500 },
  { id: 22, name: "Croaker Fish", category: "Proteins", price: 6000 },
  { id: 23, name: "Eja Kika", category: "Proteins", price: 2000 },
  { id: 24, name: "Titus", category: "Proteins", price: 6000 },
  { id: 25, name: "Goat Meat", category: "Proteins", price: 3500 },
  { id: 26, name: "Hake Fish", category: "Proteins", price: 3000 },
  { id: 27, name: "Kote Special Fish", category: "Proteins", price: 2000 },
  { id: 28, name: "Ponmo", category: "Proteins", price: 300 },
  { id: 29, name: "Snail", category: "Proteins", price: 7000 },
  { id: 30, name: "Turkey", category: "Proteins", price: 7000 },

  // PASTA & SIDES
  { id: 31, name: "Macaroni", category: "Pasta & Sides", price: 800 },
  { id: 32, name: "Spaghetti", category: "Pasta & Sides", price: 800 },
  { id: 33, name: "Moi Moi", category: "Pasta & Sides", price: 1200 },
  { id: 34, name: "Coleslaw Salad", category: "Pasta & Sides", price: 500 },
  { id: 35, name: "Plantain", category: "Pasta & Sides", price: 300 },

  // PASTRIES
  { id: 36, name: "Meat Pie", category: "Pastries", price: 1200 },
  { id: 37, name: "Sugar Doughnut", category: "Pastries", price: 700 },
  { id: 38, name: "Sausage Roll", category: "Pastries", price: 800 },
  { id: 39, name: "Jam Doughnut", category: "Pastries", price: 700 },

  // SOUPS & SWALLOWS
  { id: 40, name: "Okra", category: "Soups & Swallows", price: 800 },
  { id: 41, name: "Egusi", category: "Soups & Swallows", price: 800 },
  { id: 42, name: "Efo Riro", category: "Soups & Swallows", price: 1200 },
  { id: 43, name: "Pounded Yam", category: "Soups & Swallows", price: 1200 },
  { id: 44, name: "Eba", category: "Soups & Swallows", price: 300 },
  { id: 45, name: "Semo", category: "Soups & Swallows", price: 500 },
  { id: 46, name: "Fufu", category: "Soups & Swallows", price: 300 },
  { id: 47, name: "Amala", category: "Soups & Swallows", price: 500 },

  // BEANS
  { id: 48, name: "Beans Porridge", category: "Beans", price: 800 },
  { id: 49, name: "Ewa Agoyin", category: "Beans", price: 800 },
  { id: 50, name: "Ewa Alagbado", category: "Beans", price: 800 },
  { id: 51, name: "White Beans", category: "Beans", price: 400 },

  // BREAD
  { id: 52, name: "Burger Bread (Big)", category: "Bread", price: 500 },
  { id: 53, name: "Burger (Small)", category: "Bread", price: 300 },
  { id: 54, name: "Butter Bread (Big)", category: "Bread", price: 1200 },
  { id: 55, name: "Butter Bread (Small)", category: "Bread", price: 500 },
  { id: 56, name: "Sardine Bread", category: "Bread", price: 1300 },
  { id: 57, name: "Butter Bread (Jumbo)", category: "Bread", price: 2000 },

  // DRINKS
  { id: 58, name: "Budweiser", category: "Drinks", price: 2000 },
  { id: 59, name: "Chi Exotic", category: "Drinks", price: 2000 },
  { id: 60, name: "Chivita Active", category: "Drinks", price: 2000 },
  { id: 61, name: "Coke", category: "Drinks", price: 700 },
  { id: 62, name: "Cway Water", category: "Drinks", price: 400 },
  { id: 63, name: "Fanta", category: "Drinks", price: 700 },
  { id: 64, name: "Lipton", category: "Drinks", price: 700 },
  { id: 65, name: "Malta Guinness", category: "Drinks", price: 1000 },
  { id: 66, name: "Maltina", category: "Drinks", price: 1000 },
  { id: 67, name: "Monster", category: "Drinks", price: 2000 },
  { id: 68, name: "Palm Wine", category: "Drinks", price: 2500 },
  { id: 69, name: "Pepsi Big", category: "Drinks", price: 700 },
  { id: 70, name: "Ribena Plastic", category: "Drinks", price: 1200 },
  { id: 71, name: "Sprite", category: "Drinks", price: 700 },

  // FRESH JUICE
  { id: 72, name: "Orange Fresh Juice", category: "Fresh Juice", price: 3200 },
  { id: 73, name: "Pineapple Fresh Juice", category: "Fresh Juice", price: 3000 },
  { id: 74, name: "Water Melon Juice", category: "Fresh Juice", price: 3000 },
    {
    id: 75,
    name: "Takeaway Pack",
    category: "Sides",
    price: 400,
    description: "Disposable food takeaway pack (required for orders).",
    image: "images/takeaway-pack.jpg"
  },

];

const RESTAURANT_WHATSAPP = "2348162545962";
const IMGBB_API_KEY = "ba06024086a05cd199b74cf50774d61c";
const STOCK_API_URL =
  "https://script.google.com/macros/s/AKfycbyDl3-BPgnKBWgD3_PglcngdyDhRZTMgD5hv9R8RKinq4HDOUoPKFJpLtTg-RbijYbU/exec";

let cart = {};
let currentCategory = "All";
let currentSearch = "";
let currentMode = "delivery";

function renderMenu() {
  const menuList = document.getElementById("menu-list");
  if (!menuList) return;

  const filtered = menuItems.filter((item) => {
    const matchesCategory = currentCategory === "All" || item.category === currentCategory;
    const matchesSearch = item.name.toLowerCase().includes(currentSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    menuList.innerHTML = `<p class="empty-msg">No meals found matching your search.</p>`;
    return;
  }

  menuList.innerHTML = filtered
    .map((item) => {
      const isOutOfStock = item.inStock === false;
      const imgPath = `images/${encodeURIComponent(item.name)}.jpg`;
      return `
    <div class="menu-card ${isOutOfStock ? "out-of-stock" : ""}">
      <div>
        <div class="img-wrap">
          <img src="${imgPath}" alt="${item.name}" onerror="this.src='images/logo.png'" />
          ${isOutOfStock ? '<span class="stock-badge">Out of Stock</span>' : ""}
        </div>
        <h3>${item.name}</h3>
        <p class="price">₦${item.price.toLocaleString()}</p>
      </div>
      <button onclick="addToCart(${item.id})" ${isOutOfStock ? "disabled" : ""}>
        ${isOutOfStock ? "Sold Out" : "Add to Order"}
      </button>
    </div>`;
    })
    .join("");
}

function filterMenu(category, btn) {
  currentCategory = category;
  document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderMenu();
}

function handleSearch() {
  const searchInput = document.getElementById("search-input");
  currentSearch = searchInput ? searchInput.value.trim() : "";
  renderMenu();
}

renderMenu();

async function syncStockFromSheet() {
  if (!STOCK_API_URL) return;

  try {
    const res = await fetch(`${STOCK_API_URL}?action=stock&t=${Date.now()}`, {
      cache: "no-store",
    });
    if (!res.ok) return;
    const stockMap = await res.json();

    menuItems.forEach((item) => {
      if (Object.prototype.hasOwnProperty.call(stockMap, item.id)) {
        item.inStock = stockMap[item.id];
      }
    });

    renderMenu();
  } catch (err) {
    console.warn("Could not sync stock from Google Sheet:", err);
  }
}

syncStockFromSheet();

function addToCart(id) {
  const item = menuItems.find((i) => i.id === id);
  if (!item || item.inStock === false) return;

  if (cart[id]) {
    cart[id].qty += 1;
  } else {
    cart[id] = { ...item, qty: 1 };
  }
  updateCart();
}

function changeQty(id, delta) {
  if (!cart[id]) return;
  cart[id].qty += delta;
  if (cart[id].qty <= 0) delete cart[id];
  updateCart();
}

function setMode(mode) {
  currentMode = mode;
  document.getElementById("btn-delivery").classList.toggle("active", mode === "delivery");
  document.getElementById("btn-pickup").classList.toggle("active", mode === "pickup");
  document.getElementById("delivery-box").classList.toggle("hidden", mode === "pickup");
  document.getElementById("pickup-box").classList.toggle("hidden", mode === "delivery");
  document.getElementById("delivery-fee-row").classList.toggle("hidden", mode === "pickup");
  updateCart();
}

function copyAccountNumber() {
  const acctEl = document.getElementById("mp-acct-num");
  if (!acctEl) return;
  const acct = acctEl.textContent.trim();
  navigator.clipboard.writeText(acct).then(() => {
    alert("Moniepoint account number copied: " + acct);
  });
}

function previewReceipt(event) {
  const file = event.target.files[0];
  const previewBox = document.getElementById("receipt-preview");
  const previewImg = document.getElementById("receipt-img");
  const filenameEl = document.getElementById("receipt-filename");

  if (!file) {
    previewBox.classList.add("hidden");
    return;
  }

  filenameEl.textContent = `Selected: ${file.name} (ready to upload with order)`;
  previewBox.classList.remove("hidden");

  if (file.type.startsWith("image/")) {
    const reader = new FileReader();
    reader.onload = function (e) {
      previewImg.src = e.target.result;
      previewImg.style.display = "inline-block";
    };
    reader.readAsDataURL(file);
  } else {
    previewImg.style.display = "none";
  }
}

function updateCart() {
  const cartContainer = document.getElementById("cart-items");
  const items = Object.values(cart);

  if (items.length === 0) {
    cartContainer.innerHTML = `<p class="empty-msg">Your cart is empty.</p>`;
  } else {
    cartContainer.innerHTML = items
      .map(
        (item) => `
      <div class="cart-item">
        <span>${item.name} (₦${(item.price * item.qty).toLocaleString()})</span>
        <div class="qty-controls">
          <button onclick="changeQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>`
      )
      .join("");
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const locationSelect = document.getElementById("location-select");
  const deliveryFee =
    currentMode === "delivery" && locationSelect ? Number(locationSelect.value) : 0;
  const grandTotal = subtotal + deliveryFee;

  document.getElementById("subtotal").textContent = `₦${subtotal.toLocaleString()}`;
  document.getElementById("delivery-fee").textContent = `₦${deliveryFee.toLocaleString()}`;
  document.getElementById("grand-total").textContent = `₦${grandTotal.toLocaleString()}`;
}

async function uploadReceiptToCloud(file) {
  const formData = new FormData();
  formData.append("image", file);

  const res = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`, {
    method: "POST",
    body: formData,
  });

  const data = await res.json();
  if (!data.success) throw new Error("Upload failed");
  return data.data.url;
}

function buildWhatsAppUrl(
  orderId,
  items,
  name,
  phone,
  email,
  selectedArea,
  address,
  subtotal,
  deliveryFee,
  grandTotal,
  receiptLine
) {
  const itemsList = items
    .map((item) => `• ${item.qty}x ${item.name} — ₦${(item.price * item.qty).toLocaleString()}`)
    .join("\n");

  const fulfillmentDetails =
    currentMode === "delivery"
      ? `Type: Delivery\nArea: ${selectedArea}\nAddress: ${address}\nDelivery Fee: ₦${deliveryFee.toLocaleString()}`
      : `Type: In-Store Pickup\nPickup Location: 7 Adeboye Sholanke St, Behind First Bank, Off Allen Ave, Ikeja`;

  const message =
    `*NEW MONIEPOINT TRANSFER ORDER — ${orderId}*\n\n` +
    `*Customer Details:*\n` +
    `Name: ${name}\n` +
    `Phone: ${phone}\n` +
    `Email: ${email}\n\n` +
    `*Order Summary:*\n${itemsList}\n\n` +
    `${fulfillmentDetails}\n` +
    `Subtotal: ₦${subtotal.toLocaleString()}\n` +
    `*Total to Confirm: ₦${grandTotal.toLocaleString()}*\n\n` +
    receiptLine;

  return `https://wa.me/${RESTAURANT_WHATSAPP}?text=${encodeURIComponent(message)}`;
}
async function placeOrder() {
  const items = Object.values(cart);
  const name = document.getElementById("cust-name").value.trim();
  const email = document.getElementById("cust-email").value.trim();
  const phone = document.getElementById("cust-phone").value.trim();
  const status = document.getElementById("order-status");
  const waContainer = document.getElementById("whatsapp-action");
  const fileInput = document.getElementById("receipt-input");
  const receiptFile = fileInput && fileInput.files ? fileInput.files[0] : null;

  if (items.length === 0) {
    alert("Please add at least one meal to your order.");
    return;
  }
  if (!name || !email || !phone) {
    alert("Please enter your name, email, and phone number.");
    return;
  }

  const locationSelect = document.getElementById("location-select");
  const deliveryFee =
    currentMode === "delivery" && locationSelect ? Number(locationSelect.value) : 0;
  const selectedArea =
    locationSelect && locationSelect.options[locationSelect.selectedIndex]
      ? locationSelect.options[locationSelect.selectedIndex].dataset.area || ""
      : "";
  const address = document.getElementById("address-input").value.trim();

  if (currentMode === "delivery" && (deliveryFee === 0 || !address)) {
    alert("Please select your delivery location and enter your street address.");
    return;
  }

  let receiptUrl = "";
  let receiptLine = "Payment Receipt: Will attach screenshot here.";

  if (receiptFile) {
    try {
      if (status) status.textContent = "Uploading receipt... please wait.";
      receiptUrl = await uploadReceiptToCloud(receiptFile);
      receiptLine = `Payment Receipt: ${receiptUrl}`;
    } catch (err) {
      alert("Could not upload receipt automatically. Opening WhatsApp so you can attach it manually.");
      receiptLine = `Payment Receipt: ${receiptFile.name} (attach screenshot in WhatsApp)`;
    }
  } else {
    alert("Please upload your transfer receipt screenshot before placing your order.");
    return;
  }
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const grandTotal = subtotal + deliveryFee;
  const orderId = "XB-" + Math.floor(1000 + Math.random() * 9000);
  const itemsText = items.map((i) => `${i.qty}x ${i.name}`).join(", ");
  const packRequiredCategories = ["rice", "sauce", "yam", "pasta"];

  const needsTakeawayPack = items.some((item) => {
    const cat = (item.category || "").toLowerCase();
    const name = (item.name || "").toLowerCase();
    return packRequiredCategories.some(
      (keyword) => cat.includes(keyword) || name.includes(keyword)
    );
  });

  const hasTakeawayPack = items.some((item) =>
    (item.name || "").toLowerCase().includes("takeaway pack")
  );

  if (needsTakeawayPack && !hasTakeawayPack) {
    alert("Please add a Takeaway Pack (₦400) to your cart for Rice & Sauces, Yam, or Pasta orders.");
    return;
  }

  // Log order into Google Sheet Orders tab (triggers Order Received email via Code.gs)
    fetch(STOCK_API_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      action: "place_order",
      orderId,
      name,
      phone,
      email,
      mode: currentMode,
      area: selectedArea,
      address,
      items: itemsText,
      subtotal,
      deliveryFee,
      total: grandTotal,
      receiptUrl,
    }),
  }).catch((err) => console.warn("Could not log order to sheet:", err));
  const waUrl = buildWhatsAppUrl(
    orderId,
    items,
    name,
    phone,
    email,
    selectedArea,
    address,
    subtotal,
    deliveryFee,
    grandTotal,
    receiptLine
  );

  if (status) {
    status.textContent = `Order ${orderId} confirmed! A confirmation email has been sent to ${email}. Redirecting to WhatsApp...`;
  }
  if (waContainer) {
    waContainer.innerHTML = `<a href="${waUrl}" target="_blank" rel="noopener" class="whatsapp-btn">Send Order & Receipt on WhatsApp</a>`;
  }

  cart = {};
  updateCart();

  // Direct redirect avoids pop-up blockers on mobile & desktop
  window.location.href = waUrl;
}

async function trackOrder() {
  const input =
    document.getElementById("track-order-id") ||
    document.getElementById("trackOrderId");
  const result =
    document.getElementById("track-result") ||
    document.getElementById("trackResult");

  if (!input || !result) return;

  const orderId = (input.value || "").trim().toUpperCase();
  if (!orderId) {
    result.innerHTML = `<span style="color:#ff9900;">Please enter your Order ID (e.g. XB-1042).</span>`;
    return;
  }

  result.innerHTML = "Checking order status...";
  try {
    const res = await fetch(
      `${STOCK_API_URL}?action=track_order&orderId=${encodeURIComponent(orderId)}&t=${Date.now()}`,
      { cache: "no-store" }
    );
    const data = await res.json();

    if (!data.found && !data.status) {
      result.innerHTML = `<span style="color:#dc2626;">Order <strong>${orderId}</strong> not found.</span>`;
      return;
    }

    const displayStatus = data.status || "Pending";
    const displayId = data.orderId || orderId;
    const detailsLine = data.items
      ? `<small>${data.items} | ₦${Number(data.total || 0).toLocaleString()}</small>`
      : "";

    result.innerHTML = `
      <div style="padding:12px;background:#f9fafb;border-radius:8px;text-align:left;color:#111;">
        <strong>${displayId}</strong> — <span style="color:#16a34a;font-weight:700;">${displayStatus}</span><br />
        ${detailsLine}
      </div>`;
  } catch (err) {
    console.error("Track order error:", err);
    result.innerHTML = `<span style="color:#dc2626;">Could not check status right now.</span>`;
  }
}
  