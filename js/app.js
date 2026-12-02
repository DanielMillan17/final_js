let solicitudes = [];

const codigoInput = document.getElementById("codigo");
const equipoInput = document.getElementById("equipo");
const tipoSelect = document.getElementById("tipo");
const horasInput = document.getElementById("horas");
const nivelInput = document.getElementById("nivel");
const btnRegistrar = document.getElementById("btnRegistrar");
const mensaje = document.getElementById("mensaje");

const filtroPrioridad = document.getElementById("filtroPrioridad");
const buscarCodigo = document.getElementById("buscarCodigo");
const btnBuscar = document.getElementById("btnBuscar");
const resultadoBusqueda = document.getElementById("resultadoBusqueda");

const tablaSolicitudes = document.getElementById("tablaSolicitudes");
const nombresEquipos = document.getElementById("nombresEquipos");

const totalSolicitudes = document.getElementById("totalSolicitudes");
const totalAlta = document.getElementById("totalAlta");
const totalHoras = document.getElementById("totalHoras");
const costoTotal = document.getElementById("costoTotal");
const btnLimpiar = document.getElementById("btnLimpiar");

// Función 1: obtener tipo y tarifa por hora
function obtenerTarifa(tipo) {
    switch (tipo) {
        case "E01":
        return { nombreTipo: "Computador de escritorio", tarifa: 30000 };
        case "E02":
        return { nombreTipo: "Computador portátil", tarifa: 35000 };
        case "E03":
        return { nombreTipo: "Impresora", tarifa: 25000 };
        case "E04":
        return { nombreTipo: "Equipo de red", tarifa: 40000 };
        case "E05":
        return { nombreTipo: "Servidor", tarifa: 60000 };
        default:
        return { nombreTipo: "", tarifa: 0 };
    }
}

// Función 2: calcular prioridad y costo final
function calcularCosto(horas, tarifa, nivel) {
    let costoBase = horas * tarifa;
    let prioridad = "";
    let costoFinal = costoBase;

    if (nivel === 1 || nivel === 2) {
        prioridad = "Baja";
    } else if (nivel === 3) {
        prioridad = "Media";
    } else {
        prioridad = "Alta";
        costoFinal = costoBase * 1.15;
    }

    return {
        prioridad: prioridad,
        costoFinal: costoFinal
    };
}

function actualizarPantalla() {
    let prioridadSeleccionada = filtroPrioridad.value;
    let listaFiltrada = [];

    if (prioridadSeleccionada === "Todas") {
        listaFiltrada = solicitudes;
    } else {
        listaFiltrada = solicitudes.filter(function (item) {
        return item.prioridad === prioridadSeleccionada;
        });
    }

    let filas = "";
    if (listaFiltrada.length === 0) {
        filas = '<tr><td colspan="6">No hay solicitudes para mostrar.</td></tr>';
    } else {
        for (let i = 0; i < listaFiltrada.length; i++) {
        let s = listaFiltrada[i];
        filas += "<tr>";
        filas += "<td>" + s.codigo + "</td>";
        filas += "<td>" + s.equipo + "</td>";
        filas += "<td>" + s.nombreTipo + "</td>";
        filas += "<td>" + s.horas + "</td>";
        filas += "<td>" + s.prioridad + "</td>";
        filas += "<td>$" + s.costoFinal + "</td>";
        filas += "</tr>";
        }
    }
    tablaSolicitudes.innerHTML = filas;

    if (solicitudes.length === 0) {
        nombresEquipos.textContent = "Ninguno";
    } else {
        let soloNombres = solicitudes.map(function (item) {
        return item.equipo;
        });
        nombresEquipos.textContent = soloNombres.join(", ");
    }

    let cantSolicitudes = solicitudes.length;
    let cantAlta = 0;
    let sumaHoras = 0;
    let sumaCosto = 0;

    for (let i = 0; i < solicitudes.length; i++) {
        if (solicitudes[i].prioridad === "Alta") {
        cantAlta = cantAlta + 1;
        }
        sumaHoras = sumaHoras + solicitudes[i].horas;
        sumaCosto = sumaCosto + solicitudes[i].costoFinal;
    }

    totalSolicitudes.textContent = cantSolicitudes;
    totalAlta.textContent = cantAlta;
    totalHoras.textContent = sumaHoras;
    costoTotal.textContent = "$" + sumaCosto;
    }

