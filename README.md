# BlueBird - Outdoor Gear Storefront

A full-stack web store for a fictional outdoor-gear brand called BlueBird, built with Node.js, Express, and EJS. Shoppers can browse products by category and manage a shopping cart, with cart state persisted server-side via sessions.

## Description

BlueBird lets visitors browse ten outdoor-gear categories (tents, chairs, backpacks, flashlights, jackets, pants, boots, sleeping bags, GPS, and miscellaneous gear), view each category's products in a grid, add items to a cart, and review/adjust quantities on a dedicated cart page. The server renders all pages using EJS templates and serves static assets (images, stylesheets, client-side scripts) directly. Cart contents are tied to the visitor's session rather than the browser's local storage, so the cart is managed server-side.

## Features

- Category browsing - a sidebar of 10 product categories; selecting one updates the page and displays that category's products
- Product grid - each product is shown with an image and name, with an "add to cart" action
- Session-backed cart - cart contents persist for the duration of the visitor's session (30-minute cookie lifetime) rather than relying on browser localStorage
- Dedicated cart page - lists every item in the cart with quantity controls
- Server-side rendering - all pages are rendered with the EJS view engine rather than shipped as static HTML
- Static asset serving - images, CSS, and client-side JS are served from a public directory
- JSON and URL-encoded body parsing built in, ready for form submissions or fetch/AJAX requests
- Modular routing - home and cart functionality are split into their own router modules
- Live-reload development mode via nodemon

## Tech Stack

- Runtime: Node.js
- Framework: Express 5 (https://expressjs.com/)
- Templating: EJS (https://ejs.co/)
- Sessions: express-session (https://www.npmjs.com/package/express-session)
- Dev tooling: nodemon (https://www.npmjs.com/package/nodemon)

## Project Structure

```
.
|-- server.js               # App entry point: middleware, view engine, routes
|-- package.json
|-- data/
|   `-- data.js               # Category & product data (exports categories)
|-- routes/
|   |-- home.routes.js         # Routes mounted at /home
|   `-- cart.routes.js         # Routes mounted at /cart
|-- views/
|   |-- home.ejs                # Storefront template
|   `-- cart.ejs                 # Cart page template
`-- public/                 # Static assets
    |-- images/                  # Product photos, logo, icons
    |-- styles/                   # Stylesheets
    `-- scripts/                    # Client-side JavaScript
```

## Requirements

- Node.js (LTS recommended)
- npm

## Installation

```bash
git clone <this-repo-url>
cd <repo-folder>
npm install
```

## Usage

```bash
# Production / normal start
npm start

# Development, with auto-restart on file changes
npm run start:dev
```

By default the server listens on port 3000 (or the PORT environment variable, if set). Once running:

```
http://localhost:3000/home   # Storefront
http://localhost:3000/cart    # Cart page
```

## Environment Variables

| Variable | Description                          | Default |
|----------|---------------------------------------|---------|
| PORT     | Port the server listens on            | 3000    |

## Data

All catalog data lives in `data/data.js` as a single object with a `categories` array, each holding a name and a list of products (name + image). To add or edit products, edit this file directly, no other code changes are needed.

## Security Note

`server.js` currently uses a hardcoded session secret. Before deploying this anywhere beyond local development, move the session secret into an environment variable (e.g. `process.env.SESSION_SECRET`) and keep it out of version control.

## License

This project is licensed under the ISC License, as specified in `package.json`.
