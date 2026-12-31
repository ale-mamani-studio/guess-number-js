// === ADIVINA EL NÚMERO ===
console.log('=== Adivina el Número ===');

const numeroSecreto = Math.floor(Math.random() * 100) + 1;
console.log('(DEBUG) Número secreto:', numeroSecreto);

// --- Primer intento ---
let intento = prompt('Adivina el número (1-100):');
intento = Number(intento);
console.log('Intento 1:', intento);

if (intento === numeroSecreto) {
  alert('🎉 ¡Correcto! El número era ' + numeroSecreto);
  console.log('Resultado: ¡GANÓ!');
} else if (intento > numeroSecreto) {
  alert('📈 Muy alto. Intenta un número más bajo.');
  console.log('Resultado: muy alto');
} else {
  alert('📉 Muy bajo. Intenta un número más alto.');
  console.log('Resultado: muy bajo');
}

// --- Segundo intento ---
if (intento !== numeroSecreto) {
  let intento2 = prompt('Intenta de nuevo (1-100):');
  intento2 = Number(intento2);
  console.log('Intento 2:', intento2);

  if (intento2 === numeroSecreto) {
    alert('🎉 ¡Correcto en el segundo intento!');
    console.log('Resultado 2: ¡GANÓ!');
  } else if (intento2 > numeroSecreto) {
    alert('📈 Muy alto. El número era ' + numeroSecreto);
    console.log('Resultado 2: muy alto');
  } else {
    alert('📉 Muy bajo. El número era ' + numeroSecreto);
    console.log('Resultado 2: muy bajo');
  }
}