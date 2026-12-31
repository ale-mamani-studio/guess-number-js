// === ADIVINA EL NÚMERO - Versión Completa con Logros ===

const inputIntento = document.getElementById('inputIntento');
const btnAdivinar = document.getElementById('btnAdivinar');
const mensaje = document.getElementById('mensaje');
const contador = document.getElementById('contador');
const mejorPuntajeEl = document.getElementById('mejorPuntaje');
const historial = document.getElementById('historial');
const btnReiniciar = document.getElementById('btnReiniciar');
const tarjeta = document.getElementById('game-card');

// --- Variables del juego ---
const MAX_INTENTOS = 10;
let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let intentos = 0;
let mejorPuntaje = null;

console.log('(DEBUG) Número secreto:', numeroSecreto);

function mostrarMensaje(texto, color) {
  mensaje.textContent = texto;
  mensaje.style.color = color;
}

mostrarMensaje('¡Bienvenido al juego!', '#e94560');

// --- Pista de cercanía ---
function obtenerPista(intento, secreto) {
  let diferencia = Math.abs(intento - secreto);

  if (diferencia <= 5) {
    return '🔥 ¡Muy cerca!';
  } else if (diferencia <= 15) {
    return '♨️ Caliente';
  } else if (diferencia <= 30) {
    return '🌤️ Tibio';
  } else {
    return '❄️ Frío';
  }
}

// --- Logro 🟡: Verificar Game Over ---
function verificarGameOver() {
  if (intentos >= MAX_INTENTOS) {
    mostrarMensaje('💀 Game Over. El número era ' + numeroSecreto, '#ff4d4d');
    btnAdivinar.disabled = true;
    inputIntento.disabled = true;
    btnReiniciar.style.display = 'inline-block';
    tarjeta.style.borderColor = '#ff4d4d';
    tarjeta.style.boxShadow = '0 0 40px rgba(255, 77, 77, 0.3)';
    return true;
  }
  return false;
}

// --- Función principal ---
function verificarIntento() {
  let valor = Number(inputIntento.value);

  if (isNaN(valor) || valor < 1 || valor > 100) {
    mostrarMensaje('⚠️ Ingresa un número del 1 al 100', 'orange');
    return;
  }

  intentos++;
  contador.textContent = `Intentos: ${intentos} / ${MAX_INTENTOS}`;

  // --- Logro 🟢: Pastilla de color en el historial ---
  let color = valor > numeroSecreto ? '#ff6b6b' : valor < numeroSecreto ? '#4ecdc4' : '#00ff88';
  historial.innerHTML += `<span class="guess-pill" style="background:${color}30; color:${color}">${valor}</span>`;

  if (valor === numeroSecreto) {
    mostrarMensaje('🎉 ¡Correcto! Era el ' + numeroSecreto, '#00ff88');
    btnAdivinar.disabled = true;
    inputIntento.disabled = true;
    btnReiniciar.style.display = 'inline-block';
    tarjeta.style.borderColor = '#00ff88';
    tarjeta.style.boxShadow = '0 0 40px rgba(0, 255, 136, 0.3)';

    // --- Logro 🔴: Actualizar mejor puntaje ---
    if (mejorPuntaje === null || intentos < mejorPuntaje) {
      mejorPuntaje = intentos;
      mejorPuntajeEl.textContent = `🏆 Mejor puntaje: ${mejorPuntaje} ${mejorPuntaje === 1 ? 'intento' : 'intentos'}`;
    }
  } else if (!verificarGameOver()) {
    let pista = obtenerPista(valor, numeroSecreto);
    if (valor > numeroSecreto) {
      mostrarMensaje('📈 Muy alto. ' + pista, '#ff6b6b');
    } else {
      mostrarMensaje('📉 Muy bajo. ' + pista, '#4ecdc4');
    }
  }

  inputIntento.value = '';
  inputIntento.focus();
}

// --- Reiniciar juego ---
function reiniciarJuego() {
  numeroSecreto = Math.floor(Math.random() * 100) + 1;
  intentos = 0;

  contador.textContent = `Intentos: 0 / ${MAX_INTENTOS}`;
  historial.innerHTML = '';
  mostrarMensaje('🎯 ¡Nuevo juego! Adivina el número...', '#e94560');

  btnAdivinar.disabled = false;
  inputIntento.disabled = false;
  btnReiniciar.style.display = 'none';
  inputIntento.value = '';
  inputIntento.focus();

  tarjeta.style.borderColor = 'rgba(233, 69, 96, 0.3)';
  tarjeta.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.4)';

  console.log('(DEBUG) Nuevo número secreto:', numeroSecreto);
}

// --- Conectar eventos ---
btnAdivinar.addEventListener('click', verificarIntento);
btnReiniciar.addEventListener('click', reiniciarJuego);

inputIntento.addEventListener('keypress', function (evento) {
  if (evento.key === 'Enter' && !btnAdivinar.disabled) {
    verificarIntento();
  }
});