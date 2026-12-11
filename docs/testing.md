# HireTrack - Testing Documentation

## 1. Testing Overview

HireTrack uses automated API integration testing and
manual frontend verification to evaluate application
functionality, security, validation and reliability.

The testing process focuses on:

- User authentication
- Job application management
- Input validation
- Search and filtering
- Dashboard statistics
- User-specific data isolation
- Frontend functionality
- Error handling

## 2. Testing Technologies

| Tool | Purpose |
|------|---------|
| Jest | Automated test execution |
| Supertest | HTTP API integration testing |
| MongoDB Atlas | Isolated test database |
| Postman | Manual API testing |
| ESLint | Frontend code quality verification |
| Vite | Production build verification |
| Web Browser | Manual user interface testing |
| Code0 | Test coverage review |

## 3. Test Environment

Automated tests use a separate MongoDB database
named hiretrack_test.

The test database is isolated from the development
database named hiretrack.

Safety measures include:

- Dedicated test database credentials
- Separate .env.test configuration
- Database name verification before data deletion
- Test data cleanup
- Database connection cleanup
- Sequential test execution
- Environment files excluded from Git

## 4. Authentication Test Cases

Test file: server/tests/auth.test.js

| ID | Test Scenario | Expected Result | Status |
|----|---------------|-----------------|--------|
| AUTH-01 | Register a valid user | 201 Created, token returned | Passed |
| AUTH-02 | Register duplicate email | 409 Conflict | Passed |
| AUTH-03 | Register invalid email | 400 Bad Request | Passed |
| AUTH-04 | Register short password | 400 Bad Request | Passed |
| AUTH-05 | Login with valid credentials | 200 OK | Passed |
| AUTH-06 | Login with incorrect password | 401 Unauthorized | Passed |
| AUTH-07 | Access profile without token | 401 Unauthorized | Passed |
| AUTH-08 | Access profile with valid token | 200 OK | Passed |
| AUTH-09 | Access profile with invalid token | 401 Unauthorized | Passed |
| AUTH-10 | Verify stored password hashing | Password stored as bcrypt hash | Passed |

Total authentication tests: 10

Passed: 10

Failed: 0

## 5. Job Application API Test Cases

Test file: server/tests/jobs.test.js

| ID | Test Scenario | Expected Result | Status |
|----|---------------|-----------------|--------|
| JOB-01 | Create a valid application | 201 Created | Passed |
| JOB-02 | Retrieve application list | 200 OK | Passed |
| JOB-03 | Retrieve application by ID | 200 OK | Passed |
| JOB-04 | Update application details | 200 OK | Passed |
| JOB-05 | Delete an application | 200 OK | Passed |
| JOB-06 | Create application without company | 400 Bad Request | Passed |
| JOB-07 | Create application with invalid status | 400 Bad Request | Passed |
| JOB-08 | Request invalid application ID | 400 Bad Request | Passed |
| JOB-09 | Search applications by company | Matching applications returned | Passed |
| JOB-10 | Filter applications by status | Matching status records returned | Passed |
| JOB-11 | Filter applications by job type | Matching job type records returned | Passed |
| JOB-12 | Retrieve dashboard statistics | Correct application counts | Passed |
| JOB-13 | Access applications without token | 401 Unauthorized | Passed |
| JOB-14 | View another user's application | 404 Not Found | Passed |
| JOB-15 | Update another user's application | 404 Not Found | Passed |
| JOB-16 | Delete another user's application | 404 Not Found | Passed |
| JOB-17 | Retrieve applications belonging to another user | Other user's records excluded | Passed |

Total job application tests: 17

Passed: 17

Failed: 0

## 6. Automated Test Results

Command executed:

```bash
npm test
```

Observed terminal output:

```text
> server@1.0.0 test
> jest --runInBand

PASS tests/jobs.test.js (11.659 s)
PASS tests/auth.test.js (9.214 s)

Test Suites: 2 passed, 2 total
Tests:       27 passed, 27 total
Snapshots:   0 total
Time:        21.275 s
Ran all test suites.
```

### Results Summary

| Metric | Result |
|--------|--------|
| Total test suites | 2 |
| Passed test suites | 2 |
| Total test cases | 27 |
| Passed test cases | 27 |
| Failed test cases | 0 |
| Test pass rate | 100% |
| Observed execution time | 21.275 seconds |

The 100% pass rate represents the implemented test
suite. It does not represent 100% source code coverage.

## 7. Running Automated Tests

Navigate to the backend directory:

```bash
cd server
npm ci
```

Create a separate MongoDB Atlas database user with
readWrite permissions restricted to hiretrack_test.

Create server/.env.test with the following configuration:

