# KINO CLUB — лабораторна робота з Gulp та SCSS

## Запуск проєкту

1. Встановіть Node.js (версія 16 або новіша).
2. Розпакуйте архів і відкрийте термінал у папці `KINO_CLUB_Gulp_SCSS_Lab`.
3. Виконайте `npm install`.
4. Для створення готової версії сайту виконайте `npm run build`.
5. Відкрийте файл `dist/index.html` у браузері.

У Windows команди можна виконати в PowerShell або терміналі VS Code.

Для автоматичного відстеження змін використовуйте `npm run dev` або `npm run watch`.

## Структура

- `index.html` — HTML-розмітка сторінки.
- `src/scss/main.scss` — стилі SCSS.
- `src/js/` — JavaScript-файли, які Gulp об'єднує та мінімізує.
- `src/images/` — локальні SVG-постери, які оптимізуються під час збірки.
- `gulpfile.js` — таски Gulp.
- `dist/` — готовий сайт після виконання збірки.

## Таски Gulp

- `clean` — видаляє попередню папку `dist`.
- `styles` — компілює SCSS, оптимізує CSS, створює файл `main.min.css` та видаляє проміжний CSS.
- `scripts` — об'єднує JS-файли, мінімізує їх, перейменовує у `main.min.js` та видаляє проміжний файл.
- `images` — оптимізує зображення.
- `watch` — відстежує зміни у SCSS, JavaScript, зображеннях та HTML.
- `build` — виконує повну збірку проєкту.

У проєкті використовуються модулі `gulp-concat`, `gulp-cssnano`, `gulp-sass`, `gulp-imagemin`, `gulp-uglify`, `gulp-rename` та `del`.
