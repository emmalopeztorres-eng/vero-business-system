# Modelo de datos inicial

Este documento define entidades conceptuales. No representa todavía una base de datos implementada.

## Entidades principales

| Entidad | Para qué sirve | Relaciones principales |
|---|---|---|
| Empresa | Cicloramas, iARTE u otra unidad | Tiene usuarios, proyectos y áreas |
| Usuario | Persona que ingresa al sistema | Tiene roles y permisos |
| Rol | Define acciones permitidas | Se asigna a usuarios |
| Proyecto | Producción, evento, curso u otro trabajo | Pertenece a una empresa |
| Persona | Colaborador, cliente o contacto | Puede participar en proyectos |
| Cliente | Organización o persona contratante | Puede tener proyectos y presupuestos |
| Proveedor | Empresa o persona proveedora | Puede tener órdenes y pagos |
| Presupuesto | Estimación económica de un proyecto | Pertenece a un proyecto |
| Movimiento financiero | Ingreso, egreso o transferencia | Se vincula a empresa y proyecto |
| Documento | Contrato, presupuesto, ficha u otro archivo | Puede vincularse a varias entidades |
| Tarea | Actividad con responsable y fecha | Puede pertenecer a un proyecto |

## Reglas iniciales
- Cada entidad operativa debe tener identificador único.
- Los registros deben guardar fecha de creación y última modificación.
- Los registros multiempresa deben incluir `empresa_id`.
- Los importes deben almacenarse como decimales, nunca como números de punto flotante.
- No borrar movimientos financieros: se anulan o corrigen conservando historial.
- Los permisos se verifican en el backend, no solamente en la interfaz.

## Primer alcance de base de datos
Se recomienda empezar por `empresas`, `usuarios`, `roles`, `proyectos`, `personas` y `clientes`. Luego sumar presupuestos, proveedores, documentos y finanzas.

 
## Estructura de empresas y unidades (prototipo)
La ficha de cada unidad contempla:
- Identidad: nombre, tipo y estado operativo.
- Descripción institucional.
- Responsable principal, contacto y sede.
- Áreas o departamentos.
- Proyectos asociados por unidad.
- Identificador interno único.

En el prototipo inicial, Cicloramas Producciones e iARTE son registros de demostración. Los responsables, contactos y domicilios se muestran como pendientes de completar para evitar inventar información. La interfaz permite editar la ficha, agregar áreas y crear unidades de prueba. Todavía no existe persistencia: los cambios se pierden al cerrar o recargar la página.

### Próximas entidades para implementar en PostgreSQL
- `empresas`: id, nombre, tipo, estado, descripción, responsable_id, contacto, domicilio, created_at, updated_at.
- `areas`: id, empresa_id, nombre, responsable_id, estado.
- Relación `proyectos.empresa_id` para asociar cada proyecto con su unidad.

 
## Personas, equipos y participación en proyectos

La entidad `personas` representa a colaboradores, técnicos, docentes, alumnos y otros integrantes. La pertenencia a una empresa/unidad y a un área se registra mediante relaciones, no duplicando personas.

| Entidad | Campos principales | Uso |
|---|---|---|
| `personas` | id, nombre, apellido, tipo, email_laboral, teléfono_laboral, estado | Directorio central |
| `roles` | id, nombre, descripción, nivel | Catálogo de funciones |
| `areas` | id, empresa_id, nombre, responsable_id, estado | Departamentos por unidad |
| `persona_empresa` | persona_id, empresa_id, area_id, rol_id, fecha_desde, fecha_hasta | Vinculación con una unidad |
| `equipos` | id, empresa_id, proyecto_id, nombre, descripción | Equipos de trabajo |
| `equipo_persona` | equipo_id, persona_id, rol_en_equipo | Integrantes y funciones |
| `proyecto_persona` | proyecto_id, persona_id, función, fecha_desde, fecha_hasta | Participación en producciones/proyectos |

### Reglas
- Una persona puede colaborar con más de una unidad y participar en varios proyectos.
- La relación con empresas debe permitir historial de altas y bajas.
- Los roles del sistema (permisos de acceso) son distintos de los roles laborales/artísticos.
- Los alumnos deben modelarse además con una ficha académica específica en el futuro módulo de iARTE.
- Los datos de contacto deben ser laborales y con acceso restringido.
- La interfaz actual usa registros ficticios y memoria del navegador; no es una base de datos persistente.