```env
NODE_ENV=test
TEST_MONGO_URI=YOUR_TEST_DATABASE_CONNECTION_STRING
JWT_SECRET=YOUR_TEST_ONLY_SECRET
CLIENT_URL=http://localhost:5173
```

Run:

```bash
npm test
```

The test command executes:

```bash
jest --runInBand
```

Sequential execution prevents the two test suites
from simultaneously modifying the shared test database.

Run only one test invocation at a time.

Do not use development or production database
credentials for automated testing.

## 8. Frontend Manual Testing Checklist

The following scenarios define the final browser
acceptance testing procedure.

Mark each scenario as passed only after observing
the expected behavior.

| ID | Scenario | Expected Behavior |
|----|----------|-------------------|
| UI-01 | Register a new account | Account created successfully |
| UI-02 | Register duplicate email | Error message displayed |
| UI-03 | Login with valid credentials | Dashboard displayed |
| UI-04 | Login with incorrect password | Error message displayed |
| UI-05 | Access protected route without login | Redirected to login |
| UI-06 | Add a job application | Application saved |
| UI-07 | Submit empty required fields | Validation message displayed |
| UI-08 | View application list | User applications displayed |
| UI-09 | Search by company or position | Matching records displayed |
| UI-10 | Filter by status | Matching records displayed |
| UI-11 | Filter by job type | Matching records displayed |
| UI-12 | Edit an application | Updated details saved |
| UI-13 | Delete an application | Application removed |
| UI-14 | View dashboard statistics | Counts match saved applications |
| UI-15 | View dashboard charts | Charts represent application data |
| UI-16 | Open Interviews page | Interview management page displayed |
| UI-17 | View upcoming interviews | Future interviews displayed |
| UI-18 | View past interviews | Previous interviews displayed |
| UI-19 | Refresh authenticated page | Valid session retained |
| UI-20 | Logout | Session cleared and login displayed |
| UI-21 | Test mobile screen layout | Interface remains usable |

## 9. Frontend Code Quality Verification

Command:

```bash
cd client
npm run lint
```

Observed result:

ESLint completed without errors before the final
route-based lazy-loading update.

## 10. Production Build Verification

Command:

```bash
npm run build
```

Latest observed result:

```text
dist/assets/index-D2kTPQH1.js       331.14 kB
dist/assets/Dashboard-Cb7qzhql.js   464.04 kB

Built successfully in 1.22 seconds.
```

The production build completed successfully after
introducing route-based lazy loading.

The Interviews route was also verified in App.jsx.

## 11. Performance Verification

| Metric | Before | After |
|--------|--------|-------|
| Main JavaScript bundle | 817.62 KB | 331.14 KB |
| Main bundle gzip size | 242.45 KB | 108.18 KB |
| Observed build time | 1.77 seconds | 1.22 seconds |

Main JavaScript bundle reduction: approximately 59.5%.

The dashboard module is generated as a separate chunk.

These measurements describe local build artifacts.
They do not establish actual browser loading times.

## 12. Security Testing

The automated test suite verifies:

- Rejection of unauthorized requests
- Rejection of invalid authentication tokens
- Password hashing
- Duplicate email prevention
- Invalid input handling
- Invalid MongoDB ObjectId handling
- Cross-user application access restrictions
- Cross-user update restrictions
- Cross-user deletion restrictions
- User-specific application listing

Additional security middleware includes:

- Helmet
- CORS
- Express Rate Limit
- JWT authentication middleware
- Request body size limits

Not every security middleware behavior has a
dedicated automated test.

## 13. Code0 Test Coverage Review

Code0 reviewed the existing integration test suite
and identified opportunities for additional coverage.

Recommendations included:

- Expired JWT tokens
- Tampered JWT tokens
- Malformed authorization headers
- Additional registration validation scenarios
- Email normalization
- Cross-user search and filtering
- Cross-user dashboard statistics
- Invalid application updates
- Application ownership reassignment attempts
- Malformed JSON requests
- Request body size limits
- API rate limiting

An additional implementation plan was prepared,
but it remained awaiting approval.

These recommendations are not included in the
verified 27 passing tests.

## 14. Known Testing Limitations

- Automated frontend component tests are not included.
- End-to-end browser automation is not included.
- Load testing has not been performed.
- Code coverage percentage has not been measured.
- Additional JWT edge cases require testing.
- Production deployment testing remains future work.
- Final browser acceptance testing must be recorded
  separately after execution.

## 15. Conclusion

HireTrack successfully passed 27 automated backend
integration tests across two test suites.

The production frontend build also completed
successfully.

The implemented tests provide verification of core
authentication, job application management, validation
and user-specific access restrictions.

Future testing improvements include broader security
coverage, frontend automation, end-to-end testing
and performance testing.