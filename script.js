// === ÓRBITA 100 — Lógica de Cabina de Mando ===

// --- 1. Referencias a elementos del DOM ---
const modalBienvenida = document.getElementById('modalBienvenida');
const inputNombre = document.getElementById('inputNombre');
const btnEntrar = document.getElementById('btnEntrar');
const errorNombre = document.getElementById('errorNombre');
const nombreJugadorEl = document.getElementById('nombreJugador');
const btnCambiarJugador = document.getElementById('btnCambiarJugador');

const shipStatus = document.getElementById('shipStatus');
const statusDot = document.getElementById('statusDot');
const estadoNave = document.getElementById('estadoNave');

const radarScope = document.getElementById('radarScope');
const radarBlip = document.getElementById('radarBlip');
const radarPorcentaje = document.getElementById('radarPorcentaje');
const radarEstado = document.getElementById('radarEstado');
const radarBarFill = document.getElementById('radarBarFill');
const listaTop3 = document.getElementById('listaTop3');

const subtituloMision = document.getElementById('subtituloMision');
const botonesDificultad = document.querySelectorAll('.diff-btn');
const rangoTexto = document.getElementById('rangoTexto');
const rangoBarFill = document.getElementById('rangoBarFill');
const inputIntento = document.getElementById('inputIntento');
const btnAdivinar = document.getElementById('btnAdivinar');
const mensaje = document.getElementById('mensaje');
const contador = document.getElementById('contador');
const energiaTexto = document.getElementById('energiaTexto');
const energiaBarFill = document.getElementById('energiaBarFill');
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

// Variables para acotar el rango dinámico y ubicar la nave en el radar
let minPosible = 1;
let maxPosible = maxNumero;
let anguloNave = Math.random() * Math.PI * 2;

console.log('(DEBUG) Frecuencia secreta:', numeroSecreto);

// --- 3. Funciones auxiliares ---
function generarNumeroSecreto(max) {
  return Math.floor(Math.random() * max) + 1;
}

function mostrarMensaje(texto, color) {
  mensaje.textContent = texto;
  mensaje.style.color = color;
}

function actualizarEstadoNave(texto, color) {
  estadoNave.textContent = texto;
  shipStatus.style.color = color;
  shipStatus.style.borderColor = color + '66';
  shipStatus.style.backgroundColor = color + '18';
  statusDot.style.backgroundColor = color;
  statusDot.style.boxShadow = '0 0 8px ' + color;
}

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

// --- 4. Mejora 1: Radar visual reactivo con punto de la nave ---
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

  // Acercar el punto luminoso hacia el centro del radar según la cercanía
  let radioMax = (radarScope.clientWidth / 2) - 22;
  let distanciaPx = (diferencia / maxNumero) * radioMax;
  let posX = Math.round(Math.cos(anguloNave) * distanciaPx);
  let posY = Math.round(Math.sin(anguloNave) * distanciaPx);

  radarBlip.style.opacity = '1';
  radarBlip.style.transform = `translate(${posX}px, ${posY}px)`;
  radarBlip.style.backgroundColor = color;
  radarBlip.style.boxShadow = `0 0 16px ${color}, 0 0 28px ${color}`;

  radarScope.style.borderColor = color;
  radarScope.style.boxShadow = `0 0 26px ${color}44, inset 0 0 24px ${color}22`;
  radarPorcentaje.textContent = porcentaje + '%';
  radarPorcentaje.style.color = color;
  radarPorcentaje.style.borderColor = color + '66';
  radarEstado.textContent = estado;
  radarEstado.style.color = color;
  radarBarFill.style.width = porcentaje + '%';
  radarBarFill.style.backgroundColor = color;
}

