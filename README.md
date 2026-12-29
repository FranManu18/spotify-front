# 🎵 Spotify Full Stack – Frontend (React)

¡Bienvenido! Este proyecto es la capa de presentación de una aplicación web full stack inspirada en **Spotify**, integrada con una API REST construida sobre **Spring Boot + PostgreSQL** (*Spotify Database Project - PostgreSQL*).

El objetivo principal es demostrar la integración completa entre un modelo relacional con claves primarias compuestas y relaciones N:M, una API REST y una interfaz de usuario SPA capaz de gestionar artistas, canciones, usuarios, playlists y colaboraciones (`Feats`) con operaciones **CRUD, búsqueda y paginación**.

---

## 🧩 Módulos Implementados

La aplicación se organiza en vistas navegables desde `src/App.jsx` mediante estado (`vista`), sin necesidad de react-router:

| Módulo | Vistas / Componentes | Funcionalidades principales |
| :--- | :--- | :--- |
| **👨‍🎤 Artistas** | `ArtistaList`, `ArtistaCard`, `ArtistaForm`, `ArtistaDetalle` | Alta, edición y borrado; búsqueda por nombre; detalle con métricas, canciones propias y **Featurings**; paginación del backend (`3` por página). |
| **🎧 Canciones** | `CancionList`, `CancionCard`, `CancionForm`, `CancionDetalle` | Alta, edición y borrado dentro del detalle del artista; búsqueda filtrada por artista; detalle con duración y reproducciones; paginación local. |
| **📂 Playlists** | `PlaylistList`, `PlaylistCard`, `PlaylistForm`, `PlaylistDetalle` | Alta con **selector de usuarios**, edición y borrado; visualización de “Creada por…”; agregar/quitar canciones existentes; paginación del backend. |
| **👤 Usuarios** | `UsuarioList`, `UsuarioCard`, `UsuarioForm`, `UsuarioDetalle` | Alta, edición y borrado; búsqueda y paginación propias; detalle con el listado de playlists del usuario (editar, borrar y paginación local). |
| **🎙️ Featurings** | Sección en `ArtistaDetalle` | Lista las canciones de otros artistas donde el artista participó como invitado (`idFeat`), con nombre del artista principal, acceso al detalle de la canción y opción de quitar el feat. |
| **🔢 Paginación** | `components/Artista/Paginacion.jsx` | Componente reutilizado en artistas, playlists y usuarios; oculta el control cuando `totalPaginas <= 1`. |

---

## 🔌 Integración con la API

Todas las llamadas HTTP se centralizan en `src/services/api.js`, apuntando a `http://localhost:8081`. Los nombres con espacios o caracteres especiales se codifican con `encodeURIComponent`, y los errores del servidor se enriquecen con el mensaje devuelto por el backend (`lanzarError`).

### 👨‍🎤 Artistas (`/artista`)
| Función | Método / Endpoint | Uso en la UI |
| :--- | :--- | :--- |
| `getArtistas()` | `GET /artista` | Resolver nombres y mapas `id -> nombre` |
| `getArtistasPaginado(page, size)` | `GET /artista/paginado` | Listado principal paginado |
| `buscarArtistas(nombre)` | `GET /artista/buscar?nombre=` | Buscador de artistas |
| `crearArtista(artista)` | `POST /artista` | Formulario de alta |
| `actualizarArtista(id, artista)` | `PUT /artista/{id}` | Formulario de edición |
| `borrarArtista(id)` | `DELETE /artista/{id}` | Botón “Borrar” con confirmación |

### 🎧 Canciones (`/cancion`)
| Función | Método / Endpoint | Uso en la UI |
| :--- | :--- | :--- |
| `getCanciones()` / `getCancionesDeArtista(id)` | `GET /cancion` | Catálogo y filtrado por artista |
| `getCancionPorClave(idArtista, nombre)` | `GET /cancion/{idArtista}/{nombre}` | Consulta por clave compuesta |
| `buscarCancion(nombre)` | `GET /cancion/{nombre}` | Buscador dentro de `ArtistaDetalle` |
| `crearCancion(cancion)` | `POST /cancion` | Alta de tracks |
| `actualizarCancion(idArtista, nombre, cancion)` | `PUT /cancion/{idArtista}/{nombre}` | Edición por clave compuesta |
| `borrarCancion(idArtista, nombre)` | `DELETE /cancion/{idArtista}/{nombre}` | Borrado por clave compuesta |

