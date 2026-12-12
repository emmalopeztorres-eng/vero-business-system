# VERO Business System

Sistema web integral para centralizar la gestión de empresas, proyectos y equipos de trabajo.

## Objetivo
Plataforma modular para administrar Cicloramas Producciones, iARTE y proyectos independientes, con posibilidad de incorporar nuevas unidades de negocio.

## Primera versión
- Panel de dirección y unidades.
- Proyectos, agenda y tareas.
- Directorio de personas y equipos.
- API con Python + FastAPI.
- Persistencia preparada con SQLAlchemy.
- SQLite para pruebas locales y PostgreSQL como base de datos cloud prevista.

> El frontend todavía funciona con datos de demostración en memoria. La API ya dispone de endpoints iniciales conectados a la base de datos, pero aún falta conectar la interfaz con la API. No cargar información sensible o real hasta implementar autenticación, permisos y auditoría.

## Tecnologías
- Frontend: HTML, CSS y JavaScript.
- Backend: Python + FastAPI.
- ORM: SQLAlchemy.
- Base de datos: SQLite local / PostgreSQL.
- Repositorio: GitHub.

## Estructura
```text
vero-business-system/
├── backend/
│   ├── app/
│   │   ├── database.py
│   │   ├── main.py
│   │   ├── models.py
│   │   └── schemas.py
│   └── requirements.txt
├── docs/
│   ├── ARCHITECTURE.md
│   ├── DATA_MODEL.md
│   └── DATABASE_SETUP.md
├── frontend/
│   ├── index.html
│   ├── styles.css
│   └── app.js
└── index.html
```

## Ejecutar localmente
Abrí frontend/index.html para ver el prototipo visual.

Para iniciar la API, desde backend:

```bash
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

API: http://127.0.0.1:8000
Documentación interactiva: http://127.0.0.1:8000/docs

## Próximas etapas
1. Conectar el frontend con la API.
2. Configurar PostgreSQL en un entorno cloud.
3. Incorporar autenticación, permisos y auditoría.
4. Agregar migraciones de base de datos.
5. Implementar clientes, proveedores, presupuestos y finanzas por etapas.

Ver la guía de base de datos en docs/DATABASE_SETUP.md, la arquitectura en docs/ARCHITECTURE.md y el modelo de datos en docs/DATA_MODEL.md.
