# PORTEIN HOME — Multi-Page E-Commerce Frontend

Frontend-only React app (Vite + React Router + Tailwind v4 + Framer Motion).
No backend — cart/wishlist/search/filters all run on local state.

## Run it

    cd portein-home
    npm install
    npm run dev

Open the printed local URL (usually http://localhost:5173).

## Build for production

    npm run build
    npm run preview

## What's included

- `/` Home — brand overview, previews of every section, links out to dedicated pages
- `/shop` — full product grid with search, category filter, sort, quick view
- `/categories` — cinematic category discovery grid
- `/category/:slug` — protein, creatine, pre-workout, amino, mass-gainer
- `/product/:slug` — gallery, flavor/size/qty selectors, tabs (description/benefits/ingredients/nutrition), reviews, related products
- `/goals` — Build Muscle, Gain Strength, Recovery, Daily Health, each with recommended products
- `/about` — brand story, mission, values
- `/contact` — contact info + form
- `/faq` — categorized animated accordion
- `/cart` — full cart page + persistent cart drawer (top right, any page)
- `/wishlist` — saved products
- `/search` — dedicated search page (also available as the overlay from the navbar search icon)

## Structure

    src/
      assets/          your uploaded product/lifestyle/social images + hero video
      data/            mock product, category, goal, FAQ, testimonial data
      context/         cart/wishlist/search global state
      components/      Navbar, Footer, ProductCard, CartDrawer, SearchOverlay, etc.
      pages/           one file per route

## Next steps (when you're ready for backend)

- Swap src/data/products.js for real API calls
- Wire /contact form and /cart checkout button to real endpoints
- Add auth if you want accounts/order history