function resetearRadar() {
  radarBlip.style.opacity = '0';
  radarBlip.style.transform = 'translate(0px, 0px)';
  radarScope.style.borderColor = COLORES_ORBITA.cian;
  radarScope.style.boxShadow = '0 0 24px rgba(56, 189, 248, 0.25), inset 0 0 24px rgba(56, 189, 248, 0.15)';
  radarPorcentaje.textContent = '0%';
  radarPorcentaje.style.color = COLORES_ORBITA.cian;
  radarPorcentaje.style.borderColor = 'rgba(56, 189, 248, 0.35)';
  radarEstado.textContent = 'ESCANEO EN ESPERA';
  radarEstado.style.color = COLORES_ORBITA.cian;
  radarBarFill.style.width = '0%';
  radarBarFill.style.backgroundColor = COLORES_ORBITA.cian;
}

// --- 5. Mejora 2: Acotador de rango dinámico ---
function actualizarRango(valor, secreto) {
  if (valor < secreto && valor >= minPosible) {
    minPosible = valor + 1;
  } else if (valor > secreto && valor <= maxPosible) {
    maxPosible = valor - 1;
  } else if (valor === secreto) {
    minPosible = secreto;
    maxPosible = secreto;
  }

  let inicioPct = ((minPosible - 1) / maxNumero) * 100;
  let anchoPct = Math.max(4, ((maxPosible - minPosible + 1) / maxNumero) * 100);

  rangoBarFill.style.left = inicioPct + '%';
  rangoBarFill.style.width = anchoPct + '%';

  if (valor === secreto) {
    rangoTexto.textContent = `FIJADA: ${secreto} MHz`;
  } else {
    rangoTexto.textContent = `${minPosible} — ${maxPosible} MHz`;
  }
}

// --- 6. Mejora 3: Barra de energía de intentos ---
function actualizarEnergia() {
  let restantes = maxIntentos - intentos;
  let porcentaje = Math.max(0, Math.round((restantes / maxIntentos) * 100));
  let color = COLORES_ORBITA.cian;

  if (porcentaje <= 25) {
    color = COLORES_ORBITA.rojo;
  } else if (porcentaje <= 50) {
    color = COLORES_ORBITA.dorado;
  }

  contador.textContent = `Intentos: ${intentos} / ${maxIntentos}`;
  energiaTexto.textContent = `Energía: ${porcentaje}%`;
  energiaBarFill.style.width = porcentaje + '%';
  energiaBarFill.style.backgroundColor = color;
}

// --- 7. Mejora 4: Selector de dificultad ---
function cambiarDificultad(nuevoNivel) {
  nivelActual = nuevoNivel;
  maxNumero = DIFICULTADES[nuevoNivel].max;
  maxIntentos = DIFICULTADES[nuevoNivel].intentos;

  botonesDificultad.forEach(function (boton) {
    boton.classList.toggle('active', boton.dataset.nivel === nuevoNivel);
  });

  inputIntento.max = maxNumero;
  subtituloMision.textContent = `Calibra la frecuencia exacta entre 1 y ${maxNumero} MHz`;

  reiniciarJuego();
}

// --- 8. Guardar y mostrar Mini Top 3 desde localStorage ---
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
  renderizarTop3();
}

function renderizarTop3() {
  let puntajes = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  let peso = { dificil: 3, normal: 2, facil: 1 };

  puntajes.sort(function (a, b) {
    if (a.intentos !== b.intentos) {
      return a.intentos - b.intentos;
    }
    return (peso[b.dificultad] || 0) - (peso[a.dificultad] || 0);
  });

  listaTop3.innerHTML = '';

  if (puntajes.length === 0) {
    listaTop3.innerHTML = '<li class="mini-empty">Aún sin rescates registrados.</li>';
    return;
  }

  let medallas = ['🥇', '🥈', '🥉'];

  puntajes.slice(0, 3).forEach(function (item, i) {
    let li = document.createElement('li');
    li.className = i === 0 ? 'mini-ranking-item top-one' : 'mini-ranking-item';
    li.innerHTML = `
      <span>${medallas[i]} ${item.nombre}</span>
      <span>${item.intentos} int. · ${item.dificultad}</span>
    `;
    listaTop3.appendChild(li);
  });
}

