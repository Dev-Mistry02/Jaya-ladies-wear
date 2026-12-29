# Jaya Ladies Wear

A full-stack MERN women's fashion commerce platform with a responsive customer storefront and admin product-management interface.

## Requirements
- Node.js 18+
- MongoDB Community Server or MongoDB Atlas
- npm
- A Cloudinary account for product image uploads

## Local setup
1. Install dependencies:
   ```bash
   npm install
   npm install --prefix client
   npm install --prefix server
   ```
2. Copy `server/.env.example` to `server/.env` and configure MongoDB and Cloudinary:
   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/jaya_ladies_wear
   CLIENT_URL=http://localhost:5173
   PORT=5000
   CLOUDINARY_CLOUD_NAME=
   CLOUDINARY_API_KEY=
   CLOUDINARY_API_SECRET=
   CLOUDINARY_UPLOAD_FOLDER=jaya-ladies-wear
   ```
3. Seed the initial demo catalog:
   ```bash
   npm run seed
   ```
4. Start both applications:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:5173`. The API runs at `http://localhost:5000/api`.

## Production build
```bash
npm run build
```
Deploy `client/dist` to a static host or CDN and set `VITE_API_URL` to the public API URL. Deploy `server` to Node hosting, set production environment variables, and use HTTPS. Configure MongoDB Atlas network access.

The frontend uses `https://jaya-backend-fofo.onrender.com/api` by default. Set `VITE_API_URL` in `client/.env` only when using a different backend.

For LAN/mobile access to a locally running backend, set `VITE_API_URL` to `http://<computer-lan-ip>:5000/api`, start the Vite development server with the host configured in `client/vite.config.js`, restart the API, and allow ports `5173` and `5000` through the firewall.

## Environment and secrets
- Never commit `server/.env`.
- Never expose `CLOUDINARY_API_SECRET` in the React client.
- Keep API credentials in server environment variables.
- Rotate credentials immediately if they may have been exposed.

## Project structure
- `client/src/components` - reusable storefront UI
- `client/src/pages` - customer and admin screens
- `client/src/context` - shared cart and wishlist state
- `client/src/services` - Axios API client
- `server/src/models.js` - Mongoose schemas
- `server/src/index.js` - Express REST API
- `server/src/seed.js` - demo data seeder

## API
The REST API includes product/category CRUD, orders, coupon validation, customer management and admin analytics.

## Cloudinary
Product photos are uploaded through `POST /api/uploads` by the server. The upload folder is read from `CLOUDINARY_UPLOAD_FOLDER`. Use `GET /api/uploads/cloudinary-status` to verify credential connectivity.
