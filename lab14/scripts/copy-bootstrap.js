const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const bootstrap = path.join(root, 'node_modules', 'bootstrap');
const target = path.join(root, 'public', 'assets');
fs.mkdirSync(target, { recursive: true });
fs.copyFileSync(path.join(bootstrap, 'dist', 'css', 'bootstrap.min.css'), path.join(target, 'bootstrap.min.css'));
fs.copyFileSync(path.join(bootstrap, 'LICENSE'), path.join(target, 'BOOTSTRAP-LICENSE.txt'));
console.log('Локальні файли Bootstrap скопійовано до public/assets.');
