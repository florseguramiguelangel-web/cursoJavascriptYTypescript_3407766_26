function ejercicio7() {
  let carrito = ["Laptop Dell", "Mouse inalambrico", "Teclado mecanico"];

  function mostrarCarrito() {
    if (carrito.length === 0) {
      console.log("Carrito vacio.");
      return;
    }
    console.log("Carrito (" + carrito.length + " items): [" + carrito.join(", ") + "]");
  }

  function agregarProducto(nombre) {
    carrito.push(nombre);
    console.log("Se agrego: " + nombre);
  }

  function eliminarUltimo() {
    if (carrito.length === 0) {
      console.log("El carrito ya esta vacio, no hay nada para eliminar.");
      return;
    }
    let eliminado = carrito.pop();
    console.log("Se elimino: " + eliminado);
  }

  function buscarProducto(nombre) {
    let posicion = carrito.indexOf(nombre);
    if (posicion === -1) {
      console.log(nombre + " no esta en el carrito");
    } else {
      console.log(nombre + " esta en la posicion " + posicion);
    }
  }

  function extraerPorcion(inicio, fin) {
    let porcion = carrito.slice(inicio, fin);
    console.log("Porcion extraida: [" + porcion.join(", ") + "]");
    return porcion;
  }

  mostrarCarrito();
  agregarProducto("Monitor 24");
  agregarProducto("Hub USB-C");
  mostrarCarrito();

  buscarProducto("Mouse inalambrico");
  buscarProducto("Camara web");

  extraerPorcion(1, 3);

  eliminarUltimo();
  mostrarCarrito();
}

ejercicio7();