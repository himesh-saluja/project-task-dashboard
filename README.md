# Project Task Dashboard — React + Spring Boot

Full working project with:

- React frontend using Vite
- Java Spring Boot backend
- In-memory task storage using `ConcurrentHashMap`
- CRUD APIs
- Validation and error responses
- Pagination
- Filter by `status` and `priority`
- Simple role-check logic using request headers

---

## Project Structure

```txt
project-task-dashboard-fullstack/
├── frontend/
└── backend/
```

---

## Run Backend

Requirements:

- Java 17+
- Maven

```bash
cd backend
mvn spring-boot:run
```

Backend runs on:

```txt
http://localhost:8080
```

---

## Run Frontend

Requirements:

- Node.js 18+

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```txt
http://localhost:5173
```

---

## Role Logic

The frontend sends two headers:

```txt
X-Role: admin | manager | user
X-User: user name
```

Rules:

| Role | Permissions |
|---|---|
| admin | create, view, update, delete all tasks |
| manager | create, view, update, delete all tasks |
| user | view assigned tasks only, update status of assigned tasks only |

Example assigned user:

```txt
X-User: Rahul Sharma
```

If role is `user`, they can only access tasks where `assigned_to` matches `X-User`.

---

## Backend APIs

```txt
GET    /api/tasks?page=0&size=5&status=pending&priority=high
GET    /api/tasks/{id}
POST   /api/tasks
PUT    /api/tasks/{id}
PATCH  /api/tasks/{id}/status
DELETE /api/tasks/{id}
```

---

## Allowed Status Values

```txt
pending
in_progress
completed
blocked
```

---

## Allowed Priority Values

```txt
low
medium
high
critical
```
