const amountInput = document.getElementById('amount');
const conversionSelect = document.getElementById('conversion-type');
const convertBtn = document.getElementById('convert-btn');
const errorMsg = document.getElementById('error-msg');
const resultBox = document.getElementById('result-box');

convertBtn.addEventListener('click', function () {
  const rawValue = amountInput.value.trim();
  const value = Number(rawValue);
  const mode = conversionSelect.value;

  if (rawValue === '' || Number.isNaN(value)) {
    errorMsg.textContent = 'Please enter a valid number.';
    errorMsg.classList.remove('hidden');
    resultBox.classList.add('hidden');
    return;
  }

  errorMsg.classList.add('hidden');

  let converted = 0;
  let fromUnit = '';
  let toUnit = '';

  if (mode === 'km-to-mi') {
    converted = value * 0.621371;
    fromUnit = 'km';
    toUnit = 'mi';
  } else if (mode === 'mi-to-km') {
    converted = value * 1.60934;
    fromUnit = 'mi';
    toUnit = 'km';
  } else if (mode === 'c-to-f') {
    converted = (value * 9) / 5 + 32;
    fromUnit = '°C';
    toUnit = '°F';
  } else if (mode === 'f-to-c') {
    converted = ((value - 32) * 5) / 9;
    fromUnit = '°F';
    toUnit = '°C';
  }

  resultBox.classList.remove('hidden');
  resultBox.innerHTML = `
    <p><strong>${value} ${fromUnit}</strong> = <strong>${converted.toFixed(2)} ${toUnit}</strong></p>
  `;
});
