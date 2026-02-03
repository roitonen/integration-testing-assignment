const {expect} = require("chai");
const {hexToRGB} = require("../src/converter");

/**
 * Unit tests for converter.js
 *
 * @module test/unit.test.js
 */
describe("Converter Module - Unit Tests", () => {
  describe("hexToRGB function", () => {
    /**
     * Test case: Converting magenta hex color to RGB
     * @test {hexToRGB}
     */
    it("should return RGB values {r: 255, g: 0, b: 255} for magenta color #FF00FF", () => {
      expect(hexToRGB("#FF00FF")).to.deep.equal({r: 255, g: 0, b: 255});
    });

    /**
     * Test case: Converting black hex color to RGB
     * @test {hexToRGB}
     */
    it("should return RGB values {r: 0, g: 0, b: 0} for black color #000000", () => {
      expect(hexToRGB("#000000")).to.deep.equal({r: 0, g: 0, b: 0});
    });

    /**
     * Test case: Converting custom hex color to RGB
     * @test {hexToRGB}
     */
    it("should return RGB values {r: 255, g: 37, b: 255} for custom color #FF25FF", () => {
      expect(hexToRGB("#FF25FF")).to.deep.equal({r: 255, g: 37, b: 255});
    });
  });

  describe("hexToRGB function Error Handling", () => {
    /**
     * Test case: Invalid hex color with non-hex characters
     * @test {hexToRGB}
     */
    it("should throw an error 'Invalid hex color format' for invalid characters in hex color #GG00FF", () => {
      expect(() => hexToRGB("#GG00FF")).to.throw("Invalid hex color format");
    });

    /**
     * Test case: Invalid hex color with too many digits
     * @test {hexToRGB}
     */
    it("should throw an error 'Invalid hex color format' for hex color #1234567 with more than 6 digits", () => {
      expect(() => hexToRGB("#1234567")).to.throw("Invalid hex color format");
    });

    /**
     * Test case: Invalid hex color with less than 6 digits
     * @test {hexToRGB}
     */
    it("should throw an error 'Invalid hex color format' for hex color #12345 with less than 6 digits", () => {
      expect(() => hexToRGB("#12345")).to.throw("Invalid hex color format");
    });
  });
});