# NextAuth Authentication System (GitHub + Google + Credentials + MongoDB)

A complete authentication system built with **Next.js 16**, **NextAuth.js**, and **MongoDB**.  
This project includes modern auth options:

✅ GitHub Login  
✅ Google Login  
✅ Credentials Login (Email + Password)  
✅ Password Hashing (bcrypt)  
✅ MongoDB Database Storage  
✅ Protected Dashboard (session based)  
✅ JWT Strategy  
✅ User Model + Signup API  

---

## 🚀 Tech Stack

- Next.js 16 (App Router)
- NextAuth.js
- MongoDB Atlas
- Mongoose
- Bcrypt.js
- React

---

## 🔗 Live Demo

**Live Project:**  
https://nextjs-auth-system-sand.vercel.app


## 🔐 Features

### ✅ 1. Signup  
- Name, email, password  
- Password gets hashed using **bcrypt**  
- User saved in MongoDB

### ✅ 2. Login  
Three methods:
- Login with **GitHub**
- Login with **Google**
- Login with **Credentials** (compares hashed password)

### ✅ 3. Protected Dashboard  
Accessible only when authenticated (`useSession`)

### ✅ 4. JWT Session  
- NextAuth session strategy → `jwt`
- Stores user ID, name, email

---

## 📁 Project Structure
src/ ├── app/ │   ├── login/ │   │    └── page.js │   ├── signup/ │   │    └── page.js │   ├── dashboard/ │   │    └── page.js │   └── api/ │        ├── auth/[...nextauth]/route.js │        └── signup/route.js ├── lib/ │    └── mongodb.js ├── models/ │    └── User.js └── component/ └── Provider.js

---

## ⚙️ Environment Variables

Create **.env.local**:

GITHUB_ID=your_id GITHUB_SECRET=your_secret

GOOGLE_ID=your_id GOOGLE_SECRET=your_secret

MONGODB_URI=your_connection_string MONGODB_DB=authpractice

NEXTAUTH_URL=http://localhost:3000 NEXTAUTH_SECRET=your_secret_key

---

## ▶️ How to Run

npm install npm run dev

---

## ✅ Screenshots

- Login Page  
- Signup Page  
- Dashboard  
- MongoDB User Document  

(Add later)

---

## 🔥 Why I Built This

To understand real-world authentication system:  
- Database integration  
- Hashed passwords  
- OAuth providers  
- Server-side API  
- Protected routing  
This repo will be used in my future full-stack projects.

---

## 📌 Notes

This is a learning project.  
Next version:  
✅ Profile page  
✅ Update password  
✅ Forgot password  
✅ Role-based auth

---

## 📣 Author

**Aman Legends**  
Frontend Developer  
Next.js | React | JavaScript | motion 


---
