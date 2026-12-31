// === ADIVINA EL NÚMERO ===
console.log("=== Adivina el Número ===");

const numeroSecreto = Math.floor(Math.random() * 100) + 1;
console.log("(DEBUG) Número secreto:", numeroSecreto);

// --- Intento 1 con validación ---
let intento = prompt("Intento 1 - Adivina el número (1-100):");
intento = Number(intento);
console.log("Intento 1:", intento);

if (isNaN(intento)) {
  alert("⚠️ Eso no es un número. Por favor ingresa un número del 1 al 100.");
  console.log("Validación Intento 1: Entrada no numérica (NaN)");
} else if (intento < 1 || intento > 100) {
  alert("⚠️ El número debe estar entre 1 y 100.");
  console.log("Validación Intento 1: Número fuera de rango (1-100)");
} else if (intento === numeroSecreto) {
  alert("🎉 ¡Correcto! El número era " + numeroSecreto);
  console.log("Resultado Intento 1: ¡Correcto!");
} else if (intento > numeroSecreto) {
  alert("📈 Muy alto. Intenta un número más bajo.");
  console.log("Resultado Intento 1: Muy alto");
} else {
  alert("📉 Muy bajo. Intenta un número más alto.");
  console.log("Resultado Intento 1: Muy bajo");
}

// --- Operador ternario (estado y cercanía) ---
if (!isNaN(intento) && intento >= 1 && intento <= 100) {
  let estado = intento === numeroSecreto ? "¡Ganaste!" : "Sigue intentando";
  console.log("Estado:", estado);

  let diferencia = Math.abs(intento - numeroSecreto);
  let cercania = diferencia <= 10 ? "🔥 ¡Estás cerca!" : "❄️ Estás lejos";
  console.log("Cercanía:", cercania);
}

// --- Intento 2 con validación ---
if (intento !== numeroSecreto) {
  let intento2 = prompt("Intento 2 - Adivina el número (1-100):");
  intento2 = Number(intento2);
  console.log("Intento 2:", intento2);

  if (isNaN(intento2)) {
    alert("⚠️ Eso no es un número. Por favor ingresa un número del 1 al 100.");
    console.log("Validación Intento 2: Entrada no numérica (NaN)");
  } else if (intento2 < 1 || intento2 > 100) {
    alert("⚠️ El número debe estar entre 1 y 100.");
    console.log("Validación Intento 2: Número fuera de rango (1-100)");
  } else if (intento2 === numeroSecreto) {
    alert("🎉 ¡Correcto en el segundo intento!");
    console.log("Resultado Intento 2: ¡Correcto!");
  } else if (intento2 > numeroSecreto) {
    alert("📈 Muy alto. El número era " + numeroSecreto);
    console.log("Resultado Intento 2: Muy alto");
  } else {
    alert("📉 Muy bajo. El número era " + numeroSecreto);
    console.log("Resultado Intento 2: Muy bajo");
  }

  if (!isNaN(intento2) && intento2 >= 1 && intento2 <= 100) {
    let diferencia2 = Math.abs(intento2 - numeroSecreto);
    let cercania2 = diferencia2 <= 10 ? "🔥 ¡Estás cerca!" : "❄️ Estás lejos";
    console.log("Cercanía Intento 2:", cercania2);
  }
}

// === CALCULADORA DE DESCUENTOS ===
console.log("=== Calculadora de Descuentos ===");

let totalCompra = Number(prompt("Ingresa el total de tu compra:"));
let descuento = 0;

if (totalCompra > 100) {
  descuento = 0.2;
} else if (totalCompra >= 50) {
  descuento = 0.1;
} else {
  descuento = 0;
}

let precioFinal = totalCompra - totalCompra * descuento;

alert(
  `Total: S/ ${totalCompra} | Descuento: ${descuento * 100}% | Precio final: S/ ${precioFinal}`,
);
console.log(
  `Compra: ${totalCompra} | Descuento: ${descuento * 100}% | Precio final: ${precioFinal}`,
);
