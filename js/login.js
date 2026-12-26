document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("loginForm");

  if (!loginForm) return;

  const loginMessage = document.getElementById("loginMessage");

  // SHOW / HIDE PASSWORD
  const passwordInput = document.getElementById("loginPassword");
  const togglePassword = document.getElementById("toggleLoginPassword");

  togglePassword.addEventListener("click", function () {
    if (passwordInput.type === "password") {
      passwordInput.type = "text";
      this.textContent = "Hide";
    } else {
      passwordInput.type = "password";
      this.textContent = "Show";
    }
  });

  // LOGIN FORM
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document
      .getElementById("loginEmail")
      .value.trim()
      .toLowerCase();

    const password = passwordInput.value;

    const rememberMe = document.getElementById("rememberMe").checked;

    function showMessage(text, type) {
      loginMessage.textContent = text;
      loginMessage.className = "login-message " + type;
    }

    // GET REGISTERED USERS
    const users = JSON.parse(localStorage.getItem("freshnestUsers")) || [];

    // FIND USER
    const user = users.find(function (item) {
      return item.email === email && item.password === password;
    });

    if (!user) {
      showMessage(
        "Invalid email or password. Please check your details.",
        "error"
      );
      return;
    }

    // SAVE LOGIN SESSION
    const loggedInUser = {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone,
    };

    localStorage.setItem("freshnestCurrentUser", JSON.stringify(loggedInUser));

    if (rememberMe) {
      localStorage.setItem("freshnestRememberMe", "true");
    } else {
      localStorage.removeItem("freshnestRememberMe");
    }

    showMessage(
      "Login successful! Welcome back, " + user.firstName + ".",
      "success"
    );

    setTimeout(function () {
      window.location.href = "index.html";
    }, 1000);
  });

  // FORGOT PASSWORD - DEMO MESSAGE
  document
    .getElementById("forgotPassword")
    .addEventListener("click", function (event) {
      event.preventDefault();

      showForgotMessage();
    });

  function showForgotMessage() {
    loginMessage.textContent =
      "Password recovery will be available once email verification is connected.";

    loginMessage.className = "login-message error";
  }
});
