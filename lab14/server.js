const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.static(__dirname));

app.get('/', (req, res) => {
  res.send(`
    <h2>Лабораторна робота №14</h2>
    <ul>
      <li><a href="/task1">Завдання 1</a></li>
      <li><a href="/task2">Завдання 2</a></li>
    </ul>
  `);
});

app.get('/task1', (req, res) => {
  res.sendFile(path.join(__dirname, 'Hluboka_task1.html'));
});

app.get('/task2', (req, res) => {
  res.sendFile(path.join(__dirname, 'Hluboka_task2.html'));
});

app.listen(PORT, () => {
  console.log(`Сервер запущено: http://localhost:${PORT}`);
});