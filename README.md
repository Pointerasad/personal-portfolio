# Portfolio Backend — Node.js + Express.js + MongoDB

## Folder Structure
```
portfolio-backend/
├── config/
│   └── db.js                  ← MongoDB connection
├── controllers/
│   ├── authController.js      ← Login, get me
│   ├── userController.js      ← Get/update profile, change password
│   ├── projectController.js   ← Full CRUD projects
│   └── contactController.js   ← Send/manage contact messages
├── middleware/
│   ├── auth.js                ← JWT protect + adminOnly
│   ├── upload.js              ← Multer image upload (5MB limit)
│   └── errorHandler.js        ← Global error handler
├── models/
│   ├── User.js                ← User schema (bcrypt password)
│   ├── Project.js             ← Project schema
│   └── Contact.js             ← Contact message schema
├── routes/
│   ├── authRoutes.js
│   ├── userRoutes.js
│   ├── projectRoutes.js
│   └── contactRoutes.js
├── utils/
│   └── seed.js                ← Create admin account (run once)
├── uploads/                   ← Uploaded images (auto-created)
├── .env                       ← Environment variables
├── .gitignore
├── server.js                  ← Entry point
└── package.json
```

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables
Edit `.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/portfolio_asad
JWT_SECRET=your_very_long_secret_key_here
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### 3. Create admin account (run only once!)
```bash
npm run seed
# or
node utils/seed.js
```
Edit `utils/seed.js` to change your email and password before running.

### 4. Start server
```bash
# Development (auto-reload)
npm run dev

# Production
npm start
```

Server runs at: `http://localhost:5000`

---

## API Endpoints

### Auth — `/api/auth`
| Method | Endpoint        | Access | Description         |
|--------|-----------------|--------|---------------------|
| POST   | /login          | Public | Admin login         |
| GET    | /me             | Auth   | Verify token        |

### User — `/api/user`
| Method | Endpoint             | Access | Description          |
|--------|----------------------|--------|----------------------|
| GET    | /profile             | Auth   | Get my profile       |
| PUT    | /profile             | Auth   | Update profile + avatar |
| PUT    | /change-password     | Auth   | Change password      |

### Projects — `/api/projects`
| Method | Endpoint    | Access | Description                    |
|--------|-------------|--------|--------------------------------|
| GET    | /top        | Public | Top 6 featured projects        |
| GET    | /           | Public | All published (+ ?category=Web)|
| GET    | /my         | Auth   | My own projects                |
| GET    | /:id        | Public | Single project detail          |
| POST   | /           | Auth   | Create project (multipart)     |
| PUT    | /:id        | Auth   | Update project (multipart)     |
| DELETE | /:id        | Auth   | Delete project                 |

### Contact — `/api/contact`
| Method | Endpoint    | Access | Description          |
|--------|-------------|--------|----------------------|
| POST   | /           | Public | Send contact message |
| GET    | /           | Admin  | All messages         |
| PUT    | /:id/read   | Admin  | Mark as read         |
| DELETE | /:id        | Admin  | Delete message       |

---

## How Auth Works (Frontend Integration)

After login, the JWT token is stored in `localStorage` by the frontend.
Every protected request sends it in the header:

```
Authorization: Bearer <token>
```

The `protect` middleware verifies it automatically on every protected route.

---

## Image Uploads

- Images upload to the `/uploads/` folder
- Served statically at `http://localhost:5000/uploads/filename.jpg`
- Max file size: **5MB**
- Allowed types: jpg, jpeg, png, webp, gif
- Old images are automatically deleted when replaced

---

## Notes
- No public registration — admin account is created via `seed.js` only
- All project mutations require the user to own the project
- Contact messages can only be read/deleted by admin
