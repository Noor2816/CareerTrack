# CareerTrack – Your Career Journey, Organized

A MERN Stack Career Management Application

**Developer:** Noorjahan Shaik  
**GitHub Repository:** https://github.com/Noor2816/CareerTrack

---

## 1. Project Overview

CareerTrack is a web-based career management platform developed using the MERN stack. It helps students and job seekers organize their career development activities in one place.

Users can manage career goals, follow learning roadmaps, explore job opportunities, and analyze how well their skills match job requirements.

### Problem Statement

Students and job seekers often find it difficult to organize career goals, track learning progress, and identify suitable job opportunities using separate platforms.

### Proposed Solution

CareerTrack provides a centralized platform to manage career goals, learning roadmaps, job searches, and skill-based job-fit analysis.

---

## 2. Features and Functionality

- **User Registration and Login:** Secure user authentication.
- **JWT Authentication:** Token-based authentication for protected resources.
- **Career Dashboard:** Centralized overview of career activities.
- **Career Goals Management:** Create and manage career goals.
- **Learning Roadmap:** Organize learning activities and track progress.
- **Job Search:** Search and explore job opportunities.
- **Job Fit Analysis:** Analyze job suitability based on user skills.
- **User Profile Management:** Manage personal and professional information.

---

## 3. Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| Version Control | Git, GitHub |

---

## 4. Application Architecture

CareerTrack follows a client-server architecture.

### Architecture Flow

User  
↓  
React Frontend  
↓  
Express.js REST API  
↓  
Node.js Backend  
↓  
Mongoose  
↓  
MongoDB Database

### Component Responsibilities

- **React.js:** Handles the user interface and frontend interactions.
- **Node.js:** Executes backend application logic.
- **Express.js:** Handles API routes and HTTP requests.
- **MongoDB:** Stores application data.
- **Mongoose:** Provides database modeling and interaction.
- **JWT:** Supports authentication and protected API access.
- **bcryptjs:** Handles password hashing.

---

## 5. Project Structure

```text
CareerTrack/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   └── ...
│   └── package.json
│
├── server/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── .gitignore
├── README.md
└── package-lock.json
```

---

## 6. Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js
- npm
- MongoDB or a MongoDB Atlas account
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/Noor2816/CareerTrack.git
cd CareerTrack
```

### Step 2: Install Backend Dependencies

```bash
cd server
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file inside the `server` directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the example values with your own configuration.

**Important:** Never upload your `.env` file, database credentials, or secret keys to GitHub.

### Step 4: Install Frontend Dependencies

Open another terminal:

```bash
cd CareerTrack/client
npm install
```

---

## 7. Running the Application

### Start the Backend

In the first terminal:

```bash
cd CareerTrack/server
node server.js
```

The backend runs on port 5000 by default when configured accordingly.

### Start the Frontend

In a second terminal:

```bash
cd CareerTrack/client
npm run dev
```

Open the local development URL displayed by Vite in your bed here.

Suggested screenshots:

1. Login and Registration Page
2. CareerTrack Dashboard
3. Career Goals Page
4. Learning Roadmap Page
5. Job Search Results
6. Job Fit Analysis Page
7. User Profile Page

--

## 8. Testing and Debugging

The major application workflows were tested to verify that the frontend, backend APIs, authentication, and MongoDB database work correctly.

| Test Scenario | Expected Result | Actual Result |
|---|---|---|
| User Registration | User account should be created with valid details. | Completed – Working correctly |
| User Login | Valid credentials should allow login. | Completed – Working correctly |
| Invalid Login | Invalid credentials should display an appropriate error. | Completed – Error handling verified |
| Protected API | Unauthorized requests should be rejected. | Completed – Authentication verified |
| Career Goals | Users should be able to manage their career goals. | Completed – Working correctly |
| Learning Roadmap | Roadmap information should load correctly. | Completed – Working correctly |
| Job Search | Relevant job results should be displayed. | Completed – Working correctly |
| Job Fit Analysis | Job suitability should be analyzed based on user skills. | Completed – Working correctly |
| Database Operations | Application data should be stored and retrieved correctly. | Completed – MongoDB operations verified |

The application workflows were tested during development. Authentication, API responses, frontend functionality, and database operations were checked to ensure the application works as expected.

---

## 9. AI Development Experience – Code0

The Code0 VS Code Extension was used as an AI-assisted development tool during the development of CareerTrack.

**Extension:** [Code0 – VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=frigga.code0)

Code0 assisted with understanding the existing codebase, analyzing application functionality, identifying missing features, planning implementation, and reviewing proposed code changes.

### Development Activities

