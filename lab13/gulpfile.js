const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const concat = require('gulp-concat');
const cssnano = require('gulp-cssnano');
const uglify = require('gulp-uglify');
const rename = require('gulp-rename');
const imagemin = require('gulp-imagemin');
const del = require('del');

// видалення папки dist
gulp.task('clean', function () {
  return del('dist');
});

// копіювання HTML
gulp.task('html', function () {
  return gulp.src('src/*.html')
    .pipe(gulp.dest('dist'));
});

// об'єднання, стиснення і перейменування
gulp.task('styles', function () {
  return gulp.src('src/scss/*.scss')
    .pipe(sass())
    .pipe(concat('main.css'))
    .pipe(cssnano())
    .pipe(rename({ suffix: '.min' }))
    .pipe(gulp.dest('dist/css'));
});

// об'єднання, стиснення і перейменування
gulp.task('scripts', function () {
  return gulp.src('src/js/*.js')
    .pipe(concat('main.js'))
    .pipe(uglify())
    .pipe(rename({ suffix: '.min' }))
    .pipe(gulp.dest('dist/js'));
});

// оптимізація картинок
gulp.task('images', function () {
  return gulp.src('src/img/*', { encoding: false })
    .pipe(gulp.dest('dist/img'));
});

// автоматичний перегляд змін у файлах
gulp.task('watch', function () {
  gulp.watch('src/*.html', gulp.series('html'));
  gulp.watch('src/scss/*.scss', gulp.series('styles'));
  gulp.watch('src/js/*.js', gulp.series('scripts'));
  gulp.watch('src/img/*', gulp.series('images'));
});

// головна команда запуску (за замовчуванням)
gulp.task('default', gulp.series('clean', 'html', 'styles', 'scripts', 'images', 'watch'));