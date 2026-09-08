function ejercicio2() {
  let precio = 150000;
  let stock = 5;

  let categoria = "";

  if (stock === 0) {
    categoria = "Agotado";
  } else if (precio < 20000) {
    categoria = "Economico";
  } else if (precio < 80000) {
    categoria = "Estandar";
  } else if (precio < 200000) {
    categoria = "Premium";
  } else {
    categoria = "Lujo";
  }

  console.log("Precio: " + precio);
  console.log("Stock: " + stock);
  console.log("Categoria: " + categoria);
}

ejercicio2();