### 📂 Playlists y canciones de playlist (`/lista`, `/listaCancion`)
| Función | Método / Endpoint | Uso en la UI |
| :--- | :--- | :--- |
| `getPlaylists()` | `GET /lista` | Filtrar playlists por usuario en `UsuarioDetalle` |
| `getPlaylistsPaginado(page, size)` | `GET /lista/paginado` | Listado principal paginado |
| `buscarPlaylists(nombre)` | `GET /lista/buscar?nombre=` | Buscador de playlists |
| `crearPlaylist(idUsuario, playlist)` | `POST /lista/{idUsuario}` | Alta con dueño seleccionado |
| `actualizarPlaylist(id, idUsuario, playlist)` | `PUT /lista/{id}/{idUsuario}` | Edición respetando la PK compuesta |
| `borrarPlaylist(id, idUsuario)` | `DELETE /lista/{id}/{idUsuario}` | Borrado de playlist |
| `getCancionesDePlaylist(idLista, idUsuario)` | `GET /listaCancion/lista/{idLista}/{idUsuario}` | Contenido de una playlist |
| `agregarCancionAPlaylist(...)` | `POST /listaCancion/{idLista}/{idUsuario}/{nombreCancion}/{idArtista}` | Selector inline de canciones |
| `quitarCancionDePlaylist(...)` | `DELETE /listaCancion/{idLista}/{idUsuario}/{nombreCancion}/{idArtista}` | Botón “Quitar” |

### 👤 Usuarios (`/usuario`)
| Función | Método / Endpoint | Uso en la UI |
| :--- | :--- | :--- |
| `getUsuarios()` | `GET /usuario` | Mapa `id -> nombre` para “Creada por…” y selector del `PlaylistForm` |
| `getUsuariosPaginado(page, size)` | `GET /usuario/paginado` | Listado principal paginado |
| `buscarUsuarios(nombre)` | `GET /usuario/buscar?nombre=` | Buscador de usuarios |
| `crearUsuario(usuario)` | `POST /usuario` | Alta de usuarios |
| `actualizarUsuario(id, usuario)` | `PUT /usuario/{id}` | Edición de usuarios |
| `borrarUsuario(id)` | `DELETE /usuario/{id}` | Borrado con confirmación |

### 🎙️ Colaboraciones (`/featCancion`)
| Función | Método / Endpoint | Uso en la UI |
| :--- | :--- | :--- |
| `getCancionesConFeat(idFeat)` | `GET /featCancion/feat/{idFeat}` | Sección “Featurings” del artista |
| `getFeatsDeCancion(idArtista, nombre)` | `GET /featCancion/cancion/{idArtista}/{nombre}` | Disponible en `api.js` para consultar invitados de una canción |
| `agregarFeat(idArtista, nombre, idFeat)` | `POST /featCancion/{idArtista}/{nombre}/{idFeat}` | Disponible en `api.js` para alta de colaboración |
| `quitarFeat(idArtista, nombre, idFeat)` | `DELETE /featCancion/{idArtista}/{nombre}/{idFeat}` | Botón “Quitar” en `ArtistaDetalle` |

---

## 🎨 Diseño y Experiencia de Usuario

* **Tema oscuro estilo Spotify** aplicado en `src/index.css` y `src/App.css`, con navegación superior y botones de vista activa (`.activo`).
* **Formularios reutilizables**: `ArtistaForm`, `CancionForm`, `PlaylistForm` y `UsuarioForm` comparten el patrón `formDesde(...)`, validación de campos, estado `enviando` y `onGuardado` / `onCancelar`.
* **Claves compuestas en el front**: `key` de cada playlist y canción combina sus identificadores (por ejemplo `${idUsuario}-${id}` o `${idArtista}-${nombre}`), y el selector de usuario del `PlaylistForm` se deshabilita al editar porque `idUsuario` es parte de la clave.
* **Resolución de nombres en el cliente**: los nombres de usuarios y artistas principales se obtienen con `getUsuarios()` / `getArtistas()` y se mapean con `Object.fromEntries(...)`, sin modificar los DTO del backend.
* **Normalización de respuestas**: las filas de `ListaCancion` llegan con `nombreCancion` y se convierten a `nombre` para reutilizar `CancionList` / `CancionCard`.
* **Recarga controlada**: un contador `version` en `App.jsx` (y en los detalles) permite volver a consultar la API después de crear, editar o borrar, manteniendo los estados de paginación separados por vista.

