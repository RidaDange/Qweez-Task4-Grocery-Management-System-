const CART_KEY = "freshnestCart";

// GET CART DATA
function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

// SAVE CART DATA
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

// UPDATE NAVBAR CART COUNT
function updateCartCount() {
  const cart = getCart();

  const total = cart.reduce((sum, item) => sum + item.quantity, 0);

  document.querySelectorAll("#cartCount").forEach((element) => {
    element.textContent = total;
  });
}

// TOAST MESSAGE
function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(window.toastTimer);

  window.toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

updateCartCount();
document.addEventListener("DOMContentLoaded", function () {
  // MOBILE NAVBAR
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      mainNav.classList.toggle("open");

      const isOpen = mainNav.classList.contains("open");

      menuToggle.textContent = isOpen ? "✕" : "☰";
      menuToggle.setAttribute("aria-expanded", isOpen);
    });
  }

  // PROFILE DROPDOWN
  const profileDropdown = document.getElementById("profileDropdown");
  const profileToggle = document.getElementById("profileToggle");
  const profileMenu = document.getElementById("profileMenu");

  if (profileDropdown && profileToggle && profileMenu) {
    profileToggle.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();

      const isOpen = profileMenu.style.display === "block";

      profileMenu.style.display = isOpen ? "none" : "block";

      profileToggle.setAttribute("aria-expanded", String(!isOpen));
    });

    document.addEventListener("click", function (event) {
      if (!profileDropdown.contains(event.target)) {
        profileMenu.style.display = "none";
        profileToggle.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        profileMenu.style.display = "none";
        profileToggle.setAttribute("aria-expanded", "false");
        profileToggle.focus();
      }
    });
  }

  // // ADD TO CART
  // const addButtons = document.querySelectorAll(".add-btn");

  // addButtons.forEach((button) => {
  //   button.addEventListener("click", function () {
  //     const name = this.dataset.product;
  //     const price = Number(this.dataset.price);

  //     let cart = getCart();

  //     const existingProduct = cart.find((item) => item.name === name);

  //     if (existingProduct) {
  //       existingProduct.quantity++;
  //     } else {
  //       cart.push({
  //         name: name,
  //         price: price,
  //         quantity: 1,
  //       });
  //     }

  //     saveCart(cart);

  //     updateCartCount();

  //     showToast(name + " added to your basket!");
  //   });
  // });

  // SEARCH PRODUCTS
  const searchForm = document.getElementById("searchForm");

  if (searchForm) {
    searchForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const query = document.getElementById("siteSearch").value.trim();

      if (query === "") {
        return;
      }

      window.location.href =
        "products.html?search=" + encodeURIComponent(query);
    });
  }

  // SCROLL TO TOP
  const scrollTop = document.getElementById("scrollTop");

  if (scrollTop) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 450) {
        scrollTop.classList.add("show");
      } else {
        scrollTop.classList.remove("show");
      }
    });

    scrollTop.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  // NEWSLETTER SUBSCRIPTION
  const newsletterForm = document.getElementById("newsletterForm");

  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const email = document.getElementById("newsletterEmail");

      if (!email.checkValidity()) {
        email.reportValidity();
        return;
      }

      document.getElementById("newsletterMessage").textContent =
        "Thank you for joining the FreshNest newsletter!";

      newsletterForm.reset();
    });
  }
});

/* =====================================
   PROFILE DROPDOWN - LOGIN STATE
===================================== */

