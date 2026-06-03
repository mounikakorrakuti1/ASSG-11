# Assignment 11 - Blog API

## Overview

This project is a RESTful Blog API developed using Node.js and Express.js. The API provides complete CRUD operations for blog posts along with pagination, validation, middleware logging, timestamps, and proper error handling.

---

## Features Implemented

### CRUD Operations

- Create a new blog post
- Retrieve all blog posts
- Retrieve a single blog post by ID
- Update an existing blog post
- Delete a blog post

### Pagination

Supports pagination using query parameters:

```http
GET /api/posts?page=1&limit=5
```

### Validation

The API validates incoming requests:

- Title must contain at least 5 characters
- Content must contain at least 20 characters

### Middleware Logging

Custom middleware logs:

- Request Method
- Request URL
- Timestamp

### Timestamps

Each blog post contains:

- createdAt
- updatedAt

### Error Handling

Handles:

- Invalid IDs
- Missing resources
- Invalid page values
- Validation failures

---

## Technologies Used

- Node.js
- Express.js
- JavaScript
- Postman

---

## API Endpoints

### Get All Posts

```http
GET /api/posts
```

### Get Posts with Pagination

```http
GET /api/posts?page=1&limit=5
```

### Get Single Post

```http
GET /api/posts/:id
```

### Create Post

```http
POST /api/posts
```

### Update Post

```http
PUT /api/posts/:id
```

### Delete Post

```http
DELETE /api/posts/:id
```

---

## Sample Request Body

```json
{
  "title": "Learning Express",
  "content": "This content contains more than twenty characters.",
  "author": "Mounika"
}
```

---

## Project Structure

```text
ASSG-11
│
├── data
│   └── posts.js
│
├── middleware
│   └── logger.js
│
├── routes
│   └── postRoutes.js
│
├── utils
│   └── validation.js
│
├── screenshots
│   ├── 01-get-all-posts.png
│   ├── 02-pagination.png
│   ├── 03-get-post-by-id.png
│   ├── 04-post-not-found.png
│   ├── 05-create-post.png
│   ├── 06-invalid-post.png
│   ├── 07-update-post.png
│   ├── 08-delete-post.png
│   ├── 09-delete-invalid-post.png
│   └── 10-additional-test.png
│
├── server.js
├── package.json
└── README.md
```

---

# Postman Test Results

## 1. Get All Posts

![Get All Posts](screenshots/01-get-all-posts.png)

---

## 2. Pagination

![Pagination](screenshots/02-pagination.png)

---

## 3. Get Post By ID

![Get Post By ID](screenshots/03-get-post-by-id.png)

---

## 4. Invalid Post ID

![Invalid Post ID](screenshots/04-post-not-found.png)

---

## 5. Create New Post

![Create Post](screenshots/05-create-post.png)

---

## 6. Validation Error

![Validation Error](screenshots/06-invalid-post.png)

---

## 7. Update Existing Post

![Update Post](screenshots/07-update-post.png)

---

## 8. Delete Existing Post

![Delete Post](screenshots/08-delete-post.png)

---

## 9. Delete Invalid Post

![Delete Invalid Post](screenshots/09-delete-invalid-post.png)

---

## 10. Additional API Test

![Additional API Test](screenshots/10-additional-test.png)

---

## How to Run the Project

Install dependencies:

```bash
npm install
```

Run the server:

```bash
npm run dev
```

Server URL:

```text
http://localhost:5000
```

---

## Author

**Mounika Korrakuti**