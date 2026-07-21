// Import Express
const express = require('express');

// Create the app
const app = express();

// Define a GET route that returns a JSON message
app.get('/api/message', (req, res) => {
  res.json({ message: 'Hello from your first Express API!' });
});
// Accept JSON data from the request body
app.use(express.json());

// POST route to receive a note
app.post('/api/notes', (req, res) => {
  const { name, note } = req.body;
  
  // Validate that both fields are provided
  if (!name || !note) {
    return res.status(400).json({ error: 'Both name and note are required.' });
  }
  
  // Send confirmation response
  res.status(201).json({ message: 'Note received!', data: { name, note } });
});

// Start the server on port 3000
app.listen(process.env.PORT || 3000, () => {
  console.log('Server is running on http://localhost:3000');
});