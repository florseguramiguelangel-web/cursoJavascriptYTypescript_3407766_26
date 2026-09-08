function ejercicio1() {
  let precio = 100000;
  let descuento = 60;

  let montoDescuento = precio * descuento / 100;
  let precioFinal = precio - montoDescuento;

  console.log("Precio original: " + precio);
  console.log("Descuento: " + descuento + "%");
  console.log("Precio final: " + precioFinal);

  if (descuento > 50) {
    console.log("Advertencia: el descuento supera el 50%");
  }
}

ejercicio1();