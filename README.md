# 🌿 FreshNest – Grocery E-Commerce Website

**Fresh choices. Happier living.**

FreshNest is a responsive, multi-page grocery e-commerce website designed to provide customers with a smooth and convenient online grocery-shopping experience. It features a clean interface, organised product categories, interactive shopping cart, customer authentication, account management and checkout functionality.

---

## 📌 Project Overview

FreshNest is a frontend grocery-shopping website developed using HTML5, CSS3 and JavaScript. The website allows users to explore grocery products, search and filter items, manage their shopping cart, create an account, log in and proceed through a checkout flow.

The project focuses on creating a user-friendly shopping experience with a consistent visual identity and responsive page layouts.

## ✨ Key Features

- **Responsive Design:** User-friendly layouts for desktop, tablet and mobile devices.
- **Modern UI:** Clean interface with forest-green, sage-green and neutral colour palette.
- **Product Browsing:** Explore grocery products with images, prices and details.
- **Product Quantity Selection:** Increase or decrease product quantities and view calculated amounts.
- **Shopping Cart:** Add products, update quantities, remove items and clear the cart.
- **Order Summary:** Automatic subtotal, delivery fee and total calculation.
- **User Registration:** Create an account with form validation.
- **User Login:** Login using registered user credentials.
- **Profile Dropdown:** Access Login, Sign Up, My Account, My Orders and Logout options.
- **My Account:** View and manage customer information through the account interface.
- **My Orders:** View your order history.
- **Checkout:** Enter delivery details and select a payment method.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive layouts |
| JavaScript | Interactive functionality |
| Local Storage | Browser-side data persistence |
| Google Fonts | Website typography |
| Font Awesome / SVG | Interface icons |
| Visual Studio Code | Development environment |
| Git & GitHub | Version control and project hosting |

## 📁 Project Structure

```text
FreshNest-Grocery-Website/
│
├── index.html
├── about.html
├── products.html
├── categories.html
├── contact.html
├── cart.html
├── register.html
├── login.html
├── my-account.html
├── my-orders.html
├── checkout.html
│
├── css/
│   ├── style.css
│   ├── about.css
│   ├── products.css
│   ├── categories.css
│   ├── contact.css
│   ├── cart.css
│   ├── checkout.css
│   ├── login.css
│   ├── register.css
│   ├── my-account.css
│   └── my-orders.css
│
├── js/
│   ├── script.js
│   ├── products.js
│   ├── cart.js
│   ├── login.js
│   ├── register.js
│   ├── my-account.js
│   ├── my-orders.js
│   └── checkout.js
│
└── README.md
```

## 🚀 How to Run the Project

1. Clone the repository:

```bash
git clone https://github.com/RidaDange/Qweez-Task4-Grocery-Management-System-.git
```

2. Open the project folder:

```bash
cd Qweez-Task4-Grocery-Management-System-
```

3. Open the folder in Visual Studio Code.

4. Install the **Live Server** extension if it is not already installed.

5. Right-click on `index.html` and select **Open with Live Server**.

6. The FreshNest website will open in your browser.

## 💾 Data Storage

FreshNest uses the browser's `localStorage` to demonstrate client-side data persistence.

## ⚠️ Project Limitations

- This is a frontend demonstration project.
- Authentication is implemented using browser-side JavaScript and localStorage, not a secure backend.
- User and order data are stored locally in the browser.
- No live payment gateway is connected.
- Product inventory and pricing are sample frontend data.
- The checkout process does not connect to a real delivery or order-management service.

## 🔮 Future Enhancements

- Backend integration using Java Spring Boot or Node.js.
- Database integration using MySQL or PostgreSQL.
- Secure user authentication and password encryption.
- Payment gateway integration.
- Real-time order tracking.
- Admin dashboard for product and order management.
