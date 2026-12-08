const express = require('express');
const path = require('path');

const app = express();
const publicDir = path.join(__dirname, '..', 'public');
app.get('/', (_req, res) => res.sendFile(path.join(publicDir, 'index.html')));
app.get('/task1', (_req, res) => res.sendFile(path.join(publicDir, 'task1.html')));
app.get('/task2', (_req, res) => res.sendFile(path.join(publicDir, 'task2.html')));
app.use(express.static(publicDir));

const port = Number(process.env.PORT) || 3000;
app.listen(port, () => console.log(`Лабораторна №14: http://localhost:${port}`));