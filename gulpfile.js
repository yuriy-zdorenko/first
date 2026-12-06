
const gulp = require('gulp');
const concat = require('gulp-concat');
const cssnano = require('gulp-cssnano');
const sass = require('gulp-sass')(require('sass'));
const imagemin = require('gulp-imagemin');
const uglify = require('gulp-uglify');
const rename = require('gulp-rename');
const del = require('del');

// Робота з SCSS
gulp.task('scss', function () {
    return gulp.src('src/scss/**/*.scss')
        .pipe(sass())
        .pipe(gulp.dest('dist/css'));
});

// Конкатенація CSS
gulp.task('concat-css', function () {
    return gulp.src('src/css/**/*.css')
        .pipe(concat('style.css'))
        .pipe(gulp.dest('dist/css'));
});

// Перейменування файлів
gulp.task('rename-css', function () {
    return gulp.src('dist/css/style.css')
        .pipe(rename('style.min.css'))
        .pipe(gulp.dest('dist/css'));
});

// Видалення файлів
gulp.task('clean', function () {
    return del(['dist']);
});

// Оптимізація CSS
gulp.task('css', function () {
    return gulp.src('dist/css/*.css')
        .pipe(cssnano())
        .pipe(gulp.dest('dist/css'));
});

// Конкатенація та оптимізація JS
gulp.task('js', function () {
    return gulp.src('src/js/**/*.js')
        .pipe(concat('script.js'))
        .pipe(uglify())
        .pipe(rename('script.min.js'))
        .pipe(gulp.dest('dist/js'));
});

// Оптимізація зображень
gulp.task('images', function () {
    return gulp.src('src/images/**/*')
        .pipe(imagemin())
        .pipe(gulp.dest('dist/images'));
});

// Автоматичне відстеження змін
gulp.task('watch', function () {
    gulp.watch('src/scss/**/*.scss', gulp.series('scss'));
    gulp.watch('src/css/**/*.css', gulp.series('concat-css', 'rename-css', 'css'));
    gulp.watch('src/js/**/*.js', gulp.series('js'));
    gulp.watch('src/images/**/*', gulp.series('images'));
});

// Загальна збірка
gulp.task('build', gulp.series(
    'clean',
    gulp.parallel(
        'scss',
        'concat-css',
        'js',
        'images'
    ),
    'rename-css',
    'css'
));
