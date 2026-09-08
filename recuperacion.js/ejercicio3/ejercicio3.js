function ejercicio3() {
  let usuarioRegistrado = "maria.lopez";
  let contrasenaRegistrada = "sena2024";
  let rolUsuario = "cajero";

  let usuarioIngresado = "maria.lopez";
  let contrasenaIngresada = "sena2024";

  if (usuarioIngresado === usuarioRegistrado && contrasenaIngresada === contrasenaRegistrada) {
    console.log("Acceso concedido");
    console.log("Bienvenido, rol: " + rolUsuario);
  } else {
    console.log("Usuario o contrasena incorrectos");
  }
}

ejercicio3();