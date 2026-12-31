// --- 2.1 Variables con let (pueden cambiar) ---
let nombre = 'Diego Alejandro';
let edad = 19;
let estaAprendiendo = true;

console.log(nombre);
console.log(edad);
console.log(estaAprendiendo);

// Verificación de tipos de dato
console.log(typeof nombre);          // Espero: "string"
console.log(typeof edad);            // Espero: "number"
console.log(typeof estaAprendiendo); // Espero: "boolean"

// --- 2.2 Variables con const (no pueden cambiar) ---
const curso = 'Code 101';
const maxIntentos = 10;

console.log(curso);
console.log(maxIntentos);

// Si descomento la siguiente línea da TypeError: Assignment to constant variable
// maxIntentos = 20;

// --- 2.3 Interacción con el usuario ---
let nombreUsuario = prompt('¿Cómo te llamas?');
let edadUsuario = prompt('¿Cuántos años tienes?');

alert('Hola ' + nombreUsuario + ', tienes ' + edadUsuario + ' años.');

console.log('Nombre:', nombreUsuario);
console.log('Edad:', edadUsuario, '| Tipo:', typeof edadUsuario);
// prompt() siempre devuelve un "string", incluso cuando se escribe un número