// Завдання 1. Прості числа від 0 до 100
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
        console.log(num);
    }
    num++;
}

// Завдання 2. Числа від 0 до 10 (do...while)
function printNumbers() {
    let i = 0;
    do {
        if (i === 0) {
            console.log(i + " – це нуль");
        } else if (i % 2 === 0) {
            console.log(i + " – парне число");
        } else {
            console.log(i + " – непарне число");
        }
        i++;
    } while (i <= 10);
}
printNumbers();

// Завдання 3. Ділення 10000 на 2
let numb = 10000;
let result = numb;
let counter = 0;

while (result >= 50) {
    result = result / 2;
    counter++;
}

console.log("result =", result);
console.log("counter =", counter);

// Завдання 4. Місяць та пора року
let month = Number(prompt("Введіть номер місяця (1–12):"));

switch (month) {
    case 1: alert("Січень – зима"); break;
    case 2: alert("Лютий – зима"); break;
    case 3: alert("Березень – весна"); break;
    case 4: alert("Квітень – весна"); break;
    case 5: alert("Травень – весна"); break;
    case 6: alert("Червень – літо"); break;
    case 7: alert("Липень – літо"); break;
    case 8: alert("Серпень – літо"); break;
    case 9: alert("Вересень – осінь"); break;
    case 10: alert("Жовтень – осінь"); break;
    case 11: alert("Листопад – осінь"); break;
    case 12: alert("Грудень – зима"); break;
    default: alert("Невірне число");
}

// Завдання 5. Переведення C у F
let tc = Number(prompt("Введіть температуру в градусах Цельсія:"));
let tf = (9 / 5) * tc + 32;
alert("Температура за Фаренгейтом: " + tf);

// Завдання 6. День тижня у вікні браузера
let day = Number(prompt("Введіть число від 1 до 7:"));

switch (day) {
    case 1: document.write("Понеділок"); break;
    case 2: document.write("Вівторок"); break;
    case 3: document.write("Середа"); break;
    case 4: document.write("Четвер"); break;
    case 5: document.write("П'ятниця"); break;
    case 6: document.write("Субота"); break;
    case 7: document.write("Неділя"); break;
    default: document.write("Невірне число");
}