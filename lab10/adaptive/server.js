const express = require('express');
const path = require('path');
const app = express();
const root = __dirname;
app.use(express.static(root));
for (const [route, file] of Object.entries({
  '/float': 'PlieshanovLab10-layout-1.htm',
  '/flex': 'PlieshanovLab10-layout-2.htm',
  '/grid': 'PlieshanovLab10-layout-3.htm'
})) app.get(route, (req, res) => res.sendFile(path.join(root, file)));
app.get('/', (req, res) => res.redirect('/grid'));
const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log(`Lab 10 server: http://localhost:${port}`));
