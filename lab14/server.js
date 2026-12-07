const express = require('express');
const app = express();

app.use('/css', express.static(__dirname + '/css'));

app.get('/', function(req, res) {
    res.sendFile(__dirname + '/index.html');
});

app.get('/lab14-1.html', function(req, res) {
    res.sendFile(__dirname + '/lab14-1.html');
});

app.get('/lab14-2.html', function(req, res) {
    res.sendFile(__dirname + '/lab14-2.html');
});

app.listen(3000, function() {
    console.log('http://localhost:3000');
});
