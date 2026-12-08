// Лабораторна робота 1.16 — Події та DOM у JavaScript
// Виконав: Глоба Андрій Павлович, група 303-ТН

window.addEventListener("DOMContentLoaded", function () {
    // 1.1 Три рисунки 200x300: elem.onclick виводить src через alert
    document.querySelectorAll(".task1-img").forEach(function (img) {
        img.onclick = function () {
            alert("Атрибут src: " + this.getAttribute("src"));
        };
    });

    // 1.2 Три посилання: при наведенні в атрибут title записується текст посилання (з removeEventListener)
    document.querySelectorAll(".task2-link").forEach(function (link) {
        function setTitle() {
            this.title = this.textContent;
            this.removeEventListener("mouseover", setTitle);
        }
        link.addEventListener("mouseover", setTitle);
    });

    // 1.3 Три посилання: при наведенні дописується (href) в кінець тексту
    document.querySelectorAll(".task3-link").forEach(function (link) {
        function appendHref() {
            this.textContent = this.textContent + " (" + this.getAttribute("href") + ")";
        }
        link.addEventListener("mouseover", appendHref);
    });

    // 1.4 Те саме, але після першого наведення подія відв'язується (removeEventListener)
    document.querySelectorAll(".task4-link").forEach(function (link) {
        function appendHrefOnce() {
            this.textContent = this.textContent + " (" + this.getAttribute("href") + ")";
            this.removeEventListener("mouseover", appendHrefOnce);
        }
        link.addEventListener("mouseover", appendHrefOnce);
    });

    // 1.5 Три input: по втраті фокусу (blur) виводити value в <p id="demo">
    const demoP = document.getElementById("demo");
    document.querySelectorAll(".task5-input").forEach(function (inp) {
        inp.addEventListener("blur", function () {
            demoP.textContent = "Значення input: " + this.value;
        });
    });

    // 1.6 Три input: alert(value) тільки за першим натисканням (removeEventListener)
    document.querySelectorAll(".task6-input").forEach(function (inp) {
        function alertOnce() {
            alert("Перший клік — value: " + this.value);
            this.removeEventListener("click", alertOnce);
        }
        inp.addEventListener("click", alertOnce);
    });

    // 1.7 Три параграфи з числами: клік підносить число до квадрата (із захистом від переповнення)
    document.querySelectorAll(".num-p").forEach(function (p) {
        p.addEventListener("click", function () {
            const txt = this.textContent.trim();
            if (txt === "") return;
            const val = Number(txt);
            if (Number.isFinite(val) && Number.isFinite(val * val)) {
                this.textContent = val * val;
            }
        });
    });

    // 1.8 Три input з data-length: перевірка довжини на blur (зелена/червона рамка)
    document.querySelectorAll(".task8-input").forEach(function (inp) {
        inp.addEventListener("blur", function () {
            const reqLen = parseInt(this.dataset.length, 10);
            if (this.value.length === reqLen) {
                this.style.borderColor = "#16a34a";
            } else {
                this.style.borderColor = "#dc2626";
            }
        });
    });

    // Завдання 2.1: Три <div> чергують червоний і зелений колір через дві функції + removeEventListener
    document.querySelectorAll(".color-box").forEach(function (box) {
        function paintRed() {
            this.style.backgroundColor = "#ef4444";
            this.textContent = "Червоний (клік -> зелений)";
            this.removeEventListener("click", paintRed);
            this.addEventListener("click", paintGreen);
        }
        function paintGreen() {
            this.style.backgroundColor = "#22c55e";
            this.textContent = "Зелений (клік -> червоний)";
            this.removeEventListener("click", paintGreen);
            this.addEventListener("click", paintRed);
        }
        box.addEventListener("click", paintRed);
    });
});
