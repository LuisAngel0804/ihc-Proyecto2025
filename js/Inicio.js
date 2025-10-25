document.addEventListener('DOMContentLoaded', () => {
  try {
    // 1️⃣ Verificar sesión activa
    const nombre = localStorage.getItem('usuarioLogeado');
    if (!nombre) {
      window.location.href = 'login.html';
      return;
    }

    // 2️⃣ Mostrar nombre del usuario
    const userNameSpan = document.getElementById('user-name');
    if (userNameSpan) userNameSpan.textContent = nombre;

    // 3️⃣ Obtener los datos del usuario
    const datosGuardados = localStorage.getItem(nombre);
    const imagenPerfil = document.getElementById('imagen-perfil');

    if (!datosGuardados || !imagenPerfil) return;

    const datos = JSON.parse(datosGuardados);
    // 📸 Mostrar imagen según género (mejorado)
// 📸 Mostrar solo imagen masculina (sin distinguir femenino)
const generoRaw = (datos.genero ?? datos.sexo ?? datos.gender ?? '').toString();

// Normalizar texto (minúsculas, sin acentos, sin espacios)
const g = generoRaw
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .trim()
  .toLowerCase();

// ✅ Detectar masculino (todo lo que empiece o contenga 'mas', 'homb', 'm', 'h', 'v', etc.)
const esMasculino =
  g.includes('mas') ||
  g.includes('homb') ||
  g.includes('male') ||
  g.includes('varon') ||
  g === 'm' || g === 'm.' ||
  g.startsWith('m') || g.startsWith('h') || g.startsWith('v');

// ⚙️ Siempre mostrar imagen masculina (ya sea detectado o por defecto)
imagenPerfil.src = '../imagenes/hombre.png';
imagenPerfil.alt = 'Perfil masculino';

// (opcional) Mostrar texto del género si quieres
const userGenero = document.getElementById('user-genero');
if (userGenero) {
  userGenero.textContent = esMasculino ? 'Género: Masculino' : 'Género: Masculino (por defecto)';
}

// depuración
console.log('DEBUG genero detectado:', generoRaw, '→', esMasculino ? 'masculino' : 'no detectado');



// 5️⃣ Botón cerrar sesión (robusto)
const logoutBtn = document.getElementById('logout-btn');
const msgInicio = document.getElementById('msg-inicio'); // lugar para mostrar texto

if (logoutBtn) {
  // Si está dentro de un form, evita submit
  if (logoutBtn.tagName === 'BUTTON' && logoutBtn.type !== 'button') {
    logoutBtn.type = 'button';
  }

  let intervalo = null;

  logoutBtn.addEventListener('click', (e) => {
    e.preventDefault();

    // Evita múltiples cuentas regresivas
    if (logoutBtn.dataset.busy === '1') return;
    logoutBtn.dataset.busy = '1';
    logoutBtn.disabled = true;

    let segundos = 3;
    if (msgInicio) {
      msgInicio.style.color = 'orange';
      msgInicio.textContent = `Cerrando sesión en ${segundos} segundos...`;
    }

    intervalo = setInterval(() => {
      segundos--;
      if (msgInicio) {
        msgInicio.textContent = `Cerrando sesión en ${segundos} segundos...`;
      }

      if (segundos <= 0) {
        clearInterval(intervalo);
        // 🧹 Cerrar sesión
        localStorage.removeItem('usuarioLogeado');
        if (msgInicio) {
          msgInicio.textContent = 'Sesión cerrada.';
          msgInicio.style.color = 'green';
        }
        setTimeout(() => {
          window.location.href = 'login.html';
        }, 500);
      }
    }, 1000);
  });
} else {
  console.warn('No se encontró #logout-btn en el DOM.');
}



    // Botón recargar → abre modal
const recargarBtn = document.getElementById('recargar-btn');
const modal = document.getElementById('recargaModal');
const cerrarModal = document.querySelector('.cerrar');

if (recargarBtn) {
  recargarBtn.addEventListener('click', (e) => {
    e.preventDefault();
    modal.style.display = 'flex'; // muestra la ventana
  });
}

// Cerrar modal con la X
if (cerrarModal) {
  cerrarModal.addEventListener('click', () => {
    modal.style.display = 'none';
  });
}

// Cerrar modal al hacer clic fuera del cuadro
window.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});
// Seleccionar todos los botones o cajas de método
document.querySelectorAll('.metodo').forEach(boton => {
  boton.addEventListener('click', () => {
    // Obtener el nombre del método (Yape, Plin o Tarjeta)
    const metodo = boton.querySelector('p').textContent.trim();
    
    // 🔹 Define la ruta de imagen según el método
    let logoSrc = "";
    if (metodo === "Yape") {
      logoSrc = "../Imagenes/yape.png";
    } else if (metodo === "Plin") {
      logoSrc = "../Imagenes/plin.jpg";
    } else if (metodo === "Tarjeta de crédito") {
      logoSrc = "../Imagenes/visa.avif";
    }

    // Cerrar el primer modal
    document.getElementById('recargaModal').style.display = 'none';

    // Abrir el segundo modal
    const modal2 = document.getElementById('modalRecarga');
    modal2.style.display = 'flex';

    // Cambiar el título con el método seleccionado
    document.getElementById('tituloRecarga').textContent = `Recargar con ${metodo}`;

    // 🔹 Mostrar la imagen correspondiente
    document.getElementById('logoMetodo').src = logoSrc;
    // 🔹 Mostrar u ocultar los campos de tarjeta de crédito
const tarjetaCampos = document.getElementById('tarjetaDatos');
const opcionesMonto = document.querySelector('.opciones-monto');
const montoManual = document.querySelector('.monto-manual');
const botonConfirmar = document.getElementById('btnConfirmarRecarga');

if (metodo === "Tarjeta de crédito") {
  tarjetaCampos.style.display = 'block';   // Muestra el formulario de tarjeta
  opcionesMonto.style.display = 'none';    // Oculta los montos sugeridos
  montoManual.style.display = 'none';      // Oculta el input manual
  botonConfirmar.style.display = 'none';   // Oculta el botón de recarga normal
} else {
  tarjetaCampos.style.display = 'none';
  opcionesMonto.style.display = 'flex';
  montoManual.style.display = 'flex';
  botonConfirmar.style.display = 'block';
}

  });
});



// Función para cerrar los modales al presionar la “X”
document.querySelectorAll('.cerrar').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.closest('.modal').style.display = 'none';
  });
});
// 🔙 Flecha para volver al modal anterior
const flechaVolver = document.getElementById('volverMetodo');
if (flechaVolver) {
  flechaVolver.addEventListener('click', () => {
    // Cierra el modal actual
    document.getElementById('modalRecarga').style.display = 'none';
    // Vuelve a mostrar el modal de métodos
    document.getElementById('recargaModal').style.display = 'flex';
  });
}

