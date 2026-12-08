const express = require('express')
const path = require('path')

const app = express()
const PORT = 3000

app.get('/', (req, res) => {
	res.send(`
        <h1>Лабораторна робота №14</h1>
        <p>Тищенко Карина Олексіївна, 302ТН</p>

        <ul>
            <li><a href="/task1">Завдання 1</a></li>
            <li><a href="/task2">Завдання 2</a></li>
        </ul>
    `)
})

app.get('/task1', (req, res) => {
	res.sendFile(path.join(__dirname, 'TyshchenkoLab14-1.htm'))
})

app.get('/task2', (req, res) => {
	res.sendFile(path.join(__dirname, 'TyshchenkoLab14-2.htm'))
})

app.listen(PORT, () => {
	console.log(`Server running at http://localhost:${PORT}`)
})