// --- 9. Verificar Game Over ---
function verificarGameOver() {
  if (intentos >= maxIntentos) {
    mostrarMensaje(
      `💀 Energía agotada, ${nombreJugador}. La frecuencia era ${numeroSecreto} MHz.`,
      COLORES_ORBITA.rojo
    );
    actualizarEstadoNave('ARES-IX: SEÑAL PERDIDA', COLORES_ORBITA.rojo);
    btnAdivinar.disabled = true;
    inputIntento.disabled = true;
    btnReiniciar.style.display = 'inline-flex';
    tarjeta.style.borderColor = COLORES_ORBITA.rojo;
    tarjeta.style.boxShadow = COLORES_ORBITA.sombraDerrota;
    return true;
  }
  return false;
}

// --- 10. Función principal: verificarIntento() ---
function verificarIntento() {
  let textoIngresado = inputIntento.value.trim();
  let valor = Number(textoIngresado);

  if (textoIngresado === '' || isNaN(valor) || !Number.isInteger(valor) || valor < 1 || valor > maxNumero) {
    mostrarMensaje(`⚠️ Ingresa una frecuencia entera del 1 al ${maxNumero} MHz`, COLORES_ORBITA.naranja);
    return;
  }

  intentos++;
  actualizarEnergia();
  actualizarRadar(valor, numeroSecreto);
  actualizarRango(valor, numeroSecreto);

  let colorPastilla =
    valor > numeroSecreto ? COLORES_ORBITA.rojo :
    valor < numeroSecreto ? COLORES_ORBITA.cian :
    COLORES_ORBITA.verde;

  historial.innerHTML +=
    `<span class="guess-pill" style="background:${colorPastilla}22; color:${colorPastilla}">${valor}</span>`;

  if (valor === numeroSecreto) {
    mostrarMensaje(
      `🚀 ¡Rescate exitoso, ${nombreJugador}! Frecuencia ${numeroSecreto} MHz fijada.`,
      COLORES_ORBITA.verde
    );
    actualizarEstadoNave('ARES-IX: RESCATADA', COLORES_ORBITA.verde);
    btnAdivinar.disabled = true;
    inputIntento.disabled = true;
    btnReiniciar.style.display = 'inline-flex';
    tarjeta.style.borderColor = COLORES_ORBITA.verde;
    tarjeta.style.boxShadow = COLORES_ORBITA.sombraVictoria;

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

// --- 11. Reiniciar juego ---
function reiniciarJuego() {
  numeroSecreto = generarNumeroSecreto(maxNumero);
  intentos = 0;
  minPosible = 1;
  maxPosible = maxNumero;
  anguloNave = Math.random() * Math.PI * 2;

  actualizarEnergia();
  rangoTexto.textContent = `1 — ${maxNumero} MHz`;
  rangoBarFill.style.left = '0%';
  rangoBarFill.style.width = '100%';
  historial.innerHTML = '';
  mostrarMensaje(`🛰️ Radar calibrado, ${nombreJugador}. Ingresa una frecuencia.`, COLORES_ORBITA.dorado);
  actualizarEstadoNave('ARES-IX: A LA DERIVA', COLORES_ORBITA.dorado);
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

// --- 12. Pantalla de bienvenida ---
function entrarAlJuego() {
  let nombre = inputNombre.value.trim();

  if (nombre === '') {
    errorNombre.textContent = '⚠️ Identifícate para acceder a la cabina.';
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

// --- 13. Conectar eventos ---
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

// --- 14. Inicio automático ---
renderizarTop3();
actualizarEnergia();

const parametros = new URLSearchParams(window.location.search);
const jugadorGuardado = sessionStorage.getItem('orbita100_jugador');

if (parametros.get('volver') === '1' && jugadorGuardado) {
  nombreJugador = jugadorGuardado;
  nombreJugadorEl.textContent = nombreJugador;
  modalBienvenida.classList.add('oculto');
  mostrarMensaje(`🛰️ De vuelta en cabina, Cmdt. ${nombreJugador}.`, COLORES_ORBITA.dorado);
  inputIntento.focus();
} else {
  mostrarMensaje('🛰️ Esperando identificación del comandante...', COLORES_ORBITA.dorado);
  inputNombre.focus();
}