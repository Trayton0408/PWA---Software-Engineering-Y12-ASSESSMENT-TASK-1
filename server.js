// Import dependencies
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Enable CORS, JSON parsing, and static file serving
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Connect to SQLite database
const db = new sqlite3.Database('./database/fitness.db', (err) => {
  if (err) {
    console.error('Database connection error:', err.message);
  } else {
    console.log('Connected to SQLite database.');
  }
});

// API: Get all exercises
app.get('/api/exercises', (req, res) => {
  db.all('SELECT * FROM exercises', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// API: Get one exercise by ID
app.get('/api/exercises/:id', (req, res) => {
  const { id } = req.params;
  db.get('SELECT * FROM exercises WHERE id = ?', [id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'Exercise not found' });
    res.json(row);
  });
});

// Serve homepage
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`GET FIT web app running at http://localhost:${PORT}`);
});