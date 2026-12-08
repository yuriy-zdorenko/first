const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const cssnano = require('gulp-cssnano');
const concat = require('gulp-concat');
const uglify = require('gulp-uglify');
const rename = require('gulp-rename');
const imagemin = require('gulp-imagemin');
const del = require('del');

const paths = {
    scss: 'app/scss/**/*.scss',
    js: 'app/js/**/*.js',
    img: 'app/images/**/*',
    dist: 'dist'
};

function clean() {
    return del(['dist']);
}

function styles() {
    return gulp.src(paths.scss)
        .pipe(sass().on('error', sass.logError))
        .pipe(concat('style.css'))
        .pipe(gulp.dest(paths.dist + '/css'))
        .pipe(cssnano())
        .pipe(rename({ suffix: '.min' }))
        .pipe(gulp.dest(paths.dist + '/css'));
}

function scripts() {
    return gulp.src(paths.js)
        .pipe(concat('main.js'))
        .pipe(gulp.dest(paths.dist + '/js'))
        .pipe(uglify())
        .pipe(rename({ suffix: '.min' }))
        .pipe(gulp.dest(paths.dist + '/js'));
}

function images() {
    return gulp.src(paths.img)
        .pipe(imagemin())
        .pipe(gulp.dest(paths.dist + '/images'));
}

function watch() {
    gulp.watch(paths.scss, styles);
    gulp.watch(paths.js, scripts);
    gulp.watch(paths.img, images);
}

exports.clean = clean;
exports.styles = styles;
exports.scripts = scripts;
exports.images = images;
exports.watch = watch;

exports.default = gulp.series(clean, gulp.parallel(styles, scripts, images), watch);
