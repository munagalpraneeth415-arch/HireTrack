const {
    connectTestDB,
    clearTestDB,
    disconnectTestDB
} = require("./setup");

const request = require("supertest");
const app = require("../app");
const User = require("../models/User");

const testUser = {
    name: "Test User",
    email: "test@example.com",
    password: "TestPassword123"
};

jest.setTimeout(60000);

beforeAll(async () => {
    await connectTestDB();
    await User.init();
});

beforeEach(async () => {
    await clearTestDB();
});

afterAll(async () => {
    try {
        if (require("mongoose").connection.readyState === 1) {
            await clearTestDB();
        }
    } finally {
        await disconnectTestDB();
    }
});

describe("Authentication API", () => {

    test("Register a new user", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send(testUser);

        expect(response.statusCode).toBe(201);
        expect(response.body.token).toBeDefined();
        expect(response.body.user.email).toBe(testUser.email);
        expect(response.body.user.password).toBeUndefined();
    });

    test("Reject duplicate email", async () => {
        await request(app)
            .post("/api/auth/register")
            .send(testUser);

        const response = await request(app)
            .post("/api/auth/register")
            .send(testUser);

        expect(response.statusCode).toBe(409);
    });

    test("Reject invalid email", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send({
                ...testUser,
                email: "invalid-email"
            });

        expect(response.statusCode).toBe(400);
    });

    test("Reject short password", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send({
                ...testUser,
                password: "123"
            });

        expect(response.statusCode).toBe(400);
    });

    test("Login with valid credentials", async () => {
        await request(app)
            .post("/api/auth/register")
            .send(testUser);

        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: testUser.email,
                password: testUser.password
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.token).toBeDefined();
    });

    test("Reject incorrect password", async () => {
        await request(app)
            .post("/api/auth/register")
            .send(testUser);

        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: testUser.email,
                password: "WrongPassword"
            });

        expect(response.statusCode).toBe(401);
    });

    test("Reject access without token", async () => {
        const response = await request(app)
            .get("/api/auth/me");

        expect(response.statusCode).toBe(401);
    });

    test("Access profile with valid token", async () => {
        const registration = await request(app)
            .post("/api/auth/register")
            .send(testUser);

        const token = registration.body.token;

        const response = await request(app)
            .get("/api/auth/me")
            .set("Authorization", `Bearer ${token}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.email).toBe(testUser.email);
    });

    test("Reject invalid token", async () => {
        const response = await request(app)
            .get("/api/auth/me")
            .set("Authorization", "Bearer invalid-token");

        expect(response.statusCode).toBe(401);
    });

    test("Store password securely as a hash", async () => {
        await request(app)
            .post("/api/auth/register")
            .send(testUser);

        const user = await User.findOne({
            email: testUser.email
        }).select("+password");

        expect(user).not.toBeNull();
        expect(user.password).not.toBe(testUser.password);
        expect(user.password).toMatch(/^\$2[aby]\$/);
    });

});