// підсвічування картки при наведенні
var cards = document.querySelectorAll('.card');
for (var i = 0; i < cards.length; i++) {
    cards[i].addEventListener('mouseover', function () {
        this.style.opacity = '0.8';
    });
    cards[i].addEventListener('mouseout', function () {
        this.style.opacity = '1';
    });
}
