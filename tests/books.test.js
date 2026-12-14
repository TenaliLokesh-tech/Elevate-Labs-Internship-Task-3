const request = require("supertest");
const app = require("../server");

describe("Elevate Book API Tests", () => {

    test("GET /health should return healthy status", async () => {
        const response = await request(app).get("/health");

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.data.status).toBe("healthy");
    });

    test("GET /books should return all books", async () => {
        const response = await request(app).get("/books");

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.data.books.length).toBeGreaterThan(0);
    });

    test("GET /books/1 should return a specific book", async () => {
        const response = await request(app).get("/books/1");

        expect(response.statusCode).toBe(200);
        expect(response.body.data.book.id).toBe(1);
    });

    test("GET /books/999 should return 404", async () => {
        const response = await request(app).get("/books/999");

        expect(response.statusCode).toBe(404);
    });

    test("POST /books should create a new book", async () => {
        const response = await request(app)
            .post("/books")
            .send({
                title: "Testing with Jest",
                author: "Test Author"
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.data.book.title).toBe("Testing with Jest");
    });

    test("POST /books should reject invalid data", async () => {
        const response = await request(app)
            .post("/books")
            .send({
                title: "",
                author: "Test Author"
            });

        expect(response.statusCode).toBe(400);
    });

    test("PATCH /books/1 should update only the title", async () => {
        const response = await request(app)
            .patch("/books/1")
            .send({
                title: "Updated Testing Book"
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.data.book.title).toBe("Updated Testing Book");
        expect(response.body.data.book.author).toBe("Paulo Coelho");
    });

    test("PUT /books/1 should update the complete book", async () => {
        const response = await request(app)
            .put("/books/1")
            .send({
                title: "Updated Book",
                author: "Updated Author"
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.data.book.author).toBe("Updated Author");
    });

    test("DELETE /books/1 should delete the book", async () => {
        const response = await request(app).delete("/books/1");

        expect(response.statusCode).toBe(200);
    });

    test("GET /books/1 should return 404 after deletion", async () => {
        const response = await request(app).get("/books/1");

        expect(response.statusCode).toBe(404);
    });

    test("Invalid routes should return 404", async () => {
        const response = await request(app).get("/invalid");

        expect(response.statusCode).toBe(404);
    });

});