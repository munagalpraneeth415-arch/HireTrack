const {
    connectTestDB,
    clearTestDB,
    disconnectTestDB
} = require("./setup");

const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../app");
const User = require("../models/User");

let token;
let secondToken;

const sampleJob = {
    company: "Frigga Cloud",
    position: "Software Developer Intern",
    location: "Hyderabad",
    jobType: "Internship",
    status: "Applied",
    appliedDate: "2026-12-10",
    notes: "Submitted application"
};

jest.setTimeout(60000);

beforeAll(async () => {
    await connectTestDB();
    await User.init();
    await clearTestDB();

    const firstUser = await request(app)
        .post("/api/auth/register")
        .send({
            name: "First User",
            email: "first@example.com",
            password: "Password123"
        });

    expect(firstUser.statusCode).toBe(201);
    token = firstUser.body.token;

    const secondUser = await request(app)
        .post("/api/auth/register")
        .send({
            name: "Second User",
            email: "second@example.com",
            password: "Password123"
        });

    expect(secondUser.statusCode).toBe(201);
    secondToken = secondUser.body.token;
});

beforeEach(async () => {
    if (mongoose.connection.name !== "hiretrack_test") {
        throw new Error("Unsafe database connection");
    }

    const Job = require("../models/Job");
    await Job.deleteMany({});
});

afterAll(async () => {
    try {
        if (mongoose.connection.readyState === 1) {
            await clearTestDB();
        }
    } finally {
        await disconnectTestDB();
    }
});

const createSampleJob = async (data = {}) => {
    const response = await request(app)
        .post("/api/jobs")
        .set("Authorization", `Bearer ${token}`)
        .send({
            ...sampleJob,
            ...data
        });

    expect(response.statusCode).toBe(201);

    return response.body.job;
};

describe("Job Application API", () => {

    test("Create a job application", async () => {
        const job = await createSampleJob();

        expect(job.company).toBe("Frigga Cloud");
        expect(job.status).toBe("Applied");
        expect(job._id).toBeDefined();
    });

    test("Retrieve all job applications", async () => {
        await createSampleJob();

        const response = await request(app)
            .get("/api/jobs")
            .set("Authorization", `Bearer ${token}`);

        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveLength(1);
    });

    test("Retrieve a single job application", async () => {
        const job = await createSampleJob();

        const response = await request(app)
            .get(`/api/jobs/${job._id}`)
            .set("Authorization", `Bearer ${token}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.company).toBe("Frigga Cloud");
    });

    test("Update a job application", async () => {
        const job = await createSampleJob();

        const response = await request(app)
            .put(`/api/jobs/${job._id}`)
            .set("Authorization", `Bearer ${token}`)
            .send({
                status: "Interviewing",
                interviewDate: "2026-12-15"
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.job.status).toBe("Interviewing");
    });

    test("Delete a job application", async () => {
        const job = await createSampleJob();

        const response = await request(app)
            .delete(`/api/jobs/${job._id}`)
            .set("Authorization", `Bearer ${token}`);

        expect(response.statusCode).toBe(200);

        const deletedJob = await request(app)
            .get(`/api/jobs/${job._id}`)
            .set("Authorization", `Bearer ${token}`);

        expect(deletedJob.statusCode).toBe(404);
    });

    test("Reject missing company name", async () => {
        const response = await request(app)
            .post("/api/jobs")
            .set("Authorization", `Bearer ${token}`)
            .send({
                ...sampleJob,
                company: ""
            });

        expect(response.statusCode).toBe(400);
    });

    test("Reject invalid job status", async () => {
        const response = await request(app)
            .post("/api/jobs")
            .set("Authorization", `Bearer ${token}`)
            .send({
                ...sampleJob,
                status: "Unknown"
            });

        expect(response.statusCode).toBe(400);
    });

    test("Reject invalid job ID", async () => {
        const response = await request(app)
            .get("/api/jobs/invalid-id")
            .set("Authorization", `Bearer ${token}`);

        expect(response.statusCode).toBe(400);
    });

    test("Search applications by company", async () => {
        await createSampleJob();

        await createSampleJob({
            company: "TCS"
        });

        const response = await request(app)
            .get("/api/jobs")
            .query({ search: "frigga" })
            .set("Authorization", `Bearer ${token}`);

        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveLength(1);
        expect(response.body[0].company).toBe("Frigga Cloud");
    });

    test("Filter applications by status", async () => {
        await createSampleJob();

        await createSampleJob({
            company: "Infosys",
            status: "Saved"
        });

        const response = await request(app)
            .get("/api/jobs")
            .query({ status: "Saved" })
            .set("Authorization", `Bearer ${token}`);

        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveLength(1);
        expect(response.body[0].status).toBe("Saved");
    });

    test("Filter applications by job type", async () => {
        await createSampleJob();

        await createSampleJob({
            company: "Wipro",
            jobType: "Full-time"
        });

        const response = await request(app)
            .get("/api/jobs")
            .query({ jobType: "Internship" })
            .set("Authorization", `Bearer ${token}`);

        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveLength(1);
        expect(response.body[0].jobType).toBe("Internship");
    });

    test("Retrieve dashboard statistics", async () => {
        await createSampleJob({ status: "Applied" });
        await createSampleJob({ status: "Interviewing" });
        await createSampleJob({ status: "Saved" });

        const response = await request(app)
            .get("/api/jobs/stats")
            .set("Authorization", `Bearer ${token}`);

        expect(response.statusCode).toBe(200);

        expect(response.body).toEqual({
            total: 3,
            saved: 1,
            applied: 1,
            interviewing: 1,
            offer: 0,
            rejected: 0
        });
    });

    test("Reject access without authentication", async () => {
        const response = await request(app)
            .get("/api/jobs");

        expect(response.statusCode).toBe(401);
    });

    test("Prevent viewing another user's job", async () => {
        const job = await createSampleJob();

        const response = await request(app)
            .get(`/api/jobs/${job._id}`)
            .set("Authorization", `Bearer ${secondToken}`);

        expect(response.statusCode).toBe(404);
    });

    test("Prevent updating another user's job", async () => {
        const job = await createSampleJob();

        const response = await request(app)
            .put(`/api/jobs/${job._id}`)
            .set("Authorization", `Bearer ${secondToken}`)
            .send({ status: "Rejected" });

        expect(response.statusCode).toBe(404);
    });

    test("Prevent deleting another user's job", async () => {
        const job = await createSampleJob();

        const response = await request(app)
            .delete(`/api/jobs/${job._id}`)
            .set("Authorization", `Bearer ${secondToken}`);

        expect(response.statusCode).toBe(404);
    });

    test("Keep user application lists isolated", async () => {
        await createSampleJob();

        const response = await request(app)
            .get("/api/jobs")
            .set("Authorization", `Bearer ${secondToken}`);

        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveLength(0);
    });

});