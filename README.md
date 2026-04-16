# CTEC Member Management API

> A professional REST API for managing CTEC Association member details. Built with **Node.js**, **Express.js**, **TypeScript**, **Prisma ORM**, and **PostgreSQL**.

---

## 🏗️ Architecture

This project follows the **MVC (Model-View-Controller)** pattern with a clear separation of concerns:

```
src/
├── config/          # Database, env, and multer configuration
├── controllers/     # Request/response handlers  (C)
├── middlewares/      # Auth, role, validation, error handling
├── models/          # Prisma schema              (M)
├── routes/v1/       # Versioned API routes        (V)
├── services/        # Business logic layer
├── types/           # Shared TypeScript types
├── utils/           # Helpers (JWT, pagination, response, errors)
└── validations/     # Zod request validation schemas
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** >= 18.x
- **PostgreSQL** (running locally or via Docker)
- **npm** >= 8.x

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd ctec-member-management-api
npm install
```

### 2. Configure Environment

Copy and edit the environment file:

```bash
# For local development (uses local.env)
# Edit local.env with your PostgreSQL connection string
```

**`local.env`** (development):
```env
NODE_ENV=development
PORT=5000
DATABASE_URL=postgresql://postgres:password@localhost:5432/ctec_db
JWT_ACCESS_SECRET=dev_access_secret_key_123
JWT_REFRESH_SECRET=dev_refresh_secret_key_456
JWT_ACCESS_EXPIRY=1h
JWT_REFRESH_EXPIRY=30d
UPLOAD_DIR=uploads
MAX_FILE_SIZE=5242880
```

### 3. Setup Database

```bash
# Create database and run migrations
npx prisma migrate dev --name init

# Seed default users
npm run prisma:seed

# View database in browser (optional)
npm run prisma:studio
```

### 4. Run Development Server

```bash
npm run dev
```

The API will start at: **http://localhost:5000**

---

## 📋 API Endpoints

### Base URL: `/api/v1`

### 🔐 Authentication

| Method | Endpoint             | Access  | Description               |
|--------|----------------------|---------|---------------------------|
| POST   | `/auth/register`     | Public  | Register a new user       |
| POST   | `/auth/login`        | Public  | Login & get JWT tokens    |
| POST   | `/auth/refresh-token`| Public  | Refresh access token      |
| GET    | `/auth/profile`      | Private | Get authenticated profile |

### 👥 Members (CRUD)

| Method | Endpoint       | Role          | Description                  |
|--------|----------------|---------------|------------------------------|
| POST   | `/members`     | ADMIN         | Create a member              |
| GET    | `/members`     | ADMIN, MEMBER | List members (paginated)     |
| GET    | `/members/:id` | ADMIN, MEMBER | Get member by ID             |
| PUT    | `/members/:id` | ADMIN         | Update a member              |
| DELETE | `/members/:id` | ADMIN         | Delete a member              |

### 🔍 Pagination & Search

```
GET /api/v1/members?page=1&limit=10&search=keyword&sortBy=name&order=asc
```

| Parameter | Default     | Description                          |
|-----------|-------------|--------------------------------------|
| `page`    | `1`         | Page number                          |
| `limit`   | `10`        | Items per page (max: 100)            |
| `search`  | —           | Search across name, phone, locations |
| `sortBy`  | `createdAt` | Field to sort by                     |
| `order`   | `desc`      | Sort order (`asc` or `desc`)         |

### 🩺 Health Check

```
GET /health
```

---

## 📦 API Response Format

### Success Response
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Members retrieved successfully",
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "statusCode": 422,
  "message": "Validation failed",
  "errors": [
    { "field": "email", "message": "Invalid email format" }
  ]
}
```

---

## 🔑 Default Seed Users

| Role   | Email             | Password    |
|--------|-------------------|-------------|
| ADMIN  | admin@ctec.org    | Admin@123   |
| MEMBER | member@ctec.org   | Member@123  |

---

## 🛠️ Available Scripts

| Script               | Description                        |
|----------------------|------------------------------------|
| `npm run dev`        | Start development server (hot-reload) |
| `npm run build`      | Compile TypeScript to JavaScript   |
| `npm start`          | Run production build               |
| `npm run prisma:generate` | Generate Prisma client        |
| `npm run prisma:migrate`  | Run database migrations       |
| `npm run prisma:seed`     | Seed database with defaults   |
| `npm run prisma:studio`   | Open Prisma Studio (DB GUI)   |

---

## 🧰 Tech Stack

| Technology  | Purpose                    |
|-------------|----------------------------|
| Node.js     | Runtime environment        |
| Express.js  | Web framework              |
| TypeScript  | Type safety                |
| Prisma      | ORM / Database toolkit     |
| PostgreSQL  | Relational database        |
| JWT         | Authentication tokens      |
| Bcrypt      | Password hashing           |
| Zod         | Request validation         |
| Multer      | File upload handling       |
| Helmet      | Security headers           |
| CORS        | Cross-origin requests      |
| Morgan      | HTTP request logging       |

---

## 📝 License

ISC
