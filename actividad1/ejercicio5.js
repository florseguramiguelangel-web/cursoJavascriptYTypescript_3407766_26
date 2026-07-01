// Retiro de dinero de una cuenta

let nombre = "tomas alvarez";
let saldo = 350000;
let retiro = 120000;

// Función que procesa el retiro
function procesarRetiro(nombre, saldo, retiro) {

    if (retiro <= 0) {
        return {
            exito: false,
            mensaje: "El monto debe ser mayor a cero"
        };
    }

    if (saldo >= retiro) {

        return {
            exito: true,
            nombre: nombre,
            saldoAnterior: saldo,
            montoRetirado: retiro,
            nuevoSaldo: saldo - retiro
        };

    } else {

        return {
            exito: false,
            faltante: retiro - saldo
        };

    }

}

let resultado = procesarRetiro(nombre, saldo, retiro);

console.log("----- RETIRO -----");

if (resultado.exito) {

    console.log("Asociado:", resultado.nombre);

    console.log(
        "Saldo anterior: $" +
        resultado.saldoAnterior.toLocaleString("es-CO")
    );

    console.log(
        "Monto retirado: $" +
        resultado.montoRetirado.toLocaleString("es-CO")
    );

    console.log(
        "Nuevo saldo: $" +
        resultado.nuevoSaldo.toLocaleString("es-CO")
    );

} else {

    if (resultado.mensaje) {

        console.log(resultado.mensaje);

    } else {

        console.log(
            "Saldo insuficiente. Le faltan $" +
            resultado.faltante.toLocaleString("es-CO")
        );

    }

}