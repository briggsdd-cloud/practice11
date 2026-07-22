// Import Express
const express = require('express');
const app = express();
const cors = require('cors');
app.use(cors());
// Environment variable
const greeting = process.env.GREETING || 'Welcome to my Dashboard API!';

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// JSON parsing middleware
app.use(express.json());

// GET /api/message
app.get('/api/message', (req, res) => {
  res.json({ message: greeting });
});

// GET /api/items - return a list of items
app.get('/api/items', (req, res) => {
  const items = [
    { id: 1, name: 'Item One', description: 'First item from the API' },
    { id: 2, name: 'Item Two', description: 'Second item from the API' },
    { id: 3, name: 'Item Three', description: 'Third item from the API' }
  ];
  res.json(items);
});

// POST /api/items - receive a new item
app.post('/api/items', (req, res) => {
  const { name, description } = req.body;

  if (!name || !description) {
    return res.status(400).json({ error: 'Name and description are required.' });
  }

  const newItem = { id: Date.now(), name, description };
  res.status(201).json({ message: 'Item created!', data: newItem });
});

// POST /api/notes
app.post('/api/notes', (req, res) => {
  const { name, note } = req.body;
  if (!name || !note) {
    return res.status(400).json({ error: 'Both name and note are required.' });
  }
  res.status(201).json({ message: 'Note received!', data: { name, note } });
});

// Start server
app.listen(process.env.PORT || 3000, () => {
  console.log('Server is running on http://localhost:3000');
});