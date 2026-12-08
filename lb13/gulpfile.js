const { src, dest, series, parallel, watch } = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const concat = require('gulp-concat');
const cssnano = require('gulp-cssnano');
const uglify = require('gulp-uglify');
const rename = require('gulp-rename');
const imagemin = require('gulp-imagemin');
const del = require('del');

const paths = {
  html: '*.html',
  scss: '*.scss',
  js: 'main.js',
  images: '*.{jpg,jpeg,png,gif,webp,svg}',
  dist: 'dist'
};

// Очистка папки сборки
function clean() {
  return del([paths.dist]);
}

// Перенос HTML в dist
function html() {
  return src(paths.html)
    .pipe(dest(paths.dist));
}

// Компиляция из SCSS в CSS, конкатенация, переименование и оптимизация CSS
function styles() {
  return src(paths.scss)
    .pipe(sass().on('error', sass.logError))
    .pipe(concat('bundle.css'))
    .pipe(dest(`${paths.dist}/css`))
    .pipe(cssnano())
    .pipe(rename({ suffix: '.min' }))
    .pipe(dest(`${paths.dist}/css`));
}

// Удаление временного неминифицированного CSS
function removeTempCss() {
  return del([`${paths.dist}/css/bundle.css`]);
}

// Конкатенация, переименование и оптимизация JS
function scripts() {
  return src(paths.js)
    .pipe(concat('app.js'))
    .pipe(dest(`${paths.dist}/js`))
    .pipe(uglify())
    .pipe(rename({ suffix: '.min' }))
    .pipe(dest(`${paths.dist}/js`));
}

// Оптимизация изображений
function images() {
  return src(paths.images)
    .pipe(imagemin())
    .pipe(dest(paths.dist));
}

// Автоматический просмотр изменений файлов
function watchFiles() {
  watch(paths.html, html);
  watch(paths.scss, series(styles, removeTempCss));
  watch(paths.js, scripts);
  watch(paths.images, images);
}

const build = series(
  clean,
  parallel(html, series(styles, removeTempCss), scripts, images)
);

exports.clean = clean;
exports.html = html;
exports.styles = styles;
exports.scripts = scripts;
exports.images = images;
exports.build = build;
exports.watch = watchFiles;
exports.default = series(build, watchFiles);