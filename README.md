# 🍽️ Mayuri Online: Canteen Ordering App

A web app for ordering food from a college or office canteen: sign up, browse the menu, build a cart, pay, and follow your order until it's ready.

<!-- Add a screenshot or GIF: docs/screenshot.png -->

## Features

- **Login and sign-up**, with protected pages for signed-in users only
- **Menu browsing** with item details and prices
- **Cart and order summary** with live totals
- **Step-by-step order flow**: Home → Menu → Order → Payment → Status, shown in a progress bar
- **Order status page**: mark an order as ready, or start a new one
- **Remembers you**: the signed-in user and the current order survive a page refresh (saved in `localStorage`)
- About Us, Contact Us and FAQ pages

## Tech stack

- **React 18** with **Vite**
- **React Router** for pages and protected routes
- **React Context** for app-wide user and order state
- **Tailwind CSS** for styling
- **React Icons**

> The frontend is complete. The Node/Express + MongoDB backend is planned, so data is currently stored in the browser.

## Getting started

```bash
cd frontend
npm install
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173).

## Project structure

```
frontend/src
├── context/AppContext.jsx   # user + order state, saved to localStorage
├── components/              # header, footer, menu, order flow bar, protected route…
├── browseMenu/              # menu pages
├── cart/  order/  payment/  status/
├── loginSignup/             # login and sign-up pages
└── data/menuItems.js        # menu data
```

## What I learned

Structuring a multi-page React app with shared state, protected routes and a guided checkout flow.
