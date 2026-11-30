# API Sentinel Test API

A deliberately small Express REST API with Jest and Supertest tests. Use it as a **test fixture** for checking whether API Sentinel can discover Express routes, source relationships, tests, and changes.

## Requirements
- Node.js 18 or newer
- npm

## Run locally
```bash
npm install
npm test
npm start
```

The API runs at `http://localhost:3000`.

## Endpoints
- `GET /api/students` — list students
- `GET /api/students/:id` — get one student
- `POST /api/students` — create a student

## Suggested API Sentinel experiment
1. Push this repository to a GitHub repository on the branch you monitor.
2. Connect that repository in API Sentinel and analyze the latest commit.
3. Check whether it discovers the three Express route patterns and the Jest/Supertest test file.
4. Make a small change inside `src/services/studentService.js`, commit and push it.
5. Analyze the new commit and compare the changed-file and impacted-test results.

This is a minimal demonstration project. API Sentinel's exact detection rules may require a particular folder layout or configuration; if discovery remains empty, inspect its analyzer requirements rather than assuming the integration is broken.
