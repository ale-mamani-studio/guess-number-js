// === ÓRBITA 100 — Lógica Principal del Radar Espacial ===

// --- 1. Referencias a elementos del DOM ---
const modalBienvenida = document.getElementById('modalBienvenida');
const inputNombre = document.getElementById('inputNombre');
const btnEntrar = document.getElementById('btnEntrar');
const errorNombre = document.getElementById('errorNombre');
const nombreJugadorEl = document.getElementById('nombreJugador');
const btnCambiarJugador = document.getElementById('btnCambiarJugador');

const subtituloMision = document.getElementById('subtituloMision');
const botonesDificultad = document.querySelectorAll('.diff-btn');
const radarCore = document.getElementById('radarCore');
const radarPorcentaje = document.getElementById('radarPorcentaje');
const radarEstado = document.getElementById('radarEstado');
const radarBarFill = document.getElementById('radarBarFill');

const inputIntento = document.getElementById('inputIntento');
const btnAdivinar = document.getElementById('btnAdivinar');
const mensaje = document.getElementById('mensaje');
const contador = document.getElementById('contador');
const mejorPuntajeEl = document.getElementById('mejorPuntaje');
const historial = document.getElementById('historial');
const btnReiniciar = document.getElementById('btnReiniciar');
const tarjeta = document.getElementById('game-card');

// --- 2. Variables de estado del juego ---
const STORAGE_KEY = 'orbita100_puntajes';
let nombreJugador = 'Comandante';
let nivelActual = 'normal';
let maxNumero = DIFICULTADES.normal.max;
let maxIntentos = DIFICULTADES.normal.intentos;
let numeroSecreto = generarNumeroSecreto(maxNumero);
let intentos = 0;
let mejorPuntaje = null;

console.log('(DEBUG) Frecuencia secreta:', numeroSecreto);

// --- 3. Funciones auxiliares ---
function generarNumeroSecreto(max) {
  return Math.floor(Math.random() * max) + 1;
}

function mostrarMensaje(texto, color) {
  mensaje.textContent = texto;
  mensaje.style.color = color;
}

// Devuelve pista de proximidad según la distancia a la frecuencia secreta
function obtenerPista(intento, secreto) {
  let diferencia = Math.abs(intento - secreto);

  if (diferencia <= 5) {
    return '🔥 ¡Señal crítica, estás encima!';
  } else if (diferencia <= 15) {
    return '📡 Señal fuerte';
  } else if (diferencia <= 30) {
    return '🌌 Interferencia moderada';
  } else {
    return '❄️ Espacio vacío, muy lejos';
  }
}

// --- 4. Mejora propia 1: Medidor / Radar visual reactivo ---
function actualizarRadar(intento, secreto) {
  let diferencia = Math.abs(intento - secreto);
  let porcentaje = Math.max(5, Math.round((1 - diferencia / maxNumero) * 100));
  let color = COLORES_ORBITA.azulFrio;
  let estado = 'INTERFERENCIA ALTA';

  if (intento === secreto) {
    porcentaje = 100;
    color = COLORES_ORBITA.verde;
    estado = 'SEÑAL FIJADA — RESCATE ACTIVO';
  } else if (diferencia <= 5) {
    color = COLORES_ORBITA.dorado;
    estado = 'SEÑAL CRÍTICA DETECTADA';
  } else if (diferencia <= 15) {
    color = COLORES_ORBITA.naranja;
    estado = 'SEÑAL FUERTE EN RADAR';
  } else if (diferencia <= 30) {
    color = COLORES_ORBITA.cian;
    estado = 'SEÑAL DÉBIL EN ÓRBITA';
  }

  radarPorcentaje.textContent = porcentaje + '%';
  radarEstado.textContent = estado;
  radarEstado.style.color = color;
  radarCore.style.borderColor = color;
  radarCore.style.backgroundColor = color + '30';
  radarCore.style.boxShadow = '0 0 22px ' + color + '88';
  radarBarFill.style.width = porcentaje + '%';
  radarBarFill.style.backgroundColor = color;
}

