const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Головна сторінка з посиланнями на завдання
app.get('/', (req, res) => {
  res.send(`
    <h2>Lb 14</h2>
    <ul>
      <li><a href="/task1">Завдання 1</a></li>
      <li><a href="/task2">Завдання 2</a></li>
    </ul>
  `);
});

// Окремий роут для Завдання 1
app.get('/task1', (req, res) => {
  res.sendFile(path.join(__dirname, 'task1.html'));
});

// Окремий роут для Завдання 2
app.get('/task2', (req, res) => {
  res.sendFile(path.join(__dirname, 'task2.html'));
});

app.listen(PORT, () => {
  console.log(`Сервер запущено: http://localhost:${PORT}`);
});