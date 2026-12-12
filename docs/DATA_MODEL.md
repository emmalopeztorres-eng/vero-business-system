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
