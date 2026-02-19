// simple wrapper to expose the express app as a Vercel serverless function
const app = require('../backend/server');

// Vercel will call the exported app for every request
module.exports = app;