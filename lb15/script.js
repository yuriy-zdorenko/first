const outputEl = document.getElementById('output');
const lines = [];

function logBoth(message) {
  console.log(message);
  lines.push(message);
}

// 1. Прості числа від 0 до 100 за допомогою циклу while
function printPrimesUpTo100() {
  const primes = [];
  let num = 2;

  while (num <= 100) {
    let isPrime = true;
    let divisor = 2;

    while (divisor * divisor <= num) {
      if (num % divisor === 0) {
        isPrime = false;
        break;
      }
      divisor++;
    }

    if (isPrime) {
      primes.push(num);
    }
    num++;
  }

  logBoth('1. Прості числа від 0 до 100: ' + primes.join(', '));
}

// 2. Виведення чисел від 0 до 10 за допомогою циклу do-while
function printParityZeroToTen() {
  let i = 0;
  logBoth('2. Числа від 0 до 10:');

  do {
    let label;
    if (i === 0) {
      label = `${i} – це нуль`;
    } else if (i % 2 === 0) {
      label = `${i} – парне число`;
    } else {
      label = `${i} – непарне число`;
    }
    logBoth('   ' + label);
    i++;
  } while (i <= 10);
}

// 3. Ділення numb = 10000 на 2, поки результат не стане менше 50
function divideUntilLessThan50() {
  const numb = 10000;
  let result = numb;
  let counter = 0;

  while (result >= 50) {
    result = result / 2;
    counter++;
  }

  console.log('3. result =', result, '| counter =', counter);
  logBoth(`3. result = ${result}, counter = ${counter}`);
}

// 4. Визначення назви місяця та пори року
function checkMonthAndSeason() {
  const raw = prompt('Введіть номер місяця (від 1 до 12):');
  const month = Number(raw);

  if (!Number.isInteger(month) || month < 1 || month > 12) {
    alert('Помилка: введіть коректне число від 1 до 12.');
    return;
  }

  let monthName = '';
  let season = '';

  switch (month) {
    case 1: monthName = 'Січень'; season = 'зима'; break;
    case 2: monthName = 'Лютий'; season = 'зима'; break;
    case 3: monthName = 'Березень'; season = 'весна'; break;
    case 4: monthName = 'Квітень'; season = 'весна'; break;
    case 5: monthName = 'Травень'; season = 'весна'; break;
    case 6: monthName = 'Червень'; season = 'літо'; break;
    case 7: monthName = 'Липень'; season = 'літо'; break;
    case 8: monthName = 'Серпень'; season = 'літо'; break;
    case 9: monthName = 'Вересень'; season = 'осінь'; break;
    case 10: monthName = 'Жовтень'; season = 'осінь'; break;
    case 11: monthName = 'Листопад'; season = 'осінь'; break;
    case 12: monthName = 'Грудень'; season = 'зима'; break;
  }

  alert(`Місяць: ${monthName}, пора року: ${season}.`);
}

// 5. Переведення температури з Цельсія у Фаренгейти 
function celsiusToFahrenheit() {
  const raw = prompt('Введіть температуру в градусах Цельсія (Tc):');
  if (raw === null || raw.trim() === '' || Number.isNaN(Number(raw))) {
    alert('Помилка: введіть числове значення температури.');
    return;
  }

  const tc = Number(raw);
  const tf = (9 / 5) * tc + 32;
  alert(`${tc}°C = ${tf}°F`);
}

// 6. День тижня за числом від 1 до 7 
function showWeekday() {
  const raw = prompt('Введіть номер дня тижня (від 1 до 7):');
  const dayNum = Number(raw);
  const days = {
    1: 'Понеділок',
    2: 'Вівторок',
    3: 'Середа',
    4: 'Четвер',
    5: 'П’ятниця',
    6: 'Субота',
    7: 'Неділя'
  };

  const dayText = days[dayNum] || 'Некоректний номер дня (потрібно від 1 до 7)';
  logBoth('День тижня: ' + dayText);
  outputEl.textContent = lines.join('\n');
}

// Автоматичний запуск завдань без модальних вікон при відкритті сторінки
printPrimesUpTo100();
printParityZeroToTen();
divideUntilLessThan50();
outputEl.textContent = lines.join('\n');

// Запуск завдань 4, 5, 6 за натисканням кнопки
document.getElementById('run-interactive').addEventListener('click', () => {
  checkMonthAndSeason();
  celsiusToFahrenheit();
  showWeekday();
});