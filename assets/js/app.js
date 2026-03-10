// app.js (jQuery)

// 1) Referencias jQuery DOM
const $selProducto = $("#selProducto");
const $txtPrecio = $("#txtPrecio");
const $txtCantidad = $("#txtCantidad");
const $chkFrecuente = $("#chkFrecuente");
const $selPago = $("#selPago");
const $btnCalcular = $("#btnCalcular");

const $msg = $("#msg");

const $spSubtotal = $("#spSubtotal");
const $spDescuento = $("#spDescuento");
const $spRecargo = $("#spRecargo");
const $spIva = $("#spIva");
const $spTotal = $("#spTotal");
const $spResumen = $("#spResumen");

// 2) Tabla de Precios Bases
const PRECIOS = {
  cafe: 1500,
  sandwich: 3500,
  jugo: 1200,
};

function autocompletarPrecio() {
  const producto = $selProducto.val();
  $txtPrecio.val(PRECIOS[producto]);
}

// 3) Utilidades: Validación
function mostrarError(mensaje) {
  $msg.text(mensaje);
}

function limpiarError() {
  $msg.text("");
}

function leerNumero($input) {
  return Number($input.val());
}

function validarEntradas(precio, cantidad) {
  if (!Number.isFinite(precio) || precio <= 0) {
    mostrarError("Precio inválido. Debe ser mayor que 0.");
    return false;
  }
  if (!Number.isFinite(cantidad) || cantidad < 1) {
    mostrarError("Cantidad inválida. Debe ser 1 o más.");
    return false;
  }
  limpiarError();
  return true;
}

// 4) Lógica de Negocio
function descuentoPorCantidad(cantidad) {
  if (cantidad >= 6) return 0.1;
  if (cantidad >= 3) return 0.05;
  return 0.0;
}

function recargoPorPago(metodo) {
  return metodo === "tarjeta" ? 0.02 : 0.0;
}

function formatearCLP(valor) {
  return "$" + Math.round(valor).toLocaleString("es-CL");
}

function calcularTotal(precio, cantidad, esFrecuente, metodoPago) {
  const subtotal = precio * cantidad;

  const descCantidad = descuentoPorCantidad(cantidad);
  const descFrecuente = esFrecuente ? 0.03 : 0.0;
  const descuento = subtotal * (descCantidad + descFrecuente);

  const recargo = subtotal * recargoPorPago(metodoPago);

  const neto = subtotal - descuento + recargo;
  const iva = neto * 0.19;
  const total = neto + iva;

  // Actualizar DOM
  $spSubtotal.text(formatearCLP(subtotal));
  $spDescuento.text(formatearCLP(descuento));
  $spRecargo.text(formatearCLP(recargo));
  $spIva.text(formatearCLP(iva));
  $spTotal.text(formatearCLP(total));

  $spResumen.text(
    `Compra: ${cantidad} ${$selProducto.val()}${cantidad > 1 ? "s" : ""}, ` +
      `${esFrecuente ? "cliente frecuente, " : ""}` +
      `pago con ${metodoPago}. Total: ${formatearCLP(total)}`,
  );
}

// 5) Eventos
$selProducto.change(autocompletarPrecio);

$btnCalcular.click(function () {
  const precio = leerNumero($txtPrecio);
  const cantidad = leerNumero($txtCantidad);
  const esFrecuente = $chkFrecuente.is(":checked");
  const metodoPago = $selPago.val();

  if (validarEntradas(precio, cantidad)) {
    calcularTotal(precio, cantidad, esFrecuente, metodoPago);
  }
});

// Manipulación del DOM (lista) al cargar la página
$(function () {
  $("#miLista li").css("color", "blue");
  $("#miLista").append("<li>Elemento 4</li>");

  // Botón ocultar/mostrar lista
  $("#btnToggle").click(function () {
    if ($("#miLista").is(":visible")) {
      $("#miLista").hide();
      $(this).text("Mostrar lista");
    } else {
      $("#miLista").show();
      $(this).text("Ocultar lista");
    }
  });

  // Inicializar tooltip de Bootstrap
  var tooltipTriggerList = [].slice.call(
    document.querySelectorAll('[data-bs-toggle="tooltip"]'),
  );
  var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
  });
});
