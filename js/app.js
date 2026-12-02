let solicitudes = [];

const formSolicitud = document.getElementById("form-Solicitud");
const codigoInput = document.getElementById("codigo");
const equipoInput = document.getElementById("nombre-equipo");
const tipoSelect = document.getElementById("tipo-equipo");
const horasInput = document.getElementById("horas-estimadas");
const nivelInput = document.getElementById("nivel-afectacion");
const mensajeEstado = document.getElementById("mensaje-estado");

const filtroPrioridad = document.getElementById("filtro-prioridad"); 
const buscarCodigoInput = document.getElementById("buscar-codigo"); 
const btnBuscar = document.getElementById("btn-buscar");
const resultadoBusqueda = document.getElementById("resultado-busqueda");

const cuerpoTabla = document.getElementById("cuerpo-tabla");
const listaEquipos = document.getElementById("lista-equipos");


const indSolicitudes = document.getElementById("ind-total-solicitudes");
const indAlta = document.getElementById("ind-prioridad-alta");
const indhoras = document.getElementById("ind-total-horas");
const indCosto = document.getElementById("ind-costo-total");
const btnLimpiar = document.getElementById("btn-limpiar")

function obtenerTipoYTarifa(codigoTipo) {
    switch (codigoTipo) {
        case "E01":
            return {tipo: "Computador de escritorio", tarifa: 30000};
        case "E02":
            return {tipo: "Computador portátil", tarifa: 35000};
        case "E03":
            return {tipo: "Impresora", tarifa: 25000};
        case "E04":
            return {tipo: "Equipo de red", tarifa: 40000};
        case "E05":
            return {tipo: "Servidor", tarifa: 60000};
        default:
            return {tipo: "", tarifa: 0};
    }
}

function clacularPrioridadYCosto (horas, tarifa, nivel) {
    let costoBase = horas * tarifa;
    let prioridad = "";
    let costoFinal = costoBase;

    if (nivel === 1 || nivel === 2) {
        prioridad = "Baja"
    } else if (nivel === 3) {
        prioridad = "Media"
    } else {
        prioridad = "Alta";
        costoFinal = costoBase * 1.15;
    }

    return {
        prioridad: prioridad,
        costoFinal: costoFinal
    };
}

function validarFormulario (codigo, nombreEquipo, tipoCodigo, horas, nivel) {
    if (codigo === "" || nombreEquipo === "" || tipoCodigo === "") {
        return "Completa todos los campos obligatorios. "
    }
    
    let existe = solicitudes.find(function (item) {
        return item.codigo.toLowerCase() === codigo.toLowerCase();
    });

    if (existe) {
        return "Ya existe una Solicitud con el código " + codigo + "."
    }

    if (!Number.isInteger(horas) || horas <= 0) {
        return "Las horas estimadas deben ser un numero entero mayor que cero.";
    }

    if (!Number.isInteger(nivel) || nivel < 1 || nivel > 5) {
        return "El nivel de afectación debe ser un número entero entre 1 y 5.";
    }

    return "";
}

function mostrarSolicitudes() {
    let seleccion = filtroPrioridad.value;
    let registrosAmostrar = [];

    if (seleccion  === "Todas") {
        registrosAmostrar = solicitudes;
    } else {
        registrosAmostrar = solicitudes.filter(function (item) {
            return item.prioridad === seleccion;
        });
    }

    let filasHtml = "";

    if (registrosAmostrar.length === 0) {
        filasHtml = '<tr><td colspan="6" class="vacio"> No hay solicitudespara mostrar.</td></tr>';
    } else {
        for (let i = 0; i < registrosAmostrar.length; i++) {
            let s =registrosAmostrar[i];
            filasHtml +=
            "<tr>" + 
            "<td>" + s.codigo + "</td>" +
            "<td>" + s.nombreEquipo + "</td>" +
            "<td>" + s.tipoEquipo + "</td>" +
            "<td>" + s.horas + "</td>" +
            '<td><span class="badge badge-' + s.prioridad.toLowerCase() + '">' + s.prioridad + "</span></td>" +
        "<td>$" + s.costoFinal.toLocaleString("es-CO") + "</td>" +
        "</tr>";
    }
  }

  cuerpoTabla.innerHTML = filasHtml;

  if (solicitudes.length === 0) {
    listaEquipos.textContent = "Sin equipos registrados aún.";
  } else {
    let nombres = solicitudes.map(function (item) {
      return item.nombreEquipo;
    });
    listaEquipos.textContent = nombres.join(", ");
  }

  let totalSolicitudes = solicitudes.length;
  let totalAlta = 0;
  let totalHoras = 0;
  let costoTotal = 0;

  for (let i = 0; i < solicitudes.length; i++) {
    let actual = solicitudes[i];
    if (actual.prioridad === "Alta") {
      totalAlta += 1;
    }
    totalHoras += actual.horas;
    costoTotal += actual.costoFinal;
  }

  indSolicitudes.textContent = totalSolicitudes;
  indAlta.textContent = totalAlta;
  indHoras.textContent = totalHoras;
  indCosto.textContent = "$" + costoTotal.toLocaleString("es-CO");
}

