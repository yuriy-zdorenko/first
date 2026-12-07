var buttons = document.querySelectorAll('.arrow');
buttons.forEach(function (button) {
    button.addEventListener('click', function () {
        moveRow(button);
    });
});