function resetearRadar() {
  radarPorcentaje.textContent = '0%';
  radarEstado.textContent = 'ESCANEO EN ESPERA';
  radarEstado.style.color = COLORES_ORBITA.cian;
  radarCore.style.borderColor = COLORES_ORBITA.cian;
  radarCore.style.backgroundColor = 'rgba(56, 189, 248, 0.18)';
  radarCore.style.boxShadow = '0 0 16px rgba(56, 189, 248, 0.35)';
  radarBarFill.style.width = '0%';
  radarBarFill.style.backgroundColor = COLORES_ORBITA.cian;
}

// --- 5. Mejora propia 2: Selector de dificultad ---
function cambiarDificultad(nuevoNivel) {
  nivelActual = nuevoNivel;
  maxNumero = DIFICULTADES[nuevoNivel].max;
  maxIntentos = DIFICULTADES[nuevoNivel].intentos;

  // Actualizar botón activo
  botonesDificultad.forEach(function (boton) {
    boton.classList.toggle('active', boton.dataset.nivel === nuevoNivel);
  });

  // Actualizar límites visuales del input y subtítulo
  inputIntento.max = maxNumero;
  subtituloMision.textContent = `Calibra la frecuencia exacta entre 1 y ${maxNumero} MHz`;

  reiniciarJuego();
}

