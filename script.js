let rates = {};

fetch('data.json')
  .then(res => res.json())
  .then(data => {
    rates = data;
    const currencies = Object.keys(rates);
    const fromSelect = document.getElementById('fromCurrency');
    const toSelect = document.getElementById('toCurrency');

    currencies.forEach(curr => {
      fromSelect.innerHTML += `<option value="${curr}">${curr}</option>`;
      toSelect.innerHTML += `<option value="${curr}">${curr}</option>`;
    });

    fromSelect.value = "USD";
    toSelect.value = "EUR";
  });

document.getElementById('convertBtn').addEventListener('click', () => {
  const amount = parseFloat(document.getElementById('amount').value);
  const from = document.getElementById('fromCurrency').value;
  const to = document.getElementById('toCurrency').value;

  if (isNaN(amount) || amount <= 0) {
    Swal.fire({
      icon: 'error',
      title: 'Monto inválido',
      text: 'Por favor ingresa un número mayor a cero.'
    });
    return;
  }

  if (from === to) {
    Swal.fire({
      icon: 'warning',
      title: 'Conversión inválida',
      text: 'Selecciona dos monedas diferentes para convertir.'
    });
    return;
  }

  Swal.fire({
    title: '¿Deseas realizar la conversión?',
    text: `${amount} ${from} → ${to}`,
    icon: 'question',
    showCancelButton: true,
    confirmButtonText: 'Sí, convertir',
    cancelButtonText: 'Cancelar'
  }).then(result => {
    if (result.isConfirmed) {
      const converted = (amount / rates[from]) * rates[to];
      Swal.fire({
        icon: 'success',
        title: 'Conversión realizada',
        html: `<strong>${amount} ${from}</strong> = <strong>${converted.toFixed(2)} ${to}</strong>`
      });
      document.getElementById('result').innerHTML = 
        `<h2>${amount} ${from} = ${converted.toFixed(2)} ${to}</h2>`;
    }
  });
});
