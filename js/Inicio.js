document.addEventListener('DOMContentLoaded', () => {
  try {
    // ======================================================
    // 1️⃣ Verificar sesión activa
    // ======================================================
    const nombre = localStorage.getItem('usuarioLogeado');
    if (!nombre) {
      window.location.href = 'login.html';
      return;
    }

    // ======================================================
    // 2️⃣ Mostrar nombre del usuario
    // ======================================================
    const userNameSpan = document.getElementById('user-name');
    if (userNameSpan) userNameSpan.textContent = nombre;

    // ======================================================
    // 3️⃣ Mostrar saldo guardado individual por usuario
    // ======================================================
    const saldoSpan = document.getElementById("saldo-usuario");
    const claveSaldo = `saldo_${nombre}`; // saldo único por usuario
    let saldoGuardado = parseFloat(localStorage.getItem(claveSaldo));

    // Si el usuario es nuevo, inicializa saldo en 0
    if (isNaN(saldoGuardado)) {
      saldoGuardado = 0;
      localStorage.setItem(claveSaldo, saldoGuardado.toFixed(2));
    }

    if (saldoSpan) saldoSpan.textContent = `S/ ${saldoGuardado.toFixed(2)}`;

    // ======================================================
    // 4️⃣ Mostrar imagen de perfil por defecto
    // ======================================================
    const imagenPerfil = document.getElementById('imagen-perfil');
    if (imagenPerfil) {
      imagenPerfil.src = '../imagenes/hombre.png';
      imagenPerfil.alt = 'Perfil masculino';
    }

    // ======================================================
    // 5️⃣ Cerrar sesión
    // ======================================================
    const logoutBtn = document.getElementById('logout-btn');
    const msgInicio = document.getElementById('msg-inicio');
    if (logoutBtn) {
      logoutBtn.type = 'button';
      logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        let segundos = 3;
        logoutBtn.disabled = true;
        msgInicio.style.color = 'orange';
        msgInicio.textContent = `Cerrando sesión en ${segundos} segundos...`;

        const intervalo = setInterval(() => {
          segundos--;
          msgInicio.textContent = `Cerrando sesión en ${segundos} segundos...`;
          if (segundos <= 0) {
            clearInterval(intervalo);
            localStorage.removeItem('usuarioLogeado');
            msgInicio.textContent = 'Sesión cerrada.';
            msgInicio.style.color = 'green';
            setTimeout(() => (window.location.href = 'login.html'), 500);
          }
        }, 1000);
      });
    }

    // ======================================================
    // 6️⃣ MODALES DE RECARGA
    // ======================================================
    const modalPrincipal = document.getElementById('recargaModal');
    const modalSecundario = document.getElementById('modalRecarga');
    const modalExito = document.getElementById('modalExito');

    const recargarBtn = document.getElementById('recargar-btn');
    const cerrarBtns = document.querySelectorAll('.cerrar');
    const volverBtn = document.getElementById('volverMetodo');
    const btnCerrarExito = document.getElementById('btnCerrarExito');

    if (recargarBtn) {
      recargarBtn.addEventListener('click', (e) => {
        e.preventDefault();
        modalPrincipal.style.display = 'flex';
      });
    }

    cerrarBtns.forEach(btn => {
      btn.addEventListener('click', () => btn.closest('.modal').style.display = 'none');
    });

    window.addEventListener('click', (e) => {
      if (e.target === modalPrincipal) modalPrincipal.style.display = 'none';
      if (e.target === modalSecundario) modalSecundario.style.display = 'none';
    });

    if (volverBtn) {
      volverBtn.addEventListener('click', () => {
        modalSecundario.style.display = 'none';
        modalPrincipal.style.display = 'flex';
      });
    }

    // ======================================================
    // 🔹 Selección de método (Yape / Plin / Tarjeta)
    // ======================================================
    document.querySelectorAll('.metodo').forEach(boton => {
      boton.addEventListener('click', () => {
        const metodo = boton.querySelector('p').textContent.trim();
        let logoSrc = "";
        if (metodo === "Yape") logoSrc = "../Imagenes/yape.png";
        else if (metodo === "Plin") logoSrc = "../Imagenes/plin.jpg";
        else if (metodo === "Tarjeta de crédito") logoSrc = "../Imagenes/visa.avif";

        modalPrincipal.style.display = 'none';
        modalSecundario.style.display = 'flex';
        document.getElementById('tituloRecarga').textContent = `Recargar con ${metodo}`;
        document.getElementById('logoMetodo').src = logoSrc;

        ['recargaYape', 'recargaPlin', 'recargaTarjeta'].forEach(id => {
          document.getElementById(id).style.display = 'none';
        });

        document.getElementById(
          metodo === "Yape" ? 'recargaYape' :
          metodo === "Plin" ? 'recargaPlin' :
          'recargaTarjeta'
        ).style.display = 'block';
      });
    });

    // ======================================================
    // 🔹 Selección automática de monto
    // ======================================================
    document.querySelectorAll('.opciones-monto .monto-opcion').forEach(boton => {
      boton.addEventListener('click', () => {
        const monto = boton.getAttribute('data-monto');
        const yapeVisible = window.getComputedStyle(document.getElementById('recargaYape')).display !== 'none';
        const plinVisible = window.getComputedStyle(document.getElementById('recargaPlin')).display !== 'none';
        const tarjetaVisible = window.getComputedStyle(document.getElementById('recargaTarjeta')).display !== 'none';

        if (yapeVisible) document.getElementById('montoYape').value = monto;
        else if (plinVisible) document.getElementById('montoPlin').value = monto;
        else if (tarjetaVisible) document.getElementById('montoTarjeta').value = monto;

        document.querySelectorAll('.monto-opcion').forEach(btn => btn.classList.remove('activo'));
        boton.classList.add('activo');
      });
    });

    // ======================================================
    // 🔹 Función para mostrar modal de éxito + saldo individual
    // ======================================================
    const mostrarExito = (metodo, monto) => {
      const detalle = document.getElementById("detalleRecarga");
      const claveSaldo = `saldo_${nombre}`;
      let saldoActual = parseFloat(localStorage.getItem(claveSaldo)) || 0;
      const montoFloat = parseFloat(monto);
      const nuevoSaldo = saldoActual + montoFloat;
      localStorage.setItem(claveSaldo, nuevoSaldo.toFixed(2));
      if (saldoSpan) saldoSpan.textContent = `S/ ${nuevoSaldo.toFixed(2)}`;

      if (metodo === "Tarjeta de crédito") {
        const bancoSelect = document.getElementById("bancoTarjeta");
        const banco = bancoSelect.options[bancoSelect.selectedIndex].text;
        detalle.innerHTML = `
          <strong>Método:</strong> ${metodo}<br>
          <strong>Banco:</strong> ${banco}<br>
          <strong>Monto recargado:</strong> S/ ${monto}
        `;
      } else {
        detalle.innerHTML = `
          <strong>Método:</strong> ${metodo}<br>
          <strong>Monto recargado:</strong> S/ ${monto}
        `;
      }

      modalExito.style.display = "flex";
      modalSecundario.style.display = "none";
    };

    // ======================================================
    // 🔹 Recargar con Yape / Plin / Tarjeta
    // ======================================================
    document.getElementById('btnRecargarYape')?.addEventListener('click', () => {
      const monto = document.getElementById('montoYape').value.trim();
      if (!monto || parseFloat(monto) <= 0) return alert('⚠️ Ingrese un monto válido.');
      mostrarExito('Yape', monto);
    });

    document.getElementById('btnRecargarPlin')?.addEventListener('click', () => {
      const monto = document.getElementById('montoPlin').value.trim();
      if (!monto || parseFloat(monto) <= 0) return alert('⚠️ Ingrese un monto válido.');
      mostrarExito('Plin', monto);
    });

    document.getElementById('btnRecargarTarjeta')?.addEventListener('click', () => {
      const numeroTarjeta = document.getElementById('numeroTarjeta').value.trim();
      const banco = document.getElementById('bancoTarjeta').value;
      const monto = document.getElementById('montoTarjeta').value.trim();
      if (numeroTarjeta.length !== 16 || isNaN(numeroTarjeta)) return alert('⚠️ Número de tarjeta inválido.');
      if (!banco) return alert('⚠️ Seleccione su banco.');
      if (!monto || parseFloat(monto) <= 0) return alert('⚠️ Ingrese un monto válido.');
      mostrarExito('Tarjeta de crédito', monto);
    });

    if (btnCerrarExito) {
      btnCerrarExito.addEventListener('click', () => modalExito.style.display = 'none');
    }

  } catch (err) {
    console.error('❌ Error al cargar inicio.js:', err);
  }
});

