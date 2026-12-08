// Лабораторна робота 1.15 — Умовні конструкції та цикли в JavaScript
// Виконав: Глоба Андрій Павлович, група 303-ТН

// Завдання 1: Усі прості числа від 0 до 100 за допомогою циклу while
function getPrimesWhile() {
    const primes = [];
    let num = 2;
    while (num <= 100) {
        let isPrime = true;
        let d = 2;
        while (d * d <= num) {
            if (num % d === 0) {
                isPrime = false;
                break;
            }
            d++;
        }
        if (isPrime) {
            primes.push(num);
        }
        num++;
    }
    return primes;
}

// Завдання 2: Функція з циклом do...while для виведення чисел 0..10
function printParityDoWhile() {
    const lines = [];
    let i = 0;
    do {
        if (i === 0) {
            lines.push(i + " – це нуль");
        } else if (i % 2 === 0) {
            lines.push(i + " – парне число");
        } else {
            lines.push(i + " – непарне число");
        }
        i++;
    } while (i <= 10);
    return lines;
}

// Завдання 3: Ділення numb = 10000 на 2, поки результат >= 50
function divideUntilBelow50() {
    let numb = 10000;
    let counter = 0;
    while (numb >= 50) {
        numb = numb / 2;
        counter++;
    }
    const result = numb;
    console.log("Завдання 3 -> result:", result, "| counter:", counter);
    return { result, counter };
}

// Завдання 4: Визначення пори року та назви місяця (1..12) через prompt і alert
function runTask4(presetMonth) {
    const raw = presetMonth !== undefined
        ? String(presetMonth)
        : prompt("Введіть номер місяця (від 1 до 12):", "5");
    if (raw === null) return;
    const cleaned = raw.trim();
    const month = /^\d+$/.test(cleaned) ? Number(cleaned) : NaN;
    const months = [
        "січень", "лютий", "березень", "квітень", "травень", "червень",
        "липень", "серпень", "вересень", "жовтень", "листопад", "грудень"
    ];
    let season = "";
    if (month === 12 || month === 1 || month === 2) season = "зима";
    else if (month >= 3 && month <= 5) season = "весна";
    else if (month >= 6 && month <= 8) season = "літо";
    else if (month >= 9 && month <= 11) season = "осінь";
    else {
        const err = "Помилка: введіть ціле число від 1 до 12.";
        document.getElementById("out4").textContent = err;
        if (presetMonth === undefined) alert(err);
        return;
    }
    const msg = "Місяць №" + month + ": " + months[month - 1] + " (пора року — " + season + ")";
    document.getElementById("out4").textContent = msg;
    if (presetMonth === undefined) alert(msg);
}

// Завдання 5: Конвертація температури Tc -> Tf = (9/5) * Tc + 32
function runTask5(presetTc) {
    const raw = presetTc !== undefined
        ? String(presetTc)
        : prompt("Введіть температуру в градусах за Цельсієм (Tc):", "25");
    if (raw === null) return;
    const cleaned = raw.trim().replace(",", ".");
    const Tc = cleaned !== "" ? Number(cleaned) : NaN;
    if (!Number.isFinite(Tc)) {
        const err = "Помилка: введіть коректне число.";
        document.getElementById("out5").textContent = err;
        if (presetTc === undefined) alert(err);
        return;
    }
    const Tf = (9 / 5) * Tc + 32;
    const msg = "Tc = " + Tc + " °C  =>  Tf = " + Tf.toFixed(1) + " °F";
    document.getElementById("out5").textContent = msg;
    if (presetTc === undefined) alert(msg);
}

// Завдання 6: День тижня за номером 1..7 з виведенням у вікно браузера
function runTask6(presetDay) {
    const raw = presetDay !== undefined
        ? String(presetDay)
        : prompt("Введіть номер дня тижня (від 1 до 7):", "5");
    if (raw === null) return;
    const cleaned = raw.trim();
    const dayNum = /^\d+$/.test(cleaned) ? Number(cleaned) : NaN;
    let dayName = "";
    switch (dayNum) {
        case 1: dayName = "Понеділок"; break;
        case 2: dayName = "Вівторок"; break;
        case 3: dayName = "Середа"; break;
        case 4: dayName = "Четвер"; break;
        case 5: dayName = "П’ятниця"; break;
        case 6: dayName = "Субота"; break;
        case 7: dayName = "Неділя"; break;
        default:
            document.getElementById("out6").textContent = "Некоректне число (потрібно ціле число від 1 до 7)";
            return;
    }
    document.getElementById("out6").textContent = "День №" + dayNum + " — " + dayName;
}

window.addEventListener("DOMContentLoaded", function () {
    const primes = getPrimesWhile();
    console.log("Завдання 1 (прості числа 0..100):", primes.join(", "));
    document.getElementById("out1").textContent = primes.join(", ");

    const parity = printParityDoWhile();
    console.log("Завдання 2:\n" + parity.join("\n"));
    document.getElementById("out2").textContent = parity.join("\n");

    const divRes = divideUntilBelow50();
    document.getElementById("out3").textContent =
        "Початкове numb = 10000\nresult = " + divRes.result + "\ncounter = " + divRes.counter + " ітерацій\n(також виведено в console.log)";

    // Початкова демонстрація для задач 4-6 (варіант 5), кнопки викликають prompt/alert
    runTask4(5);
    runTask5(25);
    runTask6(5);
});
