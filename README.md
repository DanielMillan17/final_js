# Sistema web de seguimiento de mantenimiento

## Integrantes del grupo

* Daniel Esneider Millan Jimenez
* Duvier Mateo Toquica Arias
* Haider Moya Mosquera

## Programa de formación

* Análisis y Desarrollo de Software (ADSO) – CTMA – SENA
* **Ficha:** 3491227
* **Curso:** Programación con JavaScript

## Descripción del proyecto

Aplicación web desarrollada con HTML, CSS y JavaScript para registrar, clasificar y consultar solicitudes de mantenimiento de equipos tecnológicos, calculando automáticamente su prioridad según el nivel de afectación y el costo estimado del servicio.

## Flujo de ejecución del sistema

1. **Registro de solicitud:** El usuario ingresa el código único, nombre del equipo, tipo de equipo (`E01` a `E05`), horas estimadas y nivel de afectación (`1` a `5`). Al hacer clic en **Registrar solicitud**, el sistema valida que no haya campos vacíos, que el código no esté repetido (sin importar mayúsculas o minúsculas) y que las horas y el nivel sean números enteros válidos.
2. **Cálculo de prioridad y costo:** Si los datos son válidos, se obtiene la tarifa por hora según el tipo de equipo, se asigna la prioridad (`Baja` para niveles 1 y 2, `Media` para nivel 3, `Alta` para niveles 4 y 5) y se calcula el costo final aplicando un recargo del 15 % cuando la prioridad es `Alta`.
3. **Almacenamiento y actualización visual:** Cada solicitud se guarda como un objeto literal dentro del array principal `solicitudes` y se actualiza automáticamente la tabla de registros, la lista de equipos y los indicadores generales sin recargar la página.
4. **Consultas y reinicio:** El usuario puede filtrar las solicitudes por prioridad, buscar una solicitud específica por su código o eliminar todos los registros almacenados mediante el botón **Limpiar registros**.

## Funcionalidades principales

* **Registro y validaciones:** Control de campos obligatorios, códigos únicos, horas enteras mayores que cero y niveles de afectación enteros entre 1 y 5, mostrando mensajes informativos en pantalla.
* **Listado dinámico:** Visualización en tabla de código, equipo, tipo, horas, prioridad y costo final estimado.
* **Consultas con métodos de arrays:**
  * `map()`: Genera la lista con los nombres de todos los equipos registrados.
  * `filter()`: Filtra las solicitudes mostradas en la tabla según la prioridad seleccionada (`Todas`, `Baja`, `Media`, `Alta`).
  * `find()`: Busca una solicitud específica por su código y muestra su información completa o un mensaje si no existe.
* **Indicadores generales:** Calcula mediante un ciclo `for` y acumuladores el total de solicitudes registradas, cantidad de solicitudes de prioridad alta, total de horas estimadas y costo total estimado sobre la totalidad de los registros.
* **Limpieza de registros:** Restablece el array de solicitudes y los contadores de la interfaz a su estado inicial.

## Estructura de archivos



```
proyecto-final/
├── index.html
├── css/
│   └── estilos.css
├── js/
│   └── app.js
└── Readme.md
```