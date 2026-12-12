# Arquitectura inicial

## Enfoque
Aplicación web modular con separación entre interfaz, API y almacenamiento. Se comienza con un monolito modular: es más sencillo de desarrollar, probar y mantener que una arquitectura de microservicios.

## Componentes
1. **Frontend:** interfaz para escritorio y móvil. Presenta paneles, formularios, listados y filtros.
2. **Backend API:** FastAPI recibe solicitudes, valida datos y aplica reglas de negocio.
3. **Base de datos:** PostgreSQL será la fuente central de información.
4. **Autenticación y autorización:** acceso por usuario, empresa y rol. Debe implementarse antes de operar con información real.
5. **Auditoría:** registro de quién creó o modificó cada registro y cuándo.

## Módulos funcionales previstos
- Dirección y tablero ejecutivo.
- Empresas y unidades de negocio.
- Proyectos y producciones.
- Personas, equipos y colaboradores.
- Clientes y contactos.
- Proveedores.
- Presupuestos y contratos.
- Finanzas y administración.
- Documentos y archivos.
- Agenda y tareas.
- Inventario y equipamiento.
- Informes.
- Gestión académica de iARTE: alumnos, docentes, cursos, asistencia y evaluaciones.

## Principios de diseño
- Multiempresa: cada registro pertenece a una unidad de negocio cuando corresponda.
- Permisos mínimos: cada persona ve y modifica solo lo que necesita.
- Trazabilidad: cambios importantes quedan auditados.
- Datos relacionados: evitar duplicar clientes, personas y proyectos.
- Evolución por módulos: entregar valor temprano sin construir todo de una vez.

## Flujo
Navegador → API FastAPI → validación y reglas de negocio → PostgreSQL.

## Etapas técnicas
1. Prototipo de navegación y procesos.
2. Modelo relacional y PostgreSQL.
3. API CRUD para proyectos y contactos.
4. Usuarios, roles y auditoría.
5. Módulos administrativos.
6. Reportes, automatizaciones e IA asistiva.

## Seguridad pendiente antes de producción
HTTPS, contraseñas con hash seguro, gestión de secretos por variables de entorno, copias de seguridad, control de acceso por rol y empresa, validación de entradas y política de retención de datos.
