# HireTrack - Job Application Tracker

HireTrack is a full-stack web application developed using the
MERN stack to help job seekers organize, manage, and monitor
their job applications through a centralized dashboard.

The application provides secure authentication, job application
management, interview tracking, search and filtering, and
interactive visual analytics.

This project was developed as part of the Software Developer
Intern practical assessment for Frigga Cloud.

## Features

### User Authentication
- User registration and login
- JWT-based authentication
- Secure password hashing using bcrypt
- Protected frontend routes
- User-specific data access
- Logout functionality

### Job Application Management
- Add new job applications
- View existing applications
- Edit application details
- Delete applications
- Store company name, position, location and job type
- Maintain application dates, interview dates and notes
- Store external job application links

### Application Status Tracking
- Saved
- Applied
- Interviewing
- Offer
- Rejected

### Dashboard and Analytics
- Total application count
- Status-wise application statistics
- Interactive pie charts
- Bar chart visualization
- Recent applications
- Upcoming interview information

### Search and Filtering
- Search by company name
- Search by job position
- Filter by application status
- Filter by job type

### Interview Management
- View upcoming interviews
- View past interviews
- Track interview dates
- Interview countdown information

### Additional Features
- Responsive user interface
- Form validation
- Error handling
- Loading indicators
- Empty-state messages
- Route-based lazy loading
- Automated backend integration tests

## Technology Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Routing | React Router |
| HTTP Client | Axios |
| Charts | Recharts |
| Icons | Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JSON Web Token (JWT) |
| Password Security | bcryptjs |
| API Security | Helmet, CORS, Express Rate Limit |
| Testing | Jest, Supertest |
| Version Control | Git, GitHub |
| Development Tools | VS Code, Postman, Code0 |

## System Architecture

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[React Router]
    B --> D[Axios HTTP Client]
    D -->|HTTP Requests and JWT| E[Express REST API]
    E --> F[Authentication Middleware]
    F --> G[Job Controllers]
    E --> H[Authentication Controllers]
    G --> I[Mongoose Models]
    H --> I
    I --> J[(MongoDB Atlas)]
    J --> I
    I --> E
    E -->|JSON Response| D
    D --> B
