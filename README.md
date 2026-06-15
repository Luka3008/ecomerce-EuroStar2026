# ecomerce-EuroStar2026

## Description

A REST API for an e-commerce platform built with JavaScript and Express. The API supports user registration and login with JWT authentication, and allows authenticated users to perform checkout with cash or credit card payment methods. All data is stored in memory — no database is required.

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd ecomerce-EuroStar2026
```

2. Install dependencies:

```bash
npm install
```

3. (Optional) Copy the environment example file and adjust values:

```bash
cp .env.example .env
```

## How to Run

Start the server:

```bash
npm start
```

The API will be available at `http://localhost:3000`.

For development with auto-restart on file changes:

```bash
npm run dev
```

## Rules

- **Authentication**: Only authenticated users (with a valid JWT token) can perform checkout.
- **Payment methods**: Checkout accepts only `cash` or `credit_card`.
- **Cash discount**: Paying with `cash` applies a **10% discount** on the order subtotal.
- **In-memory storage**: All users and products exist only in memory. Data resets when the server restarts.

## Existent Data

### Users (password for all: `password123`)

| ID | Name           | Email               |
|----|----------------|---------------------|
| 1  | Alice Johnson  | alice@example.com   |
| 2  | Bob Smith      | bob@example.com     |
| 3  | Carol Williams | carol@example.com   |

### Products

| ID | Name                 | Price   |
|----|----------------------|---------|
| 1  | Wireless Headphones  | $79.99  |
| 2  | Smart Watch          | $199.99 |
| 3  | USB-C Hub            | $49.99  |

## How to Use the Rest API

Base URL: `http://localhost:3000/api`

### 1. Healthcheck

Check if the API is running.

```bash
curl http://localhost:3000/api/healthcheck
```

**Response (200):**

```json
{
  "success": true,
  "message": "API is running",
  "timestamp": "2026-06-15T12:00:00.000Z"
}
```

### 2. Register

Create a new user account and receive a JWT token.

```bash
curl -X POST http://localhost:3000/api/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "mypassword"
  }'
```

**Response (201):**

```json
{
  "success": true,
  "data": {
    "user": {
      "id": 4,
      "email": "john@example.com",
      "name": "John Doe"
    },
    "token": "<jwt-token>"
  }
}
```

### 3. Login

Authenticate an existing user and receive a JWT token.

```bash
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "alice@example.com",
    "password": "password123"
  }'
```

**Response (200):**

```json
{
  "success": true,
  "data": {
    "user": {
      "id": 1,
      "email": "alice@example.com",
      "name": "Alice Johnson"
    },
    "token": "<jwt-token>"
  }
}
```

### 4. Checkout

Place an order for one or more products. Requires a valid JWT token in the `Authorization` header.

```bash
curl -X POST http://localhost:3000/api/checkout \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <jwt-token>" \
  -d '{
    "productIds": [1, 2],
    "paymentMethod": "cash"
  }'
```

**Payment methods:** `cash` (10% discount) or `credit_card` (no discount).

**Response (200) — cash payment example:**

```json
{
  "success": true,
  "data": {
    "orderId": 1718452800000,
    "userId": 1,
    "items": [
      { "id": 1, "name": "Wireless Headphones", "price": 79.99 },
      { "id": 2, "name": "Smart Watch", "price": 199.99 }
    ],
    "paymentMethod": "cash",
    "subtotal": 279.98,
    "discount": 28,
    "discountRate": 0.1,
    "total": 251.98
  }
}
```

**Response (200) — credit card payment example:**

```json
{
  "success": true,
  "data": {
    "orderId": 1718452800000,
    "userId": 1,
    "items": [
      { "id": 1, "name": "Wireless Headphones", "price": 79.99 }
    ],
    "paymentMethod": "credit_card",
    "subtotal": 79.99,
    "discount": 0,
    "discountRate": 0,
    "total": 79.99
  }
}
```

### Error Responses

| Status | Scenario                                      |
|--------|-----------------------------------------------|
| 400    | Missing or invalid request body               |
| 401    | Missing, invalid, or expired JWT token        |
| 404    | One or more product IDs not found             |
| 409    | Email already registered on register          |
