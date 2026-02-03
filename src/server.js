/**
 * Express server for Hex to RGB color converter API
 * @module server
 */

const express = require('express');
const {hexToRGB} = require('./converter');
const PORT = process.env.PORT || 3000;
const app = express();

/**
 * Root endpoint - Welcome message
 * @route GET /
 * @returns {string} Welcome message
 */
app.get("/", (req, res) => res.send("Welcome to the Hex to RGB Converter API"));

/**
 * Convert hexadecimal color code to RGB format
 * @route GET /api/hex-to-rgb
 * @param {string} req.query.hex - Hexadecimal color code (e.g., "#FF5733" or "FF5733")
 * @returns {Object} 200 - Success response with hex and RGB values
 * @returns {string} 200.hex - Uppercase hexadecimal color code
 * @returns {string} 200.rgb - RGB color string (e.g., "rgb(255, 87, 51)")
 * @returns {Object} 400 - Error response
 * @returns {string} 400.error - Error message
 * @example
 * // Request: GET /api/hex-to-rgb?hex=FF5733
 * // Response: { "hex": "FF5733", "rgb": "rgb(255, 87, 51)" }
 */
app.get('/api/hex-to-rgb', (req, res) => {
  const hex = req.query.hex;

  if (!hex) {
    return res.status(400).json({error: 'Hex parameter is required'});
  }

  try {
    const rgb = hexToRGB(hex);
    res.json({
      hex: hex.startsWith('#') ? hex.toUpperCase() : `#${hex.toUpperCase()}`, // Ensure hex starts with #
      rgb: rgb
    });
  } catch (error) {
    res.status(400).json({error: error.message});
  }
});

// Start server only when not in test environment
if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, () => {
    console.log(`Server running on localhost:${PORT}`);
  });
}

/**
 * Express application instance
 * @type {express.Application}
 */
module.exports = app;