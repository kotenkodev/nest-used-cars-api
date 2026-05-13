# Nest Used Cars API

A feature-rich NestJS application designed for managing used car sales and price estimation. This project provides a robust backend for user authentication, car report management, and data-driven price estimations.

## 🚀 Core Features

- **User Authentication**: Secure signup, signin, and signout using `cookie-session` and password hashing with `scrypt`.
- **User Context**: Custom `@CurrentUser` decorator and middleware for seamless session-based user management.
- **Reports Management**: Create and track car reports including make, model, year, mileage, and price.
- **Approval System**: Admin-controlled report approval process to ensure data integrity.
- **Price Estimation**: Advanced Query Builder logic to estimate car prices based on similar approved reports.
- **Data Serialization**: Custom interceptors to control outgoing JSON data and protect sensitive fields.
- **Environment Driven**: Fully configurable via environment variables for Development, Test, and Production.

## 🛠 Tech Stack

- **Framework**: [NestJS](https://nestjs.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Database**: [SQLite](https://www.sqlite.org/)
- **ORM**: [TypeORM](https://typeorm.io/)
- **Validation**: [class-validator](https://github.com/typestack/class-validator) & [class-transformer](https://github.com/typestack/class-transformer)
- **Testing**: [Jest](https://jestjs.io/) & [Supertest](https://github.com/visionmedia/supertest)

## 🏁 Getting Started

### 1. Installation

```bash
npm install
```

### 2. Environment Variables

Create `.env.development` and `.env.test` files in the root directory:

**Development (.env.development):**
```env
DB_NAME=database.sqlite
COOKIE_KEY=your-secret-key
```

**Test (.env.test):**
```env
DB_NAME=test.sqlite
COOKIE_KEY=test-secret-key
```

### 3. Database Migrations

Generate or run migrations using the TypeORM CLI:

```bash
# Run migrations
npm run typeorm migration:run

# Generate a new migration
npm run typeorm -- migration:generate migrations/name-of-migration
```

### 4. Running the App

```bash
# development
npm run start:dev

# production
npm run start:prod
```

## 🧪 Testing

The project includes comprehensive unit and end-to-end (e2e) tests.

```bash
# unit tests
npm run test

# e2e tests
npm run test:e2e

# test coverage
npm run test:cov
```

## 📁 Project Structure

```text
├── src
│   ├── users       # User management and Authentication
│   ├── reports     # Car reports and estimation logic
│   ├── guards      # Auth and Admin guards
│   ├── interceptors # Custom serialization logic
│   ├── data-source.ts # TypeORM DataSource configuration
│   └── app.module.ts  # Main application module
├── test             # End-to-end tests
├── migrations       # Database migrations
└── .env.development # Example environment file
```
