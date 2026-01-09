# SELF MADE - Premium Clothing E-Commerce Shop

A modern, full-stack e-commerce platform for the SELF MADE clothing brand.

## 🎨 Brand Colors
- Dark Blue-Grey: `#4A5C6A`
- Light Grey: `#9BA8AB`
- Sage Green: `#6EA73B`
- Warm Tan: `#A78D78`

## 🏗️ Project Structure

```
.
├── frontend/          # React + Vite
│   ├── src/
│   │   ├── components/    # Navbar, Footer
│   │   ├── pages/         # Home, Shop, Cart, Checkout, etc.
│   │   ├── styles/        # Global CSS and color definitions
│   │   └── App.jsx
│   ├── public/            # Static assets and product images
│   └── package.json
└── backend/           # Express.js + MongoDB
    ├── routes/        # API endpoints
    ├── models/        # Mongoose schemas
    ├── middleware/    # Authentication, etc.
    ├── server.js
    └── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- npm or yarn

### Development Setup

**1. Install Dependencies**

```bash
# Frontend
cd frontend
npm install

# Backend (in a new terminal)
cd backend
npm install
```

**2. Start Development Servers**

```bash
# Frontend (runs on http://localhost:5173)
cd frontend
npm run dev

# Backend (runs on http://localhost:5000 - in another terminal)
cd backend
npm run dev
```

**3. Open in Browser**
```
http://localhost:5173
```

## 🌐 Production Deployment

### Frontend (Vercel)
```bash
cd frontend
npm run build
```
Push to GitHub and connect repo to Vercel for automatic deployments.

### Backend (Railway/Render)
Set environment variables:
```
MONGODB_URI=your_mongodb_connection_string
NODE_ENV=production
PORT=5000
```

## 📦 API Endpoints

- `GET /api/health` - Server health check
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/cart` - Get user cart
- `POST /api/cart/add` - Add item to cart
- `GET /api/orders` - Get user orders

## 🛍️ Features

- ✅ Product catalog with filtering
- ✅ Shopping cart
- ✅ User authentication
- ✅ Order management
- ✅ Responsive design
- ✅ Fast performance (gzip compression, caching)
- 🔄 Coming Soon: Payment integration, admin dashboard, reviews

## 📝 License

All rights reserved © 2026 SELF MADE
