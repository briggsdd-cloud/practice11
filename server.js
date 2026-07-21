// Import Express
const express = require('express');

// Create the app
const app = express();

// Use environment variable for greeting
const greeting = process.env.GREETING || 'Hello from your deployed app!';

// Define a GET route that returns a JSON message
app.get('/api/message', (req, res) => {
  res.json({ message: greeting });
});

// Accept JSON data from the request body
app.use(express.json());

// POST route to receive a note
app.post('/api/notes', (req, res) => {
  const { name, note } = req.body;
  
  if (!name || !note) {
    return res.status(400).json({ error: 'Both name and note are required.' });
  }
  
  res.status(201).json({ message: 'Note received!', data: { name, note } });
});

// Start the server
app.listen(process.env.PORT || 3000, () => {
  console.log('Server is running on http://localhost:3000');
});