btnRegistrar.addEventListener("click", function () {
    let codigo = codigoInput.value.trim().toUpperCase();
    let equipo = equipoInput.value.trim();
    let tipo = tipoSelect.value;
    let horas = Number(horasInput.value);
    let nivel = Number(nivelInput.value);

    if (codigo === "" || equipo === "" || tipo === "") {
        mensaje.textContent = "Debe llenar todos los campos obligatorios.";
        mensaje.className = "error";
        return;
    }

    let repetido = solicitudes.find(function (item) {
        return item.codigo.toUpperCase() === codigo.toUpperCase();
    });

    if (repetido) {
        mensaje.textContent = "Ya existe una solicitud con ese código.";
        mensaje.className = "error";
        return;
    }

    if (!Number.isInteger(horas) || horas <= 0) {
        mensaje.textContent = "Las horas deben ser un número entero mayor que 0.";
        mensaje.className = "error";
        return;
    }

    if (!Number.isInteger(nivel) || nivel < 1 || nivel > 5) {
        mensaje.textContent = "El nivel debe ser un número entero entre 1 y 5.";
        mensaje.className = "error";
        return;
    }

    let datosTipo = obtenerTarifa(tipo);
    let calculo = calcularCosto(horas, datosTipo.tarifa, nivel);

    let nuevaSolicitud = {
        codigo: codigo,
        equipo: equipo,
        tipo: tipo,
        nombreTipo: datosTipo.nombreTipo,
        horas: horas,
        nivel: nivel,
        prioridad: calculo.prioridad,
        costoFinal: calculo.costoFinal
    };

    solicitudes.push(nuevaSolicitud);

    codigoInput.value = "";
    equipoInput.value = "";
    tipoSelect.value = "";
    horasInput.value = "";
    nivelInput.value = "";

    mensaje.textContent = "Solicitud registrada correctamente.";
    mensaje.className = "ok";

        actualizarPantalla();
    });

filtroPrioridad.addEventListener("change", function () {
    actualizarPantalla();
});

btnBuscar.addEventListener("click", function () {
    let codigoBuscado = buscarCodigo.value.trim().toUpperCase();

if (codigoBuscado === "") {
    resultadoBusqueda.innerHTML = '<span class="error">Escriba un código para buscar.</span>';
    return;
}

let encontrada = solicitudes.find(function (item) {
    return item.codigo.toUpperCase() === codigoBuscado;
});

if (!encontrada) {
    resultadoBusqueda.innerHTML = '<span class="error">No se encontró la solicitud con código ' + codigoBuscado + ".</span>";
    } else {
    resultadoBusqueda.innerHTML =
        "<strong>Código:</strong> " + encontrada.codigo +
        " | <strong>Equipo:</strong> " + encontrada.equipo +
        " | <strong>Tipo:</strong> " + encontrada.nombreTipo +
        " | <strong>Horas:</strong> " + encontrada.horas +
        " | <strong>Prioridad:</strong> " + encontrada.prioridad +
        " | <strong>Costo:</strong> $" + encontrada.costoFinal;
    }
});

btnLimpiar.addEventListener("click", function () {
    solicitudes = [];
    resultadoBusqueda.innerHTML = "";
    filtroPrioridad.value = "Todas";
    mensaje.textContent = "Se eliminaron todas las solicitudes.";
    mensaje.className = "ok";
    actualizarPantalla();
});