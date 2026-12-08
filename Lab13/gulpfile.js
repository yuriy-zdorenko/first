const gulp = require('gulp')
const sass = require('gulp-sass')(require('sass'))
const concat = require('gulp-concat')
const rename = require('gulp-rename')
const cleanCSS = require('gulp-clean-css')
const uglify = require('gulp-uglify')
const imagemin = require('gulp-imagemin')
const del = require('del')

// Компіляція та оптимізація SCSS
function styles() {
	return gulp
		.src('src/scss/*.scss')
		.pipe(sass().on('error', sass.logError))
		.pipe(concat('style.css'))
		.pipe(gulp.dest('dist/css'))
		.pipe(cleanCSS())
		.pipe(rename({ suffix: '.min' }))
		.pipe(gulp.dest('dist/css'))
}

// Об'єднання та оптимізація JavaScript
function scripts() {
	return gulp
		.src('src/js/*.js')
		.pipe(concat('script.js'))
		.pipe(gulp.dest('dist/js'))
		.pipe(uglify())
		.pipe(rename({ suffix: '.min' }))
		.pipe(gulp.dest('dist/js'))
}

// Оптимізація зображень
function images() {
	return gulp
		.src('src/images/**/*', { encoding: false })
		.pipe(imagemin())
		.pipe(gulp.dest('dist/images'))
}

// Копіювання HTML
function html() {
	return gulp.src('src/*.html').pipe(gulp.dest('dist'))
}

// Видалення старих файлів
function clean() {
	return del(['dist'])
}

// Відстеження змін
function watchFiles() {
	gulp.watch('src/scss/**/*.scss', styles)
	gulp.watch('src/js/**/*.js', scripts)
	gulp.watch('src/images/**/*', images)
	gulp.watch('src/*.html', html)
}

const build = gulp.series(clean, gulp.parallel(styles, scripts, images, html))

exports.styles = styles
exports.scripts = scripts
exports.images = images
exports.html = html
exports.clean = clean
exports.build = build
exports.watch = gulp.series(build, watchFiles)
exports.default = build