formSolicitud.addEventListener("submit", function (evento) {
  evento.preventDefault();

  let codigo = codigoInput.value.trim();
  let nombreEquipo = equipoInput.value.trim();
  let tipoCodigo = tipoSelect.value;
  let horas = Number(horasInput.value);
  let nivel = Number(nivelInput.value);

  let error = validarFormulario(codigo, nombreEquipo, tipoCodigo, horas, nivel);
  if (error !== "") {
    mensajeEstado.textContent = error;
    mensajeEstado.className = "mensaje error";
    return;
  }

  let infoTipo = obtenerTipoYTarifa(tipoCodigo);
  let calculo = calcularPrioridadYCosto(horas, infoTipo.tarifa, nivel);

  let nuevaSolicitud = {
    codigo: codigo,
    nombreEquipo: nombreEquipo,
    tipoCodigo: tipoCodigo,
    tipoEquipo: infoTipo.tipo,
    horas: horas,
    nivel: nivel,
    prioridad: calculo.prioridad,
    costoFinal: calculo.costoFinal
  };

  solicitudes.push(nuevaSolicitud);
  formSolicitud.reset();
  mensajeEstado.textContent = "Solicitud " + codigo + " registrada correctamente.";
  mensajeEstado.className = "mensaje exito";
  mostrarSolicitudes();
});

filtroPrioridad.addEventListener("change", function () {
  mostrarSolicitudes();
});

btnBuscar.addEventListener("click", function () {
  let codigoBuscado = buscarCodigoInput.value.trim();
  resultadoBusqueda.innerHTML = "";

  if (codigoBuscado === "") {
    resultadoBusqueda.innerHTML = '<div class="tarjeta-detalle mensaje error">Ingresa un código para buscar.</div>';
    return;
  }

  let encontrada = solicitudes.find(function (item) {
    return item.codigo.toLowerCase() === codigoBuscado.toLowerCase();
  });

  if (!encontrada) {
    resultadoBusqueda.innerHTML = '<div class="tarjeta-detalle mensaje error">No se encontró ninguna solicitud con el código "' + codigoBuscado + '".</div>';
    return;
  }

  resultadoBusqueda.innerHTML =
    '<div class="tarjeta-detalle">' +
    "<strong>Código:</strong> " + encontrada.codigo + " | " +
    "<strong>Equipo:</strong> " + encontrada.nombreEquipo + " (" + encontrada.tipoEquipo + ") | " +
    "<strong>Horas:</strong> " + encontrada.horas + " | " +
    "<strong>Prioridad:</strong> " + encontrada.prioridad + " | " +
    "<strong>Costo final:</strong> $" + encontrada.costoFinal.toLocaleString("es-CO") +
    "</div>";
});

btnLimpiar.addEventListener("click", function () {
  solicitudes = [];
  resultadoBusqueda.innerHTML = "";
  filtroPrioridad.value = "Todas";
  mensajeEstado.textContent = "Todos los registros fueron eliminados.";
  mensajeEstado.className = "mensaje exito";
  mostrarSolicitudes();
});

mostrarSolicitudes(); 