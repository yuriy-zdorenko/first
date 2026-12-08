// Лабораторна робота 1.17 — Робота з рядковими даними, Date та Math у JavaScript
// Виконав: Глоба Андрій Павлович, група 303-ТН

function pad2(n) {
    return String(n).padStart(2, "0");
}

// Завдання 1: Поточний час у форматі "09:15:56, середа, 06 травня 2020 року"
function getFormattedCurrentTime() {
    const now = new Date();
    const days = [
        "неділя", "понеділок", "вівторок", "середа",
        "четвер", "п'ятниця", "субота"
    ];
    const monthsGen = [
        "січня", "лютого", "березня", "квітня", "травня", "червня",
        "липня", "серпня", "вересня", "жовтня", "листопада", "грудня"
    ];

    const timePart = pad2(now.getHours()) + ":" + pad2(now.getMinutes()) + ":" + pad2(now.getSeconds());
    const dayName = days[now.getDay()];
    const datePart = pad2(now.getDate()) + " " + monthsGen[now.getMonth()] + " " + now.getFullYear() + " року";
    const formatted = timePart + ", " + dayName + ", " + datePart;

    console.log(formatted);
    return formatted;
}

function formatLogStamp(d) {
    return (
        pad2(d.getDate()) + "." + pad2(d.getMonth() + 1) + "." + d.getFullYear() + " " +
        pad2(d.getHours()) + ":" + pad2(d.getMinutes()) + ":" + pad2(d.getSeconds())
    );
}

function appendLog(line) {
    console.log(line);
    const box = document.getElementById("gameLog");
    box.textContent += (box.textContent ? "\n" : "") + line;
}

function getHint(diff, prevDiff) {
    let base = "";
    if (diff <= 5) base = "дуже гаряче!";
    else if (diff <= 12) base = "гаряче";
    else if (diff <= 25) base = "тепло";
    else if (diff <= 45) base = "холодно";
    else base = "дуже холодно";

    if (prevDiff !== null) {
        if (diff < prevDiff) base += " (тепліше)";
        else if (diff > prevDiff) base += " (холодніше)";
    }
    return base;
}

function pluralAttempts(n) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return "спробу";
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return "спроби";
    return "спроб";
}

// Завдання 2: Гра «Вгадай число» (0..100) через prompt, alert, confirm і Math
function startGuessGame() {
    document.getElementById("gameLog").textContent = "";
    let playAgain = true;
    while (playAgain) {
        const secret = Math.floor(Math.random() * 101);
        let attempts = 0;
        let prevDiff = null;
        let guessed = false;

        while (!guessed) {
            const raw = prompt("Вгадайте число від 0 до 100 (Скасувати — вихід):");
            if (raw === null) {
                appendLog(formatLogStamp(new Date()) + " Гру перервано користувачем.");
                return;
            }
            const cleaned = raw.trim();
            const guess = /^\d+$/.test(cleaned) ? Number(cleaned) : NaN;
            if (!Number.isInteger(guess) || guess < 0 || guess > 100) {
                alert("Будь ласка, введіть ціле число від 0 до 100.");
                continue;
            }
            attempts++;
            const diff = Math.abs(secret - guess);

            if (guess === secret) {
                const winLog = formatLogStamp(new Date()) + " Спроба " + attempts + ": число " + guess + " – вірно!";
                appendLog(winLog);
                alert("За " + attempts + " " + pluralAttempts(attempts) + " ви вгадали число " + secret + "!");
                guessed = true;
            } else {
                const hint = getHint(diff, prevDiff);
                const missLog = formatLogStamp(new Date()) + " Спроба " + attempts + ": число " + guess + " – не вірно";
                appendLog(missLog);
                alert("Не вгадали! Підказка: " + hint + ". Спробуйте ще раз.");
                prevDiff = diff;
            }
        }
        playAgain = confirm("Спробувати ще раз зіграти в гру?");
    }
}

function showTimeOnPage() {
    document.getElementById("timeBox").textContent = getFormattedCurrentTime();
}

window.addEventListener("DOMContentLoaded", function () {
    showTimeOnPage();
    // Приклад формату протоколу спроб у консолі
    document.getElementById("gameLog").textContent =
        "Протокол консолі (натисніть «Почати гру» для інтерактивної партії):\n" +
        formatLogStamp(new Date()) + " Спроба 1: число 50 – не вірно\n" +
        formatLogStamp(new Date()) + " Спроба 2: число 33 – не вірно\n" +
        formatLogStamp(new Date()) + " Спроба 3: число 27 – вірно!";
});
