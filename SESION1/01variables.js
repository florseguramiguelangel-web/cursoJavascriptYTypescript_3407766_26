console.log("hola aprendices sena");

/*sesion variables */
let edad = 25; //let declara una variable
edad = 30;
//let edad = 20;
let nombre = "andres";
console.log(nombre);

const PI=3.141598; // const mantiene el valor en todo el programa 
console.log(PI);
//number numerico o decimal
let entero=50;
let decimal=31.40;
let negativo=-21;
console.log("numero entero: ", entero);

//boolean solo tiene dos estados falso o verdadero
let estadoactivo=true;
let estadoinactivo=false;

//null ausencia instrumental del valor
const resultado=null;

//undefined variable declarada sin valor asignado 
let sinvalor;
console.log(sinvalor);

//typeof - tipo de valor 
console.log(typeof -21);
console.log(typeof "andres");

/*3. operadores aritmeticos*/
let a = 20;
let b = 20;
console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);
console.log(a%b);
console.log(a**b);


console.log(5 == "5");
console.log(5 === "5");
console.log(5 !=="5");
console.log(10 > 5);
console.log(3 <= 3);  

//operadores logicos
console.log("operadores logicos");
let email = "andres@gmail.com";
let pass = "andres123";
console.log(false && false); //si correo es V y password V entonces ingreso
console.log(true || false);//OR almenos una condicion es verdadera
console.log(!true);//NOT niega el valor !

//operadores de asignacion
console.log("operadores de asignacion");

let contador=0;
contador=contador+4;
contador +=4
contador -=4
contador ++; //incremento en 1
contador --; //decremento en 1
console.log(contador);

//estructuras condicionales
//if else
let temperatura=36;

//si la temperatura es mayor a 35 grados entonces es un clima calido
if(temperatura > 35){
    console.log("Es un clima calido");
    //temperatura es menor a 35 grados entonces es un clima templado
}else if (temperatura >25){
    console.log("Es un clima templado");
}else if (temperatura <15){
    console.log("Es un clima frio");
}

//switch case
switch(dia){
    case "lunes":
    case "martes":
    case "miercoles":
    case "jueves":
    case "viernes":
        console.log("Es un día laboral", dia);
        break;
    case "sabado":
    case "domingo":
        console.log("fin de semana");
        break;
}

//operador ternario es la simplificacion de un if else
let edad2=17;
let tarjetaCredito= edad2 >= 18 ? "acceso permitido" : "acceso denegado";
console.log(tarjetaCredito);

let mensaje;
if(edad2 >= 18){
    mensaje="mayor de edad";
}else{
    mensaje="menor de edad";
}
console.log(mensaje);

//ejercicio: si nota esta entre 1 y 70 deficiente sino si esta entre 70 y 100 aprobado
let nota=75;
let respuesta = !nota >= 70 ? "deficiente" : "aprovado";
console.log(respuesta);