```

The frontend communicates with the backend through REST APIs.
JWT authentication protects private endpoints, while Mongoose
provides database interaction and schema validation.

The backend restricts job application access to the authenticated
owner of each record.

## Project Structure

```text
HireTrack/
|
|-- client/
|   |-- src/
|   |   |-- api/
|   |   |-- components/
|   |   |-- context/
|   |   |-- layouts/
|   |   |-- pages/
|   |   |-- App.jsx
|   |   |-- index.css
|   |   |-- main.jsx
|   |-- .env.example
|   |-- package.json
|   |-- vite.config.js
|
|-- server/
|   |-- config/
|   |-- controllers/
|   |-- middleware/
|   |-- models/
|   |-- routes/
|   |-- tests/
|   |-- .env.example
|   |-- app.js
|   |-- server.js
|   |-- package.json
|
|-- docs/
|   |-- screenshots/
|   |-- code0-usage.md
|   |-- testing.md
|
|-- .gitignore
|-- README.md
```

## Database Design

### User Collection

| Field | Description |
|-------|-------------|
| name | User's name |
| email | Unique email address |
| password | Hashed password |
| createdAt | Account creation timestamp |
| updatedAt | Last modification timestamp |

### Job Collection

| Field | Description |
|-------|-------------|
| user | Reference to the application owner |
| company | Company name |
| position | Job position |
| location | Job location |
| jobType | Employment type |
| status | Application status |
| appliedDate | Application submission date |
| interviewDate | Scheduled interview date |
| jobLink | External job URL |
| notes | Additional application information |
| createdAt | Record creation timestamp |
| updatedAt | Last modification timestamp |

### Entity Relationship

```mermaid
erDiagram
    USER ||--o{ JOB : owns

    USER {
        ObjectId _id PK
        string name
        string email
        string password
        date createdAt
        date updatedAt
    }

    JOB {
        ObjectId _id PK
        ObjectId user FK
        string company
        string position
        string location
        string jobType
        string status
        date appliedDate
        date interviewDate
        string jobLink
        string notes
        date createdAt
        date updatedAt
    }
```

One user can maintain multiple job applications, while each
job application belongs to one user.

## REST API Endpoints

### Authentication APIs

| Method | Endpoint | Description | Protected |
|--------|----------|-------------|-----------|
| POST | /api/auth/register | Register a new user | No |
| POST | /api/auth/login | Authenticate a user | No |
| GET | /api/auth/me | Get current user profile | Yes |

### Job Application APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/jobs | Create a job application |
| GET | /api/jobs | Retrieve user applications |
| GET | /api/jobs/stats | Retrieve dashboard statistics |
| GET | /api/jobs/:id | Retrieve a specific application |
| PUT | /api/jobs/:id | Update an application |
| DELETE | /api/jobs/:id | Delete an application |

All job application endpoints require JWT authentication.

Protected requests must include:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

### Search and Filter Example

```http
GET /api/jobs?search=developer&status=Applied&jobType=Internship
```

## Installation and Setup

### Prerequisites

- Node.js 22.12+ or a compatible newer version
- npm
- Git
- MongoDB Atlas account

### 1. Clone the Repository

```bash
git clone https://github.com/munagalpraneeth415-arch/HireTrack.git
cd HireTrack
```

### 2. Backend Setup

```bash
cd server
npm ci
```

Create a `.env` file using `.env.example` as a reference.

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
JWT_SECRET=YOUR_SECURE_RANDOM_SECRET
CLIENT_URL=http://localhost:5173
```

Configure a MongoDB Atlas database user and allow your
development machine's IP address in Network Access.

Generate a secure JWT secret using:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Start the backend development server:

```bash
npm run dev
```

Backend URL:

http://localhost:5000

### 3. Frontend Setup

Open a separate terminal from the project root.

```bash
cd client
npm ci
```

Create a `.env` file using `.env.example` as a reference.

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

http://localhost:5173

Both frontend and backend servers must be running.

## Authentication Workflow

```mermaid
sequenceDiagram
    participant U as User
    participant R as React Frontend
    participant E as Express Backend
    participant M as MongoDB

    U->>R: Enter login credentials
    R->>E: POST /api/auth/login
    E->>M: Find user
    M-->>E: User record
    E->>E: Verify password using bcrypt
    E->>E: Generate JWT
    E-->>R: JWT and user details
    R->>R: Store authentication token
    R->>E: Protected request with JWT
    E->>E: Verify JWT and user identity
    E->>M: Retrieve user-owned records
    M-->>E: Application records
    E-->>R: JSON response
    R-->>U: Display application data
```

## Security Implementation

- Password hashing using bcryptjs
- JWT-based authentication with token expiration
- Protected backend endpoints
- User-specific database queries
- Input validation
- Allowed-field filtering for job updates
- MongoDB ObjectId validation
- Helmet security middleware
- CORS configuration
- API rate limiting
- Request body size limits
- Environment-based secret management
- Private environment files excluded from Git

## Automated Testing

The backend uses Jest and Supertest for API integration testing.

Tests cover authentication, job application management,
validation, search, filtering, dashboard statistics and
cross-user access restrictions.

### Test Results

| Test Suite | Passed |
|------------|--------|
| Authentication | 10 |
| Job Application APIs | 17 |
| Total | 27 |
| Failed | 0 |

All 27 tests passed in the verified local test execution.

### Running Tests

Create a separate MongoDB database named `hiretrack_test`
with a database user restricted to that test database.

Create `server/.env.test`:

```env
NODE_ENV=test
TEST_MONGO_URI=YOUR_TEST_DATABASE_CONNECTION_STRING
JWT_SECRET=YOUR_TEST_ONLY_SECRET
CLIENT_URL=http://localhost:5173
```

Never use the development or production database for testing.

Run the following command from the server directory:

```bash
npm test
```

Tests run sequentially to avoid conflicts in the shared
test database. Run only one test invocation at a time.

For detailed testing information, see:

[Testing Documentation](docs/testing.md)

## Performance Optimization

Route-based lazy loading was implemented using React.lazy
and Suspense.

| Metric | Before | After |
|--------|--------|-------|
| Main JavaScript bundle | 817.62 KB | 331.14 KB |
| Main bundle gzip size | 242.45 KB | 108.18 KB |
| Observed build time | 1.77 sec | 1.22 sec |

The main JavaScript bundle size was reduced by approximately
59.5 percent by loading page modules separately when required.

The dashboard module is generated as a separate JavaScript
chunk. These figures represent local build measurements,
not total application download size or network load time.

## Application Screenshots

### Login Page

![Login Page](docs/screenshots/login.png)

### Registration Page

![Registration Page](docs/screenshots/register.png)

### Dashboard

![Dashboard](docs/screenshots/dashboard.png)

### Job Applications

![Job Applications](docs/screenshots/applications.png)

### Add Job Application

![Add Job](docs/screenshots/add-job.png)

### Interview Management

![Interviews](docs/screenshots/interviews.png)

## AI-Assisted Development Using Code0

Code0 was used during development and review to identify
potential security issues, improve code organization,
resolve linting issues and evaluate automated test coverage.

Activities included:

- Reviewing frontend authentication logic
- Resolving React ESLint issues through authentication
  context refactoring
- Reviewing project security and repository hygiene
- Reviewing backend integration test coverage

AI-generated recommendations were evaluated against the
project requirements. Selected changes were independently
verified through local commands and testing.

Additional test coverage recommendations were reviewed but
were not included in the verified 27-test implementation.

Detailed activities, outcomes and verification steps are
documented in:

[Code0 AI Experience Report](docs/code0-usage.md)

## Challenges and Solutions

| Challenge | Solution |
|-----------|----------|
| MongoDB authentication errors | Corrected database user permissions and connection configuration |
| React authentication import errors | Separated authentication context, provider and custom hook |
| Unauthorized application access | Added user-specific database queries |
| Sensitive files tracked by Git | Updated gitignore and cleaned Git history |
| Automated test database isolation | Configured a dedicated test database |
| Large frontend JavaScript bundle | Implemented route-based lazy loading |
| Missing Interviews route | Added the protected route in App.jsx |

## Known Limitations and Future Improvements

- Replace localStorage token storage with a secure cookie-based authentication design.
- Add token revocation and improved session management.
- Add pagination for large application lists.
- Extend automated test coverage for additional edge cases.
- Strengthen backend cross-field date validation.
- Add interview reminder notifications.
- Add CSV export functionality.
- Configure production deployment and distributed rate limiting.

## Learning Outcomes

Through this project, I gained practical experience in:

- Full-stack MERN application development
- REST API design and implementation
- Database schema design
- Authentication and authorization
- React state management
- Responsive frontend development
- Automated API integration testing
- Git repository management
- Application security and performance optimization
- Responsible AI-assisted software development

## Developer

**Munagal Naga Sai Praneeth**

Developed for the Frigga Cloud Software Developer Intern
practical assessment.