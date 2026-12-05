🐾 TiendaDeMascotas - Frontend (React)
Este repositorio contiene el código fuente del Frontend para la plataforma TiendaDeMascotas (Proyecto LevelUp). Esta aplicación web fue desarrollada con React y consume las APIs REST de los tres microservicios del backend para ofrecer una experiencia de compra fluida y un panel de administración completo.

🏗️ Funcionalidades Principales
Módulo Cliente: Catálogo de productos dinámico, buscador, filtro por categorías, carrito de compras (con persistencia en localStorage), y flujo completo de Checkout.

Módulo Autenticación: Registro e Inicio de sesión validado con RUT y dominios de correo permitidos. Protección de rutas según el rol del usuario (ADMIN, VENDEDOR, CLIENTE) mediante JWT.

Módulo Administrador: Dashboard con métricas de ventas, gestión de inventario (CRUD de productos), visualización de alertas de stock crítico y gestión de usuarios.

🛠️ Tecnologías Utilizadas
Librería Principal: React 18

Enrutamiento: React Router DOM (v6)

Peticiones HTTP: Axios

Estilos: Bootstrap 5 / CSS personalizado

Testing: Karma, Jasmine y React Testing Library.

🚀 Requisitos Previos
Para ejecutar este proyecto localmente, necesitas tener instalado:

Node.js (Versión 18 o superior).

IMPORTANTE: El backend debe estar corriendo (Docker y los 3 microservicios de Spring Boot en los puertos 8081, 8082 y 8083) para que el frontend pueda obtener los datos.

⚙️ Instrucciones de Ejecución
Sigue estos pasos para levantar la aplicación:

1. Instalar dependencias
Abre una terminal en la carpeta raíz del frontend y ejecuta:

npm install

2. Iniciar la aplicación
Una vez instaladas las dependencias, ejecuta:

npm start

La aplicación se abrirá automáticamente en tu navegador en la URL: http://localhost:3000

🧪 Pruebas Unitarias
El proyecto cuenta con una suite de 45 pruebas unitarias desarrolladas con Karma y Jasmine, las cuales validan la lógica de los formularios, el carrito de compras y el renderizado de componentes.

Para ejecutar los tests, abre una terminal en la raíz del proyecto y ejecuta:

npm test

📂 Estructura del Proyecto
src/components/: Componentes reutilizables (Header, Footer, ProductoCard, Formularios).

src/pages/: Vistas principales (Home, Productos, Carrito, Login, Panel Admin).

src/context/: Contextos de React para el estado global (CarritoContext, SesionContext).

src/services/: Configuración de Axios e interceptores para conectar con los microservicios.

src/utils/: Funciones puras de validación (RUT, email, contraseñas) y lógica del carrito.

src/tests/: Archivos de pruebas unitarias (.test.js).

👥 Autores
Diego Gálvez

Jose Vallejos

Tomas Huriqueo

Proyecto desarrollado para la carrera de Desarrollo de Software en DuocUC.

