// =========================================================
// IVOYOGURT — lógica de interacción de las pantallas de demo
// =========================================================

// ---------- Aviso en pantalla (reemplaza a alert) ----------
function mostrarAviso(texto) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.style.cssText =
      'position:fixed;left:50%;bottom:90px;transform:translateX(-50%);' +
      'background:#17314c;color:#fff;padding:12px 18px;border-radius:20px;' +
      'font-size:13px;max-width:320px;text-align:center;z-index:999;' +
      'box-shadow:0 4px 14px rgba(26,20,51,.25);';
    document.body.appendChild(toast);
  }
  toast.textContent = texto;
  toast.style.display = 'block';
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { toast.style.display = 'none'; }, 2800);
}

function pantallaNoIncluida() {
  mostrarAviso('Esta pantalla no está incluida en la demo, pero usa el mismo diseño.');
}

// ---------- Login ----------
function initLogin() {
  const form = document.getElementById('login-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const telefono = document.getElementById('telefono').value.trim();
    const password = document.getElementById('password').value.trim();
    if (!telefono || !password) {
      mostrarAviso('Completa teléfono y contraseña para continuar.');
      return;
    }
    // Demo: si escribes "admin" entras como Administrador, si no como Revendedor
    if (telefono.toLowerCase() === 'admin') {
      window.location.href = 'dashboard-admin.html';
    } else {
      window.location.href = 'dashboard-revendedor.html';
    }
  });
}

// ---------- Dashboard Revendedor: cantidades y total ----------
const PRECIOS = { natural: 1.20, fresa: 1.30, mora: 1.30 };

function actualizarTotal() {
  const totalEl = document.getElementById('total-estimado');
  if (!totalEl) return;
  let total = 0;
  document.querySelectorAll('[data-producto]').forEach((fila) => {
    const qty = parseInt(fila.querySelector('.qty').textContent, 10);
    total += (PRECIOS[fila.dataset.producto] || 0) * qty;
  });
  totalEl.textContent = '$' + total.toFixed(2);
}

function initPedido() {
  if (!document.getElementById('total-estimado')) return;
  document.addEventListener('click', (e) => {
    const boton = e.target.closest('.minus, .plus');
    if (boton) {
      const fila = boton.closest('[data-producto]');
      const qtyEl = fila.querySelector('.qty');
      let qty = parseInt(qtyEl.textContent, 10);
      qty = boton.classList.contains('plus') ? qty + 1 : Math.max(0, qty - 1);
      qtyEl.textContent = qty;
      actualizarTotal();
    }
    if (e.target.closest('#enviar-pedido')) {
      const total = document.getElementById('total-estimado').textContent;
      mostrarAviso('Pedido enviado por un total de ' + total + '.');
    }
  });
  actualizarTotal();
}

// ---------- Registrar pago ----------
function initPago() {
  const badges = document.querySelectorAll('.metodo-pago');
  badges.forEach((badge) => {
    badge.addEventListener('click', () => {
      badges.forEach((b) => { b.classList.remove('selected'); b.classList.add('neutral'); });
      badge.classList.remove('neutral');
      badge.classList.add('selected');
    });
  });

  const fileInput = document.getElementById('comprobante');
  const uploadText = document.getElementById('upload-text');
  if (fileInput) {
    fileInput.addEventListener('change', () => {
      if (fileInput.files.length > 0) uploadText.textContent = fileInput.files[0].name;
    });
  }

  const registrarBtn = document.getElementById('registrar-pago-btn');
  if (registrarBtn) {
    registrarBtn.addEventListener('click', () => {
      const sel = document.querySelector('.metodo-pago.selected');
      const metodo = sel ? sel.textContent.trim() : 'sin método';
      mostrarAviso('Pago registrado con ' + metodo + '.');
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // En pantallas anchas, el menú inferior se mueve dentro del "teléfono"
  const pantalla = document.querySelector('.screen');
  const menu = document.querySelector('.bottom-nav');
  if (pantalla && menu) pantalla.appendChild(menu);

  initLogin();
  initPedido();
  initPago();
});
