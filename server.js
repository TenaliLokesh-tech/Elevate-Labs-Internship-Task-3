const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// ==========================================
// MIDDLEWARE
// ==========================================

app.use(express.json({ limit: "10kb" }));

// Request logging middleware
app.use((req, res, next) => {
    const timestamp = new Date().toISOString();

    console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);

    next();
});

// ==========================================
// IN-MEMORY BOOK DATABASE
// ==========================================

let books = [
    { id: 1, title: "The Alchemist", author: "Paulo Coelho" },
    { id: 2, title: "Atomic Habits", author: "James Clear" },
    { id: 3, title: "Wings of Fire", author: "A.P.J. Abdul Kalam" },
    { id: 4, title: "Clean Code", author: "Robert C. Martin" },
    { id: 5, title: "Rich Dad Poor Dad", author: "Robert Kiyosaki" }
];

let nextId = 6;

// ==========================================
// REUSABLE HELPERS
// ==========================================

function isValidText(value) {
    return typeof value === "string" && value.trim().length > 0;
}

function findBook(id) {
    return books.find(book => book.id === Number(id));
}

function successResponse(res, statusCode, message, data = {}) {
    return res.status(statusCode).json({
        success: true,
        message,
        data
    });
}

function errorResponse(res, statusCode, message) {
    return res.status(statusCode).json({
        success: false,
        message
    });
}

// ==========================================
// HEALTH CHECK
// ==========================================

app.get("/health", (req, res) => {
    successResponse(res, 200, "Book API is running.", {
        status: "healthy",
        totalBooks: books.length,
        timestamp: new Date().toISOString()
    });
});

// ==========================================
// GET ALL BOOKS
// Search + Filter + Sort + Pagination
// ==========================================

app.get("/books", (req, res) => {
    let result = [...books];

    const { search, author, sortBy, order } = req.query;

    // Search by title or author
    if (search) {
        const keyword = search.trim().toLowerCase();

        result = result.filter(book =>
            book.title.toLowerCase().includes(keyword) ||
            book.author.toLowerCase().includes(keyword)
        );
    }

    // Filter by author
    if (author) {
        result = result.filter(book =>
            book.author.toLowerCase().includes(author.trim().toLowerCase())
        );
    }

    // Sorting
    if (sortBy) {
        const allowedFields = ["title", "author", "id"];

        if (!allowedFields.includes(sortBy)) {
            return errorResponse(
                res,
                400,
                "Invalid sortBy field. Use title, author, or id."
            );
        }

        if (order && !["asc", "desc"].includes(order.toLowerCase())) {
            return errorResponse(
                res,
                400,
                "Invalid order. Use asc or desc."
            );
        }

        const direction = order?.toLowerCase() === "desc" ? -1 : 1;

        result.sort((a, b) => {
            if (sortBy === "id") {
                return (a.id - b.id) * direction;
            }

            return a[sortBy].localeCompare(b[sortBy]) * direction;
        });
    }

    // Pagination
    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 10);

    if (
        !Number.isInteger(page) ||
        !Number.isInteger(limit) ||
        page < 1 ||
        limit < 1 ||
        limit > 100
    ) {
        return errorResponse(
            res,
            400,
            "Page must be positive and limit must be between 1 and 100."
        );
    }

    const totalBooks = result.length;
    const totalPages = Math.ceil(totalBooks / limit);
    const startIndex = (page - 1) * limit;

    const paginatedBooks = result.slice(startIndex, startIndex + limit);

    return successResponse(res, 200, "Books retrieved successfully.", {
        books: paginatedBooks,
        pagination: {
            totalBooks,
            totalPages,
            currentPage: page,
            limit,
            hasNextPage: page < totalPages,
            hasPreviousPage: page > 1
        }
    });
});

// ==========================================
// GET BOOK BY ID
// ==========================================

app.get("/books/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return errorResponse(res, 400, "Invalid book ID.");
    }

    const book = findBook(id);

    if (!book) {
        return errorResponse(res, 404, "Book not found.");
    }

    return successResponse(res, 200, "Book retrieved successfully.", {
        book
    });
});

// ==========================================
// CREATE NEW BOOK
// ==========================================

app.post("/books", (req, res) => {
    const { title, author } = req.body || {};

    if (!isValidText(title) || !isValidText(author)) {
        return errorResponse(
            res,
            400,
            "Valid title and author are required."
        );
    }

    const newBook = {
        id: nextId++,
        title: title.trim(),
        author: author.trim()
    };

    books.push(newBook);

    return successResponse(res, 201, "Book created successfully.", {
        book: newBook
    });
});

// ==========================================
// FULL UPDATE BOOK
// ==========================================

app.put("/books/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return errorResponse(res, 400, "Invalid book ID.");
    }

    const book = findBook(id);

    if (!book) {
        return errorResponse(res, 404, "Book not found.");
    }

    const { title, author } = req.body || {};

    if (!isValidText(title) || !isValidText(author)) {
        return errorResponse(
            res,
            400,
            "Both title and author are required for a full update."
        );
    }

    book.title = title.trim();
    book.author = author.trim();

    return successResponse(res, 200, "Book updated successfully.", {
        book
    });
});

// ==========================================
// PARTIAL UPDATE BOOK
// ==========================================

app.patch("/books/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return errorResponse(res, 400, "Invalid book ID.");
    }

    const book = findBook(id);

    if (!book) {
        return errorResponse(res, 404, "Book not found.");
    }

    const { title, author } = req.body || {};

    if (title === undefined && author === undefined) {
        return errorResponse(
            res,
            400,
            "Provide at least one field to update."
        );
    }

    if (title !== undefined) {
        if (!isValidText(title)) {
            return errorResponse(res, 400, "Title must be valid text.");
        }

        book.title = title.trim();
    }

    if (author !== undefined) {
        if (!isValidText(author)) {
            return errorResponse(res, 400, "Author must be valid text.");
        }

        book.author = author.trim();
    }

    return successResponse(res, 200, "Book partially updated successfully.", {
        book
    });
});

// ==========================================
// DELETE BOOK
// ==========================================

app.delete("/books/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return errorResponse(res, 400, "Invalid book ID.");
    }

    const bookIndex = books.findIndex(book => book.id === id);

    if (bookIndex === -1) {
        return errorResponse(res, 404, "Book not found.");
    }

    const deletedBook = books.splice(bookIndex, 1)[0];

    return successResponse(res, 200, "Book deleted successfully.", {
        book: deletedBook
    });
});

// ==========================================
// INVALID ROUTE HANDLER
// ==========================================

app.use((req, res) => {
    errorResponse(res, 404, "The requested API route does not exist.");
});

// ==========================================
// CENTRALIZED ERROR HANDLER
// ==========================================

app.use((err, req, res, next) => {
    console.error("API Error:", err.message);

    if (err.type === "entity.parse.failed") {
        return errorResponse(res, 400, "Invalid JSON request body.");
    }

    if (err.type === "entity.too.large") {
        return errorResponse(res, 413, "Request body is too large.");
    }

    return errorResponse(res, 500, "Internal server error.");
});

// ==========================================
// START SERVER
// ==========================================

// Export app for automated testing
module.exports = app;

// Start server only when executed directly
if (require.main === module) {
    app.listen(PORT, () => {
        console.log("------------------------------------");
        console.log("       ELEVATE BOOK API");
        console.log("------------------------------------");
        console.log(`Server: http://localhost:${PORT}`);
        console.log(`Health: http://localhost:${PORT}/health`);
        console.log(`Books:  http://localhost:${PORT}/books`);
        console.log("------------------------------------");
    });
}