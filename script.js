const amountInput = document.getElementById('amount');
const conversionSelect = document.getElementById('conversion-type');
const swapBtn = document.getElementById('swap-btn');
const convertBtn = document.getElementById('convert-btn');
const errorMsg = document.getElementById('error-msg');
const resultBox = document.getElementById('result-box');

const conversions = {
  'km-to-mi': { from: 'km', to: 'mi', swapTo: 'mi-to-km', calc: (v) => v * 0.621371 },
  'mi-to-km': { from: 'mi', to: 'km', swapTo: 'km-to-mi', calc: (v) => v * 1.60934 },
  'c-to-f':   { from: '°C', to: '°F', swapTo: 'f-to-c',   calc: (v) => (v * 9) / 5 + 32 },
  'f-to-c':   { from: '°F', to: '°C', swapTo: 'c-to-f',   calc: (v) => ((v - 32) * 5) / 9 },
  'kg-to-lb': { from: 'kg', to: 'lb', swapTo: 'lb-to-kg', calc: (v) => v * 2.20462 },
  'lb-to-kg': { from: 'lb', to: 'kg', swapTo: 'kg-to-lb', calc: (v) => v * 0.453592 },
  'pln-to-eur': { from: 'PLN', to: 'EUR', swapTo: 'eur-to-pln', calc: (v) => v * 0.23 },
  'eur-to-pln': { from: 'EUR', to: 'PLN', swapTo: 'pln-to-eur', calc: (v) => v * 4.30 },
  'pln-to-usd': { from: 'PLN', to: 'USD', swapTo: 'usd-to-pln', calc: (v) => v * 0.25 },
  'usd-to-pln': { from: 'USD', to: 'PLN', swapTo: 'pln-to-usd', calc: (v) => v * 4.00 }
};

function runConversion() {
  const rawValue = amountInput.value.trim();
  const value = Number(rawValue);
  const selected = conversions[conversionSelect.value];

  if (rawValue === '' || Number.isNaN(value)) {
    errorMsg.textContent = 'Please enter a valid number.';
    errorMsg.classList.remove('hidden');
    resultBox.classList.add('hidden');
    return;
  }

  errorMsg.classList.add('hidden');
  const converted = selected.calc(value);

  resultBox.classList.remove('hidden');
  resultBox.innerHTML = `
    <p><strong>${value} ${selected.from}</strong> = <strong>${converted.toFixed(2)} ${selected.to}</strong></p>
  `;
}

convertBtn.addEventListener('click', runConversion);

swapBtn.addEventListener('click', function () {
  const current = conversions[conversionSelect.value];
  conversionSelect.value = current.swapTo;
  if (amountInput.value.trim() !== '') {
    runConversion();
  }
});
