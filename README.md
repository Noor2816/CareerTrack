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

Open the local development URL displayed by Vite in your browser.

---

## 8. Testing and Debugging

The following major workflows should be tested before submission:

| Test Scenario | Expected Result |
|---|---|
| User Registration | User account should be created with valid details. |
| User Login | Valid credentials should allow login. |
| Invalid Login | Application should display an appropriate error. |
| Protected API | Unauthorized requests should be rejected. |
| Career Goals | Users should be able to manage their goals. |
| Learning Roadmap | Roadmap information should load correctly. |
| Job Search | Relevant job results should be displayed. |
| Job Fit Analysis | Job suitability should be analyzed using user skills. |
| Database Operations | Application data should be stored and retrieved correctly. |

Actual test results, bugs identified, and fixes applied should be documented before submission.

---

## 9. Screenshots and Demonstration

Screenshots of the application will be added here.

Suggested screenshots:

1. Login and Registration Page
2. CareerTrack Dashboard
3. Career Goals Page
4. Learning Roadmap Page
5. Job Search Results
6. Job Fit Analysis Page
7. User Profile Page

---

## 10. AI Development Experience – Code0

The Code0 VS Code Extension is required as part of the Frigga Cloud technical assessment.

**Extension:** https://marketplace.visualstudio.com/items?itemName=frigga.code0

Code0 will be used as an AI-assisted development tool for understanding code, developing components, API implementation, debugging, refactoring, and testing.

### Development Activities

Document 3–5 actual activities performed using Code0.

| Activity | How Code0 Helped | Independent Verification | Final Outcome |
|---|---|---|---|
| Activity 1 | To be completed with actual Code0 usage | To be completed | To be completed |
| Activity 2 | To be completed with actual Code0 usage | To be completed | To be completed |
| Activity 3 | To be completed with actual Code0 usage | To be completed | To be completed |
| Activity 4 (Optional) | To be completed | To be completed | To be completed |
| Activity 5 (Optional) | To be completed | To be completed | To be completed |

All Code0 contributions will be reviewed and independently verified. The developer should be able to explain the implementation and demonstrate the results.

---

## 11. Known Limitations and Future Enhancements

Known limitations in the submitted version will be documented after testing.

Possible future enhancements include:

- Improved input validation and error handling.
- Automated frontend and backend testing.
- Improved job filtering and search functionality.
- More detailed career progress analytics.
- Cloud deployment and application monitoring.

---

## 12. GitHub Repository

**Project Repository:**

https://github.com/Noor2816/CareerTrack

The repository contains the frontend, backend, and project documentation.

---

## 13. Developer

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
