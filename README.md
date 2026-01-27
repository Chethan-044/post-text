
# 🧠 MERN Backend Project – User Auth, Posts & Profile Upload

This project is a **Node.js + Express + MongoDB** backend application demonstrating key backend skills such as **authentication, CRUD operations, and file uploads**.  
It uses **EJS** for a minimal UI, focusing mainly on backend functionality and logic.

---

## 🚀 Features

### 🔐 **Authentication**
- User **registration**, **login**, and **logout** using **JWT (JSON Web Token)**.
- Passwords are hashed using **bcrypt** before saving.
- Protected routes to ensure secure access...

### 🧾 **Post Management**
- Users can **create**, **edit**, **like**, and **view** text-based posts.
- Each post is tied to a registered user.
- Validation ensures proper data handling.

### 🖼️ **Profile Picture Upload**
- Integrated **Multer** with **disk storage** to allow users to upload or update their **profile pictures**.
- Uploaded images are stored in a local directory (e.g., `/uploads`).
- Each user’s profile image is accessible and displayed on their account page.

### 🎨 **Frontend (EJS)**
- Simple and clean **EJS** templates.
- Focused design to highlight backend operations rather than UI aesthetics.

---

## 🛠️ **Tech Stack**

| Layer | Technology |
|--------|-------------|
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB (Mongoose ODM) |
| **Templating Engine** | EJS |
| **Authentication** | JWT (JSON Web Token) |
| **File Upload** | Multer (Disk Storage) |
| **Other Tools** |  bcrypt, cookie-parser |

---

