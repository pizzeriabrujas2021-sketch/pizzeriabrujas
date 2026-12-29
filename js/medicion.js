// Eventos de Pizzería Brujas para Google Analytics (el código de Google está en el <head> de cada página).
// pedido_whatsapp, llamada_telefono, como_llegar y ver_opiniones, con las variables zona y producto.
document.addEventListener('click', e => {
  const a = e.target.closest('a[href]');
  if (!a) return;
  const h = a.href, zona = a.id === 'float' ? 'boton_flotante' : (a.closest('section[id]') || {}).id || 'otro';
  const evento = h.includes('wa.me/') ? 'pedido_whatsapp'
    : h.startsWith('tel:') ? 'llamada_telefono'
    : h.includes('google.com/maps') ? (zona === 'opiniones' ? 'ver_opiniones' : 'como_llegar') : '';
  if (!evento) return;
  const datos = { zona };
  if (a.dataset.wa) datos.producto = /trucha/i.test(a.dataset.wa) ? 'empanadas_trucha' : 'general';
  gtag('event', evento, datos);
});
