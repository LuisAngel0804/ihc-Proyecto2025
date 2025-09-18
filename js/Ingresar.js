document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Evita que se recargue la página

    // Obtenemos los valores del formulario
    const usuario = document.getElementById("usuario").value.trim();
    const password = document.getElementById("password").value.trim();
    const mensaje = document.getElementById("mensaje");

    // Validación de campos vacíos
    if (usuario === "" || password === "") {
        mensaje.style.color = "red";
        mensaje.textContent = "Por favor, completa todos los campos.";
        return;
    }

    // Recupera los datos del usuario desde localStorage
    const datosGuardados = JSON.parse(localStorage.getItem(usuario));

    if (!datosGuardados) {
        // Usuario no registrado
        mensaje.style.color = "black";
        mensaje.textContent = "El usuario no existe. Regístrate primero.";
    } else if (datosGuardados.password !== password) {
        // Contraseña incorrecta
        mensaje.style.color = "blue";
        mensaje.textContent = "Contraseña incorrecta. Inténtalo de nuevo.";
                setTimeout(() => {
            location.reload();
        }, 1000);
    } else {
        // Usuario y contraseña correctos
        mensaje.style.color = "green";
        mensaje.textContent = `¡Bienvenido ${usuario}! Redirigiendo...`;
            localStorage.setItem("usuarioLogeado", usuario);

        setTimeout(() => {
            window.location.href = "Inicio.html"; 
        }, 1500);
    }
});




