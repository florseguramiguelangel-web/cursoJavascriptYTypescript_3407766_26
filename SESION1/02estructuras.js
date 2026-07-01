//ciclos for, while, do-while
//1. Estructura for cuando se sabe cuantas veces repetir el ciclo

for (let i = 0; i < 5; i++) {

    console.log('Iteración de número:' , i);

}

//while
let intentos = 0;
const MAX_INTENTOS = 3;

while (intentos < MAX_INTENTOS){
    console.log('Intento', intentos+1, 'de' , MAX_INTENTOS);
    intentos++;
               
}