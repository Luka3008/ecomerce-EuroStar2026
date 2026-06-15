# E-commerce REST API (EuroStar2026)

Description
- Simple in-memory REST API for an e-commerce checkout flow. Built with Express and JavaScript.

Installation
1. Install dependencies:

```bash
npm install
```

How to Run

```bash
npm start
# server runs at http://localhost:3000
```

Rules
- Checkout accepts only `cash` or `credit_card`.
- Paying with `cash` gives a 10% discount.
- Only authenticated users can perform checkout.

Existent Data
- Users (3):
  - alice / password1
  - bob / password2
  - carol / password3
- Products (3):
  - id:1 T-shirt price: 19.99
  - id:2 Mug price: 9.5
  - id:3 Sticker Pack price: 4.0

How to Use the Rest API

- Healthcheck
  - GET /health -> { status: 'ok' }

- Register
  - POST /auth/register
  - Body: { "username": "joe", "password": "secret" }

- Login
  - POST /auth/login
  - Body: { "username": "alice", "password": "password1" }
  - Response: { "token": "..." }

- Checkout
  - POST /checkout
  - Headers: `Authorization: Bearer <token>`
  - Body: { "paymentMethod": "cash|credit_card", "items": [{"productId":1, "quantity":2}] }

- Swagger UI
  - GET /docs -> interactive API documentation
# ecomerce-EuroStar2026