| Activity | How Code0 Helped | Independent Verification | Final Outcome |
|---|---|---|---|
| Repository and Codebase Inspection | Helped inspect the project structure and understand the React/Vite frontend and Express/Node.js backend. | Reviewed project folders and source files in VS Code. | Understood the application architecture and code organization. |
| Existing Functionality Analysis | Helped analyze existing features, including CRUD operations, job search, application management, and dashboard functionality. | Checked relevant frontend components, backend routes, and database-related files. | Identified existing functionality and areas requiring improvement. |
| Feature Gap Analysis | Helped identify missing features such as authentication, user profiles, career goals, learning roadmaps, and Job Fit Analysis. | Compared suggestions with project requirements and existing implementation. | Identified features needed for a more complete career management platform. |
| Application Architecture and Implementation Planning | Assisted in planning authentication, user-specific data, career goals, roadmaps, and dashboard functionality. | Reviewed the proposed implementation approach against the existing project structure. | Established a clearer implementation plan. |
| Authentication Code Review and Debugging | Helped review authentication-related code, including environment variables, JWT handling, user ID consistency, protected routes, and password security. | Checked the actual code and tested authentication and protected API behavior. | Improved understanding of authentication and identified areas requiring verification. |

All AI-generated suggestions were reviewed rather than accepted blindly. The implementation was checked independently, and application functionality was verified through testing.
-


---

---

## 11. GitHub Repository

**Project Repository:**

https://github.com/Noor2816/CareerTrack

The repository contains the frontend, backend, and project documentation.

---

## 12. Developer

**Noorjahan Shaik**

MERN Stack Project – CareerTrack
## Screenshots

### 1. Login Page
![Login Page](screenshots/login.png)

### 2. Career Dashboard
![Dashboard](screenshots/dashboard.png)

### 3. User Profile
![Profile](screenshots/profile.png)

### 4. Career Goals
![Career Goals](screenshots/career-goals.png)

### 5. Learning Roadmap
![Learning Roadmap](screenshots/roadmap.png)

### 6. Job Fit Analysis
![Job Fit Analysis](screenshots/job-fit.png)
## AI Development Experience – Code0

During the development of CareerTrack, I used **Code0**, an AI-powered VS Code extension, to understand the existing codebase, analyze application functionality, identify missing features, plan the application architecture, and review implementation suggestions.

Code0 helped me improve my understanding of the project structure and explore possible solutions to development challenges. I treated its suggestions as guidance rather than accepting them automatically. I reviewed the recommendations, checked the relevant code, and verified application behavior during development.

### Specific Tasks Performed Using Code0

**1. Repository and Codebase Inspection**

- Used Code0 to inspect the existing CareerTrack repository and understand its folder structure.
- Reviewed the React/Vite frontend and Express/Node.js backend organization.
- Identified relevant files and existing application components.

**How it helped:** It provided a clearer understanding of the existing codebase and helped identify where different features were organized.

**2. Existing Application Functionality Analysis**

- Used Code0 to analyze existing functionality, including application CRUD operations, dashboard analytics, job search and filtering, and job application tracking.
- Reviewed the REST API and MongoDB/Mongoose integration.

**How it helped:** It helped me understand the existing functionality and identify areas that required further development or improvement.

**3. Feature Gap Analysis**

- Asked Code0 to identify missing features based on the intended CareerTrack requirements.
- Reviewed suggestions related to user authentication, user profiles, career goals, Job Fit Analysis, skill-gap detection, and personalized learning roadmaps.

**How it helped:** It helped organize the remaining development work and prioritize important application features.

**4. Application Architecture and Implementation Planning**

- Used Code0 to discuss a phased implementation plan for JWT authentication, user-specific application management, profile management, career goals, Job Fit Analysis, and learning roadmaps.
- Reviewed how these features could fit into the existing frontend and backend architecture.

**How it helped:** It provided a structured development approach and helped me understand how different modules could work together.

**5. Reviewing and Debugging Authentication Suggestions**

- Used Code0 to review proposed authentication-related implementation changes.
- Examined potential issues involving environment variables, JWT imports, user ID consistency, authentication context, protected routes, and password-data exposure.
- Reviewed the suggestions before accepting or applying changes.

**How it helped:** It encouraged critical review of AI-generated code and helped identify issues that needed correction or further verification.

### Independent Verification and Learning

I did not blindly rely on AI-generated suggestions. I reviewed the proposed changes, checked the relevant project files, and tested the application's major workflows during development.

Using Code0 helped me understand an existing codebase, analyze requirements, plan features, and critically evaluate AI-generated development suggestions. I remained responsible for the implementation decisions, debugging, and verification of the application.

Code0 was used as a development assistant, while the final application decisions and testing were performed through my own review and development work.
