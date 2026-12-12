# Plataforma de Eventos Académicos

Aplicación React para gestionar eventos universitarios, participantes e inscripciones. La interfaz consume una API REST de desarrollo basada en JSON Server.

## Requisitos

- Node.js 18 o superior
- npm

## Instalación y ejecución

```sh
npm install
```

Inicia la API y la aplicación en terminales separadas:

```sh
npm run api
npm run dev
```

- Aplicación: http://localhost:5173
- API: http://localhost:3001

## Funcionalidades

- Crear, buscar, editar y eliminar eventos.
- Registrar y consultar participantes.
- Inscribir participantes, validar duplicados y cupos, y consultar inscritos.
- Diseño responsive con estados de error y estados vacíos.

## Verificación

```sh
npm test -- --runInBand
npm run build
```

La documentación de arquitectura, experiencia de usuario, componentes, API y estrategia de pruebas está en [docs/DocumentoTecnico.md](./docs/DocumentoTecnico.md).
