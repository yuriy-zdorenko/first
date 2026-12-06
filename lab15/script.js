//Завдання 1
let task1 = 2; // Починаємо з 2, бо 0 і 1 — не прості числа

while (task1 <= 100) {
    let isPrime = true;

    for (let d = 2; d < task1; d++) {
        if (task1 % d === 0) {
            isPrime = false;
            break;
        }
    }

    if (isPrime) {
        console.log(task1);
    }

    task1++;
}

//Завдання 2
function numb_task2() {
    let task2 = 0;
    do{
        if(task2 === 0)
            console.log(task2 + " - це нуль");
        else if(task2 % 2 === 0)
            console.log(task2 + " - парне число")
        else
            console.log(task2 + " - непарне число")
        task2++;
    } while(task2 <= 10);
}
numb_task2();

//Завдання 3
let numb = 10000;
let counter = 0;

while(numb >= 50){ 
    numb = numb / 2;
    counter++;
}

let result = numb;
console.log("Фінальне число: " + result + ", кількість ітерацій:  " + counter);

//Завдання 4
let month = Number(prompt("Введіть  число від 1 до 12:"));
let monthName = "";
let season = "";

if(month === 12 || month === 1 || month ===2){
    season = "зима";
} else if(month === 3 || month === 4 || month === 5){
    season = "весна";
} else if(month === 6 || month === 7 || month === 8){
    season = "літо";
} else if(month === 9 || month === 10 || month === 11){
    season = "осінь"
}else{
    season = "такого місяця не існує"
}

switch(month) {
    case 1: monthName = "січень"; 
    break;
    case 2: monthName = "лютий"; 
    break;
    case 3: monthName = "березень"; 
    break;
    case 4: monthName = "квітень"; 
    break;
    case 5: monthName = "травень"; 
    break;
    case 6: monthName = "червень"; 
    break;
    case 7: monthName = "липень"; 
    break;
    case 8: monthName = "серпень"; 
    break;
    case 9: monthName = "вересень"; 
    break;
    case 10: monthName = "жовтень"; 
    break;
    case 11: monthName = "листопад"; 
    break;
    case 12: monthName = "грудень"; 
    break;
    default: monthName = "неправильне введення числа місяця"; 
    break;
}
alert("Місяць: " + monthName + " пора року: " + season);

//завдання 5
let Tc = Number(prompt("Введіть значення температури за Цельсієм"));
let Tf = (9/5)*Tc+32;
alert("Температура за Фаренгейтом " + Tf);

//Завдання 6
let numDay = Number(prompt("Введіть номер дня тижня"));
let weekDay
switch(numDay){
    case 1: weekDay = "Понеділок";
    break;
    case 2: weekDay = "Вівторок";
    break;
    case 3: weekDay = "Середа";
    break;
    case 4: weekDay = "Четвер";
    break;
    case 5: weekDay = "П'ятниця"
    break;
    case 6: weekDay = "Субота";
    break;
    case 7: weekDay = "Неділя";
    break;
    default: weekDay = "Номера такого дня тижня не існує"
}
document.write("День тижня: " + weekDay);

