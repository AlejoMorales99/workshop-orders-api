Workshop Orders API
API REST para la gestión de órdenes de servicio de talleres mecánicos, desarrollada como prueba técnica. El sistema permite administrar clientes, vehículos y órdenes de trabajo con un flujo de estados controlado.
Requisitos previos
Hola, espero que se encuentren muy bien, Antes de correr el proyecto necesitas tener instalado:

Node.js v18 o superior
Docker y la imagen de docker postGresql, aunque con el docker compose esta se instalara sola

Configuración inicial
Clona el repositorio y entra a la carpeta:

git clone https://github.com/AlejoMorales99/workshop-orders-api
workshop-orders-api

Instala las dependencias:
npm install

Crea el archivo .env basándote en el .env.example:

Llena las variables del .env con tus valores

Base de datos
Levanta PostgreSQL con Docker:
docker compose up -d


Correr el proyecto
npm run start:dev


La app queda disponible en http://localhost:3000 y el Swagger en http://localhost:3000/api.

npm run test


Realice varios test en 2 maquinas diferentes clonando el repo y al ejecutar todo funcionaba, deberia ejecutar sin errores 😂
si no paso la prueba aun asi muchas gracias por la oportunidad y por confiar en mi 👍 

Estructura del proyecto
La prueba sugería esta estructura base:
src/
├── auth/
├── customers/
├── vehicles/
├── work-orders/
├── common/
│   ├── filters/
│   ├── guards/
│   ├── interceptors/
│   └── pipes/
├── config/
└── main.ts


Mi estructura final quedó diferente por decisiones que fui tomando durante el desarrollo:
src/
├── auth/
├── clientes/
├── vehiculos/
├── marcas-vehiculos/
├── modelos-vehiculos/
├── ordenes-de-trabajo/
├── common/
│   ├── filters/
│   ├── guards/
│   ├── helpers/
│   └── dto/
├── config/
├── seeders/
└── main.ts


¿Por qué cambie la estructura?

marcas-vehiculos y modelos-vehiculos como módulos independientes 
— la prueba los tenía implícitos dentro de vehicles, pero decidí separarlos porque tienen su propio CRUD y endpoints. Esto los hace más mantenibles y reutilizables a futuro.

helpers/dentro de common/
 — agregué esta carpeta para utilidades reutilizables como la validación de UUIDs la cual uso para verificar si los UUIDs son validos. Así evito repetir la misma lógica en cada módulo.

seeders/ 
— los estados de las órdenes de trabajo son datos fijos que deben existir desde el inicio. Creé un seeder que los inserta automáticamente al arrancar la app, evitando tener que hacerlo manualmente.

Nombres en español 
— decidí nombrar los módulos en español para mantener consistencia con el dominio del negocio.



Validación de notas del técnico 
— durante el desarrollo se me ocurrió restringir el campo notasTecnico para que solo pudiera diligenciarse cuando la orden estuviera en estado IN_PROGRESS o COMPLETED. La idea era que no tendría mucho sentido que un técnico agregue una nota cuando el carro apenas llega al taller. Sin embargo no estoy completamente seguro de cómo funciona el flujo real de un taller mecánico, así que preferí no implementarlo para no asumir comportamientos que podrían estar equivocados.


Nota final 
— Entrego el proyecto el último día del plazo porque quería aprovechar todo el tiempo posible para analizar bien cada decisión, corregir errores y probar todo correctamente. aparte de  esto, solo podía trabajar en las noches ya que en las mañanas y tardes ayudo a mi padre en su taller. Espero que esto no suene a excusa, solo quiero mostrar compromiso y no lo contrario, muchas gracias por la oportunidad nuevamente 👍


