# E-commerce Backend API

A RESTful backend API for a simple e-commerce platform, built with Node.js, Express, and MongoDB (Mongoose). The system supports user registration and authentication (JWT), role-based access control (customer/admin), product catalog management, shopping cart, and order processing with basic statistics.

## Features

- **Authentication & Authorization**
  - User registration and login with hashed passwords (bcrypt)
  - JWT-based authentication
  - Role-based access control (`customer`, `admin`)

- **Products**
  - CRUD operations for products
  - Each product has a category, title, price, list of warehouses with stock quantities, and a flexible specifications object
  - Search products by title with pagination
  - Update only the specifications of a product

- **Cart**
  - Each authenticated user has a personal cart
  - Add, update, and remove items from the cart

- **Orders**
  - Create an order from the current cart (cart is cleared afterwards)
  - View own order history
  - Admin: view all orders, update order status, view order statistics (count by status, top 5 spenders)

## Tech Stack

- Node.js, Express
- MongoDB with Mongoose
- JSON Web Tokens (jsonwebtoken)
- bcryptjs for password hashing
- dotenv for environment configuration

## Project Structure

```
ecommerce/
├── app.js
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   ├── productController.js
│   ├── cartController.js
│   └── orderController.js
├── middleware/
│   ├── auth.js
│   └── error.js
├── models/
│   ├── User.js
│   ├── Product.js
│   ├── Cart.js
│   └── Order.js
├── routes/
│   ├── authRoutes.js
│   ├── productRoutes.js
│   ├── cartRoutes.js
│   └── orderRoutes.js
├── .env.example
└── package.json
```

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Create a `.env` file based on `.env.example` and set your values:
   ```
   PORT=3000
   MONGO_URI=mongodb://localhost:27017/ecommerce
   JWT_SECRET=your_jwt_secret_key
   JWT_EXPIRES_IN=7d
   ```

3. Start the server:
   ```
   npm start
   ```

   Or with auto-reload during development:
   ```
   npm run dev
   ```

## API Endpoints

### Auth
| Method | Endpoint            | Access  | Description           |
|--------|---------------------|---------|-----------------------|
| POST   | /api/auth/register  | Public  | Register a new user   |
| POST   | /api/auth/login     | Public  | Login and get a token |
| GET    | /api/auth/profile   | Private | Get current user info |

### Products
| Method | Endpoint                          | Access      | Description                              |
|--------|-----------------------------------|-------------|-------------------------------------------|
| GET    | /api/products                     | Public      | Get all products                          |
| GET    | /api/products/search              | Public      | Search products by title, with pagination |
| GET    | /api/products/:id                 | Public      | Get a single product by id                |
| POST   | /api/products                     | Admin only  | Create a new product                      |
| PATCH  | /api/products/:id/specifications  | Admin only  | Update product specifications             |

### Cart
| Method | Endpoint                  | Access  | Description                |
|--------|---------------------------|---------|-----------------------------|
| GET    | /api/cart                  | Private | Get current user's cart     |
| POST   | /api/cart/items             | Private | Add an item to the cart     |
| PATCH  | /api/cart/items/:productId  | Private | Update item quantity         |
| DELETE | /api/cart/items/:productId  | Private | Remove item from cart       |

### Orders
| Method | Endpoint                          | Access     | Description                              |
|--------|-----------------------------------|------------|--------------------------------------------|
| POST   | /api/orders                       | Private    | Create an order from current cart          |
| GET    | /api/orders/my                    | Private    | Get current user's orders                  |
| GET    | /api/orders/:id                   | Private    | Get a single order (owner or admin)        |
| GET    | /api/orders                       | Admin only | Get all orders                              |
| PATCH  | /api/orders/:id/status            | Admin only | Update order status                         |
| GET    | /api/orders/stats/count-by-status | Admin only | Count orders grouped by status              |
| GET    | /api/orders/stats/top-spenders    | Admin only | Top 5 users by total spend                  |

## Data Models

**User**: name, email, password (hashed), role (customer/admin)

**Product**: category, title, price, warehouses (array of { warehouseId, quantity }), specifications (flexible object)

**Cart**: user, items (array of { product, quantity, price })

**Order**: user, items (array of { product, title, quantity, price }), totalAmount, status (pending/paid/shipped/delivered/cancelled)
