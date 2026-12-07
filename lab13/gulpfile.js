import gulp from 'gulp';
import concat from 'gulp-concat';
import cssnano from 'gulp-cssnano';
import gulpSass from 'gulp-sass';
import * as dartSass from 'sass';
import imagemin from 'gulp-imagemin';
import uglify from 'gulp-uglify';
import rename from 'gulp-rename';
import { deleteAsync } from 'del';

const sass = gulpSass(dartSass);

function styles() {
    return gulp.src(['src/scss/main.scss', 'src/scss/cards.scss'])
        .pipe(sass())
        .pipe(concat('style.css'))
        .pipe(gulp.dest('dist/css'))
        .pipe(cssnano())
        .pipe(rename({ suffix: '.min' }))
        .pipe(gulp.dest('dist/css'));
}

function scripts() {
    return gulp.src(['src/js/slider.js', 'src/js/main.js'])
        .pipe(concat('app.js'))
        .pipe(gulp.dest('dist/js'))
        .pipe(uglify())
        .pipe(rename({ suffix: '.min' }))
        .pipe(gulp.dest('dist/js'));
}

function images() {
    return gulp.src('src/img/*', { encoding: false })
        .pipe(imagemin())
        .pipe(gulp.dest('dist/img'));
}

function clean() {
    return deleteAsync(['dist']);
}

function watchFiles() {
    gulp.watch('src/scss/*.scss', styles);
    gulp.watch('src/js/*.js', scripts);
    gulp.watch('src/img/*', images);
}

const build = gulp.series(clean, gulp.parallel(styles, scripts, images));

export { styles, scripts, images, clean, build, watchFiles };
export default gulp.series(build, watchFiles);
