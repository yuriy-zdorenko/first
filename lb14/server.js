const path = require('path');
const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.static(__dirname));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'task1.html'));
});

app.get('/task1', (req, res) => {
  res.sendFile(path.join(__dirname, 'task1.html'));
});

app.get('/task2', (req, res) => {
  res.sendFile(path.join(__dirname, 'task2.html'));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});