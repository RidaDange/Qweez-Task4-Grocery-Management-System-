document.addEventListener("DOMContentLoaded", function () {
  const registerForm = document.getElementById("registerForm");

  if (!registerForm) return;

  const message = document.getElementById("registerMessage");

  // PASSWORD SHOW / HIDE
  document.querySelectorAll(".password-toggle").forEach((button) => {
    button.addEventListener("click", function () {
      const target = document.getElementById(this.dataset.target);

      if (target.type === "password") {
        target.type = "text";
        this.textContent = "Hide";
      } else {
        target.type = "password";
        this.textContent = "Show";
      }
    });
  });

  // REGISTRATION FORM
  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const firstName = document.getElementById("firstName").value.trim();

    const lastName = document.getElementById("lastName").value.trim();

    const email = document
      .getElementById("registerEmail")
      .value.trim()
      .toLowerCase();

    const phone = document.getElementById("registerPhone").value.trim();

    const password = document.getElementById("registerPassword").value;

    const confirmPassword = document.getElementById("confirmPassword").value;

    const agreeTerms = document.getElementById("agreeTerms").checked;

    function showMessage(text, type) {
      message.textContent = text;
      message.className = "register-message " + type;
    }

    if (password.length < 8) {
      showMessage("Password must contain at least 8 characters.", "error");
      return;
    }

    if (password !== confirmPassword) {
      showMessage("Passwords do not match. Please check again.", "error");
      return;
    }

    if (!/^[6-9][0-9]{9}$/.test(phone)) {
      showMessage("Please enter a valid 10-digit mobile number.", "error");
      return;
    }

    if (!agreeTerms) {
      showMessage("Please accept the Terms & Conditions.", "error");
      return;
    }

    // GET EXISTING DEMO USERS
    let users = JSON.parse(localStorage.getItem("freshnestUsers")) || [];

    const existingUser = users.find((user) => user.email === email);

    if (existingUser) {
      showMessage("An account with this email already exists.", "error");
      return;
    }

    // CREATE DEMO USER
    const newUser = {
      id: "FN" + Date.now(),
      firstName: firstName,
      lastName: lastName,
      email: email,
      phone: phone,
      password: password,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);

    localStorage.setItem("freshnestUsers", JSON.stringify(users));

    // SAVE DEMO SESSION
    localStorage.setItem("freshnestCurrentUser", JSON.stringify(newUser));

    showMessage(
      "Account created successfully! Welcome to FreshNest.",
      "success"
    );

    registerForm.reset();

    // Redirect will be connected to the login/account flow next.
    setTimeout(function () {
      window.location.href = "index.html";
    }, 1200);
  });
});
