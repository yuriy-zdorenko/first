function isPrime(number) {
  let divisor = 2;

  while (divisor * divisor <= number) {
    if (number % divisor === 0) {
      return false;
    }
    divisor++;
  }

  return true;
}

document.getElementById('run-primes').addEventListener('click', function () {
  let number = 0;
  const primes = [];

  while (number <= 100) {
    if (number >= 2 && isPrime(number)) {
      primes.push(number);
    }
    number++;
  }

  document.getElementById('primes-output').textContent = primes.join(', ');
});

document.getElementById('run-parity').addEventListener('click', function () {
  let number = 0;
  const lines = [];

  do {
    if (number === 0) {
      lines.push(number + ' — це нуль');
    } else if (number % 2 === 0) {
      lines.push(number + ' — парне число');
    } else {
      lines.push(number + ' — непарне число');
    }
    number++;
  } while (number <= 10);

  document.getElementById('parity-output').textContent = lines.join('\n');
});

document.getElementById('run-division').addEventListener('click', function () {
  let result = 10000;
  let counter = 0;

  while (result >= 50) {
    result = result / 2;
    counter++;
  }

  console.log('result =', result);
  console.log('counter =', counter);
  document.getElementById('division-output').textContent =
    'result = ' + result + '; counter = ' + counter;
});

document.getElementById('run-month').addEventListener('click', function () {
  const input = prompt('Введіть номер місяця від 1 до 12:');
  if (input === null) {
    return;
  }

  const month = Number(input.trim());
  const months = [
    'січень', 'лютий', 'березень', 'квітень',
    'травень', 'червень', 'липень', 'серпень',
    'вересень', 'жовтень', 'листопад', 'грудень'
  ];
  let season;

  if (!Number.isInteger(month) || month < 1 || month > 12) {
    alert('Введіть ціле число від 1 до 12.');
    return;
  }

  if (month === 12 || month <= 2) {
    season = 'зима';
  } else if (month <= 5) {
    season = 'весна';
  } else if (month <= 8) {
    season = 'літо';
  } else {
    season = 'осінь';
  }

  const message = month + ' — ' + months[month - 1] + ', пора року: ' + season + '.';
  alert(message);
  document.getElementById('month-output').textContent = message;
});

document.getElementById('run-temperature').addEventListener('click', function () {
  const input = prompt('Введіть температуру у градусах Цельсія:');
  if (input === null) {
    return;
  }

  const celsius = Number(input.trim().replace(',', '.'));
  if (input.trim() === '' || !Number.isFinite(celsius)) {
    alert('Введіть числову температуру.');
    return;
  }

  const fahrenheit = (9 / 5) * celsius + 32;
  const message = celsius + ' °C = ' + fahrenheit.toFixed(2) + ' °F';
  alert(message);
  document.getElementById('temperature-output').textContent = message;
});

document.getElementById('run-weekday').addEventListener('click', function () {
  const input = prompt('Введіть номер дня тижня від 1 до 7:');
  if (input === null) {
    return;
  }

  const day = Number(input.trim());
  const weekDays = [
    'понеділок', 'вівторок', 'середа', 'четвер',
    'п’ятниця', 'субота', 'неділя'
  ];
  const output = document.getElementById('weekday-output');

  if (!Number.isInteger(day) || day < 1 || day > 7) {
    output.textContent = 'Введіть ціле число від 1 до 7.';
    return;
  }

  output.textContent = day + ' — ' + weekDays[day - 1] + '.';
});
