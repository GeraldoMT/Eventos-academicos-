# Plataforma de Eventos Académicos

## Datos del proyecto

- **Autor:** Geraldo Luis Mandujano Torres
- **Tipo:** Proyecto académico frontend
- **Repositorio GitHub:** [GeraldoMT/Eventos-academicos-](https://github.com/GeraldoMT/Eventos-academicos-)
- **Tecnologías:** React, React Router, Axios, Bootstrap, Jest y React Testing Library

## 1. Resumen

La Plataforma de Eventos Académicos permite administrar actividades universitarias y las personas que participan en ellas. La interfaz permite crear, consultar, buscar, editar y eliminar eventos; registrar participantes; e inscribir participantes en eventos, mostrando las personas inscritas y la disponibilidad de cupos.

La aplicación está desarrollada como una SPA con React. Consume una API REST local construida con JSON Server y utiliza pruebas automatizadas con Jest y React Testing Library.

## 2. Arquitectura del proyecto

La solución separa la interfaz, las páginas, los componentes compartidos y el acceso a datos:

```text
src/
├── App.jsx                    Rutas y navegación principal
├── main.jsx                   Montaje de React, Router y estilos
├── styles.css                 Estilos globales y responsive
├── components/
│   ├── Alerta.jsx             Presentación de errores
│   ├── Formulario.jsx         Formulario reutilizable
│   └── Tabla.jsx              Tabla reutilizable
├── pages/
│   ├── Eventos.jsx            Gestión y búsqueda de eventos
│   ├── Participantes.jsx      Alta y consulta de participantes
│   └── Inscripciones.jsx      Alta de inscripciones y consulta de cupos
└── services/
    ├── api.js                 Cliente Axios y recursos REST
    ├── reglas.js              Reglas de inscripción
    └── useDatos.js            Carga, actualización y errores de datos

db.json                        Datos persistidos por JSON Server
src/__tests__/app.test.jsx     Pruebas de reglas, componentes y flujos
```

### Flujo de datos

1. Las páginas consumen los recursos exportados por `services/api.js`.
2. Axios realiza solicitudes HTTP al servidor REST.
3. El hook `useDatos` carga la colección inicial y vuelve a cargarla después de una operación exitosa.
4. React actualiza los formularios, listados y resumen de cupos usando el estado recibido.
5. Los errores de carga u operación se muestran mediante una alerta visible.

## 3. Experiencia de usuario e interfaz

La interfaz usa un tema oscuro con acentos dorados y tipografía serif en los encabezados, inspirado en la referencia visual proporcionada. Las tarjetas separan las tareas y los datos relacionados para facilitar la lectura.

- Navegación persistente entre Eventos, Participantes e Inscripciones.
- Formularios con etiquetas asociadas a sus controles.
- Mensajes de estado vacíos y errores explícitos.
- Búsqueda de eventos por título, tipo o lugar.
- Resumen visual de inscritos, capacidad y lugares disponibles.
- Diseño adaptable: las columnas pasan a una sola columna en pantallas pequeñas; los ornamentos decorativos se ocultan en móvil para evitar desbordamiento horizontal.
- Controles de inscripción identificables por sus etiquetas, y barra de cupos con atributos accesibles de progreso.

## 4. Componentes React

| Componente | Responsabilidad |
| --- | --- |
| `App` | Define las rutas y la navegación principal con React Router. |
| `Formulario` | Renderiza campos configurables, valida campos obligatorios y entrega los valores al callback de guardado. |
| `Tabla` | Presenta colecciones de datos y acciones opcionales por fila. |
| `Alerta` | Muestra los mensajes de error con semántica de alerta. |
| `Eventos` | Registra, busca, edita y elimina eventos. |
| `Participantes` | Registra y consulta participantes. |
| `Inscripciones` | Valida y registra inscripciones; filtra participantes por evento y calcula ocupación. |
| `useDatos` | Centraliza la carga y recarga de colecciones y los errores de operaciones. |

## 5. Integración con la API

El cliente Axios está configurado para `http://localhost:3001`. JSON Server utiliza `db.json` como almacenamiento de desarrollo.

| Recurso | Operaciones usadas |
| --- | --- |
| `/eventos` | `GET` colección, `POST` crear, `PUT /:id` actualizar y `DELETE /:id` eliminar. |
| `/participantes` | `GET` colección y `POST` crear. |
| `/inscripciones` | `GET` colección y `POST` crear. |

### Modelo de datos

```json
{
  "eventos": [{ "id": 1, "titulo": "Taller de React", "tipo": "Taller", "fecha": "2027-01-15", "lugar": "Laboratorio 3", "cupo": "30" }],
  "participantes": [{ "id": 1, "nombre": "Ana Torres", "correo": "ana@uni.edu", "rol": "Estudiante" }],
  "inscripciones": [{ "id": 1, "eventoId": 1, "participanteId": 1 }]
}
```

Los identificadores de evento y participante relacionan una inscripción con sus entidades. Antes de crear una inscripción, `validarInscripcion` comprueba que se hayan seleccionado ambos elementos, que no exista una inscripción duplicada y que queden cupos disponibles.

## 6. Pruebas y calidad

Las pruebas se encuentran en `src/__tests__/app.test.jsx`. Jest ejecuta el entorno JSDOM; React Testing Library y `user-event` simulan interacciones como lo haría una persona.

| Caso | Nivel | Verificación |
| --- | --- | --- |
| Reglas de inscripción | Unitario | Inscripción válida, duplicada y evento sin cupos. |
| Búsqueda de eventos | Componente | El filtro actualiza los registros visibles. |
| Alta de evento | Integración de componente | Los campos del formulario se envían a la API con los valores esperados. |
| Edición y eliminación | Integración de componente | Se invocan las operaciones de actualización y eliminación con el identificador correcto. |
| Alta de participante | Integración de componente | Se envían nombre, correo y rol a la API. |
| Inscripción | Funcional | La selección de evento y participante genera una solicitud de inscripción. |
| Error de API | Componente | Se informa al usuario cuando falla la carga. |

Los servicios se simulan en estas pruebas para verificar de forma determinista los componentes y los flujos de interfaz. La integración con JSON Server se puede comprobar manualmente ejecutando la aplicación y la API en terminales separadas.

## 7. Instalación y ejecución

Se requiere Node.js 18 o superior.

```sh
npm install
```

Iniciar la API en una terminal:

```sh
npm run api
```

Iniciar la aplicación en otra terminal:

```sh
npm run dev
```

Ejecutar pruebas y compilación:

```sh
npm test -- --runInBand
npm run build
```

La aplicación se sirve en `http://localhost:5173` y la API en `http://localhost:3001`.

## 8. Referencias

- Coppola, M. (2023). *Desarrollo web: qué es, etapas y principales lenguajes*. HubSpot. https://blog.hubspot.es/website/que-es-desarrollo-web
- Cibertuto. (2022, 26 de diciembre). *Desarrollo de aplicaciones web* [Video]. YouTube. https://youtu.be/qcak7aNuySU?list=PLAZGLwrkAAZ0ScjZEoYAx0GjrGDWj62Gd
