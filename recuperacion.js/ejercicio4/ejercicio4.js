function ejercicio4() {
  let cliente = "Juan Felipe Ospina";
  let membresia = "gold";
  let producto = "Teclado mecanico RGB";
  let precioUnit = 180000;
  let cantidad = 7;

  let subtotal = precioUnit * cantidad;

  let porcentajeVolumen = 0;
  if (cantidad > 10) {
    porcentajeVolumen = 20;
  } else if (cantidad > 5) {
    porcentajeVolumen = 10;
  }

  let descuentoVolumen = subtotal * porcentajeVolumen / 100;
  let totalConVolumen = subtotal - descuentoVolumen;

  let descuentoGold = 0;
  if (membresia === "gold") {
    descuentoGold = totalConVolumen * 5 / 100;
  }

  let totalConDescuentos = totalConVolumen - descuentoGold;

  let iva = totalConDescuentos * 19 / 100;
  let totalConIva = totalConDescuentos + iva;

  let envio = 15000;
  if (subtotal >= 200000) {
    envio = 0;
  }

  let totalFinal = totalConIva + envio;

  console.log("Cliente: " + cliente);
  console.log("Producto: " + producto);
  console.log("Cantidad: " + cantidad);
  console.log("Subtotal: " + subtotal);
  console.log("Descuento por volumen (" + porcentajeVolumen + "%): " + descuentoVolumen);
  console.log("Descuento membresia gold: " + descuentoGold);
  console.log("IVA (19%): " + iva);
  console.log("Envio: " + envio);
  console.log("TOTAL A PAGAR: " + totalFinal);
}

ejercicio4();