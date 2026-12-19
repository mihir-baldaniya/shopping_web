# Shopping

A full-stack e-commerce web application where users can browse products, create accounts, send inquiries and pay online. Authentication is handled with **JWT**, and payments are processed through **Razorpay**.

## Tech Stack

- **Frontend:** React, Vite
- **Backend:** Node.js, Express
- **Database:** MongoDB
- **Authentication:** JSON Web Token (JWT)
- **Payment Gateway:** Razorpay

## Features

- User registration and login with JWT authentication
- Protected routes using auth middleware
- Product listing and management
- Inquiry / contact form
- Secure online payment with Razorpay
- File uploads for product images

## Folder Structure

```
shopping/
├── Backend/
│   ├── config/            # Database and app configuration
│   ├── controllers/       # Business logic
│   │   ├── inquiry.js
│   │   ├── payment.js
│   │   ├── product.js
│   │   └── user.js
│   ├── middleware/        # Auth (JWT) and other middleware
│   ├── models/            # Database schemas
│   ├── routes/            # API routes
│   │   ├── inquiry.js
│   │   ├── page.js
│   │   ├── payment.js
│   │   ├── product.js
│   │   └── user.js
│   ├── templates/         # Email / message templates
│   ├── uploads/           # Uploaded files (ignored by Git)
│   ├── views/             # Server-rendered views
│   ├── .env               # Environment variables (ignored by Git)
│   ├── demo.js
│   ├── index.js           # Server entry point
│   ├── package-lock.json
│   └── package.json
│
└── Frontend/
    └── shopping-frontend/
        ├── public/        # Static assets
        ├── src/           # React components, pages and logic
        ├── .env           # Frontend environment variables (ignored by Git)
        ├── .gitignore
        ├── .oxlintrc.json
        ├── index.html
        ├── package-lock.json
        ├── package.json
        ├── README.md
        └── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- Razorpay account (for API keys)

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/shopping.git
cd shopping
```

### 2. Backend setup

```bash
cd Backend
npm install
```

Create a `.env` file inside `Backend/`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```3.0

Start the server:

```bash
npm start
```

### 3. Frontend setup

```bash
cd Frontend/shopping-frontend
npm install
```

Create a `.env` file inside `Frontend/shopping-frontend/`:

```env
VITE_API_URL=http://localhost:5000
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

Start the app:

```bash
npm run dev
```

The frontend runs at `http://localhost:5173` by default.

## Authentication (JWT)

1. The user logs in with their credentials.
2. The server returns a signed JWT token.
3. The frontend sends the token in the request header:

```
Authorization: Bearer <token>
```

4. The auth middleware verifies the token before allowing access to protected routes.

## Payment Flow (Razorpay)

1. The frontend asks the backend to create a Razorpay order.
2. The backend creates the order using the Razorpay API and returns the order ID.
3. The Razorpay checkout popup opens on the frontend.
4. After payment, the backend verifies the payment signature.
5. The order is marked as paid.

> Use Razorpay **test keys** during development. Never commit your secret keys to GitHub.

## Environment Variables

| Variable | Location | Description |
|---|---|---|
| `PORT` | Backend | Server port |
| `MONGO_URI` | Backend | MongoDB connection string |
| `JWT_SECRET` | Backend | Secret used to sign JWT tokens |
| `RAZORPAY_KEY_ID` | Backend | Razorpay public key ID |
| `RAZORPAY_KEY_SECRET` | Backend | Razorpay secret key |
| `VITE_API_URL` | Frontend | Backend API base URL |
| `VITE_RAZORPAY_KEY_ID` | Frontend | Razorpay public key ID |

## Security Notes

- `.env` files and `node_modules` are excluded using `.gitignore`.
- Only the Razorpay **Key ID** is used on the frontend. The **Key Secret** stays on the backend.

## License

This project is for learning and personal use.