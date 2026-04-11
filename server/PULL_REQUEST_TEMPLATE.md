# Pull Request: Automated API Testing Implementation

## 📝 Description
This PR implements comprehensive automated integration tests for the authentication and post routes using **Jest** and **Supertest**. It ensures that our API endpoints are reliable, secure, and free from regressions.

## 🚀 Key Changes
- **Server Refactor**: Separated `app.js` (Express app) from `server.js` (Server startup) to facilitate testing without port conflicts.
- **Environment Management**: Added support for `MONGO_URI_TEST` and automated database switching based on the environment.
- **Authentication Tests**: 
  - Valid registration and login.
  - Validation checks for missing fields.
  - Duplicate email handling.
- **Post Tests**:
  - Fetching posts.
  - Create/Delete operations (including authentication checks).
- **Middleware Enhancement**: Updated auth middleware to support both cookies and Bearer tokens in headers.
- **Lifecycle Hooks**: Implemented `beforeAll`, `afterEach`, and `afterAll` for database setup and cleanup.

## 🧪 Testing Status
All **9 integration tests** are passing.

```text
PASS tests/posts.test.js
PASS tests/auth.test.js

Test Suites: 2 passed, 2 total
Tests:       9 passed, 9 total
```

## 📸 Screenshots / Output
(User can paste their terminal output here)
