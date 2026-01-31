# AI Coding Agent Instructions

## Project Overview
This workspace contains two integrated projects:
- **ecommerce-project**: React 19 + Vite frontend (port 5173)
- **ecommerce-backend**: Express.js backend (port 3000) with Sequelize ORM

The frontend fetches data from the backend API and displays an e-commerce storefront with product listing, shopping cart, checkout, and order history.

## Architecture & Data Flow

### Frontend Structure
- **src/pages/**: Route-based page components (HomePage, CheckoutPage, OrdersPage)
- **src/components/**: Shared UI components (Header, etc.)
- **src/utils/**: Helper functions (e.g., `formatMoney()` converts cents to USD strings)
- **Routing**: React Router 7 used in `main.jsx` with `<BrowserRouter>` wrapper

### Backend Architecture
- **Express server** on port 3000 with CORS enabled
- **Sequelize ORM** with flexible database support:
  - Development: SQLite (in-memory with file persistence via hooks)
  - Production: MySQL or PostgreSQL via RDS environment variables
- **API routes** in `routes/`: products, cart-items, delivery-options, orders, payment-summary, reset
- **Models** in `models/`: Product, CartItem, DeliveryOption, Order (Sequelize models)
- **Default data** in `defaultData/`: Pre-populated initial data for development

### Data Exchange Patterns
- Frontend uses `axios` for all API calls (base URL: `http://localhost:3000`)
- Cart data flows: `App.jsx` fetches cart on mount → passed to pages as props
- Product/cart/delivery/payment data are fetched independently in each page's `useEffect`
- Query parameters support expansion: `/api/cart-items?expand=product` includes related data
- All monetary values in backend are stored as cents (integers); frontend converts with `formatMoney()`

## Critical Developer Workflows

### Running the Full Stack (Development)
1. Backend: In `ecommerce-backend/`, run `npm install` then `npm run dev` (starts on port 3000)
2. Frontend: In `ecommerce-project/`, run `npm install` then `npm run dev` (starts on port 5173)
3. Both must run simultaneously for the frontend to fetch data

### Production Build
- Frontend: `npm run build` → creates optimized dist/ for Vite
- Backend: `npm start` → runs server directly; serves built frontend from dist/ folder

### Database Initialization
- Backend auto-initializes with default data on first run
- Reset endpoint: `POST /api/reset` clears and repopulates all data
- SQLite file persists in `database.sqlite` during development

## Project-Specific Patterns

### Component Props
- Page components receive `cart` prop from `App.jsx` but also fetch fresh data independently
- Components are functional with hooks; no class components
- Styling uses CSS Modules (separate `.css` files, e.g., `HomePage.css` paired with `HomePage.jsx`)

### API Response Format
- Products: `{ id, image, name, rating: { stars, count }, priceCents, keywords }`
- Cart items: `{ productId, quantity, deliveryOptionId, product (optional) }`
- Delivery options: `{ id, deliveryDays, priceCents, estimatedDeliveryTimeMs (optional) }`
- All prices in **cents** as integers (divide by 100 for display)

### ESLint Configuration
- React/Hooks rules enforced via `eslint-plugin-react-hooks`
- React Fast Refresh via Vite plugin for HMR during development

## Key Files & Responsibilities

| File/Folder | Purpose |
|---|---|
| [ecommerce-project/src/App.jsx](ecommerce-project/src/App.jsx) | Route setup, initial cart fetch, props distribution |
| [ecommerce-backend/server.js](ecommerce-backend/server.js) | Express app, middleware, route mounting, image serving |
| [ecommerce-backend/models/index.js](ecommerce-backend/models/index.js) | Sequelize config; RDS detection for prod environments |
| [ecommerce-project/src/utils/money.js](ecommerce-project/src/utils/money.js) | Cents-to-USD formatter (critical for all price display) |
| [ecommerce-backend/documentation.md](ecommerce-backend/documentation.md) | Complete API endpoint reference |

## Common Tasks

- **Adding a new product field**: Update `Product` model in backend → add to default data → ensure frontend accesses it
- **Creating new API endpoint**: Add route in `routes/`, mount in `server.js`, update backend documentation
- **Styling changes**: Edit paired `.css` file next to component (e.g., `HomePage.css`)
- **Changing prices**: Remember all monetary values are in cents (e.g., 1000 = $10.00)
- **Testing API**: Backend includes `/api/reset` to restore default state; use backend documentation for request format
