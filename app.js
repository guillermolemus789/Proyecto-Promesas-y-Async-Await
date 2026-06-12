const mesasTotales = 10;

function verificarDisponibilidad(mesasSolicitadas) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (mesasSolicitadas <= mesasTotales) {
                resolve();
            } else {
                reject(new Error("No hay suficientes mesas disponibles."));
            }
        }, 1000);
    });
}

function enviarConfirmacionReserva(nombreCliente) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const exito = Math.random() > 0.3;
            if (exito) {
                resolve(`Correo de confirmación enviado exitosamente a ${nombreCliente}.`);
            } else {
                reject(new Error("Fallo en el sistema de correos."));
            }
        }, 1000);
    });
}

async function hacerReserva(nombreCliente, mesasSolicitadas) {
    try {
        await verificarDisponibilidad(mesasSolicitadas);
        const mensaje = await enviarConfirmacionReserva(nombreCliente);
        console.log(`[ÉXITO] Reserva de ${nombreCliente}: ${mensaje}`);
    } catch (error) {
        console.error(`[ERROR] Reserva de ${nombreCliente}: ${error.message}`);
    }
}

async function ejecutarPruebas() {
    await hacerReserva("Dither", 2);
    await hacerReserva("Emiliano", 15);
    await hacerReserva("Julián", 4);
    await hacerReserva("Darío", 1);
}

ejecutarPruebas();