# Elevate Labs Internship Task 3
## Book Management REST API

A RESTful Book Management API developed using **Node.js and Express.js** as part of the Elevate Labs Internship Task 3.

The application allows users to manage book records through REST API endpoints. It implements CRUD operations along with additional features such as searching, filtering, sorting, pagination, input validation, and automated testing.

---

## Project Overview

The Book Management API provides endpoints to create, retrieve, update, and delete book records.

Each book contains:

- **ID:** Unique identifier
- **Title:** Name of the book
- **Author:** Book author

The application currently uses an in-memory array to store book records.

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | REST API development |
| Jest | Automated testing |
| Supertest | HTTP endpoint testing |
| Postman | Manual API testing |
| JavaScript | Application development |

## Features

### Core CRUD Operations

- Retrieve all books.
- Retrieve an individual book using its ID.
- Add new books.
- Update existing book details.
- Partially update book information.
- Delete books.

### Additional Features

- Search books by title.
- Filter books by author.
- Sort books by title, author, or ID.
- Support ascending and descending sorting.
- Paginate book records.
- Validate incoming data.
- Handle invalid IDs and missing records.
- Handle malformed JSON and oversized requests.
- Provide consistent JSON responses.
- Health-check endpoint.
- Request logging middleware.
- Automated API testing.

## Project Structure

```text
Elevate-Labs-Internship-Task-3/
│
├── server.js
├── tests/
│   └── books.test.js
│
├── screenshots/
│   ├── 01-get-all-books.png
│   ├── 02-get-single-book.png
│   ├── 03-create-book.png
│   ├── 04-update-book.png
│   ├── 05-delete-book.png
│   ├── 06-search-and-pagination.png
│   └── 07-automated-tests.png
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/TenaliLokesh-tech/Elevate-Labs-Internship-Task-3.git
```

### 2. Navigate to the Project

```bash
cd Elevate-Labs-Internship-Task-3
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Server

```bash
npm start
```

The API runs at:

```text
http://localhost:3000
```

Health check:

```text
http://localhost:3000/health
```

## API Documentation

Base URL:

```text
http://localhost:3000
```

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check API status |
| GET | `/books` | Retrieve all books |
| GET | `/books/:id` | Retrieve a book by ID |
| POST | `/books` | Create a new book |
| PUT | `/books/:id` | Update an entire book |
| PATCH | `/books/:id` | Partially update a book |
| DELETE | `/books/:id` | Delete a book |

### Create a Book

**POST** `/books`

Request body:

```json
{
  "title": "The Pragmatic Programmer",
  "author": "Andrew Hunt"
}
```

### Update a Book

**PUT** `/books/1`

Request body:

```json
{
  "title": "Updated Book Title",
  "author": "Updated Author"
}
```

### Partially Update a Book

**PATCH** `/books/1`

Request body:

```json
{
  "title": "New Book Title"
}
```

### Search Books

```text
GET /books?search=atomic
```

### Filter by Author

```text
GET /books?author=Robert
```

### Sort Books

```text
GET /books?sortBy=title&order=asc
```

Supported sorting fields:

- `title`
- `author`
- `id`

Supported sorting orders:

- `asc`
- `desc`

### Pagination

```text
GET /books?page=1&limit=2
```

Pagination allows users to retrieve book records in smaller groups.

## Automated Testing

The project uses Jest and Supertest to verify API functionality.

Run the test suite:

```bash
npm test
```

The automated tests cover:

- API health check.
- Retrieving all books.
- Retrieving individual books.
- Handling non-existent books.
- Creating books.
- Validating book data.
- Updating complete book records.
- Partially updating book records.
- Deleting books.
- Handling invalid routes.
- Searching books.
- Filtering by author.
- Sorting results.
- Pagination.
- Invalid sorting parameters.

**Test results:** 16 automated test cases.

## Screenshots

### 1. Retrieve All Books
![Get All Books](screenshots/01-get-all-books.png)

### 2. Retrieve a Single Book
![Get Single Book](screenshots/02-get-single-book.png)

### 3. Create a Book
![Create Book](screenshots/03-create-book.png)

### 4. Update a Book
![Update Book](screenshots/04-update-book.png)

### 5. Delete a Book
![Delete Book](screenshots/05-delete-book.png)

### 6. Search and Pagination
![Search and Pagination](screenshots/06-search-and-pagination.png)

### 7. Automated Testing
![Automated Tests](screenshots/07-automated-tests.png)

## Implementation Notes

- The API is built using Express.js.
- Book records are maintained in an in-memory JavaScript array.
- Middleware handles JSON parsing and request logging.
- Input validation prevents invalid book data.
- Centralized error handling manages API errors.
- Jest and Supertest are used for automated testing.

**Note:** Since the application uses in-memory storage, book records are reset when the server restarts. This project does not use a database.

## Author

**Tenali Lokesh**

B.Tech Computer Science and Engineering  
Puducherry Technological University

GitHub: [TenaliLokesh-tech](https://github.com/TenaliLokesh-tech)

---

Developed as part of the **Elevate Labs Internship Program – Task 3**.