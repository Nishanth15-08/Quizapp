// server.js
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/questions', (req, res) => {
  const filePath = path.join(__dirname, 'questions.json');
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      console.error('Error reading questions.json', err);
      return res.status(500).json({ error: 'Failed to load questions' });
    }
    try {
      const questions = JSON.parse(data);
      res.json(questions);
    } catch (parseErr) {
      console.error('Error parsing questions.json', parseErr);
      res.status(500).json({ error: 'Invalid questions format' });
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

