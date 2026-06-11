const billAmount = document.getElementById('billAmount');
const tipPercent = document.getElementById('tipPercent');
const splitCount = document.getElementById('splitCount');
const tipValue = document.getElementById('tipValue');
const tipAmount = document.getElementById('tipAmount');
const totalAmount = document.getElementById('totalAmount');
const perPerson = document.getElementById('perPerson');
const perPersonHighlight = document.getElementById('perPersonHighlight');

function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(value);
}

function updateCalculator() {
  const bill = Number(billAmount.value) || 0;
  const tip = Number(tipPercent.value) || 0;
  const people = Math.max(Number(splitCount.value) || 1, 1);

  const tipValueTotal = bill * (tip / 100);
  const total = bill + tipValueTotal;
  const perPersonTotal = total / people;
  const tipPerPerson = tipValueTotal / people;

  tipValue.textContent = `${tip}%`;
  tipAmount.textContent = formatCurrency(tipValueTotal);
  totalAmount.textContent = formatCurrency(total);
  perPerson.textContent = formatCurrency(perPersonTotal);
  perPersonHighlight.textContent = formatCurrency(perPersonTotal);

  const splitLabel = people === 1 ? 'person' : 'people';
  perPersonHighlight.parentElement.querySelector('p').textContent = `Each of ${people} ${splitLabel}`;
}

[billAmount, tipPercent, splitCount].forEach((element) => {
  element.addEventListener('input', updateCalculator);
});

document.querySelectorAll('.split-btn').forEach((button) => {
  button.addEventListener('click', () => {
    const change = Number(button.dataset.change);
    const current = Number(splitCount.value);
    splitCount.value = Math.max(1, current + change);
    updateCalculator();
  });
});

updateCalculator();
