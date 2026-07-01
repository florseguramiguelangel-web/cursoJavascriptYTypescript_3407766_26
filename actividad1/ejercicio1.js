// programa para calcular el costo de envio de un paquete

//pedir datos al usuario
let nombre = "miguel angel flor";
let peso = 4.5;
let ciudad = "popayan";

//determinar la tarifa base segun el peso
let tarifabase;

if (peso<2) {
    tarifabase = 8000;
} else if (peso<=5){
    tarifabase = 15000;
} else {
    tarifabase = 25000;
}

//aplicar recargo si la ciudad es bogota usando operador ternario
let recargo = ciudad.toLowerCase() === "popayan" || ciudad.toLowerCase() === "popayan" ? 5000 : 0;

//calcular total
let total_pagar = tarifabase+recargo;

//mostrar rersultado
console.log("\n----- DETALLE DEL ENVIO -----");
console.log("cliente:", nombre);
console.log("ciudad:", ciudad);
console.log("peso:", peso,"kg");
console.log("tarifa base: $"+ tarifabase.toLocaleString("es-CO"));
console.log("recargo: $"+recargo.toLocaleString("es-CO"));
console.log("total a pagar: $"+ total_pagar.toLocaleString("es-CO"));
