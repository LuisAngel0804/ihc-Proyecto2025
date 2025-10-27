document.getElementById("loginForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const usuario  = document.getElementById("usuario").value.trim();
  const password = document.getElementById("password").value.trim();
  const mensaje  = document.getElementById("mensaje");
  const submitBtn = this.querySelector('button[type="submit"]');

  // Validación simple
  if (usuario === "" || password === "") {
    mensaje.style.color = "red";
    mensaje.textContent = "Por favor, completa todos los campos.";
    return;
  }

  // Lee del localStorage sin romper si no hay registro
  const raw = localStorage.getItem(usuario);
  const datosGuardados = raw ? JSON.parse(raw) : null;

  if (!datosGuardados) {
    mensaje.style.color = "black";
    mensaje.textContent = "El usuario no existe. Regístrate primero.";
  } else if (datosGuardados.password !== password) {
    mensaje.style.color = "blue";
    mensaje.textContent = "Contraseña incorrecta. Inténtalo de nuevo.";
    setTimeout(() => location.reload(), 1000);
  } else {
    // ✅ Login correcto: marcar sesión y redirigir en 1 segundo
    localStorage.setItem('usuarioLogeado', usuario);
    // ✅ Si el usuario no tiene saldo guardado, inicialízalo en 0
if (!localStorage.getItem(`saldo_${usuario}`)) {
  localStorage.setItem(`saldo_${usuario}`, '0');
}


    mensaje.style.color = "green";
    mensaje.textContent = `¡Bienvenido, ${usuario}! Redirigiendo...`;

    // Evita doble envío
    if (submitBtn) submitBtn.disabled = true;

    setTimeout(() => {
      // Ajusta la ruta si tu inicio está en otra carpeta (por ej. 'paginas/inicio.html')
      window.location.href = 'inicio.html';
    }, 1000);
  }
});




