const gulp = require('gulp');
const concat = require('gulp-concat');
const cssnano = require('gulp-cssnano');
const sass = require('gulp-sass')(require('sass'));
const imagemin = require('gulp-imagemin');
const uglify = require('gulp-uglify');
const rename = require('gulp-rename');
const del = require('del');

function clean() { return del(['dist/**', '!dist']); }
function styles() {
  return gulp.src(['src/scss/main.scss', 'src/scss/decorations.scss'])
    .pipe(sass().on('error', sass.logError))
    .pipe(concat('site.css'))
    .pipe(gulp.dest('dist/assets/css'))
    .pipe(cssnano())
    .pipe(rename('site.min.css'))
    .pipe(gulp.dest('dist/assets/css'));
}
function scripts() {
  return gulp.src(['src/js/data.js', 'src/js/main.js'])
    .pipe(concat('app.js'))
    .pipe(gulp.dest('dist/assets/js'))
    .pipe(uglify())
    .pipe(rename('app.min.js'))
    .pipe(gulp.dest('dist/assets/js'));
}
function images() { return gulp.src('src/images/*').pipe(imagemin()).pipe(gulp.dest('dist/assets/images')); }
function html() { return gulp.src('src/*.html').pipe(gulp.dest('dist')); }
function watchFiles() {
  gulp.watch('src/scss/**/*.scss', styles);
  gulp.watch('src/js/**/*.js', scripts);
  gulp.watch('src/images/*', images);
  gulp.watch('src/*.html', html);
}
exports.clean = clean;
exports.styles = styles;
exports.scripts = scripts;
exports.images = images;
exports.html = html;
exports.build = gulp.series(clean, gulp.parallel(styles, scripts, images, html));
exports.watch = gulp.series(exports.build, watchFiles);
exports.default = exports.build;
