const express = require('express');
const cors = require('cors');
const connectDB = require('./database');
const locationRoutes = require('./routes/locationRoutes');

const app = express();

// Middleware
app.use(cors()); // Enable CORS for Flutter/Postman
app.use(express.json()); // Parse JSON bodies

// Test route for debugging
app.get('/', (req, res) => {
  res.send('Hello World! Server is running.');
});

// Connect to MongoDB and start server
connectDB().then(() => {
  app.use('/api', locationRoutes); // Mount routes after DB connection

  const port = process.env.PORT || 3000;
  app.listen(port, "0.0.0.0", () => {
  console.log(`Server is running on http://0.0.0.0:${port}`);
});

}).catch(err => {
  console.error('Database connection failed:', err);
  process.exit(1);
});