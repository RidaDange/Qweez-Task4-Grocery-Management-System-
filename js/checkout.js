document.addEventListener("DOMContentLoaded", function () {
  const checkoutForm = document.getElementById("checkoutForm");
  const checkoutItems = document.getElementById("checkoutItems");
  const checkoutMessage = document.getElementById("checkoutMessage");
  const placeOrderBtn = document.getElementById("placeOrderBtn");

  const CART_KEY = "freshnestCart";
  const ORDERS_KEY = "freshnestOrders";

  const FREE_DELIVERY_LIMIT = 499;
  const DELIVERY_CHARGE = 40;

  // CHECK LOGIN
  const currentUser = JSON.parse(
    localStorage.getItem("freshnestCurrentUser") || "null"
  );

  if (!currentUser) {
    alert("Please login to continue with checkout.");
    window.location.href = "login.html";
    return;
  }

  // GET CART
  function getCart() {
    return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
  }

  let cart = getCart();

  // EMPTY CART CHECK
  if (!cart.length) {
    alert("Your cart is empty. Please add products before checkout.");
    window.location.href = "cart.html";
    return;
  }

  // FORMAT PRICE
  function formatPrice(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN");
  }

  // GET ORDER CALCULATIONS
  function calculateOrder() {
    const subtotal = cart.reduce(function (sum, item) {
      return sum + Number(item.price) * Number(item.quantity);
    }, 0);

    const totalItems = cart.reduce(function (sum, item) {
      return sum + Number(item.quantity);
    }, 0);

    const deliveryFee = subtotal >= FREE_DELIVERY_LIMIT ? 0 : DELIVERY_CHARGE;

    return {
      subtotal: subtotal,
      totalItems: totalItems,
      deliveryFee: deliveryFee,
      total: subtotal + deliveryFee,
    };
  }

  // RENDER ORDER SUMMARY
  function renderOrderSummary() {
    checkoutItems.innerHTML = "";

    const calculation = calculateOrder();

    cart.forEach(function (item) {
      const itemRow = document.createElement("div");
      itemRow.className = "checkout-item";

      const details = document.createElement("div");
      details.className = "checkout-item-details";

      const name = document.createElement("strong");
      name.textContent = item.name;

      const quantity = document.createElement("span");
      quantity.textContent = "Quantity: " + item.quantity;

      details.append(name, quantity);

      const price = document.createElement("span");
      price.className = "checkout-item-price";
      price.textContent = formatPrice(
        Number(item.price) * Number(item.quantity)
      );

      itemRow.append(details, price);
      checkoutItems.appendChild(itemRow);
    });

    document.getElementById("checkoutItemCount").textContent =
      calculation.totalItems;

    document.getElementById("checkoutSubtotal").textContent = formatPrice(
      calculation.subtotal
    );

    document.getElementById("checkoutDelivery").textContent =
      calculation.deliveryFee === 0
        ? "FREE"
        : formatPrice(calculation.deliveryFee);

    document.getElementById("checkoutTotal").textContent = formatPrice(
      calculation.total
    );

    const freeDeliveryNote = document.getElementById("freeDeliveryNote");

    if (calculation.deliveryFee === 0) {
      freeDeliveryNote.textContent =
        "✓ Congratulations! You unlocked free delivery.";
    } else {
      freeDeliveryNote.textContent =
        "🚚 Add " +
        formatPrice(FREE_DELIVERY_LIMIT - calculation.subtotal) +
        " more for free delivery.";
    }
  }

  // PREFILL USER DETAILS
  const fullName = [currentUser.firstName || "", currentUser.lastName || ""]
    .join(" ")
    .trim();

  document.getElementById("customerName").value = fullName;
  document.getElementById("customerEmail").value = currentUser.email || "";

  document.getElementById("customerPhone").value = currentUser.phone || "";

  // PAYMENT OPTION HIGHLIGHT
  document
    .querySelectorAll('input[name="paymentMethod"]')
    .forEach(function (radio) {
      radio.addEventListener("change", function () {
        document.querySelectorAll(".payment-option").forEach(function (option) {
          option.classList.remove("selected");
        });

        radio.closest(".payment-option").classList.add("selected");
      });
    });

  // SHOW MESSAGE
  function showMessage(message, type) {
    checkoutMessage.textContent = message;
    checkoutMessage.className = "checkout-message " + type;
  }

  // PLACE ORDER
  checkoutForm.addEventListener("submit", function (event) {
    event.preventDefault();

    cart = getCart();

    if (!cart.length) {
      showMessage("Your cart is empty. Please add products first.", "error");
      return;
    }

    if (!checkoutForm.checkValidity()) {
      checkoutForm.reportValidity();
      return;
    }

    const customerName = document.getElementById("customerName").value.trim();

    const customerEmail = document
      .getElementById("customerEmail")
      .value.trim()
      .toLowerCase();

    const customerPhone = document.getElementById("customerPhone").value.trim();

    const address = document.getElementById("address").value.trim();

    const street = document.getElementById("street").value.trim();

    const city = document.getElementById("city").value.trim();

    const state = document.getElementById("state").value;

    const pincode = document.getElementById("pincode").value.trim();

    const landmark = document.getElementById("landmark").value.trim();

    const deliveryNote = document.getElementById("deliveryNote").value.trim();

    const paymentMethod = document.querySelector(
      'input[name="paymentMethod"]:checked'
    ).value;

    // VALIDATE PHONE
    if (!/^[6-9][0-9]{9}$/.test(customerPhone)) {
      showMessage(
        "Please enter a valid 10-digit Indian mobile number.",
        "error"
      );
      return;
    }

    // VALIDATE PINCODE
    if (!/^[1-9][0-9]{5}$/.test(pincode)) {
      showMessage("Please enter a valid 6-digit PIN code.", "error");
      return;
    }

    // VALIDATE EMAIL
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
      showMessage("Please enter a valid email address.", "error");
      return;
    }

    const calculation = calculateOrder();

    const deliveryAddress = [
      address,
      street,
      city,
      state,
      "PIN: " + pincode,
      landmark ? "Landmark: " + landmark : "",
    ]
      .filter(Boolean)
      .join(", ");

    // CREATE ORDER
    const newOrder = {
      id: "FN" + Date.now(),

      userId: currentUser.id,
      userEmail: currentUser.email,

      customerName: customerName,
      customerPhone: customerPhone,

      date: new Date().toISOString(),

      status: "placed",

      items: cart.map(function (item) {
        return {
          name: item.name,
          price: Number(item.price),
          quantity: Number(item.quantity),
        };
      }),

      subtotal: calculation.subtotal,
      deliveryFee: calculation.deliveryFee,
      total: calculation.total,

      paymentMethod:
        paymentMethod === "cod" ? "Cash on Delivery" : "UPI (Demo)",

      address: deliveryAddress,
      deliveryNote: deliveryNote,
    };

    // SAVE ORDER
    const orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");

    orders.push(newOrder);

    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));

    // CLEAR CART
    localStorage.setItem(CART_KEY, JSON.stringify([]));

    // UPDATE CART COUNT
    if (typeof updateCartCount === "function") {
      updateCartCount();
    }

    placeOrderBtn.disabled = true;
    placeOrderBtn.textContent = "Order Placed ✓";

    showMessage(
      "Your order has been placed successfully! Order ID: " + newOrder.id,
      "success"
    );

    // REDIRECT TO MY ORDERS
    setTimeout(function () {
      window.location.href = "my-orders.html";
    }, 1200);
  });

  // INITIAL RENDER
  renderOrderSummary();
});
