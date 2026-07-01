const estudiantes = [
    {nombre: "pedro", nota: 4.5},
    {nombre: "nicol", nota: 3.2},
    {nombre: "andrea", nota: 5.0},
    {nombre: "luisa", nota: 5.0},
    {nombre: "mariana", nota: 2.8},
    {nombre: "carlos", nota: 3.7},
];
let sumanotas = 0;
let aprobados = 0;
let notaalta = estudiantes[0].nota;
let notabaja = estudiantes[0].nota;

for (const estudiante of estudiantes) {
    let estado;
    if (estudiante.nota >= 3.5) {
        estado = "aprobado";
        aprobados++;
    } else {
        estado = "reprobado"
    }

    console.log(estudiante.nombre +"- nota: "+ estudiante.nota+"-"+ estado);
    sumanotas += estudiante.nota;
    if (estudiante.nota > notaalta) {
    notaalta = estudiante.nota;
    } 
    if (estudiante.nota < notabaja) {
    notabaja =estudiante.nota;
    }
}
let promedio = sumanotas/estudiantes.length;

console.log("---- RESUMEN ----");
console.log("promedio de grupo: ", promedio.toFixed(2));
console.log("nota mas alta: ",notaalta);
console.log("nota mas baja: ",notabaja);
console.log("aprobados:", aprobados);


