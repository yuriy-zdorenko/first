const express = require('express');
const app = express();

app.get('/', function(req, res) {
    res.sendFile(__dirname + '/index.html');
});

app.get('/float', function(req, res) {
    res.sendFile(__dirname + '/lab10-1.html');
});

app.get('/flexbox', function(req, res) {
    res.sendFile(__dirname + '/lab10-2.html');
});

app.get('/grid', function(req, res) {
    res.sendFile(__dirname + '/lab10-3.html');
});

app.listen(3000, function() {
    console.log('http://localhost:3000');
});