document.addEventListener("DOMContentLoaded", function () {
  const profileDropdown = document.getElementById("profileDropdown");
  const profileToggle = document.getElementById("profileToggle");
  const profileMenu = document.getElementById("profileMenu");

  if (!profileDropdown || !profileToggle || !profileMenu) return;

  // CHECK LOGGED-IN USER
  function getCurrentUser() {
    try {
      return JSON.parse(localStorage.getItem("freshnestCurrentUser"));
    } catch (error) {
      return null;
    }
  }

  // UPDATE PROFILE DROPDOWN
  function updateProfileDropdown() {
    const user = getCurrentUser();

    if (user) {
      const fullName = `${user.firstName || ""} ${user.lastName || ""}`.trim();

      profileMenu.innerHTML = `

              <div class="profile-menu-heading">

                  <span class="profile-menu-label">YOUR ACCOUNT</span>

                  <h3>Hello, ${escapeProfileText(
                    user.firstName || "FreshNest User"
                  )}!</h3>

                  <p>${escapeProfileText(user.email || "")}</p>

              </div>

              <div class="profile-menu-links">

                  <a href="my-account.html" class="profile-menu-link">

                      <span class="profile-link-icon">
                          <svg viewBox="0 0 24 24">
                              <circle cx="12" cy="8" r="3.5"></circle>
                              <path d="M5 20c.5-4 3-6 7-6s6.5 2 7 6"></path>
                          </svg>
                      </span>

                      <span>My Account</span>

                      <span class="profile-arrow">›</span>

                  </a>


                  <a href="my-orders.html" class="profile-menu-link">

                      <span class="profile-link-icon">
                          <svg viewBox="0 0 24 24">
                              <path d="M3 7h18l-2 13H5L3 7z"></path>
                              <path d="M8 7a4 4 0 0 1 8 0"></path>
                          </svg>
                      </span>

                      <span>My Orders</span>

                      <span class="profile-arrow">›</span>

                  </a>


                  <button type="button" class="profile-menu-link profile-logout-btn" id="profileLogout">

                      <span class="profile-link-icon">
                          <svg viewBox="0 0 24 24">
                              <path d="M10 17l5-5-5-5"></path>
                              <path d="M15 12H3"></path>
                              <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6"></path>
                          </svg>
                      </span>

                      <span>Logout</span>

                      <span class="profile-arrow">›</span>

                  </button>

              </div>

              <div class="profile-menu-footer">
                  Fresh choices, happier living.
              </div>

          `;

      // LOGOUT
      const logoutButton = document.getElementById("profileLogout");

      logoutButton.addEventListener("click", function () {
        localStorage.removeItem("freshnestCurrentUser");
        localStorage.removeItem("freshnestRememberMe");

        profileDropdown.classList.remove("open");
        profileToggle.setAttribute("aria-expanded", "false");

        updateProfileDropdown();

        window.location.href = "index.html";
      });
    } else {
      profileMenu.innerHTML = `

              <div class="profile-menu-heading">

                  <span class="profile-menu-label">YOUR ACCOUNT</span>

                  <h3>Welcome to FreshNest!</h3>

                  <p>Login or create an account to continue.</p>

              </div>

              <div class="profile-menu-links">

                  <a href="login.html" class="profile-menu-link">

                      <span class="profile-link-icon">↪</span>

                      <span>Login</span>

                      <span class="profile-arrow">›</span>

                  </a>

                  <a href="register.html" class="profile-menu-link">

                      <span class="profile-link-icon">＋</span>

                      <span>Sign Up</span>

                      <span class="profile-arrow">›</span>

                  </a>

              </div>

              <div class="profile-menu-footer">
                  Fresh choices, happier living.
              </div>

          `;
    }
  }

  // SAFELY DISPLAY USER TEXT
  function escapeProfileText(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[character];
    });
  }

  // OPEN / CLOSE DROPDOWN
  profileToggle.addEventListener("click", function (event) {
    event.stopPropagation();

    const isOpen = profileDropdown.classList.toggle("open");

    profileToggle.setAttribute("aria-expanded", isOpen);
  });

  // CLOSE WHEN CLICKING OUTSIDE
  document.addEventListener("click", function (event) {
    if (!profileDropdown.contains(event.target)) {
      profileDropdown.classList.remove("open");

      profileToggle.setAttribute("aria-expanded", "false");
    }
  });

  // INITIAL UPDATE
  updateProfileDropdown();
});
