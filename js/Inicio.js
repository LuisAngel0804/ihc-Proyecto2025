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
// 🏁 Modal exclusivo del Gran Premio de Brasil
const abrirGPBrasil = document.getElementById('abrirF1Modal');
const modalGPBrasil = document.getElementById('modalGPBrasil');
const cerrarGPBrasil = document.getElementById('cerrarGPBrasil');
const pilotoBrasil = document.getElementById('pilotoGPBrasil');
const montoBrasil = document.getElementById('montoGPBrasil');
const radiosBrasil = document.querySelectorAll('input[name="tipoApuestaBrasil"]');
const cuotaBrasil = document.getElementById('cuotaBrasil');
const gananciaBrasil = document.getElementById('gananciaBrasil');
const btnConfirmarBrasil = document.getElementById('btnConfirmarBrasil');

// abrir modal
abrirGPBrasil.addEventListener('click', () => modalGPBrasil.style.display = 'flex');

// cerrar modal
cerrarGPBrasil.addEventListener('click', () => modalGPBrasil.style.display = 'none');
window.addEventListener('click', e => {
  if (e.target === modalGPBrasil) modalGPBrasil.style.display = 'none';
});

// calcular cuota y ganancia
function calcularBrasil() {
  const pilotoSel = pilotoBrasil.options[pilotoBrasil.selectedIndex];
  const tipoSel = document.querySelector('input[name="tipoApuestaBrasil"]:checked');
  const monto = parseFloat(montoBrasil.value) || 0;
  if (pilotoSel && tipoSel && monto > 0) {
    const cuota = parseFloat(pilotoSel.dataset[tipoSel.value]);
    const total = monto * cuota;
    cuotaBrasil.textContent = cuota.toFixed(2);
    gananciaBrasil.textContent = `S/ ${total.toFixed(2)}`;
  } else {
    cuotaBrasil.textContent = '–';
    gananciaBrasil.textContent = 'S/ 0.00';
  }
}
pilotoBrasil.addEventListener('change', calcularBrasil);
montoBrasil.addEventListener('input', calcularBrasil);
radiosBrasil.forEach(r => r.addEventListener('change', calcularBrasil));
// confirmar apuesta
btnConfirmarBrasil.addEventListener('click', () => {
  const piloto = pilotoBrasil.value;
  const tipo = document.querySelector('input[name="tipoApuestaBrasil"]:checked');
  const monto = montoBrasil.value;
  if (!piloto || !tipo || !monto) {
    alert('⚠️ Completa todos los campos para apostar.');
    return;
  }
  alert(`✅ Apuesta confirmada\nPiloto: ${piloto}\nTipo: ${tipo.value}\nMonto: S/ ${monto}`);
  modalGPBrasil.style.display = 'none';
});
// =============================
// ⚽ APUESTAS DE FÚTBOL
// =============================
document.addEventListener("DOMContentLoaded", () => {
  // 🔹 Abrir modales de fútbol
  document.querySelectorAll('.btn-apostar[data-modal^="modalFutbol"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const modalId = btn.getAttribute('data-modal');
      const modal = document.getElementById(modalId);
      if (modal) modal.style.display = 'flex';
    });
  });

  // 🔹 Cerrar modal al hacer clic fuera
  window.addEventListener('click', e => {
    document.querySelectorAll('.modal').forEach(modal => {
      if (e.target === modal) modal.style.display = 'none';
    });
  });

  // 🔹 Seleccionar resultado dentro de cada modal
  document.querySelectorAll('.opciones-cuotas .opcion').forEach(op => {
    op.addEventListener('click', () => {
      const modal = op.closest('.modal');
      if (!modal) return;

      modal.querySelectorAll('.opcion').forEach(o => o.classList.remove('seleccionada'));
      op.classList.add('seleccionada');

      const resultado = op.dataset.label;
      const cuota = parseFloat(op.dataset.cuota);
      const resultadoInput = modal.querySelector('input[readonly]');
      const cuotaSpan = modal.querySelector('span[id^="cuotaFutbol"]');
      const gananciaSpan = modal.querySelector('span[id^="gananciaFutbol"]');
      const montoInput = modal.querySelector('input[type="number"]');

      if (resultadoInput) resultadoInput.value = resultado;
      if (cuotaSpan) cuotaSpan.textContent = cuota.toFixed(2);

      const monto = parseFloat(montoInput.value);
      gananciaSpan.textContent = !isNaN(monto)
        ? `S/ ${(monto * cuota).toFixed(2)}`
        : 'S/ 0.00';
    });
  });

  // 🔹 Calcular ganancia al escribir monto
  document.querySelectorAll('input[id^="montoFutbol"]').forEach(input => {
    input.addEventListener('input', () => {
      const modal = input.closest('.modal');
      if (!modal) return;

      const cuotaSpan = modal.querySelector('span[id^="cuotaFutbol"]');
      const gananciaSpan = modal.querySelector('span[id^="gananciaFutbol"]');
      if (!cuotaSpan || !gananciaSpan) return;

      const monto = parseFloat(input.value) || 0;
      const cuota = parseFloat(cuotaSpan.textContent) || 0;
      gananciaSpan.textContent = `S/ ${(monto * cuota).toFixed(2)}`;
    });
  });

  // 🔹 Confirmar apuesta de fútbol
  window.confirmarApuesta = function (i) {
    const resultado = document.getElementById(`resultadoFutbol${i}`);
    const monto = document.getElementById(`montoFutbol${i}`);
    const cuota = document.getElementById(`cuotaFutbol${i}`);

    if (!resultado || !monto || !cuota) {
      console.warn(`⚠️ No se encontraron los campos del modal (${i}).`);
      return;
    }

    const resultadoVal = resultado.value;
    const montoVal = parseFloat(monto.value);
    const cuotaVal = parseFloat(cuota.textContent);

    if (!resultadoVal || isNaN(montoVal) || montoVal <= 0 || isNaN(cuotaVal)) {
      alert('⚠️ Selecciona un resultado y un monto válido.');
      return;
    }

    const ganancia = (montoVal * cuotaVal).toFixed(2);
    alert(`✅ Apuesta confirmada:
🏷️ Resultado: ${resultadoVal}
💰 Monto: S/ ${montoVal.toFixed(2)}
📈 Cuota: ${cuotaVal.toFixed(2)}
🏆 Ganancia posible: S/ ${ganancia}`);

    cerrarModal(`modalFutbol${i}`);
  };
});

