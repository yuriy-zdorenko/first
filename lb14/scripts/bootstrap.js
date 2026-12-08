const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const bootstrap = path.join(root, 'node_modules', 'bootstrap');
const publicDir = path.join(root, 'public');
const assetsDir = path.join(publicDir, 'assets');
fs.mkdirSync(assetsDir, { recursive: true });

for (const file of ['index.html', 'task1.html', 'task2.html']) {
  fs.copyFileSync(path.join(root, file), path.join(publicDir, file));
}
fs.copyFileSync(path.join(root, 'style.css'), path.join(assetsDir, 'style.css'));
fs.copyFileSync(path.join(bootstrap, 'dist', 'css', 'bootstrap.min.css'), path.join(assetsDir, 'bootstrap.min.css'));
fs.copyFileSync(path.join(bootstrap, 'LICENSE'), path.join(assetsDir, 'BOOTSTRAP-LICENSE.txt'));

console.log('Сторінки та локальні файли Bootstrap скопійовано до public/.');