# 🏫 School Equipment Lending Portal

A full-stack web application built with **React (frontend)** and **.NET 8 Web API (backend)** to manage the borrowing and lending of school equipment such as lab tools, sports kits, musical instruments, and project materials.

---

## 🎯 Objective

To streamline and digitize the school’s manual process of tracking and approving equipment lending by building a simple and efficient full-stack web app.  
This project also includes an **AI-assisted development phase** using tools like ChatGPT to refactor and enhance code quality.

---

## 🚀 Tech Stack

**Frontend:**  
- React (JavaScript)  
- Axios for API calls  
- React Router for navigation  

**Backend:**  
- ASP.NET Core 8 Web API  
- Entity Framework Core  
- SQLite database  

**Tools:**  
- Visual Studio Code  
- Postman (for testing APIs)
- GitHub for version control  

---

## ⚙️ Features

### 👥 User Authentication
- Login/Signup for Students, Staff, and Admins  
- Role-based access (Student, Staff, Admin)  
- Simple token-based login (simulated, no real JWT)

### 🧰 Equipment Management
- Admin can **Add/Delete** equipment  
- Each item includes: name, category, condition, quantity, and availability  

### 📦 Borrowing Requests
- Students, Staff, and Admins can submit borrow requests  
- Admin can approve/reject requests  
- Prevents overlapping bookings for the same item  

### 📊 Dashboard
- Lists all equipment with filters  
- Displays current availability  
- Requests page shows borrow status  

---

## 🧩 Project Structure

