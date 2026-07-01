// Reporte semanal de ventas

const ventas = [
    { dia: "Lunes", vendedor: "carlos", unidades: 12, totalVendido: 350000 },
    { dia: "Martes", vendedor: "maria", unidades: 8, totalVendido: 220000 },
    { dia: "Miércoles", vendedor: "Pedro", unidades: 15, totalVendido: 450000 },
    { dia: "Jueves", vendedor: "carolina", unidades: 10, totalVendido: 280000 },
    { dia: "Viernes", vendedor: "luis", unidades: 18, totalVendido: 520000 }
];

// Total de la semana
function calcularTotalSemana(datos) {
    return datos.reduce((acumulado, venta) => {
        return acumulado + venta.totalVendido;
    }, 0);
}

// Día con mayor venta
function mejorDia(datos) {
    return datos.reduce((mayor, venta) => {
        return venta.totalVendido > mayor.totalVendido
            ? venta
            : mayor;
    });
}

// Días con más de 10 unidades
function diasDestacados(datos) {
    return datos.filter(venta => venta.unidades > 10);
}

// Reporte completo
function imprimirReporte() {

    const totalSemana = calcularTotalSemana(ventas);
    const diaMayorVenta = mejorDia(ventas);
    const destacados = diasDestacados(ventas);

    console.log("----- REPORTE SEMANAL -----");

    console.log(
        "Total vendido: $" +
        totalSemana.toLocaleString("es-CO")
    );

    console.log(
        "Mejor día: " +
        diaMayorVenta.dia +
        " ($" +
        diaMayorVenta.totalVendido.toLocaleString("es-CO") +
        ")"
    );

    console.log("\nDías destacados:");

    for (const dia of destacados) {
        console.log(
            dia.dia +
            " - " +
            dia.unidades +
            " unidades"
        );
    }
}

imprimirReporte();