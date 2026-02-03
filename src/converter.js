/**
 * Convert hex color to RGB
 * @param {string} hex - Hex color code (e.g., "FF0000" or "#FF0000")
 * @returns {object} RGB object with r, g, b properties
 */
function hexToRGB(hex) {
  // Remove # if present
  hex = hex.replace(/^#/, '');

  // Validate hex format
  if (!/^[0-9A-Fa-f]{6}$/.test(hex)) {
    throw new Error('Invalid hex color format');
  }

  // Parse hex values
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);

  return {r, g, b};
}

module.exports = {hexToRGB};
