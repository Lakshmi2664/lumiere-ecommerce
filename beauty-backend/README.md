# LUMIÈRE — Luxury Beauty E-Commerce
### A production-grade React + Express beauty store inspired by Wix premium templates

---

## 🌸 Project Overview

LUMIÈRE is a full-stack luxury beauty e-commerce application with:
- **React 18** frontend (Wix-style premium UI/UX)
- **Express.js** + **MongoDB** backend
- JWT authentication, cart context, protected routes
- Fully responsive, mobile-first design

---

## 📁 Folder Structure

```
lumiere/
├── beauty-ecom/          ← React Frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx / Navbar.css
│   │   │   ├── Footer.jsx / Footer.css
│   │   │   ├── ProductCard.jsx / ProductCard.css
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.js
│   │   │   └── CartContext.js
│   │   ├── pages/
│   │   │   ├── Home.jsx / Home.css
│   │   │   ├── Shop.jsx / Shop.css
│   │   │   ├── ProductDetail.jsx / ProductDetail.css
│   │   │   ├── Cart.jsx / Cart.css
│   │   │   ├── Login.jsx / Auth.css
│   │   │   ├── Register.jsx
│   │   │   └── Checkout.jsx / Checkout.css
│   │   ├── utils/
│   │   │   ├── api.js
│   │   │   └── mockData.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
│
└── beauty-backend/       ← Express Backend
    ├── models/
    │   ├── User.js
    │   ├── Product.js
    │   └── Order.js
    ├── routes/
    │   ├── users.js
    │   ├── products.js
    │   └── orders.js
    ├── middleware/
    │   └── auth.js
    ├── server.js
    ├── seed.js
    ├── .env
    └── package.json
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

---

### 1. Start the Backend

```bash
cd beauty-backend

# Install dependencies
npm install

# Configure environment
# Edit .env and set your MONGO_URI if using Atlas

# Seed the database with products & demo users
npm run seed

# Start development server
npm run dev
# Server runs on http://localhost:5000
```

**Demo credentials after seeding:**
| Role  | Email                | Password  |
|-------|----------------------|-----------|
| Admin | admin@lumiere.com    | admin123  |
| User  | demo@lumiere.com     | demo123   |

---

### 2. Start the Frontend

```bash
cd beauty-ecom

# Install dependencies
npm install

# Start React development server
npm start
# App runs on http://localhost:3000
```

---

## 🔌 API Endpoints

### Users
| Method | Endpoint              | Access  | Description        |
|--------|-----------------------|---------|--------------------|
| POST   | /api/users/register   | Public  | Register new user  |
| POST   | /api/users/login      | Public  | Login & get token  |
| GET    | /api/users/me         | Private | Get current user   |

### Products
| Method | Endpoint          | Access  | Description          |
|--------|-------------------|---------|----------------------|
| GET    | /api/products     | Public  | Get all products     |
| GET    | /api/products/:id | Public  | Get product by ID    |
| POST   | /api/products     | Admin   | Create product       |
| PUT    | /api/products/:id | Admin   | Update product       |
| DELETE | /api/products/:id | Admin   | Delete product       |

### Orders
| Method | Endpoint            | Access  | Description          |
|--------|---------------------|---------|----------------------|
| POST   | /api/orders         | Private | Place an order       |
| GET    | /api/orders/my      | Private | User's order history |
| GET    | /api/orders         | Admin   | All orders           |
| GET    | /api/orders/:id     | Private | Order details        |
| PUT    | /api/orders/:id/status | Admin | Update order status |

---

## 🎨 Design System

| Token          | Value                         |
|----------------|-------------------------------|
| Primary rose   | `#c9786a`                     |
| Charcoal       | `#1a0a0f`                     |
| Cream bg       | `#faf6f1`                     |
| Gold accent    | `#c9a96e`                     |
| Display font   | Cormorant Garamond            |
| Body font      | Jost                          |

---

## ✨ Features

- **Landing Page** — Full-screen hero, marquee ticker, about section, featured products, services cards, testimonials, CTA strip
- **Shop Page** — Category filters, search, sort, responsive grid, loading skeletons
- **Product Detail** — Large image, tabs (description / ingredients / how to use), related products, qty picker
- **Cart** — Persistent cart (localStorage), qty update, remove, order summary with free-shipping calculator
- **Auth** — JWT login/register with password strength meter, form validation, show/hide password
- **Checkout** — 3-step wizard (Shipping → Payment → Review), order success page
- **Protected Routes** — Checkout requires authentication
- **Toast Notifications** — Cart actions, login/logout, errors
- **Fallback Data** — Works without backend using mock product data

---

## 🌐 MongoDB Atlas (Production)

Replace in `.env`:
```
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/lumiere?retryWrites=true&w=majority
```

---

*LUMIÈRE — Where science meets luxury* 🌸
