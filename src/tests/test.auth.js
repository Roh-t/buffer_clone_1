const request = require("supertest");
const app = require("../app");


describe("Auth API", () => {
    it("should return health", async () => {
        const res = await request(app).get("/auth/test");
        expect(res.statusCode).toBe(200);
        expect(res.body.message).toBe("Auth API working");
    });
});