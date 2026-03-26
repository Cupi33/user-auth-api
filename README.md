# Node.js MySQL Authentication API

A modern, production-ready Node.js REST API with MySQL database integration, JWT authentication, and role-based access control. Built with Express.js and Sequelize ORM.

## Table of Contents

- [Features](#features)
- [Technologies](#technologies)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Environment Variables](#environment-variables)
- [Running the Project](#running-the-project)
- [API Endpoints](#api-endpoints)
- [Database Migrations](#database-migrations)
- [Authentication & Security](#authentication--security)
- [Middleware](#middleware)
- [Project Details](#project-details)
- [License](#license)

---

## Features

✅ **User Authentication**
- User registration and login
- JWT-based access tokens (2 minutes expiration)
- Refresh token mechanism (7 days expiration)
- Secure password hashing with bcrypt

✅ **Authorization & Access Control**
- Role-based access control (RBAC)
- Admin-only endpoints
- Protected routes with token verification

✅ **Security Features**
- Rate limiting on authentication routes (3 requests per 10 minutes by IP)
- Rate limiting on protected routes (2 requests per 10 minutes by user ID)
- Password encryption with bcrypt
- JWT token validation

✅ **Database Management**
- MySQL database integration
- Sequelize ORM for database operations
- Database migrations support
- User profiles and token management

✅ **Docker Support**
- Docker containerization
- Docker Compose for multi-container orchestration
- MySQL service container

---

## Technologies

### Core Technologies
- **Node.js** - JavaScript runtime
- **Express.js** (v5.2.1) - Web application framework
- **MySQL2** (v3.17.4) - MySQL database driver
- **Sequelize** (v6.37.7) - ORM for Node.js

### Authentication & Security
- **jsonwebtoken** (v9.0.3) - JWT token generation and verification
- **bcrypt** (v6.0.0) - Password hashing and encryption
- **express-rate-limit** (v8.2.1) - Rate limiting middleware

### CLI Tools
- **sequelize-cli** - Database migration management
- **sequelize-auto** - Automatic model generation from database

### Containerization
- **Docker** - Container runtime
- **Docker Compose** - Multi-container orchestration

---

## Project Structure

```
node-mysql/
├── config/
│   └── config.cjs                 # Sequelize configuration
├── migrations/
│   ├── 20260223070008-create-user-table.cjs
│   ├── 20260224020818-create-table-token.cjs
│   └── 20260226043036-create-table-profile.cjs
├── models/
│   └── (Sequelize generated models)
├── seeders/
│   └── (Database seed files)
├── src/
│   ├── app.js                     # Express app entry point
│   ├── controller.js              # Route handlers/business logic
│   ├── route.js                   # Route definitions
│   ├── db/
│   │   └── index.js               # Database connection pool
│   ├── middleware/
│   │   ├── auth.js                # JWT verification
│   │   ├── rateLimiter.js         # Rate limiting middleware
│   │   └── roleCheck.js           # Role-based access control
│   ├── models/
│   │   ├── index.js               # Model exports
│   │   ├── init-models.js         # Model initialization
│   │   ├── user.js                # User model
│   │   ├── profile.js             # User profile model
│   │   ├── refreshToken.js        # Refresh token model
│   │   ├── test.js                # Test table model
│   │   └── SequelizeMeta.js       # Migration tracking model
│   └── utils/
│       └── tokenUtils.js          # JWT utility functions
├── docker-compose.yml             # Docker Compose configuration
├── Dockerfile                      # Docker image definition
├── package.json                    # Project dependencies
├── .sequelizerc                    # Sequelize CLI configuration
└── README.md                       # This file
```

---

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** (v9 or higher)
- **Docker** (for containerized deployment)
- **Docker Compose** (for orchestration)
- **MySQL 8.0** (if running locally without Docker)

---

## Installation

### Option 1: Using Docker (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd node-mysql
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start Docker containers**
   ```bash
   docker-compose up -d
   ```

4. **Run database migrations**
   ```bash
   npm run db:migrate
   ```

5. **Verify the setup**
   ```bash
   docker-compose logs app
   ```

### Option 2: Local Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd node-mysql
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Ensure MySQL is running**
   ```bash
   # Verify MySQL is accessible
   mysql -u root -p
   ```

4. **Create database**
   ```sql
   CREATE DATABASE node_project;
   ```

5. **Run migrations**
   ```bash
   npm run db:migrate
   ```

6. **Start the server**
   ```bash
   npm start
   ```

---

## Configuration

### Docker Compose Configuration

The `docker-compose.yml` file sets up two services:

1. **Node.js App** (node_app)
   - Runs on port `3001`
   - Uses Docker build from `Dockerfile`
   - Auto-restarts on failure

2. **MySQL Database** (mysql_db)
   - Runs on port `3306`
   - Persists data in `mysql_data` volume
   - Auto-initializes `node_project` database

### Sequelize Configuration

The `config/config.cjs` file contains database configurations for different environments:

```javascript
{
  development: { host: 'mysql', database: 'node_project' },
  test: { host: 'mysql', database: 'node_project_test' },
  production: { host: 'mysql', database: 'node_project_prod' }
}
```

---

## Environment Variables

Create a `.env` file in the project root or configure via Docker Compose:

```env
# Database Configuration
DB_HOST=localhost          # MySQL host
DB_USER=root              # MySQL username
DB_PASSWORD=password      # MySQL password
DB_NAME=node_project      # Database name

# JWT Configuration
JWT_ACCESS_SECRET=<your-long-random-secret-key>
JWT_REFRESH_SECRET=<your-long-random-secret-key>
JWT_ACCESS_EXPIRES_IN=2m
JWT_REFRESH_EXPIRES_IN=7d

# Server Configuration
NODE_ENV=development
PORT=3001
```

**⚠️ Security Note**: 
- Replace JWT secrets with strong, randomly generated keys in production
- Never commit `.env` files to version control
- Use environment-specific secret management

---

## Running the Project

### Development Mode (with auto-restart)
```bash
npm run test
```
Uses `nodemon` to auto-restart on file changes.

### Production Mode
```bash
npm start
```
Runs the server once.

### With Docker
```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f app

# Stop services
docker-compose down

# Stop and remove volumes
docker-compose down -v
```

---

## API Endpoints

### Authentication Routes

#### Register User
```http
POST /api/register
Content-Type: application/json

{
  "username": "john_doe",
  "password": "securePassword123"
}
```

**Response** (201 Created):
```json
{
  "message": "User with username john_doe registered successfully"
}
```

**Error Cases**:
- `400 Bad Request` - Missing required fields or validation errors
- `409 Conflict` - Username already exists

---

#### Login User
```http
POST /api/login
Content-Type: application/json

{
  "username": "john_doe",
  "password": "securePassword123"
}
```

**Response** (200 OK):
```json
{
  "message": "Login successful",
  "accessToken": "eyJhbGciOiJIUzI1NiIs...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

**Error Cases**:
- `400 Bad Request` - Missing username or password
- `404 Not Found` - User doesn't exist
- `401 Unauthorized` - Invalid password

---

#### Logout
```http
POST /api/logout
Authorization: Bearer <access-token>
```

**Response** (200 OK):
```json
{
  "message": "Logged out successfully"
}
```

---

#### Refresh Access Token
```http
POST /api/refresh-token
Content-Type: application/json

{
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

**Response** (200 OK):
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

---

### Protected Routes

#### Get Test Data
```http
GET /api/test
Authorization: Bearer <access-token>
```

**Response** (200 OK):
```json
{
  "message": "Data fetched successfully",
  "data": [...]
}
```

**Requirements**: Valid access token, rate limit (2 requests per 10 minutes)

---

#### Test Endpoint
```http
GET /api/just-test
Authorization: Bearer <access-token>
```

**Response** (200 OK):
```json
{
  "message": "Just test route working!"
}
```

---

#### View User Profile
```http
GET /api/profile
Authorization: Bearer <access-token>
```

**Response** (200 OK):
```json
{
  "message": "Profile data",
  "data": {...}
}
```

---

#### Register User Profile
```http
POST /api/register-profile
Authorization: Bearer <access-token>
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  ...
}
```

---

### Admin Routes

#### Admin Test
```http
GET /api/admin-test
Authorization: Bearer <access-token>
```

**Requirements**: 
- Valid access token
- User must have admin role
- Rate limit (2 requests per 10 minutes)

**Response** (200 OK):
```json
{
  "message": "Admin access granted"
}
```

**Error Cases**:
- `403 Forbidden` - User is not an admin

---

## Database Migrations

### Check Migration Status
```bash
npm run db:migrate:status
```

Shows which migrations have been applied and which are pending.

### Run Migrations
```bash
npm run db:migrate
```

Applies all pending migrations to the database.

### Undo Last Migration
```bash
npm run db:migrate:undo
```

Rolls back the most recent migration. **Use with caution!**

### Generate New Migration
```bash
npm run migration:generate -- --name=add-new-column
```

Creates a new migration file in `migrations/` directory.

### Available Migrations

1. **20260223070008-create-user-table**
   - Creates `users` table with username and password fields

2. **20260224020818-create-table-token**
   - Creates `refreshTokens` table for token storage

3. **20260226043036-create-table-profile**
   - Creates `profiles` table for user profile information

---

## Authentication & Security

### JWT Token Flow

1. **User registers**
   ```
   POST /api/register → User stored in database
   ```

2. **User logs in**
   ```
   POST /api/login → Access token (2 min) + Refresh token (7 days)
   ```

3. **Access protected routes**
   ```
   GET /api/protected → Authorization: Bearer <access-token>
   ```

4. **Token expires**
   ```
   POST /api/refresh-token → New access token
   ```

### Token Configuration

| Token | Expiration | Purpose |
|-------|-----------|---------|
| Access Token | 2 minutes | API requests |
| Refresh Token | 7 days | Get new access token |

### Password Security

- Passwords are hashed using **bcrypt** with salt rounds of 10
- Plain text passwords are never stored
- Password comparison uses constant-time comparison

---

## Middleware

### Authentication Middleware (`auth.js`)

Verifies JWT access tokens on protected routes.

**Behavior**:
- Extracts token from `Authorization: Bearer <token>` header
- Validates token signature and expiration
- Attaches user data to `req.user`
- Returns 401 if token missing or invalid

### Rate Limiter Middleware (`rateLimiter.js`)

Implements two-tier rate limiting:

| Category | Window | Limit | Key |
|----------|--------|-------|-----|
| `routeAuth` | 10 min | 3 requests | IP Address |
| `routeProtected` | 10 min | 2 requests | User ID / IP |

**Purpose**: Prevent brute-force attacks and abuse

### Role Check Middleware (`roleCheck.js`)

Enforces role-based access control (RBAC).

**Example**:
```javascript
router.get('/admin-test', verifyAccessToken, requireAdminRole, controller.adminTest)
```

---

## Project Details

### Author
Sufi Haikal

### License
MIT

### Version
1.0.0

---

## Database Schema

### Users Table
| Column | Type | Constraints |
|--------|------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT |
| username | VARCHAR(255) | UNIQUE, NOT NULL |
| password | VARCHAR(255) | NOT NULL |
| role | ENUM | Optional role designation |
| createdAt | TIMESTAMP | Default CURRENT_TIMESTAMP |
| updatedAt | TIMESTAMP | Default CURRENT_TIMESTAMP |

### Refresh Tokens Table
| Column | Type | Constraints |
|--------|------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT |
| userId | INT | FOREIGN KEY (users.id) |
| token | TEXT | NOT NULL |
| createdAt | TIMESTAMP | Default CURRENT_TIMESTAMP |

### Profiles Table
| Column | Type | Constraints |
|--------|------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT |
| userId | INT | FOREIGN KEY (users.id), UNIQUE |
| firstName | VARCHAR(255) | Optional |
| lastName | VARCHAR(255) | Optional |
| email | VARCHAR(255) | Optional |
| createdAt | TIMESTAMP | Default CURRENT_TIMESTAMP |
| updatedAt | TIMESTAMP | Default CURRENT_TIMESTAMP |

---

## Common Use Cases

### 1. User Registration Flow
```bash
curl -X POST http://localhost:3001/api/register \
  -H "Content-Type: application/json" \
  -d '{"username":"user1","password":"pass123"}'
```

### 2. User Login & Get Tokens
```bash
curl -X POST http://localhost:3001/api/login \
  -H "Content-Type: application/json" \
  -d '{"username":"user1","password":"pass123"}'
```

### 3. Access Protected Endpoint
```bash
curl -X GET http://localhost:3001/api/test \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN_HERE"
```

### 4. Refresh Token
```bash
curl -X POST http://localhost:3001/api/refresh-token \
  -H "Content-Type: application/json" \
  -d '{"refreshToken":"YOUR_REFRESH_TOKEN_HERE"}'
```

---

## Troubleshooting

### Database Connection Failed
```
❌ Database connection failed: connect ECONNREFUSED 127.0.0.1:3306
```

**Solution**:
- Ensure MySQL is running: `docker-compose up mysql`
- Check DB_HOST and DB_PORT environment variables
- Verify MySQL credentials

### Token Expired
```json
{
  "message": "Invalid or expired access token"
}
```

**Solution**:
- Use the refresh-token endpoint to get a new access token
- Check JWT_ACCESS_EXPIRES_IN setting

### Rate Limit Exceeded
```json
{
  "message": "Too many request. Try again later."
}
```

**Solution**:
- Wait for the rate limit window (10 minutes) to reset
- For auth routes: max 3 requests per 10 minutes per IP
- For protected routes: max 2 requests per 10 minutes per user

### Port Already in Use
```
Error: listen EADDRINUSE :::3001
```

**Solution**:
- Change PORT in environment variables
- Kill process using port 3001: `lsof -i :3001`

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## Next Steps & Improvements

- [ ] Add email verification for registration
- [ ] Implement password reset functionality
- [ ] Add user profile update endpoints
- [ ] Implement two-factor authentication (2FA)
- [ ] Add request validation schemas
- [ ] Create comprehensive test suites
- [ ] Add API documentation with Swagger/OpenAPI
- [ ] Implement logging system
- [ ] Add error tracking (Sentry, etc.)
- [ ] Docker Kubernetes (K8s) deployment configs
- [ ] Database connection pooling optimization
- [ ] API response standardization

---

## Support

For issues, questions, or suggestions, please open an issue in the repository or contact the developer.

---

**Last Updated**: March 26, 2026  
**Status**: Active Development
