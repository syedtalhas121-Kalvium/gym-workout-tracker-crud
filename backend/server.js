const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize SQLite Database
const db = new Database('database.sqlite', { verbose: console.log });

// Create table if not exists
db.prepare(`
  CREATE TABLE IF NOT EXISTS sets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    exercise TEXT NOT NULL,
    weight REAL NOT NULL,
    reps INTEGER NOT NULL,
    date TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`).run();

// Health check route
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// CREATE: POST /sets
app.post('/sets', (req, res) => {
  try {
    const { exercise, weight, reps, date } = req.body;
    if (!exercise || weight === undefined || reps === undefined || !date) {
      return res.status(400).json({ error: 'Missing required fields: exercise, weight, reps, date' });
    }
    
    const stmt = db.prepare('INSERT INTO sets (exercise, weight, reps, date) VALUES (?, ?, ?, ?)');
    const info = stmt.run(exercise, parseFloat(weight), parseInt(reps), date);
    
    const newRecord = db.prepare('SELECT * FROM sets WHERE id = ?').get(info.lastInsertRowid);
    res.status(201).json(newRecord);
  } catch (error) {
    console.error('Error creating record:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// READ: GET /sets
app.get('/sets', (req, res) => {
  try {
    const records = db.prepare('SELECT * FROM sets ORDER BY id DESC').all();
    res.json(records);
  } catch (error) {
    console.error('Error fetching records:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// UPDATE: PUT /sets/:id
app.put('/sets/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { exercise, weight, reps, date } = req.body;
    
    const existing = db.prepare('SELECT * FROM sets WHERE id = ?').get(id);
    if (!existing) {
      return res.status(404).json({ error: 'Record not found' });
    }

    const updatedExercise = exercise !== undefined ? exercise : existing.exercise;
    const updatedWeight = weight !== undefined ? parseFloat(weight) : existing.weight;
    const updatedReps = reps !== undefined ? parseInt(reps) : existing.reps;
    const updatedDate = date !== undefined ? date : existing.date;

    const stmt = db.prepare('UPDATE sets SET exercise = ?, weight = ?, reps = ?, date = ? WHERE id = ?');
    stmt.run(updatedExercise, updatedWeight, updatedReps, updatedDate, id);

    const updatedRecord = db.prepare('SELECT * FROM sets WHERE id = ?').get(id);
    res.json(updatedRecord);
  } catch (error) {
    console.error('Error updating record:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE: DELETE /sets/:id
app.delete('/sets/:id', (req, res) => {
  try {
    const { id } = req.params;
    const existing = db.prepare('SELECT * FROM sets WHERE id = ?').get(id);
    if (!existing) {
      return res.status(404).json({ error: 'Record not found' });
    }

    db.prepare('DELETE FROM sets WHERE id = ?').run(id);
    res.json({ message: 'Record deleted successfully', id: parseInt(id) });
  } catch (error) {
    console.error('Error deleting record:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
