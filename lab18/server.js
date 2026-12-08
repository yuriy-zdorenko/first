// Додаткове завдання (ЛР 1.18): клієнт-серверний додаток на Node.js + Express.js
const express = require("express");
const path = require("path");
const app = express();
const PORT = 3000;

app.use("/css", express.static(path.join(__dirname, "css")));
app.use("/js", express.static(path.join(__dirname, "js")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/game", (req, res) => {
    res.sendFile(path.join(__dirname, "game.html"));
});

app.get("/game.html", (req, res) => {
    res.sendFile(path.join(__dirname, "game.html"));
});

app.listen(PORT, () => {
    console.log("Сервер запущено: http://localhost:" + PORT);
});
