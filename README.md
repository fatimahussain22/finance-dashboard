# FinanceIQ — Personal Finance Dashboard

A full-stack personal finance web app that helps users track income and expenses, visualize spending patterns, and manage their financial health.

## Features
- User authentication (register/login) with JWT
- Add, view, and delete transactions
- Categorize spending (Food, Transport, Bills, etc.)
- Visual analytics with bar charts
- Clean modern UI with dark sidebar layout
- Data stored securely in MongoDB Atlas

## Tech Stack
**Frontend:** React, Vite, Recharts, React Router  
**Backend:** Node.js, Express.js  
**Database:** MongoDB Atlas + Mongoose  
**Auth:** JWT (JSON Web Tokens) + bcrypt password hashing

## Project Structure
```
finance-dashboard/
├── client/         # React frontend
│   └── src/
│       ├── pages/        # Login, Register, Dashboard
│       ├── components/   # Reusable UI components
│       └── context/      # Auth state management
└── server/         # Node.js backend
    ├── models/     # MongoDB schemas (User, Transaction)
    ├── routes/     # API endpoints (auth, transactions)
    └── middleware/ # JWT authentication middleware
```

## Getting Started

### Backend
```bash
cd server
npm install
npm run dev
```

### Frontend
```bash
cd client
npm install
npm run dev
```

### Environment Variables
Create a `.env` file in the server folder:
```
MONGO_URI=your_mongodb_connection_string
PORT=5000
OPENROUTER_API_KEY=your_api_key
```

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |
| GET | /api/transactions | Get all transactions |
| POST | /api/transactions | Add transaction |
| DELETE | /api/transactions/:id | Delete transaction |

## Author
Fatima Hussain — [GitHub](https://github.com/fatimahussain22)
