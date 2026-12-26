# 🍽️ Mayuri Online: Canteen Ordering (MERN)

[![CI](https://github.com/VanshikaSharma16/canteen-management-system-mern-stack/actions/workflows/ci.yml/badge.svg)](https://github.com/VanshikaSharma16/canteen-management-system-mern-stack/actions/workflows/ci.yml)

**[▶ Try it live](https://mayuri-canteen.vercel.app)** (the free server sleeps when idle, so the menu can take up to a minute to load the first time)

A full-stack ordering app for a college or office canteen. Customers sign up, fill a cart from the menu, pay, and watch their order move from **Placed → Preparing → Ready → Collected**. Kitchen staff get their own dashboard to work through incoming orders and mark dishes as sold out.

## Features

**Customers**
- Sign up and log in (passwords hashed with bcrypt, sessions with JWT)
- Browse the menu by category and add several items to the cart
- Checkout with UPI, card or cash at the counter (demo payment, nothing is charged)
- Live order page that updates on its own as the kitchen works, plus a full order history
- Cancel an order until the kitchen starts on it

**Kitchen staff**
- Dashboard with Placed, Preparing and Ready columns that refreshes every few seconds
- Move each order to its next step, or cancel it
- Mark menu items sold out or back in stock; customers can't order sold-out items

**Under the hood**
- Prices and totals are always worked out on the server, never trusted from the browser
- Strict order status rules (an order can't skip from Placed to Ready)
- Role-based access: customers only see their own orders; only staff can change statuses
- Rate-limited login and sign-up
- 13 API tests run against a real in-memory MongoDB, and 7 frontend tests, on every push

## Tech stack

| | |
|---|---|
| **Frontend** | React 19, Vite, React Router, Tailwind CSS, Vitest |
| **Backend** | Node.js, Express 5, MongoDB with Mongoose, JWT, bcrypt |
| **Testing and CI** | Node test runner, Supertest, mongodb-memory-server, GitHub Actions |
| **Hosting** | Vercel (frontend), Render (API), MongoDB Atlas |

## Run it locally

You need Node.js 20 or newer. No MongoDB install is needed: without `MONGODB_URI` the API starts a temporary in-memory database.

```bash
# Terminal 1: the API on http://localhost:5050
cd backend
cp .env.example .env    # sets a demo staff login: staff@mayuri.test / change-me-please
npm install
npm run dev
```

```bash
# Terminal 2: the website on http://localhost:5173
cd frontend
npm install
npm run dev
```

Sign up as a customer to order, and log in with the staff account in another browser window to run the kitchen.

## Tests

```bash
cd backend && npm test     # API: accounts, menu, prices, permissions, status rules
cd frontend && npm test    # cart maths and sign-up checks
```

## API

| Method | Path | Who | What |
|---|---|---|---|
| `POST` | `/api/auth/signup` | anyone | Create a customer account |
| `POST` | `/api/auth/login` | anyone | Log in, get a token |
| `GET` | `/api/auth/me` | logged in | The current user |
| `GET` | `/api/menu` | anyone | The menu |
| `PATCH` | `/api/menu/:id` | staff | Mark an item sold out or in stock |
| `POST` | `/api/orders` | customer | Place an order |
| `GET` | `/api/orders/mine` | customer | Your orders |
| `GET` | `/api/orders/:id` | owner or staff | One order |
| `POST` | `/api/orders/:id/cancel` | owner | Cancel while still Placed |
| `GET` | `/api/orders` | staff | Kitchen queue (`?scope=all` for recent orders) |
| `PATCH` | `/api/orders/:id/status` | staff | Move an order to its next status |
| `GET` | `/api/health` | anyone | Server and database status |

## Project structure

```
backend/
├── src/
│   ├── app.js            # Express app: routes and error handling
│   ├── server.js         # connects to MongoDB, adds the menu, starts the server
│   ├── models/           # User, MenuItem, Order, Counter
│   ├── routes/           # auth, menu, orders
│   └── middleware/auth.js
└── test/api.test.js
frontend/src/
├── context/              # logged-in user, menu and cart
├── lib/                  # API client, cart maths, order helpers
├── pages/                # My orders, kitchen dashboard
├── browseMenu/ cart/ payment/ status/ loginSignup/
└── components/
render.yaml               # one-click Render setup for the API
```

## Deploy

1. **Database:** create a free cluster on MongoDB Atlas and copy its connection string.
2. **API:** in Render choose **New → Blueprint** and pick this repository. Fill in `MONGODB_URI`, `STAFF_EMAIL`, `STAFF_PASSWORD`, and `ALLOWED_ORIGINS` (your Vercel address).
3. **Website:** import the repository in Vercel with **Root Directory** `frontend`, and set `VITE_API_URL` to your Render address.
