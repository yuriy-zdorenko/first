function moveRow(button) {
    var row = button.parentElement.querySelector('.films');
    var direction = Number(button.dataset.direction);
    var distance = row.firstElementChild.offsetWidth + 24;
    row.scrollLeft += direction * distance;
}

var buttons = document.querySelectorAll('.arrow');
buttons.forEach(function (button) {
    button.addEventListener('click', function () {
        moveRow(button);
    });
});
