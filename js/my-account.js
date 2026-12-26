document.addEventListener("DOMContentLoaded", function () {
  const currentUser = JSON.parse(localStorage.getItem("freshnestCurrentUser"));

  // User must be logged in
  if (!currentUser) {
    window.location.href = "login.html";
    return;
  }

  const form = document.getElementById("accountForm");
  const message = document.getElementById("accountMessage");

  const fields = {
    firstName: document.getElementById("firstName"),
    lastName: document.getElementById("lastName"),
    email: document.getElementById("accountEmail"),
    phone: document.getElementById("accountPhone"),
    addressLine: document.getElementById("addressLine"),
    area: document.getElementById("area"),
    city: document.getElementById("city"),
    state: document.getElementById("state"),
    pincode: document.getElementById("pincode"),
  };

  // LOAD USER DETAILS
  function loadUserDetails(user) {
    fields.firstName.value = user.firstName || "";
    fields.lastName.value = user.lastName || "";
    fields.email.value = user.email || "";
    fields.phone.value = user.phone || "";

    const address = user.address || {};

    fields.addressLine.value = address.addressLine || "";
    fields.area.value = address.area || "";
    fields.city.value = address.city || "";
    fields.state.value = address.state || "";
    fields.pincode.value = address.pincode || "";

    const fullName = `${user.firstName || ""} ${user.lastName || ""}`.trim();

    document.getElementById("sidebarName").textContent =
      fullName || "FreshNest Customer";

    document.getElementById("sidebarEmail").textContent = user.email || "";

    document.getElementById("accountAvatar").textContent = (
      user.firstName || "F"
    )
      .charAt(0)
      .toUpperCase();

    document.getElementById("customerId").textContent =
      user.id || "Not available";

    document.getElementById("memberSince").textContent = user.createdAt
      ? new Date(user.createdAt).toLocaleDateString("en-IN", {
          month: "short",
          year: "numeric",
        })
      : "Recently joined";
  }

  loadUserDetails(currentUser);

  // SAVE PROFILE DETAILS
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const firstName = fields.firstName.value.trim();
    const lastName = fields.lastName.value.trim();
    const phone = fields.phone.value.trim();

    if (!firstName || !lastName) {
      showMessage("Please enter your first and last name.", "error");
      return;
    }

    if (!/^[6-9][0-9]{9}$/.test(phone)) {
      showMessage("Please enter a valid 10-digit mobile number.", "error");
      return;
    }

    const pincode = fields.pincode.value.trim();

    if (pincode && !/^[0-9]{6}$/.test(pincode)) {
      showMessage("Please enter a valid 6-digit PIN code.", "error");
      return;
    }

    const updatedUser = {
      ...currentUser,
      firstName: firstName,
      lastName: lastName,
      phone: phone,

      address: {
        addressLine: fields.addressLine.value.trim(),
        area: fields.area.value.trim(),
        city: fields.city.value.trim(),
        state: fields.state.value.trim(),
        pincode: pincode,
      },
    };

    // UPDATE CURRENT SESSION
    localStorage.setItem("freshnestCurrentUser", JSON.stringify(updatedUser));

    // UPDATE REGISTERED USER RECORD
    const users = JSON.parse(localStorage.getItem("freshnestUsers")) || [];

    const userIndex = users.findIndex(function (user) {
      return user.id === currentUser.id || user.email === currentUser.email;
    });

    if (userIndex !== -1) {
      users[userIndex] = {
        ...users[userIndex],
        ...updatedUser,
      };

      localStorage.setItem("freshnestUsers", JSON.stringify(users));
    }

    loadUserDetails(updatedUser);

    showMessage(
      "Your account details have been updated successfully!",
      "success"
    );
  });

  // RESET TO LAST SAVED DETAILS
  form.addEventListener("reset", function () {
    setTimeout(function () {
      const latestUser = JSON.parse(
        localStorage.getItem("freshnestCurrentUser")
      );

      if (latestUser) {
        loadUserDetails(latestUser);
      }

      message.textContent = "";
      message.className = "account-form-message";
    }, 0);
  });

  // LOGOUT
  function logoutUser() {
    localStorage.removeItem("freshnestCurrentUser");
    localStorage.removeItem("freshnestRememberMe");
    window.location.href = "index.html";
  }

  document
    .getElementById("sidebarLogout")
    .addEventListener("click", logoutUser);

  document
    .getElementById("accountLogout")
    .addEventListener("click", logoutUser);

  function showMessage(text, type) {
    message.textContent = text;
    message.className = "account-form-message " + type;
  }
});
