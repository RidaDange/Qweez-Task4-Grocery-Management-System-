document.addEventListener("DOMContentLoaded", function () {
  const ordersList = document.getElementById("ordersList");
  const emptyOrders = document.getElementById("emptyOrders");

  const totalOrders = document.getElementById("totalOrders");
  const deliveredOrders = document.getElementById("deliveredOrders");
  const activeOrders = document.getElementById("activeOrders");

  const orderSearch = document.getElementById("orderSearch");
  const orderFilter = document.getElementById("orderFilter");

  const currentUser = JSON.parse(
    localStorage.getItem("freshnestCurrentUser") || "null"
  );

  // Login required
  if (!currentUser) {
    window.location.href = "login.html";
    return;
  }

  // Read orders saved by checkout
  const allOrders = JSON.parse(localStorage.getItem("freshnestOrders") || "[]");

  // Show only orders belonging to the logged-in user
  const userOrders = allOrders.filter(function (order) {
    return (
      order.userId === currentUser.id ||
      (order.userEmail &&
        order.userEmail.toLowerCase() === currentUser.email.toLowerCase())
    );
  });

  function formatDate(dateValue) {
    if (!dateValue) return "Date not available";

    const date = new Date(dateValue);

    if (isNaN(date.getTime())) return "Date not available";

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  function money(value) {
    return "₹" + Number(value || 0).toLocaleString("en-IN");
  }

  function getStatus(order) {
    return String(order.status || "placed").toLowerCase();
  }

  function getProducts(order) {
    return order.items || order.products || [];
  }

  function getProductName(item) {
    return item.name || item.product || item.title || "Grocery Item";
  }

  function getProductQuantity(item) {
    return Number(item.quantity || item.qty || 1);
  }

  function getProductPrice(item) {
    return Number(item.price || 0);
  }

  function getOrderTotal(order) {
    if (order.total !== undefined) return Number(order.total);
    if (order.totalAmount !== undefined) return Number(order.totalAmount);

    return getProducts(order).reduce(function (sum, item) {
      return sum + getProductPrice(item) * getProductQuantity(item);
    }, 0);
  }

  function renderSummary() {
    totalOrders.textContent = userOrders.length;

    deliveredOrders.textContent = userOrders.filter(function (order) {
      return getStatus(order) === "delivered";
    }).length;

    activeOrders.textContent = userOrders.filter(function (order) {
      return ["placed", "processing", "shipped"].includes(getStatus(order));
    }).length;
  }

  function renderOrders() {
    const searchValue = orderSearch.value.trim().toLowerCase();
    const selectedStatus = orderFilter.value;

    const filteredOrders = userOrders.filter(function (order) {
      const orderId = String(order.id || order.orderId || "").toLowerCase();
      const status = getStatus(order);

      const matchesSearch = orderId.includes(searchValue);

      const matchesStatus =
        selectedStatus === "all" || status === selectedStatus;

      return matchesSearch && matchesStatus;
    });

    ordersList.innerHTML = "";

    if (filteredOrders.length === 0) {
      emptyOrders.hidden = false;

      const heading = emptyOrders.querySelector("h2");
      const paragraph = emptyOrders.querySelector("p");

      if (userOrders.length === 0) {
        heading.textContent = "No orders yet!";
        paragraph.textContent =
          "You haven't placed any orders yet. Explore our fresh collection and start shopping.";
      } else {
        heading.textContent = "No matching orders!";
        paragraph.textContent =
          "Try changing your search or selecting another order status.";
      }

      return;
    }

    emptyOrders.hidden = true;

    filteredOrders.sort(function (a, b) {
      return (
        new Date(b.date || b.createdAt || 0) -
        new Date(a.date || a.createdAt || 0)
      );
    });

    filteredOrders.forEach(function (order) {
      const orderId = order.id || order.orderId || "FN-ORDER";
      const status = getStatus(order);

      const products = getProducts(order);
      const total = getOrderTotal(order);

      const address =
        order.address ||
        order.deliveryAddress ||
        "Delivery address not available";

      const orderCard = document.createElement("article");
      orderCard.className = "order-card";

      const top = document.createElement("div");
      top.className = "order-top";

      const info = document.createElement("div");

      const id = document.createElement("div");
      id.className = "order-id";
      id.textContent = "Order #" + orderId;

      const date = document.createElement("div");
      date.className = "order-date";
      date.textContent =
        "Placed on " + formatDate(order.date || order.createdAt);

      info.append(id, date);

      const statusBadge = document.createElement("span");
      statusBadge.className = "order-status status-" + status;
      statusBadge.textContent = status;

      top.append(info, statusBadge);

      const body = document.createElement("div");
      body.className = "order-body";

      const productSection = document.createElement("div");
      productSection.className = "order-products";

      const productHeading = document.createElement("h4");
      productHeading.textContent = "ORDER ITEMS";

      productSection.appendChild(productHeading);

      products.forEach(function (item) {
        const line = document.createElement("div");
        line.className = "order-product-line";

        const name = document.createElement("span");
        name.textContent =
          getProductName(item) + " × " + getProductQuantity(item);

        const price = document.createElement("span");
        price.textContent = money(
          getProductPrice(item) * getProductQuantity(item)
        );

        line.append(name, price);
        productSection.appendChild(line);
      });

      const deliverySection = document.createElement("div");
      deliverySection.className = "order-delivery";

      const deliveryHeading = document.createElement("h4");
      deliveryHeading.textContent = "DELIVERY ADDRESS";

      const deliveryText = document.createElement("p");
      deliveryText.textContent = address;

      deliverySection.append(deliveryHeading, deliveryText);

      body.append(productSection, deliverySection);

      const bottom = document.createElement("div");
      bottom.className = "order-bottom";

      const totalSection = document.createElement("div");

      const totalLabel = document.createElement("span");
      totalLabel.className = "order-total-label";
      totalLabel.textContent = "TOTAL AMOUNT";

      const totalValue = document.createElement("strong");
      totalValue.className = "order-total";
      totalValue.textContent = money(total);

      totalSection.append(totalLabel, totalValue);

      const actions = document.createElement("div");
      actions.className = "order-actions";

      const detailsButton = document.createElement("button");
      detailsButton.type = "button";
      detailsButton.className = "order-btn";
      detailsButton.textContent = "View Details";

      detailsButton.addEventListener("click", function () {
        alert(
          "Order: " +
            orderId +
            "\nStatus: " +
            status +
            "\nTotal: " +
            money(total) +
            "\nItems: " +
            products.length
        );
      });

      const reorderButton = document.createElement("button");
      reorderButton.type = "button";
      reorderButton.className = "order-btn primary";
      reorderButton.textContent = "Shop Again";

      reorderButton.addEventListener("click", function () {
        window.location.href = "products.html";
      });

      actions.append(detailsButton, reorderButton);

      bottom.append(totalSection, actions);

      orderCard.append(top, body, bottom);

      ordersList.appendChild(orderCard);
    });
  }

  orderSearch.addEventListener("input", renderOrders);
  orderFilter.addEventListener("change", renderOrders);

  renderSummary();
  renderOrders();
});