// --- 6. Guardar puntaje en localStorage ---
function guardarPuntaje(nombre, intentosUsados, nivel) {
  let puntajes = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

  puntajes.push({
    nombre: nombre,
    intentos: intentosUsados,
    maxIntentos: maxIntentos,
    dificultad: nivel,
    fecha: new Date().toLocaleDateString('es-PE')
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(puntajes));
}

// --- 7. Verificar fin de intentos (Game Over) ---
function verificarGameOver() {
  if (intentos >= maxIntentos) {
    mostrarMensaje(
      `💀 Señal perdida, ${nombreJugador}. La frecuencia era ${numeroSecreto} MHz.`,
      COLORES_ORBITA.rojo
    );
    btnAdivinar.disabled = true;
    inputIntento.disabled = true;
    btnReiniciar.style.display = 'inline-flex';
    tarjeta.style.borderColor = COLORES_ORBITA.rojo;
    tarjeta.style.boxShadow = COLORES_ORBITA.sombraDerrota;
    return true;
  }
  return false;
}

// --- 8. Función principal: verificarIntento() ---
function verificarIntento() {
  let textoIngresado = inputIntento.value.trim();
  let valor = Number(textoIngresado);

  // Validar entrada vacía, no numérica, decimal o fuera de rango
  if (textoIngresado === '' || isNaN(valor) || !Number.isInteger(valor) || valor < 1 || valor > maxNumero) {
    mostrarMensaje(`⚠️ Ingresa una frecuencia entera del 1 al ${maxNumero} MHz`, COLORES_ORBITA.naranja);
    return;
  }

  // Incrementar contador
  intentos++;
  contador.textContent = `Intentos: ${intentos} / ${maxIntentos}`;

  // Actualizar radar visual reactivo
  actualizarRadar(valor, numeroSecreto);

  // Agregar pastilla de color al historial
  let colorPastilla =
    valor > numeroSecreto ? COLORES_ORBITA.rojo :
    valor < numeroSecreto ? COLORES_ORBITA.cian :
    COLORES_ORBITA.verde;

  historial.innerHTML +=
    `<span class="guess-pill" style="background:${colorPastilla}22; color:${colorPastilla}">${valor}</span>`;

  // Evaluar intento con condicionales
  if (valor === numeroSecreto) {
    mostrarMensaje(
      `🚀 ¡Rescate exitoso, ${nombreJugador}! Frecuencia ${numeroSecreto} MHz fijada.`,
      COLORES_ORBITA.verde
    );
    btnAdivinar.disabled = true;
    inputIntento.disabled = true;
    btnReiniciar.style.display = 'inline-flex';
    tarjeta.style.borderColor = COLORES_ORBITA.verde;
    tarjeta.style.boxShadow = COLORES_ORBITA.sombraVictoria;

    // Guardar en localStorage y actualizar récord en pantalla
    guardarPuntaje(nombreJugador, intentos, nivelActual);

    if (mejorPuntaje === null || intentos < mejorPuntaje) {
      mejorPuntaje = intentos;
      mejorPuntajeEl.textContent = `🏆 Récord: ${mejorPuntaje} ${mejorPuntaje === 1 ? 'intento' : 'intentos'}`;
    }
  } else if (!verificarGameOver()) {
    let pista = obtenerPista(valor, numeroSecreto);
    if (valor > numeroSecreto) {
      mostrarMensaje('📈 Frecuencia muy alta. ' + pista, COLORES_ORBITA.rojo);
    } else {
      mostrarMensaje('📉 Frecuencia muy baja. ' + pista, COLORES_ORBITA.cian);
    }
  }

  inputIntento.value = '';
  inputIntento.focus();
}

// --- 9. Reiniciar juego ---
function reiniciarJuego() {
  numeroSecreto = generarNumeroSecreto(maxNumero);
  intentos = 0;

  contador.textContent = `Intentos: 0 / ${maxIntentos}`;
  historial.innerHTML = '';
  mostrarMensaje(`🛰️ Radar calibrado, ${nombreJugador}. Ingresa una frecuencia.`, COLORES_ORBITA.dorado);
  resetearRadar();

  btnAdivinar.disabled = false;
  inputIntento.disabled = false;
  btnReiniciar.style.display = 'none';
  inputIntento.value = '';
  inputIntento.focus();

  tarjeta.style.borderColor = COLORES_ORBITA.bordeNormal;
  tarjeta.style.boxShadow = COLORES_ORBITA.sombraNormal;

  console.log('(DEBUG) Nueva frecuencia secreta:', numeroSecreto);
}

// --- 10. Pantalla de bienvenida (nombre del jugador) ---
function entrarAlJuego() {
  let nombre = inputNombre.value.trim();

  if (nombre === '') {
    errorNombre.textContent = '⚠️ Identifícate para acceder al radar.';
    inputNombre.focus();
    return;
  }

  nombreJugador = nombre;
  sessionStorage.setItem('orbita100_jugador', nombreJugador);
  nombreJugadorEl.textContent = nombreJugador;
  errorNombre.textContent = '';
  modalBienvenida.classList.add('oculto');
  mostrarMensaje(`🛰️ Bienvenido, Cmdt. ${nombreJugador}. Calibra la señal.`, COLORES_ORBITA.dorado);
  inputIntento.focus();
}

function abrirModalJugador() {
  modalBienvenida.classList.remove('oculto');
  inputNombre.value = nombreJugador === 'Comandante' ? '' : nombreJugador;
  inputNombre.focus();
}

// --- 11. Conectar eventos ---
btnEntrar.addEventListener('click', entrarAlJuego);
btnCambiarJugador.addEventListener('click', abrirModalJugador);
btnAdivinar.addEventListener('click', verificarIntento);
btnReiniciar.addEventListener('click', reiniciarJuego);

inputNombre.addEventListener('keydown', function (evento) {
  if (evento.key === 'Enter') {
    entrarAlJuego();
  }
});

inputIntento.addEventListener('keydown', function (evento) {
  if (evento.key === 'Enter' && !btnAdivinar.disabled) {
    verificarIntento();
  }
});

botonesDificultad.forEach(function (boton) {
  boton.addEventListener('click', function () {
    cambiarDificultad(boton.dataset.nivel);
  });
});

// --- 12. Inicio automático ---
const parametros = new URLSearchParams(window.location.search);
const jugadorGuardado = sessionStorage.getItem('orbita100_jugador');

if (parametros.get('volver') === '1' && jugadorGuardado) {
  nombreJugador = jugadorGuardado;
  nombreJugadorEl.textContent = nombreJugador;
  modalBienvenida.classList.add('oculto');
  mostrarMensaje(`🛰️ De vuelta en órbita, Cmdt. ${nombreJugador}.`, COLORES_ORBITA.dorado);
  inputIntento.focus();
} else {
  mostrarMensaje('🛰️ Esperando identificación del comandante...', COLORES_ORBITA.dorado);
  inputNombre.focus();
}