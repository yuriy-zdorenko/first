const express = require('express')
const path = require('path')

const app = express()
const PORT = 3000

app.get('/', (req, res) => {
	res.send(`
        <h1>Лабораторна робота №10</h1>
        <p>Тищенко Карина Олексіївна, 302ТН</p>

        <ul>
            <li><a href="/float">Float</a></li>
            <li><a href="/flexbox">Flexbox</a></li>
            <li><a href="/grid">Grid Layout</a></li>
        </ul>
    `)
})

app.get('/float', (req, res) => {
	res.sendFile(path.join(__dirname, 'TyshchenkoLab10-1.htm'))
})

app.get('/flexbox', (req, res) => {
	res.sendFile(path.join(__dirname, 'TyshchenkoLab10-2.htm'))
})

app.get('/grid', (req, res) => {
	res.sendFile(path.join(__dirname, 'TyshchenkoLab10-3.htm'))
})

app.listen(PORT, () => {
	console.log(`Server running: http://localhost:${PORT}`)
})
