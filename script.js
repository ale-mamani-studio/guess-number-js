// --- 2.1 Variables con let (pueden cambiar) ---
let nombre = "Diego Alejandro";
let edad = 19;
let estaAprendiendo = true;

console.log(nombre);
console.log(edad);
console.log(estaAprendiendo);

// Verificación de tipos de dato
console.log(typeof nombre); // Espero: "string"
console.log(typeof edad); // Espero: "number"
console.log(typeof estaAprendiendo); // Espero: "boolean"

// --- 2.2 Variables con const (no pueden cambiar) ---
const curso = "Code 101";
const maxIntentos = 10;

console.log(curso);
console.log(maxIntentos);

// Si descomento la siguiente línea da TypeError: Assignment to constant variable
// maxIntentos = 20;

// --- 2.3 Interacción con el usuario ---
let nombreUsuario = prompt("¿Cómo te llamas?");
let edadUsuario = prompt("¿Cuántos años tienes?");

alert("Hola " + nombreUsuario + ", tienes " + edadUsuario + " años.");

console.log("Nombre:", nombreUsuario);
console.log("Edad:", edadUsuario, "| Tipo:", typeof edadUsuario);
// prompt() siempre devuelve un "string", incluso cuando se escribe un número

// --- 3.1 Operadores aritméticos ---
let a = 20;
let b = 7;

console.log("Suma:", a + b); // 27
console.log("Resta:", a - b); // 13
console.log("Multiplicación:", a * b); // 140
console.log("División:", a / b); // 2.857...
console.log("Módulo:", a % b); // 6

// --- 3.2 Strings y números ---
console.log("5" + 3); // "53" (concatena porque '5' es string)
console.log(5 + 3); // 8 (suma numérica)
console.log("5" - 3); // 2 (convierte '5' a número automáticamente)

// --- 3.3 Concatenación vs Template Literals ---
let saludo1 = "Hola " + nombreUsuario + ", tienes " + edadUsuario + " años.";
console.log(saludo1);

let saludo2 = `Hola ${nombreUsuario}, tienes ${edadUsuario} años.`;
console.log(saludo2);

// --- 3.4 Calculadora de edad ---
let anioActual = 2026;
let anioNacimiento = anioActual - Number(edadUsuario);

console.log(
  `Hola ${nombreUsuario}, naciste aproximadamente en ${anioNacimiento}`,
);

// --- Logros Adicionales ---
let ciudad = prompt("¿En qué ciudad vives?");
let edadNumero = Number(edadUsuario);
let anioCien = anioActual + (100 - edadNumero);

console.log(
  `Soy ${nombreUsuario}, tengo ${edadNumero} años, vivo en ${ciudad} y cumpliré 100 años en el ${anioCien}.`,
);

if (edadNumero >= 18) {
  console.log(`${nombreUsuario} es mayor de edad.`);
} else {
  console.log(`${nombreUsuario} es menor de edad.`);
}
