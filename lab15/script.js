function listPrimesTo100() {
  const primes = [];
  let candidate = 0;
  while (candidate <= 100) {
    if (candidate >= 2) {
      let divisor = 2;
      let isPrime = true;
      while (divisor * divisor <= candidate) {
        if (candidate % divisor === 0) {
          isPrime = false;
          break;
        }
        divisor += 1;
      }
      if (isPrime) primes.push(candidate);
    }
    candidate += 1;
  }
  return primes;
}

function parityLines() {
  const lines = [];
  let number = 0;
  do {
    let label;
    if (number === 0) label = 'це нуль';
    else if (number % 2 === 0) label = 'парне число';
    else label = 'непарне число';
    lines.push(`${number} – ${label}`);
    number += 1;
  } while (number <= 10);
  return lines;
}

function divideUntilBelow50() {
  let numb = 10000;
  let result = numb;
  let counter = 0;
  while (result >= 50) {
    result /= 2;
    counter += 1;
  }
  return { result, counter };
}

const monthNames = ['січень', 'лютий', 'березень', 'квітень', 'травень', 'червень', 'липень', 'серпень', 'вересень', 'жовтень', 'листопад', 'грудень'];
const weekDays = ['понеділок', 'вівторок', 'середа', 'четвер', 'п’ятниця', 'субота', 'неділя'];

function parseWholeInRange(value, min, max) {
  if (value === null) return null;
  const trimmed = value.trim();
  const number = Number(trimmed);
  return trimmed !== '' && Number.isInteger(number) && number >= min && number <= max ? number : NaN;
}

function describeMonth(month) {
  if (!Number.isInteger(month) || month < 1 || month > 12) throw new RangeError('Місяць має бути від 1 до 12');
  let season;
  if (month === 12 || month <= 2) season = 'зима';
  else if (month <= 5) season = 'весна';
  else if (month <= 8) season = 'літо';
  else season = 'осінь';
  return { name: monthNames[month - 1], season };
}

function toFahrenheit(celsius) { return (9 / 5) * celsius + 32; }

function describeWeekday(day) {
  if (!Number.isInteger(day) || day < 1 || day > 7) throw new RangeError('День має бути від 1 до 7');
  return weekDays[day - 1];
}

if (typeof document !== 'undefined') {
  document.getElementById('run-primes').addEventListener('click', () => {
    document.getElementById('primes-output').textContent = listPrimesTo100().join(', ');
  });
  document.getElementById('run-parity').addEventListener('click', () => {
    document.getElementById('parity-output').textContent = parityLines().join('\n');
  });
  document.getElementById('run-division').addEventListener('click', () => {
    const { result, counter } = divideUntilBelow50();
    console.log('result =', result, 'counter =', counter);
    document.getElementById('division-output').textContent = `result = ${result}; counter = ${counter}`;
  });
  document.getElementById('run-month').addEventListener('click', () => {
    const month = parseWholeInRange(prompt('Введіть номер місяця від 1 до 12:'), 1, 12);
    if (month === null) return;
    if (Number.isNaN(month)) { alert('Введіть ціле число від 1 до 12.'); return; }
    const { name, season } = describeMonth(month);
    const message = `${month} — ${name}; пора року: ${season}.`;
    alert(message);
    document.getElementById('month-output').textContent = message;
  });
  document.getElementById('run-temperature').addEventListener('click', () => {
    const input = prompt('Введіть температуру у градусах Цельсія:');
    if (input === null) return;
    const normalized = input.trim().replace(',', '.');
    const celsius = Number(normalized);
    if (normalized === '' || !Number.isFinite(celsius)) { alert('Введіть числову температуру.'); return; }
    const fahrenheit = Number(toFahrenheit(celsius).toFixed(2));
    const message = `${celsius} °C = ${fahrenheit} °F`;
    alert(message);
    document.getElementById('temperature-output').textContent = message;
  });
  document.getElementById('run-weekday').addEventListener('click', () => {
    const day = parseWholeInRange(prompt('Введіть номер дня тижня від 1 до 7:'), 1, 7);
    if (day === null) return;
    document.getElementById('weekday-output').textContent = Number.isNaN(day)
      ? 'Введіть ціле число від 1 до 7.'
      : `${day} — ${describeWeekday(day)}.`;
  });
}

if (typeof module !== 'undefined') module.exports = { listPrimesTo100, parityLines, divideUntilBelow50, describeMonth, toFahrenheit, describeWeekday, parseWholeInRange };
