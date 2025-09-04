
function setCantidad(cantidad) {
  return cantidad;
}

function setPrecio(precio) {
  return precio;
}

function calcularPrecioNeto(cantidad, precio) {
  return cantidad * precio;
}

function seleccionarEstado(estado) {
  return estado;
}
/*
function obtenerImpuestoPorEstado(estado) {
  const impuestos = { CA: 0.0825, AL: 0.04, NV: 0.0685, UT: 0.0485, TX: 0.0625 };
  return impuestos[estado] || 0;
}*/