const { src, dest, series, parallel, watch } = require('gulp');
const concat = require('gulp-concat');
const cssnano = require('gulp-cssnano');
const sass = require('gulp-sass')(require('sass'));
const imagemin = require('gulp-imagemin');
const uglify = require('gulp-uglify');
const rename = require('gulp-rename');
const del = require('del');

// 1. Видалення папки dist перед новою збіркою
function clean() {
  return del(['dist']);
}

// 2. SCSS -> конкатенація -> мінімізація -> перейменування
function styles() {
  return src('src/scss/**/*.scss')
    .pipe(sass().on('error', sass.logError))
    .pipe(concat('style.css'))
    .pipe(cssnano())
    .pipe(rename({ suffix: '.min' }))
    .pipe(dest('dist/css'));
}

// 3. JS -> конкатенація -> мінімізація -> перейменування
function scripts() {
  return src('src/js/**/*.js')
    .pipe(concat('main.js'))
    .pipe(uglify())
    .pipe(rename({ suffix: '.min' }))
    .pipe(dest('dist/js'));
}

// 4. Оптимізація зображень
function images() {
  return src('src/images/**/*', { encoding: false })
    .pipe(imagemin())
    .pipe(dest('dist/images'));
}

// 5. Копіювання HTML
function html() {
  return src('index.html').pipe(dest('dist'));
}

// 6. Відстеження змін
function watcher() {
  watch('src/scss/**/*.scss', styles);
  watch('src/js/**/*.js', scripts);
  watch('src/images/**/*', images);
  watch('index.html', html);
}

// Експорт тасків
exports.clean = clean;
exports.styles = styles;
exports.scripts = scripts;
exports.images = images;
exports.watch = watcher;
exports.default = series(clean, parallel(styles, scripts, images, html), watcher);