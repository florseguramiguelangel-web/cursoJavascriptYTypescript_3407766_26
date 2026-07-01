//Calcular mensualidad de un afiliado

let nombre = "anderson quina";
let edad = 65;
let plan = 2;

let valorplan;
let nombreplan;

//determinar el plan usando switch
switch (plan) {
    case 1:
        valorplan = 80000;
        nombreplan = "basico";
        break;
    case 2:
        valorplan = 130000;
        nombreplan = "estandar";
        break;
    case 3:
        valorplan = 200000;
        nombreplan = "plan premiun"
        break;
    default:
        console.log("opcion no valida");
        process.exit();
}   

let descuento = 0;

if (edad < 18) {
    descuento = valorplan*0.20
} else if (edad >= 60 && edad <= 99) {
    descuento = valorplan*0.30
} else {
    descuento = 0
}

let valorfinal = valorplan-descuento;

console.log("----- RECIBO GIMNASIO -----");
console.log("nombre: ", nombre);
console.log("plan: ",nombreplan);
console.log("descuento: ", + descuento.toLocaleString("es-CO"));
console.log("valor final: $", + valorfinal.toLocaleString("es-CO"));

