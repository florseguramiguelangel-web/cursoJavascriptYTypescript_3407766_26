function ejercicio6() {
  let inventario = [
    { nombre: "Laptop Dell",       precio: 3200000, stock: 12 },
    { nombre: "Mouse inalambrico", precio: 85000,   stock: 3 },
    { nombre: "Teclado mecanico",  precio: 245000,  stock: 0 },
    { nombre: "Monitor 24",        precio: 980000,  stock: 7 },
    { nombre: "Auriculares",       precio: 320000,  stock: 2 },
    { nombre: "Hub USB-C",         precio: 65000,   stock: 4 },
  ];

  let valorTotalInventario = 0;

  for (let producto of inventario) {
    valorTotalInventario = valorTotalInventario + (producto.precio * producto.stock);

    if (producto.stock === 0) {
      console.log(producto.nombre + " -> Agotado");
    } else if (producto.stock < 5) {
      console.log(producto.nombre + " -> Stock critico (" + producto.stock + " unidades)");
    } else {
      console.log(producto.nombre + " -> Stock normal (" + producto.stock + " unidades)");
    }
  }

  console.log("Valor total del inventario: " + valorTotalInventario);
}

ejercicio6();