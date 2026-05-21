# Portfolio — React + Raw CSS + Redux
Converted from portfolio-gray.html — exact same design, gray theme.

## Stack
- **React 18** + **Vite**
- **Redux Toolkit** — state (auth + projects)
- **React Router v6** — routing
- **Axios** — API calls (proxied to backend)
- **Raw CSS** — no framework, exact match to original HTML

## Folder Structure
```
src/
├── store.js              ← Redux store + all slices + axios API
├── App.jsx               ← routes + ProtectedRoute
├── main.jsx              ← entry point
├── index.css             ← all styles (exact copy of HTML theme)
├── components/
│   ├── Navbar.jsx        ← sticky nav + scroll spy on home
│   ├── Footer.jsx
│   ├── Hero.jsx          ← hero section
│   ├── Skills.jsx        ← skill bars
│   ├── Experience.jsx    ← experience timeline
│   ├── Education.jsx
│   ├── Projects.jsx      ← API-driven, fallback to static data
│   ├── Services.jsx
│   ├── Testimonials.jsx
│   └── Contact.jsx       ← form connected to backend
└── pages/
    ├── HomePage.jsx      ← assembles all sections
    ├── LoginPage.jsx     ← admin only login
    └── DashboardPage.jsx ← CRUD projects + profile edit
```

## Pages & Routes
| Route        | Page          | Auth     |
|--------------|---------------|----------|
| /            | Home          | Public   |
| /login       | Admin Login   | Public   |
| /dashboard   | Dashboard     | Required |

## Setup

### 1. Start the backend (port 5000)
```bash
cd portfolio-backend
npm install
mkdir uploads
npm run dev
```

### 2. Create your admin account (run once)
```bash
cd portfolio-backend
node seed.js
# Default: admin@johndoe.com / admin123456
# Edit seed.js to change these before running
```

### 3. Start the frontend
```bash
cd portfolio-gray-react
npm install
npm run dev
# Opens at http://localhost:5173
```

### 4. Login
Go to `http://localhost:5173/login` and sign in with the admin credentials from seed.js.

## What each section does
| Section      | Data source                          |
|--------------|--------------------------------------|
| Hero         | Static (edit Hero.jsx)               |
| Skills       | Static (edit Skills.jsx)             |
| Experience   | Static (edit Experience.jsx)         |
| Education    | Static (edit Education.jsx)          |
| Projects     | **API** — falls back to static data  |
| Services     | Static (edit Services.jsx)           |
| Testimonials | Static (edit Testimonials.jsx)       |
| Contact      | **API** — sends to backend           |

## To customize static content
Edit the data arrays at the top of each component file.
For example to change your name, edit `Hero.jsx`.
