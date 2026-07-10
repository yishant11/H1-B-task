# H-1B Wage Level Analyzer

A production-quality full-stack web application that helps employers, recruiters, and international job applicants analyze H-1B job offers by comparing offered salaries against prevailing wage data.

> ⚠️ **Disclaimer:** This tool provides informational analysis based on prevailing wage data. It is not legal advice and does not predict USCIS decisions.

---

## 🛠️ Tech Stack

### Frontend
- React 18 + Vite
- Tailwind CSS 3
- React Router v6
- React Hook Form
- Recharts
- Axios
- React Hot Toast

### Backend
- Node.js + Express
- MongoDB + Mongoose
- express-validator

---

## 📁 Project Structure

```
h1-b/
├── frontend/               # React + Vite application
│   ├── src/
│   │   ├── api/            # Axios instance & service functions
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Route pages
│   │   ├── App.jsx         # Router setup
│   │   ├── main.jsx        # Entry point
│   │   └── index.css       # Tailwind + design system
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
│
├── backend/                # Express API server
│   ├── config/             # Database connection
│   ├── controllers/        # Route handlers
│   ├── models/             # Mongoose schemas
│   ├── routes/             # Express routes
│   ├── services/           # Business logic
│   ├── utils/              # Pure utility functions
│   ├── seed/               # Database seeding script
│   ├── server.js           # Entry point
│   ├── .env                # Environment variables
│   └── package.json
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (running locally or a cloud instance)

### 1. Backend Setup

```bash
cd backend
npm install
npm run seed    # Seeds 200+ wage records
npm run dev     # Starts on port 5000
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev     # Starts on port 5173 (proxies /api to :5000)
```

### 3. Open the App

Visit **http://localhost:5173** in your browser.

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/wages` | List all wage records (paginated) |
| `GET` | `/api/wages/search` | Search wages by state, city, jobTitle |
| `GET` | `/api/wages/states` | Distinct states |
| `GET` | `/api/wages/cities?state=` | Distinct cities for a state |
| `GET` | `/api/wages/jobtitles` | Distinct job titles |
| `POST` | `/api/analyze` | Analyze a salary offer |
| `GET` | `/api/history` | List previous analyses |
| `GET` | `/api/history/stats` | Aggregated statistics |
| `DELETE` | `/api/history/:id` | Delete an analysis |
| `GET` | `/api/health` | Health check |

---

## 📊 Seed Data

The seed script generates **200 wage records**:
- **10 States:** California, Texas, Washington, New York, Florida, Virginia, Illinois, Ohio, North Carolina, Georgia
- **20 Cities:** 2 cities per state
- **10 Occupations:** Software Developer, Data Scientist, DevOps Engineer, QA Engineer, Business Analyst, Project Manager, Mechanical Engineer, Electrical Engineer, Civil Engineer, Database Administrator

Wages are adjusted by state-level cost-of-living multipliers and city premiums.

---

## 🎨 Features

- **Dashboard:** Submit job offers with form validation
- **Analysis:** Detailed results with wage level matching, risk badge, and charts
- **History:** Browse, search, filter, and delete past analyses
- **Wage Explorer:** Browse the entire prevailing wage database
- **Charts:** Salary vs wage levels, risk distribution, top job titles, avg salary by state
- **Responsive:** Mobile-first design with Tailwind CSS
- **Dark Theme:** Modern glassmorphism UI with gradient accents
- **Toast Notifications:** Success and error feedback

---

## 📝 License

MIT
