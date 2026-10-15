# IT-Shop Express.js Backend

A robust RESTful API built with **Node.js**, **Express.js**, and **PostgreSQL** (`pg` connection pool) for the IT-Shop e-commerce application.

---

## Architecture & Project Structure

```
server/
├── .env                          # PostgreSQL & server environment settings
├── .env.example                  # Example environment settings template
├── package.json                  # Dependencies & npm scripts
├── migrations/
│   ├── 001_create_tables.sql     # Database schema and indexes
│   └── 002_seed_data.sql         # Seed data from JSON (categories, brands, banners, promotions, products)
└── src/
    ├── config/
    │   └── database.js           # pg Pool configuration & transactions
    ├── middleware/
    │   ├── errorHandler.js       # Centralized error handler & 404 handler
    │   └── validate.js           # Request validation with express-validator
    ├── services/
    │   ├── productService.js     # Product queries, filters, sorting & camelCase mapping
    │   ├── categoryService.js    # Category database operations
    │   ├── brandService.js       # Brand database operations
    │   ├── bannerService.js      # Banner database operations
    │   └── promotionService.js   # Promotion database operations
    ├── controllers/
    │   ├── productController.js  # Product HTTP handlers
    │   ├── categoryController.js # Category HTTP handlers
    │   ├── brandController.js    # Brand HTTP handlers
    │   ├── bannerController.js   # Banner HTTP handlers
    │   └── promotionController.js# Promotion HTTP handlers
    ├── routes/
    │   ├── productRoutes.js      # /api/products endpoints
    │   ├── categoryRoutes.js     # /api/categories endpoints
    │   ├── brandRoutes.js        # /api/brands endpoints
    │   ├── bannerRoutes.js       # /api/banners endpoints
    │   ├── promotionRoutes.js    # /api/promotions endpoints
    │   └── index.js              # Combined API router & health check
    ├── scripts/
    │   └── migrate.js            # Automated migration & seeding runner
    ├── app.js                    # Express app configuration & middleware
    └── server.js                 # Server entry point & graceful shutdown
```

---

## Features & Implementation Highlights

- **Connection Pool**: Uses `pg.Pool` with connection timeouts and auto-reconnect.
- **SQL Injection Prevention**: All queries use parameterized inputs (`$1, $2, ...`).
- **Response Normalization**: Automatically converts PostgreSQL snake_case columns back to the frontend's camelCase format (`category_id -> category`, `brand_id -> brand`, `best_seller -> bestSeller`, `start_date -> startDate`, `end_date -> endDate`, `product_ids -> productIds`).
- **Data Validation**: Request payloads are validated and sanitized via `express-validator`.
- **Centralized Error Handling**: Custom error handler with appropriate status codes (400, 404, 409, 500) without exposing stack traces or server secrets.
- **CORS Support**: Configured for `http://localhost:5173` (Vite frontend).
- **Transactions**: Supports multi-table transactional workflows with automatic `BEGIN`, `COMMIT`, and `ROLLBACK`.

---

## Getting Started

### 1. Install Dependencies
```bash
cd server
npm install
```

### 2. Configure Environment Variables
Edit `.env` (or copy from `.env.example`):
```env
PORT=5000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=5432
DB_NAME=itshop
DB_USER=postgres
DB_PASSWORD=postgres

CLIENT_URL=http://localhost:5173
```

### 3. Run Database Migrations & Seed Data
Ensure PostgreSQL is running and the database `itshop` exists:
```bash
npm run migrate
```
This runs `001_create_tables.sql` followed by `002_seed_data.sql` (15 categories, 20 brands, 4 banners, 5 promotions, 53 products).

### 4. Start the Server
Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

---

## API Endpoints

### Products (`/api/products`)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/products` | Get all products with optional filters, search, sorting, and pagination |
| `GET` | `/api/products/:id` | Get single product by ID |
| `POST` | `/api/products` | Create a new product |
| `PUT` | `/api/products/:id` | Update an existing product |
| `DELETE` | `/api/products/:id` | Delete a product |

**Query Parameters for `GET /api/products`**:
- `category` (or `categoryId`): Filter by category ID (int)
- `brand` (or `brandId`): Filter by brand ID (int)
- `search`: Search text in product name or description
- `sortBy`: `price-asc`, `price-desc`, `newest`, `rating`, `featured`
- `minPrice`: Minimum discounted price
- `maxPrice`: Maximum discounted price
- `minRating`: Minimum rating (0 - 5)
- `featured`: Filter by `true` or `false`
- `new`: Filter by `true` or `false`
- `bestSeller`: Filter by `true` or `false`
- `page`: Page number (1-based)
- `perPage`: Items per page

---

### Categories (`/api/categories`)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/categories` | Get all 15 categories |
| `GET` | `/api/categories/:id` | Get category by ID |
| `POST` | `/api/categories` | Create a new category |
| `PUT` | `/api/categories/:id` | Update category |
| `DELETE` | `/api/categories/:id` | Delete category |

---

### Brands (`/api/brands`)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/brands` | Get all 20 brands |
| `GET` | `/api/brands/:id` | Get brand by ID |
| `POST` | `/api/brands` | Create a brand |
| `PUT` | `/api/brands/:id` | Update brand |
| `DELETE` | `/api/brands/:id` | Delete brand |

---

### Banners (`/api/banners`)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/banners` | Get all banners (supports `?active=true`) |
| `GET` | `/api/banners/:id` | Get banner by ID |
| `POST` | `/api/banners` | Create a banner |
| `PUT` | `/api/banners/:id` | Update banner |
| `DELETE` | `/api/banners/:id` | Delete banner |

---

### Promotions (`/api/promotions`)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/promotions` | Get all promotions (supports `?active=true`) |
| `GET` | `/api/promotions/:id` | Get promotion by ID |
| `POST` | `/api/promotions` | Create a promotion |
| `PUT` | `/api/promotions/:id` | Update promotion |
| `DELETE` | `/api/promotions/:id` | Delete promotion |

---

### System Health (`/api/health`)
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Verifies database connectivity and server status |
