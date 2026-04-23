# 🌸 LUMIÈRE — Luxury Beauty E-Commerce

> A production-grade, full-stack beauty & skincare e-commerce platform built with React, Express.js, and MongoDB — inspired by Wix premium beauty templates.

![LUMIÈRE Banner](https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=1200&q=80)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Live Demo](#live-demo)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Folder Structure](#folder-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Reference](#api-reference)
- [Pages & Components](#pages--components)
- [Design System](#design-system)
- [Database Models](#database-models)
- [Demo Credentials](#demo-credentials)
- [Scripts](#scripts)
- [Deployment](#deployment)
- [Contributing](#contributing)

---

## Overview

**LUMIÈRE** is a luxury beauty e-commerce web application that delivers a premium Wix-style shopping experience. It features a full-screen animated hero, elegant product listings, a persistent shopping cart, secure JWT authentication, and a multi-step checkout flow — all wrapped in a refined editorial aesthetic using Cormorant Garamond and Jost typography.

The project is split into two parts:
- **`beauty-ecom/`** — React 18 frontend with Context API, React Router, and Axios
- **`beauty-backend/`** — Express.js REST API with MongoDB via Mongoose

---

## Live Demo

```
Frontend: http://localhost:3000
Backend:  http://localhost:5000
```

Demo accounts (after seeding):

| Role  | Email               | Password |
|-------|---------------------|----------|
| Admin | admin@lumiere.com   | admin123 |
| User  | demo@lumiere.com    | demo123  |

---

## Tech Stack

### Frontend
| Technology        | Version  | Purpose                          |
|-------------------|----------|----------------------------------|
| React             | 18.2     | UI library                       |
| React Router DOM  | 6.x      | Client-side routing              |
| Axios             | 1.6      | HTTP requests to backend         |
| Context API       | built-in | Auth & Cart global state         |
| react-hot-toast   | 2.4      | Toast notifications              |
| CSS Modules       | —        | Component-scoped styling         |
| Google Fonts      | —        | Cormorant Garamond + Jost        |

### Backend
| Technology  | Version | Purpose                        |
|-------------|---------|--------------------------------|
| Express.js  | 4.18    | REST API framework             |
| MongoDB     | —       | NoSQL database                 |
| Mongoose    | 8.x     | MongoDB ODM                    |
| bcryptjs    | 2.4     | Password hashing               |
| jsonwebtoken| 9.x     | JWT authentication             |
| dotenv      | 16.x    | Environment variable management|
| cors        | 2.8     | Cross-origin resource sharing  |
| nodemon     | 3.x     | Dev auto-restart               |

---

## Features

### 🛍️ Shopping
- Browse products in a responsive 4-column grid
- Filter by category (Serums, Oils, Moisturizers, Masks, etc.)
- Live search with instant filtering
- Sort by price (low/high) or top-rated
- Product detail page with image zoom, star rating, quantity picker
- Tabbed content: Description / Ingredients / How to Use
- Related products section

### 🛒 Cart
- Persistent cart stored in `localStorage`
- Add, remove, update quantities
- Real-time total calculation
- Free shipping threshold indicator ($75+)
- Cart count badge in navbar

### 🔐 Authentication
- User registration with password strength meter
- Login with JWT token stored in `localStorage`
- Protected routes (Checkout requires login)
- Auto-redirect after login
- Persistent session across page refreshes

### 💳 Checkout
- 3-step wizard: **Shipping → Payment → Review**
- Address form with country selector
- Credit card entry (placeholder / demo)
- Order summary sidebar throughout
- Order success confirmation page

### 🎨 UI/UX
- Full-screen hero section with subtle zoom animation
- Scrolling marquee brand ticker
- Intersection Observer scroll-reveal animations
- Loading skeletons for product grids
- Sticky navbar with blur backdrop on scroll
- Hover zoom effects on product images
- Gradient CTA buttons with hover transitions
- Fully responsive — mobile-first design

---

## Folder Structure

```
lumiere-ecommerce/
│
├── beauty-ecom/                    ← React Frontend
│   ├── public/
│   │   └── index.html              # HTML shell with Google Fonts
│   ├── src/
│   │   ├── components/             # Reusable UI components
│   │   │   ├── Navbar.jsx          # Sticky navbar, cart badge, mobile menu
│   │   │   ├── Navbar.css
│   │   │   ├── Footer.jsx          # Links, newsletter, social icons
│   │   │   ├── Footer.css
│   │   │   ├── ProductCard.jsx     # Card with hover overlay, badge, rating
│   │   │   ├── ProductCard.css
│   │   │   └── ProtectedRoute.jsx  # Redirects unauthenticated users
│   │   │
│   │   ├── context/                # Global state via Context API
│   │   │   ├── AuthContext.js      # Login, register, logout, JWT
│   │   │   └── CartContext.js      # Add/remove/update cart items
│   │   │
│   │   ├── pages/                  # Route-level page components
│   │   │   ├── Home.jsx            # Landing page (hero, about, products, etc.)
│   │   │   ├── Home.css
│   │   │   ├── Shop.jsx            # Product listing with filters
│   │   │   ├── Shop.css
│   │   │   ├── ProductDetail.jsx   # Single product page
│   │   │   ├── ProductDetail.css
│   │   │   ├── Cart.jsx            # Shopping cart
│   │   │   ├── Cart.css
│   │   │   ├── Login.jsx           # Sign in page
│   │   │   ├── Register.jsx        # Create account page
│   │   │   ├── Auth.css            # Shared auth page styles
│   │   │   ├── Checkout.jsx        # 3-step checkout wizard
│   │   │   └── Checkout.css
│   │   │
│   │   ├── utils/
│   │   │   ├── api.js              # Axios instance + API helper functions
│   │   │   └── mockData.js         # Fallback products & testimonials (no DB needed)
│   │   │
│   │   ├── App.js                  # Router, layout, Toaster setup
│   │   ├── index.js                # React DOM root
│   │   └── index.css               # Global CSS variables, resets, utilities
│   │
│   └── package.json
│
└── beauty-backend/                 ← Express.js Backend
    ├── models/
    │   ├── User.js                 # User schema (name, email, hashed password, role)
    │   ├── Product.js              # Product schema (name, price, image, category…)
    │   └── Order.js                # Order schema (user, items, address, status)
    │
    ├── routes/
    │   ├── users.js                # POST /register, POST /login, GET /me
    │   ├── products.js             # CRUD for products (admin-protected writes)
    │   └── orders.js               # Create & fetch orders
    │
    ├── middleware/
    │   └── auth.js                 # JWT protect + admin guard middleware
    │
    ├── server.js                   # Express app entry point
    ├── seed.js                     # Seeds DB with 8 products + 2 users
    ├── .env                        # Environment variables
    └── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher
- **MongoDB** — either:
  - Local: [Install MongoDB Community](https://www.mongodb.com/try/download/community)
  - Cloud: [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free tier available)

---

### Step 1 — Clone / Extract

```bash
# If you downloaded the ZIP:
unzip lumiere-ecommerce.zip
cd lumiere-ecommerce
```

---

### Step 2 — Set Up the Backend

```bash
cd beauty-backend

# Install dependencies
npm install

# Configure environment
# Edit .env — update MONGO_URI if using Atlas (see below)

# Seed the database
npm run seed
# Output:
# ✅ Connected to MongoDB
# ✅ Seeded 8 products
# ✅ Seeded 2 users

# Start development server
npm run dev
# 🌸 LUMIÈRE server running on port 5000
```

---

### Step 3 — Set Up the Frontend

```bash
# Open a new terminal tab
cd beauty-ecom

# Install dependencies
npm install

# Start React development server
npm start
# App opens at http://localhost:3000
```

> **Note:** The frontend falls back to built-in mock data if the backend is unreachable, so you can run the frontend standalone for UI previewing.

---

## Environment Variables

Create or edit `beauty-backend/.env`:

```env
# Server
PORT=5000

# Database
MONGO_URI=mongodb://localhost:27017/lumiere
# For Atlas: mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/lumiere

# Auth
JWT_SECRET=lumiere_luxury_jwt_secret_change_in_production

# Environment
NODE_ENV=development
```

---

## API Reference

### Base URL
```
http://localhost:5000/api
```

### Authentication
Protected endpoints require a `Bearer` token in the `Authorization` header:
```
Authorization: Bearer <jwt_token>
```

---

### 👤 Users

| Method | Endpoint          | Auth    | Description              |
|--------|-------------------|---------|--------------------------|
| POST   | `/users/register` | Public  | Register a new user      |
| POST   | `/users/login`    | Public  | Login and receive JWT    |
| GET    | `/users/me`       | Private | Get current user profile |

**Register — Request Body:**
```json
{
  "name": "Sophie Martin",
  "email": "sophie@example.com",
  "password": "mypassword123"
}
```

**Login — Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "_id": "64abc...",
    "name": "Sophie Martin",
    "email": "sophie@example.com",
    "role": "user"
  }
}
```

---

### 🧴 Products

| Method | Endpoint          | Auth        | Description              |
|--------|-------------------|-------------|--------------------------|
| GET    | `/products`       | Public      | List all products        |
| GET    | `/products/:id`   | Public      | Get single product       |
| POST   | `/products`       | Admin only  | Create a product         |
| PUT    | `/products/:id`   | Admin only  | Update a product         |
| DELETE | `/products/:id`   | Admin only  | Delete a product         |

**Query Parameters (GET /products):**

| Param      | Example         | Description               |
|------------|-----------------|---------------------------|
| `category` | `Serums`        | Filter by category        |
| `search`   | `rose`          | Search by name            |
| `sort`     | `price-asc`     | `price-asc`, `price-desc`, `rating` |

**Create Product — Request Body:**
```json
{
  "name": "Velvet Rose Serum",
  "category": "Serums",
  "price": 89,
  "originalPrice": 120,
  "description": "A luxurious anti-aging serum...",
  "image": "https://...",
  "rating": 4.8,
  "reviews": 124,
  "badge": "Best Seller"
}
```

---

### 📦 Orders

| Method | Endpoint              | Auth        | Description              |
|--------|-----------------------|-------------|--------------------------|
| POST   | `/orders`             | Private     | Place a new order        |
| GET    | `/orders/my`          | Private     | Get user's order history |
| GET    | `/orders`             | Admin only  | Get all orders           |
| GET    | `/orders/:id`         | Private     | Get order by ID          |
| PUT    | `/orders/:id/status`  | Admin only  | Update order status      |

**Place Order — Request Body:**
```json
{
  "items": [
    { "product": "64abc...", "quantity": 2, "price": 89 }
  ],
  "shippingAddress": {
    "address": "123 Rose Street",
    "city": "Mumbai",
    "state": "Maharashtra",
    "zip": "400001",
    "country": "India"
  },
  "totalPrice": 186.95
}
```

**Order Status Values:** `pending` · `confirmed` · `shipped` · `delivered` · `cancelled`

---

## Pages & Components

### Pages

| Page           | Route              | Description                                         |
|----------------|--------------------|-----------------------------------------------------|
| Landing        | `/`                | Hero, marquee, about, featured products, services, testimonials, CTA |
| Shop           | `/shop`            | Product grid with search, category filter, sort     |
| Product Detail | `/product/:id`     | Full product info, tabs, qty picker, related items  |
| Cart           | `/cart`            | Item list, qty controls, order summary, checkout CTA |
| Login          | `/login`           | JWT sign-in form                                    |
| Register       | `/register`        | Account creation with password strength             |
| Checkout       | `/checkout`        | 3-step wizard — Shipping → Payment → Review         |

### Key Components

| Component       | Description                                                   |
|-----------------|---------------------------------------------------------------|
| `Navbar`        | Sticky with blur on scroll, cart badge, mobile hamburger menu |
| `Footer`        | Brand tagline, link columns, newsletter input, social icons   |
| `ProductCard`   | Image with hover overlay (Add to Cart / View Details), badge, rating |
| `ProtectedRoute`| Wraps `/checkout`, redirects to `/login` if not authenticated |

### Context Providers

| Context       | State / Methods                                               |
|---------------|---------------------------------------------------------------|
| `AuthContext` | `user`, `token`, `isAuth`, `login()`, `register()`, `logout()` |
| `CartContext` | `cartItems`, `cartCount`, `cartTotal`, `addToCart()`, `removeFromCart()`, `updateQty()`, `clearCart()` |

---

## Design System

### Color Palette

| Name          | Variable             | Hex       | Usage                      |
|---------------|----------------------|-----------|----------------------------|
| Rose          | `--rose`             | `#c9786a` | Primary CTA, accents       |
| Rose Dark     | `--rose-dark`        | `#a85f52` | Button hover               |
| Rose Light    | `--rose-light`       | `#e8b4ac` | Badges, borders            |
| Blush         | `--blush`            | `#f0d4cc` | Backgrounds, pill labels   |
| Gold          | `--gold`             | `#c9a96e` | Star ratings, accents      |
| Charcoal      | `--charcoal`         | `#1a0a0f` | Text, dark backgrounds     |
| Cream         | `--cream`            | `#faf6f1` | Page background            |
| Ivory         | `--ivory`            | `#f5ede3` | Section alternates         |
| Muted         | `--muted`            | `#7a5c65` | Secondary text             |

### Typography

| Role          | Font                  | Weights       |
|---------------|-----------------------|---------------|
| Display/Heading | Cormorant Garamond  | 300, 400, 500, 600 (+ italic) |
| Body/UI       | Jost                  | 200, 300, 400, 500, 600 |

### Spacing & Radius

```css
--navbar-h: 80px
--radius-sm: 4px
--radius-md: 12px
--radius-lg: 24px
```

---

## Database Models

### User
```
_id, name, email, password (hashed), role (user|admin), createdAt, updatedAt
```

### Product
```
_id, name, category, price, originalPrice, description, image,
rating, reviews, badge, inStock, createdAt, updatedAt
```

### Order
```
_id, user (ref), items [{ product, name, price, quantity }],
shippingAddress { address, city, state, zip, country },
totalPrice, status, isPaid, paidAt, createdAt, updatedAt
```

---

## Demo Credentials

After running `npm run seed` in the backend:

| Role  | Email               | Password | Notes                      |
|-------|---------------------|----------|----------------------------|
| Admin | admin@lumiere.com   | admin123 | Can create/delete products |
| User  | demo@lumiere.com    | demo123  | Standard shopping account  |

---

## Scripts

### Frontend (`beauty-ecom/`)

| Script        | Command         | Description                  |
|---------------|-----------------|------------------------------|
| Start dev     | `npm start`     | Runs at http://localhost:3000 |
| Build prod    | `npm run build` | Outputs to `/build`          |

### Backend (`beauty-backend/`)

| Script        | Command         | Description                     |
|---------------|-----------------|----------------------------------|
| Start dev     | `npm run dev`   | nodemon auto-restart             |
| Start prod    | `npm start`     | Plain node server                |
| Seed database | `npm run seed`  | Inserts products + demo users    |

---

## Deployment

### Frontend — Vercel / Netlify

```bash
cd beauty-ecom
npm run build
# Upload /build folder to Vercel or Netlify
# Set environment variable if needed:
# REACT_APP_API_URL=https://your-backend.com
```

Update `src/utils/api.js` baseURL:
```js
const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api'
});
```

### Backend — Railway / Render / Heroku

```bash
cd beauty-backend
# Set these environment variables in your platform dashboard:
# MONGO_URI = your Atlas connection string
# JWT_SECRET = a strong random secret
# NODE_ENV = production
# PORT = (usually set automatically)
```

### MongoDB — Atlas (Free Tier)

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free M0 cluster
3. Add your IP to the network access list
4. Copy the connection string into `.env` as `MONGO_URI`

---

## Troubleshooting

| Problem | Solution |
|---|---|
| `CORS error` | Ensure backend `cors` origin matches your frontend URL |
| `MongoDB connection refused` | Start MongoDB locally: `mongod --dbpath /data/db` |
| `npm install` fails | Use Node 18+: `nvm use 18` |
| Products not loading | Frontend uses mock data as fallback — check console for API errors |
| JWT expired | Clear `localStorage` in browser devtools and log in again |
| Port 3000 in use | `PORT=3001 npm start` or kill the process using port 3000 |

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add: your feature description'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## License

This project is licensed under the **MIT License** — free to use for personal and commercial projects.

---

<div align="center">

**LUMIÈRE** — Where science meets luxury 🌸

*Built with React · Express · MongoDB*

</div>
