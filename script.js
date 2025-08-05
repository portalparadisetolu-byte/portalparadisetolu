
function enviarReserva() {
  const nombre = document.getElementById('nombre').value;
  const fecha = document.getElementById('fecha').value;
  const personas = document.getElementById('personas').value;
  const servicio = document.getElementById('servicio').value;

  const mensaje = `Hola, quiero reservar en Portal Paradise.\nNombre: ${nombre}\nFecha: ${fecha}\nPersonas: ${personas}\nServicio: ${servicio}`;
  const url = `https://wa.me/573135247363?text=${encodeURIComponent(mensaje)}`;

  window.open(url, '_blank');
}
