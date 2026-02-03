# Hex to RGB Converter API

REST API for converting hexadecimal color codes to RGB format with comprehensive unit and integration tests.

## Description

This project implements a simple REST API that converts hex color codes (e.g., `#FF0000`) to RGB format (e.g., `{"hex": "#FF0000", "rgb": {"r": 255, "g": 0, "b": 0}}`). The API is built with Express.js and includes both unit tests and integration tests to ensure reliability.

## Features

- [x] RESTful API endpoint for hex-to-rgb conversion
- [x] Input validation and error handling
- [x] Comprehensive unit tests for conversion function
- [x] Integration tests for API endpoints
- [x] JSDoc documentation
- [x] Support for hex colors with or without `#` prefix

## Technology Stack

- **Runtime:** Node.js
- **Framework:** Express.js (v5.2.1)
- **Testing:** Mocha, Chai, Supertest
- **Documentation:** JSDoc

## Project Structure

```
hex-to-rgb-api/
├── src/
│   ├── converter.js      # Hex to RGB conversion function
│   └── server.js         # Express server and API routes
├── test/
│   ├── unit.test.js      # Unit tests for converter function
│   └── server.test.js    # Integration tests for API endpoints
├── .gitignore            # Git ignore rules
├── LICENSE               # MIT License
├── package.json          # Project configuration and dependencies
└── README.md            # This file
```

## Usage

### Initialization

```bash
npm init -y
```

### Dependencies Installation

```bash
npm install express --save
npm install --save-dev mocha chai supertest
```

### Running Tests

Run all tests (unit + integration):
```bash
npm test
```

### Starting Development Server

```bash
npm run dev
```

The server will start on `http://localhost:3000`

## API Documentation

### Base URL
```
http://localhost:3000
```

### Endpoints

#### Convert Hex to RGB
```http
GET /api/hex-to-rgb?hex={hexColor}
```

**Query Parameters:**

| Parameter | Type   | Required | Description                           |
|-----------|--------|----------|---------------------------------------|
| hex       | string | Yes      | Hex color code (e.g., "FF0000" or "#FF0000") |

**Success Response (200 OK):**
```json
{
  "hex": "#FF0000",
  "rgb": {
    "r": 255,
    "g": 0,
    "b": 0
  }
}
```

**Error Responses:**

*Missing hex parameter (400 Bad Request):*
```json
{
  "error": "Hex parameter is required"
}
```

*Invalid hex format (400 Bad Request):*
```json
{
  "error": "Invalid hex color format"
}
```

### Examples

**Example 1: Red color**
```bash
curl "http://localhost:3000/api/hex-to-rgb?hex=FF0000"
```
Response:
```json
{
  "hex": "#FF0000",
  "rgb": {
    "r": 255,
    "g": 0,
    "b": 0
  }
}
```

**Example 2: Green color with # prefix**
```bash
curl "http://localhost:3000/api/hex-to-rgb?hex=%2300FF00"
```
Response:
```json
{
  "hex": "#00FF00",
  "rgb": {
    "r": 0,
    "g": 255,
    "b": 0
  }
}
```

**Example 3: Blue color**
```bash
curl "http://localhost:3000/api/hex-to-rgb?hex=0000FF"
```
Response:
```json
{
  "hex": "#0000FF",
  "rgb": {
    "r": 0,
    "g": 0,
    "b": 255
  }
}
```

## Testing

The project includes comprehensive test coverage:

### Unit Tests
- Test hex color conversion function
- Test input validation
- Test error handling for invalid formats

### Integration Tests
- Test API endpoints
- Test HTTP status codes
- Test response formats
- Test error responses

**Run tests with coverage:**
```bash
npm test
```

**Expected output:**
```
  Converter Module - Unit Tests
    hexToRGB function
      ✓ should return RGB values {r: 255, g: 0, b: 255} for magenta color #FF00FF
      ✓ should return RGB values {r: 0, g: 0, b: 0} for black color #000000
      ✓ should return RGB values {r: 255, g: 37, b: 255} for custom color #FF25FF
    hexToRGB function Error Handling
      ✓ should throw an error 'Invalid hex color format' for invalid characters
      ✓ should throw an error 'Invalid hex color format' for too many digits
      ✓ should throw an error 'Invalid hex color format' for too few digits

  Hex To RGB API - Integration Tests
    ✓ should respond to the root route with status 200
    GET /api/hex-to-rgb
      ✓ should return RGB values for valid hex color #FF00FF
      ✓ should return RGB values for valid hex color #000000
      ✓ should return RGB values for valid hex color #FFFFFF
      ✓ should return RGB values for valid hex color #FF25FF
    GET /api/hex-to-rgb - Error Handling
      ✓ should return error 400 when hex parameter is missing
      ✓ should return error 400 for invalid hex color #GG00FF
      ✓ should return error 400 for hex color with more than 6 digits
      ✓ should return error 400 for hex color with less than 6 digits

  15 passing (XXms)
```

## Error Handling

All errors return appropriate HTTP status codes:
- `400 Bad Request` - Invalid input or missing parameters
- `200 OK` - Successful conversion

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.