---

## 🚀 Puesta en Marcha

### Requisitos
* **Node.js** (versión 20 o superior) y **npm**
* API backend de Spotify ejecutándose en `http://localhost:8081` (ver repositorio *Spotify Database Project - PostgreSQL*)
* Base de datos PostgreSQL cargada con `01_estructura.sql` y `02_data.sql`

### Instalación y ejecución
```bash
npm install
npm run dev
```

Abrir [http://localhost:5173](http://localhost:5173) en el navegador.

### Scripts disponibles
| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Inicia el servidor de desarrollo Vite con HMR |
| `npm run build` | Genera el bundle de producción en `dist/` |
| `npm run preview` | Previsualiza el build de producción |
| `npm run lint` | Ejecuta ESLint sobre el código fuente |

> 💡 *Nota: Si el backend corriera en otro puerto, actualizá la constante `BASE_URL` en `src/services/api.js`.*

---

## 📂 Estructura del Repositorio

```plaintext
spotify-front/
├── public/                         # Archivos estáticos
├── src/
│   ├── main.jsx                    # Punto de entrada de React
│   ├── App.jsx                     # Navegación, estados, efectos y handlers globales
│   ├── index.css / App.css         # Estilos globales (tema oscuro estilo Spotify)
│   ├── services/
│   │   └── api.js                  # Cliente fetch centralizado hacia la API REST
│   └── components/
│       ├── Artista/                # Paginacion.jsx, ArtistaList, ArtistaCard, ArtistaForm, ArtistaDetalle
│       ├── Cancion/                # CancionList, CancionCard, CancionForm, CancionDetalle
│       ├── Playlist/               # PlaylistList, PlaylistCard, PlaylistForm, PlaylistDetalle
│       └── Usuario/                # UsuarioList, UsuarioCard, UsuarioForm, UsuarioDetalle
├── index.html
├── package.json                    # Dependencias y scripts (React 19 + Vite 8)
├── eslint.config.js
└── README.md                       # Documentación del proyecto
```

---

## 🧠 Decisiones de Implementación

* **Paginación híbrida**: los listados principales de artistas, playlists y usuarios usan paginación del backend (`TAMANIO_PAGINA = 3`); los listados dentro de los detalles (canciones del artista, playlists del usuario) se paginan localmente en el front reutilizando `Paginacion.jsx`.
* **Navegación con estado**: se optó por un estado `vista` en `App.jsx` en lugar de react-router, manteniendo la aplicación como una SPA simple sin dependencias extra.
* **Consulta optimizada de Featurings**: en `ArtistaDetalle` se resuelven en paralelo los feats, artistas y canciones con `Promise.all`, construyendo mapas `nombrePorId` y `cancionPorClave` para evitar una request por cada colaboración.
* **Orden de vistas de detalle**: `CancionDetalle` se evalúa antes que `PlaylistDetalle` / `ArtistaDetalle`, ya que estos setean `cancionSeleccionada` al hacer click en una canción.
* **Duración**: se maneja como texto `HH:MM:SS`, formateándolo en las tarjetas y detalles para mostrar `M:SS` o `H:MM:SS` según corresponda.

---

## 🛠️ Tecnologías Utilizadas

* **React 19** (Componentes funcionales, `useState`, `useEffect`)
* **Vite 8** (Build y servidor de desarrollo)
* **JavaScript** (ES Modules) y **Fetch API** para consumo de REST
* **CSS** (tema oscuro personalizado estilo Spotify)
* **ESLint** (reglas de calidad de código)
* **Integración con:** Spring Boot 3 / Java / PostgreSQL / Swagger OpenAPI (repositorio backend)

---

**Proyecto desarrollado como parte del proceso de formación profesional en bases de datos relacionales, integrando base de datos, API REST y frontend.**