// 🔹 BOTÓN RECARGAR EN TARJETA DE CRÉDITO
const btnRecargarTarjeta = document.getElementById('btnRecargarTarjeta');

if (btnRecargarTarjeta) {
  btnRecargarTarjeta.addEventListener('click', () => {
    const numeroTarjeta = document.getElementById('numeroTarjeta').value.trim();
    const banco = document.getElementById('bancoTarjeta').value;
    const monto = document.getElementById('montoTarjeta').value.trim();

    // 🧩 Validaciones básicas
    if (numeroTarjeta.length !== 16 || isNaN(numeroTarjeta)) {
      alert('⚠️ Ingrese un número de tarjeta válido de 16 dígitos.');
      return;
    }
    if (banco === "") {
      alert('⚠️ Seleccione su banco.');
      return;
    }
    if (monto === "" || parseFloat(monto) <= 0) {
      alert('⚠️ Ingrese un monto válido para recargar.');
      return;
    }

    // ✅ Si todo está correcto, mostrar modal de éxito
    const modalExito = document.getElementById('modalExito');
    const detalle = document.getElementById('detalleRecarga');
    detalle.textContent = `Banco: ${banco} | Monto recargado: S/ ${monto}`;
    modalExito.style.display = 'flex';

    // Cerrar el modal de tarjeta
    document.getElementById('modalRecarga').style.display = 'none';
  });
}

// 🔹 Cerrar modal de éxito
const btnCerrarExito = document.getElementById('btnCerrarExito');
if (btnCerrarExito) {
  btnCerrarExito.addEventListener('click', () => {
    document.getElementById('modalExito').style.display = 'none';
  });
}






  } catch (error) {
    console.error('Error en inicio.js:', error);
  }
});
document.addEventListener("DOMContentLoaded", () => {
  const saldoTexto = document.getElementById("saldo-usuario");
  
  // Obtener el saldo guardado
  const saldoGuardado = parseFloat(localStorage.getItem("saldoUsuario")) || 0;
  
  // Mostrarlo en pantalla
  saldoTexto.textContent = `S/ ${saldoGuardado.toFixed(2)}`;
});









