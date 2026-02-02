# Kiddoo - Query Management System

A full-stack web application for managing user queries with admin oversight. Built with React, Node.js, Express, and MySQL.

---

## 📁 Project Structure

```
Kiddoo/
├── frontend/          # React + TypeScript + TailwindCSS
├── backend/           # Node.js + Express API
├── database/          # MySQL schema and setup
├── .gitignore
└── README.md
```

---

## ✨ Features

### **User Features**
- 🔐 Dual OTP Authentication (Email + Mobile)
- 📝 Submit and track queries
- 👤 User profile management
- 📊 Personal query history dashboard
- 🔔 Real-time status updates

### **Admin Features**
- 🛡️ Secure admin authentication (bcrypt hashed passwords)
- 📋 View all user queries
- ✅ Update query statuses (Pending → In Progress → Resolved)
- 📄 Paginated query table (8 items per page)
- 📱 Responsive admin dashboard

### **Design**
- 🎨 Premium Tailwind CSS styling
- 🌈 Glassmorphism effects and gradient accents
- 📱 Fully responsive (mobile + desktop)
- ⚡ Smooth animations and hover effects

---

## 🚀 Getting Started

### **Prerequisites**
- Node.js (v14+)
- MySQL (v5.7+)
- npm or yarn

### **1. Database Setup**

1. Open MySQL Workbench or command line
2. Run the SQL script:
   ```bash
   mysql -u root -p < database/database.sql
   ```
   Or manually execute `database/database.sql` in MySQL Workbench.

3. Verify the following tables are created:
   - `users`
   - `queries`
   - `otp`
   - `admins`

### **2. Backend Setup**

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASS=your_mysql_password
DB_NAME=query_management
JWT_SECRET=your_super_secret_jwt_key_here
OTP_EXPIRY=60
MAX_OTP_ATTEMPTS=5
```

Start the server:
```bash
npm start
```

The API will run on **http://localhost:5000**

### **3. Frontend Setup**

```bash
cd frontend
npm install
npm run dev
```

The app will run on **http://localhost:5173**

---

## 🔐 Admin Access

1. Navigate to: **http://localhost:5173/admin/signup**
2. Register your first admin account
3. Log in at: **http://localhost:5173/admin/login**

---

## 📡 API Endpoints

### **Authentication**
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login (sends OTP)
- `POST /api/auth/verify-otp` - Verify dual OTP
- `POST /api/auth/resend-otp` - Resend OTPs

### **User Queries**
- `POST /api/query/submit` - Submit a new query (protected)
- `GET /api/query/my-queries` - Get user's queries (protected)
- `GET /api/user/profile` - Get user profile (protected)

### **Admin**
- `POST /api/admin/signup` - Admin registration
- `POST /api/admin/login` - Admin login
- `GET /api/admin/queries` - Get all queries
- `PUT /api/admin/query/:id/status` - Update query status

---

## 🛠️ Tech Stack

### **Frontend**
- React 18
- TypeScript
- Tailwind CSS
- React Router
- Lucide Icons
- Vite

### **Backend**
- Node.js
- Express.js
- MySQL2
- JWT (jsonwebtoken)
- bcrypt
- dotenv
- cors

### **Database**
- MySQL

---

## 📝 Environment Variables

### Backend (`.env`)
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASS=
DB_NAME=query_management
JWT_SECRET=your_super_secret_jwt_key_here
OTP_EXPIRY=60
MAX_OTP_ATTEMPTS=5
```

---

## 🎯 Usage Flow

1. **User Signup**: Enter details → Receive dual OTP (email + mobile) → Verify → Login
2. **Submit Query**: Authenticated users can submit queries from the dashboard
3. **Admin Review**: Admin logs in → Views all queries → Updates query status
4. **User Tracking**: Users see updated status in their dashboard

---

## 🛡️ Security Features

- 🔐 JWT-based authentication
- 🔒 Bcrypt password hashing
- ⏱️ OTP expiry (60 seconds)
- 🚫 Protected API routes
- 🔑 Secure admin authentication

---

## 📂 Database Schema

### **users**
- `id`, `full_name`, `age`, `gender`, `qualification`, `college_name`, `location`, `mobile_number`, `email`, `status`, `created_at`

### **queries**
- `id`, `user_id`, `query_text`, `query_id`, `status`, `created_at`

### **otp**
- `id`, `user_id`, `email_otp`, `mobile_otp`, `expires_at`, `attempt_count`, `created_at`

### **admins**
- `id`, `full_name`, `email`, `password`, `created_at`

---

## 📸 Screenshots

### User Login
- Dual OTP verification interface with animated background

### Admin Dashboard
- Paginated query table with status management

---

## 👨‍💻 Development

### Run Backend in Dev Mode
```bash
cd backend
npm run dev
```

### Build Frontend for Production
```bash
cd frontend
npm run build
```

---

## 🐛 Troubleshooting

### MySQL Connection Error
- Verify `.env` credentials
- Ensure MySQL is running
- Check database name matches

### OTP Not Received (Simulation)
- OTPs are logged to the backend console
- Check terminal output for development testing

### Port Already in Use
- Change `PORT` in `.env`
- Kill existing processes on port 5000 or 5173

---

## 📄 License

This project is for educational purposes.

---

## 🙏 Acknowledgments

- Tailwind CSS for the styling framework
- Lucide Icons for beautiful iconography
- React Router for seamless navigation

---

**Built with ❤️ for efficient query management**
