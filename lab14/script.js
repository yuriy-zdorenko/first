function task1() {
    var result = "Прості числа: ";
    var n = 1;
    while (n <= 100) {
        var isPrime = true;
        var d = 2;
        while (d < n) {
            if (n % d === 0) {
                isPrime = false;
                break;
            }
            d++;
        }
        if (isPrime) {
            result += n + " ";
        }
        n++;
    }
    console.log(result);
    document.getElementById("result").innerHTML = result;
}

function task2() {
    var text = "";
    var i = 0;
    do {
        if (i === 0) {
            text += i + " – це нуль<br>";
        } else if (i % 2 === 0) {
            text += i + " – парне число<br>";
        } else {
            text += i + " – непарне число<br>";
        }
        i++;
    } 
    while (i <= 10);
    console.log(text.replace(/<br>/g, "\n"));
    document.getElementById("result").innerHTML = text;
}

function task3() {
    var numb = 10000;
    var counter = 0;
    while (numb >= 50) {
        numb = numb / 2;
        counter++;
    }
    var result = numb;
    console.log("result = " + result);
    console.log("counter = " + counter);
    document.getElementById("result").innerHTML = "result = " + result + "<br>counter = " + counter;
}

function task4() {
    var month = Number(prompt("Введіть номер місяця (від 1 до 12):"));
    var name, season;

    switch (month) {
        case 1: name = "січень"; break;
        case 2: name = "лютий"; break;
        case 3: name = "березень"; break;
        case 4: name = "квітень"; break;
        case 5: name = "травень"; break;
        case 6: name = "червень"; break;
        case 7: name = "липень"; break;
        case 8: name = "серпень"; break;
        case 9: name = "вересень"; break;
        case 10: name = "жовтень"; break;
        case 11: name = "листопад"; break;
        case 12: name = "грудень"; break;
    }

    if (month === 12 || month === 1 || month === 2) {
        season = "зима";
    } else if (month >= 3 && month <= 5) {
        season = "весна";
    } else if (month >= 6 && month <= 8) {
        season = "літо";
    } else if (month >= 9 && month <= 11) {
        season = "осінь";
    }

    if (name === undefined) {
        alert("Потрібно ввести число від 1 до 12");
    } else {
        alert("Місяць: " + name + ", пора року: " + season);
    }
}

function task5() {
    var tc = Number(prompt("Введіть температуру в градусах Цельсія:"));
    var tf = (9 / 5) * tc + 32;
    alert(tc + " °C = " + tf + " °F");
}

function task6() {
    var day = Number(prompt("Введіть число від 1 до 7:"));
    var name;
    switch (day) {
        case 1: name = "понеділок"; break;
        case 2: name = "вівторок"; break;
        case 3: name = "середа"; break;
        case 4: name = "четвер"; break;
        case 5: name = "п'ятниця"; break;
        case 6: name = "субота"; break;
        case 7: name = "неділя"; break;
        default: name = "такого дня тижня немає";
    }
    document.getElementById("result").innerHTML = "День тижня: " + name;
}
