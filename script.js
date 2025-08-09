function calculate() {

  const bill = parseFloat(document.getElementById("bill").value);
  const service = parseFloat(document.getElementById("service").value);
  const people = parseFloat(document.getElementById("people").value);

  if (isNaN(bill) || bill <= 0) {
    alert("Please enter valid number");
    return;
  }

  if (people < 1) {
    alert("Enter atleast one person");
    return;
  }

  const tip = bill * service;
  const total = tip + bill;
  const perperson = total / people;
  const tipperson = tip / people;

  document.getElementById('tipAmount').textContent = `$${tip.toFixed(2)}`;
  document.getElementById('totalAmount').textContent = `$${total.toFixed(2)}`;
  document.getElementById('perPerson').textContent = `$${perperson.toFixed(2)}`;
  document.getElementById("tipPerPerson").textContent = `$${tipperson.toFixed(2)}`;
}

document.getElementById('calculateBtn').addEventListener('click', calculate);

const elements = document.querySelectorAll('input, select').forEach((i) => {
  i.addEventListener('input', calculate)
});