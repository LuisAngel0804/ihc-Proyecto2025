// inicio.js
document.addEventListener('DOMContentLoaded', () => {
    // 1️⃣ Obtener el usuario logeado desde localStorage
    const nombre = localStorage.getItem('usuarioLogeado');
    const userNameSpan = document.getElementById('user-name');

    if(nombre){
        // 2️⃣ Mostrar el nombre en el span
        userNameSpan.textContent = nombre;
    } else {
        // 3️⃣ Redirigir al login si no hay usuario
        window.location.href = 'login.html';
    }

    // 4️⃣ Logout: eliminar usuario logeado y volver al login
    const logoutBtn = document.getElementById('logout-btn');
    if(logoutBtn){
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('usuarioLogeado');
            window.location.href = 'login.html';
        });
    }
});
