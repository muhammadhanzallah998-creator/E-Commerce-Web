# MultiVendor Hub

Frontend-only multi-vendor e-commerce dashboard built with React + Vite, React Router and LocalStorage.

## Run locally
1. Install Node.js (LTS).
2. Extract this ZIP.
3. Open the extracted folder in VS Code.
4. Run `npm install`
5. Run `npm run dev` and open the local URL shown in the terminal.

## Demo access
This starter uses demo LocalStorage authentication (no Firebase connected yet).
- Admin: `admin@demo.com` / `admin123`
- Vendor: `vendor@demo.com` / `vendor123`
- Buyer: `buyer@demo.com` / `buyer123`

You can also register a new account from Sign Up. New vendor accounts start pending and need admin approval in Vendor Management. Vendor products start pending and can be approved from Product Management.

## Included
- Role-based demo login and protected routes
- Admin dashboard, vendor management, buyer management
- Vendor dashboard and own product CRUD
- Admin product approval and CRUD
- Categories, orders, shipping methods, reviews
- Buyer product catalogue, cart, wishlist and checkout demo
- Profile/settings screens
- LocalStorage persistence and responsive layout

## Firebase later
Authentication is deliberately isolated in `src/context/AuthContext.jsx`. When ready, connect Firebase Auth there and replace the demo login/register functions. Business records currently stay in LocalStorage as required for a frontend-only assignment. LocalStorage is not secure server-side authorization and this is a learning/demo starter.
