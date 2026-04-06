# API Contract: Phase II - Full-Stack Web Todo App

## Base URL: `/api`
**Content-Type**: `application/json`
**Auth**: Session-based (via Better Auth)

## Endpoints

### 1. Create a Todo
- **POST** `/todos`
- **Auth Required**: Yes
- **Request Body**:
  ```json
  {
    "description": "Buy groceries"
  }
  ```
- **Success Response (201 Created)**:
  ```json
  {
    "id": "uuid-v4",
    "description": "Buy groceries",
    "isComplete": false,
    "user_id": "current-user-id",
    "created_at": "2026-04-05T12:00:00Z"
  }
  ```
- **Error Responses**: 400 (Bad Request), 401 (Unauthorized)

### 2. Retrieve All Todos
- **GET** `/todos`
- **Auth Required**: Yes
- **Success Response (200 OK)**:
  ```json
  [
    {
      "id": "uuid-v4",
      "description": "Buy groceries",
      "isComplete": false
    },
    ...
  ]
  ```
- **Error Responses**: 401 (Unauthorized)

### 3. Update a Todo
- **PATCH** `/todos/:id`
- **Auth Required**: Yes
- **Request Body (Partial)**:
  ```json
  {
    "description": "Updated text",
    "isComplete": true
  }
  ```
- **Success Response (200 OK)**:
  ```json
  {
    "id": "uuid-v4",
    "description": "Updated text",
    "isComplete": true
  }
  ```
- **Error Responses**: 400 (Bad Request), 401 (Unauthorized), 403 (Forbidden), 404 (Not Found)

### 4. Delete a Todo
- **DELETE** `/todos/:id`
- **Auth Required**: Yes
- **Success Response (204 No Content)**: (Empty body)
- **Error Responses**: 401 (Unauthorized), 403 (Forbidden), 404 (Not Found)
