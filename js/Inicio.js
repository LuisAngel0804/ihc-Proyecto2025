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



    // 6️⃣ Botón recargar (opcional)
    const recargarBtn = document.getElementById('recargar-btn');
    if (recargarBtn) {
      recargarBtn.addEventListener('click', (e) => {
        e.preventDefault();
        alert('Función de recarga próximamente');
      });
    }

  } catch (error) {
    console.error('Error en inicio.js:', error);
  }
});