// ====================================
// 🏀 FUNCIONALIDAD BALONCESTO
// ====================================
document.addEventListener("DOMContentLoaded", () => {
  const partidosBasket = [
    { boton: "abrirBasket1", modal: "modalBasket1" },
    { boton: "abrirBasket2", modal: "modalBasket2" }
  ];

  // 🔹 Abrir modales
  partidosBasket.forEach(({ boton, modal }) => {
    const btn = document.getElementById(boton);
    if (btn) {
      btn.addEventListener("click", () => {
        document.getElementById(modal).style.display = "flex";
      });
    }
  });

  // 🔹 Cerrar (X)
  document.querySelectorAll(".cerrar").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.closest(".modal").style.display = "none";
    });
  });

  // 🔹 Cerrar clic fuera
  window.addEventListener("click", (e) => {
    if (e.target.classList.contains("modal")) {
      e.target.style.display = "none";
    }
  });

  // 🎯 Selección de apuesta
  document.querySelectorAll(".tabla-cuotas-futbol td[data-cuota]").forEach((celda) => {
    celda.addEventListener("click", () => {
      const fila = celda.closest("tr");
      const resultado = fila.querySelector("td:first-child").textContent.trim();
      const cuota = parseFloat(celda.dataset.cuota);

      const modal = celda.closest(".modal-content");
      const resultadoInput = modal.querySelector('input[readonly]');
      const montoInput = modal.querySelector('input[type="number"]');
      const cuotaSpan = modal.querySelector('span[id^="cuota"]');
      const gananciaSpan = modal.querySelector('span[id^="ganancia"]');

      resultadoInput.value = resultado;
      cuotaSpan.textContent = cuota.toFixed(2);

      modal.querySelectorAll("tr").forEach((tr) => tr.classList.remove("seleccionado"));
      fila.classList.add("seleccionado");

      montoInput.addEventListener("input", () => {
        const monto = parseFloat(montoInput.value) || 0;
        const ganancia = monto * cuota;
        gananciaSpan.textContent = `S/ ${ganancia.toFixed(2)}`;
      });
    });
  });

  // 💰 Confirmar apuesta baloncesto
  window.confirmarApuestaBasket = function (id) {
    const modal = document.getElementById(`modalBasket${id}`);
    if (!modal) return alert("⚠️ No se encontró el modal.");

    const resultado = modal.querySelector('input[readonly]').value.trim();
    const monto = parseFloat(modal.querySelector('input[type="number"]').value);
    const cuota = parseFloat(modal.querySelector('span[id^="cuota"]').textContent);

    if (!resultado || isNaN(monto) || monto <= 0 || isNaN(cuota)) {
      alert("⚠️ Selecciona un resultado y un monto válido.");
      return;
    }

    const ganancia = (monto * cuota).toFixed(2);
    alert(`✅ Apuesta confirmada:
🏀 Resultado: ${resultado}
💰 Monto: S/ ${monto.toFixed(2)}
📈 Cuota: ${cuota.toFixed(2)}
🏆 Ganancia posible: S/ ${ganancia}`);

    modal.style.display = "none";
  };
});

// 🔹 Función global cerrar modal
window.cerrarModal = function (id) {
  const modal = document.getElementById(id);
  if (modal) modal.style.display = "none";
};








