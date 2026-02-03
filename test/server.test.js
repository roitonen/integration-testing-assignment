const request = require("supertest");
const expect = require("chai").expect;

process.env.NODE_ENV = "test";
const app = require("../src/server");

/**
 * Integration tests for the Hex To RGB API.
 * Uses Supertest for HTTP requests and Chai for assertions.
 */
describe("Hex To RGB API - Integration Tests", () => {
  /**
   * Test case: Root route response
   * @test {GET /}
   */
  it("should respond to the root route with status 200", (done) => {
    request(app)
      .get("/")
      .expect(200, done);
  });

  describe("GET /api/hex-to-rgb", () => {
    /**
     * Test case: Successful conversion of valid hex color
     * @test {GET /api/hex-to-rgb}
     */
    it("should return RGB values {r: 255, g: 0, b: 255} for valid hex color #FF00FF", (done) => {
      request(app)
        .get("/api/hex-to-rgb")
        .query({hex: "#FF00FF"})
        .expect(200)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.rgb).to.deep.equal({r: 255, g: 0, b: 255});
          done();
        });
    });

    /**
     * Test case: Successful conversion of black color
     * @test {GET /api/hex-to-rgb}
     */
    it("should return RGB values {r: 0, g: 0, b: 0} for valid hex color #000000", (done) => {
      request(app)
        .get("/api/hex-to-rgb")
        .query({hex: "#000000"})
        .expect(200)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.rgb).to.deep.equal({r: 0, g: 0, b: 0});
          done();
        });
    });

    /**
     * Test case: Successful conversion of white color
     * @test {GET /api/hex-to-rgb}
     */
    it("should return RGB values {r: 255, g: 255, b: 255} for valid hex color #FFFFFF", (done) => {
      request(app)
        .get("/api/hex-to-rgb")
        .query({hex: "#FFFFFF"})
        .expect(200)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.rgb).to.deep.equal({r: 255, g: 255, b: 255});
          done();
        });
    });

    /**
     * Test case: Successful conversion of custom color
     * @test {GET /api/hex-to-rgb}
     */
    it("should return RGB values {r: 255, g: 37, b: 255} for valid hex color #FF25FF", (done) => {
      request(app)
        .get("/api/hex-to-rgb")
        .query({hex: "#FF25FF"})
        .expect(200)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.rgb).to.deep.equal({r: 255, g: 37, b: 255});
          done();
        });
    });
  });

  describe("GET /api/hex-to-rgb - Error Handling", () => {
    /**
     * Test case: Missing hex parameter
     * @test {GET /api/hex-to-rgb}
     */
    it("should return error 400 with message 'Hex parameter is required' when hex parameter is missing", (done) => {
      request(app)
        .get("/api/hex-to-rgb")
        .expect(400)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body).to.have.property("error");
          expect(res.body.error).to.equal("Hex parameter is required");
          done();
        });
    });

    /**
     * Test case: Invalid hex color format with non-hex characters
     * @test {GET /api/hex-to-rgb}
     */
    it("should return error 400 with message 'Invalid hex color format' for invalid hex color #GG00FF", (done) => {
      request(app)
        .get("/api/hex-to-rgb")
        .query({hex: "#GG00FF"})
        .expect(400)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body).to.have.property("error");
          expect(res.body.error).to.equal("Invalid hex color format");
          done();
        });
    });

    /**
     * Test case: Invalid hex color with too many digits
     * @test {GET /api/hex-to-rgb}
     */
    it("should return error 400 with message 'Invalid hex color format' for hex color #1234567 with more than 6 digits", (done) => {
      request(app)
        .get("/api/hex-to-rgb")
        .query({hex: "#1234567"})
        .expect(400)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body).to.have.property("error");
          expect(res.body.error).to.equal("Invalid hex color format");
          done();
        });
    });

    /**
     * Test case: Invalid hex color with less than 6 digits
     * @test {GET /api/hex-to-rgb}
     */
    it("should return error 400 with message 'Invalid hex color format' for hex color #12345 with less than 6 digits", (done) => {
      request(app)
        .get("/api/hex-to-rgb")
        .query({hex: "#12345"})
        .expect(400)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body).to.have.property("error");
          expect(res.body.error).to.equal("Invalid hex color format");
          done();
        });
    });
  });
});