# 🎓 University Course Management System (UCMS)

A full-stack web application for managing university courses, instructors, student enrollments, and results.  
Built with **Spring Boot + MySQL (backend)** and **React + Material-UI (frontend)**.

---

## 📌 Project Overview
### Purpose
Streamline university course management by enabling **admins** to manage courses, instructors, and results, and allowing **students** to enroll in courses and track their performance.  

### Target Users
- **Admins** → manage courses, instructors, and student results.  
- **Students** → enroll in courses and view results.  

---

## 🏗️ Technical Architecture
### Technology Stack
- **Backend**: Java 17, Spring Boot, Spring Data JPA, MySQL, Lombok  
- **Frontend**: React (Vite + TS), Material-UI (MUI), Axios, React Router  
- **Build Tools**: Maven, Node.js, Vite  

### Architecture Pattern
- Backend: **Layered architecture** (Controller → Service → Repository → DB)  
- Frontend: **Component-based SPA**  
- API: **RESTful JSON endpoints**  

---

## 🗄️ Database Design
### Core Entities
- **User** → id, email, username, password, adminPrivilege  
- **Course** → id, code, title, description, credits, instructorId  
- **Instructor** → id, name, email, phone  
- **Enrollment** → id, studentId, courseId, status, enrolledAt  
- **Result** → id, enrollmentId, marks, grade  

### Key Relationships
- User ↔ Enrollment (1:M)  
- Course ↔ Enrollment (1:M)  
- Instructor ↔ Course (1:M)  
- Enrollment ↔ Result (1:1)  

---

## ⚙️ Core Features
### 👩‍💻 Admin Features
- Manage courses (create/update/delete)  
- Manage instructors  
- View student enrollments  
- Insert/update student results  

### 🎓 Student Features
- Register/login  
- View all courses & enroll/drop  
- View personal enrollments  
- View results (grades)  

---

## 🔌 API Design
### RESTful Endpoints
- **Auth** → `/api/auth/login`, `/api/auth/register`  
- **Courses** → `/api/courses`, `/api/courses/{id}`  
- **Instructors** → `/api/instructors`, `/api/instructors/{id}`  
- **Enrollments** → `/api/enrollments/enroll`, `/api/enrollments/drop`, `/api/enrollments/by-student/{id}`  
- **Results** → `/api/results/by-student/{id}`, `/api/results/upsert`  

### Response Format
- **JSON objects/arrays**  
- DTO-based (`CourseResponse`, `EnrollmentResponse`, etc.)  
- Consistent error body via `GlobalExceptionHandler`  

---

## 🎨 Frontend Architecture
- **Pages**: Auth, Courses, My Courses, Results, Admin Dashboard  
- **Components**: NavBar, AuthLayout, LoginForm, RegisterForm, CourseCard, ProtectedRoute  
- **State**: Local state with React hooks; global auth state with `AuthContext` (localStorage persistence)  
- **Routing**: React Router v6 + `ProtectedRoute` guard (admin-only routes supported)  
- **UX Features**: Responsive design, background images, snackbars, loading spinners, form validation  

---

## ⚡ Performance & Scalability
- **Backend**  
  - JPA fetch joins to avoid N+1 queries  
  - Transactions with `@Transactional(readOnly)`  
- **Frontend**  
  - Axios instance with base URL  
  - Memoization with `useMemo`  
  - Optimized component re-renders  

---

## 🚀 Future Enhancements
- Secure authentication with **BCrypt + JWT**  
- Role-based access control (Spring Security)  
- Pagination & filtering for large datasets  
- Better error logging and monitoring  
- Dockerized deployment & CI/CD pipeline  

---

## ▶️ Getting Started
### Prerequisites
- **Backend**: Java 17, Maven, MySQL  
- **Frontend**: Node.js 18+, npm or yarn  

### Backend Setup
```bash
# Clone the repo
git clone https://github.com/your-username/ucms.git
cd ucms/backend

# Configure DB in src/main/resources/application.yml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/ucms
    username: ucms_user
    password: ucms_pass

# Run backend
mvn spring-boot:run
