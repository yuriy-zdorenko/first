const gulp = require('gulp');
const concat = require('gulp-concat');
const cssnano = require('gulp-cssnano');
const gulpSass = require('gulp-sass');
const sass = require('sass');
const uglify = require('gulp-uglify');
const rename = require('gulp-rename');
const imagemin = require('gulp-imagemin');
const browserSync = require('browser-sync').create();
const del = require('del');

const scss = gulpSass(sass);
const paths = {
  html: 'src/**/*.html',
  scss: 'src/scss/**/*.scss',
  js: 'src/js/**/*.js',
  images: 'src/images/**/*'
};

function clean() {
  return del(['dist']);
}

function styles() {
  return gulp.src(paths.scss)
    .pipe(scss().on('error', scss.logError))
    .pipe(concat('style.css'))
    .pipe(gulp.dest('dist/css'))
    .pipe(cssnano())
    .pipe(rename({ suffix: '.min' }))
    .pipe(gulp.dest('dist/css'))
    .pipe(browserSync.stream());
}

function scripts() {
  return gulp.src(paths.js)
    .pipe(concat('main.js'))
    .pipe(gulp.dest('dist/js'))
    .pipe(uglify())
    .pipe(rename({ suffix: '.min' }))
    .pipe(gulp.dest('dist/js'))
    .pipe(browserSync.stream());
}

function html() {
  return gulp.src(paths.html)
    .pipe(gulp.dest('dist'))
    .pipe(browserSync.stream());
}

function images() {
  return gulp.src(paths.images)
    .pipe(imagemin())
    .pipe(gulp.dest('dist/images'));
}

function serve() {
  browserSync.init({
    server: { baseDir: 'dist' }
  });
  gulp.watch(paths.scss, styles);
  gulp.watch(paths.js, scripts);
  gulp.watch(paths.html, html);
  gulp.watch(paths.images, images);
}

const build = gulp.series(clean, gulp.parallel(styles, scripts, html, images));

exports.clean = clean;
exports.styles = styles;
exports.scripts = scripts;
exports.html = html;
exports.images = images;
exports.build = build;
exports.default = gulp.series(build, serve);
