# VERO Business System

Sistema web integral para centralizar la gestión de las empresas, proyectos y equipos de trabajo.

## Objetivo
Construir una plataforma modular para administrar operaciones de Cicloramas Producciones, iARTE y proyectos independientes, con posibilidad de incorporar nuevas unidades de negocio.

## Primera versión (MVP)
- Panel principal con indicadores.
- Registro y seguimiento de proyectos.
- Base inicial de clientes, personal y proveedores.
- Estructura preparada para presupuestos, documentación y finanzas.
- API backend con Python y FastAPI.
- Interfaz web inicial en HTML, CSS y JavaScript.

## Tecnologías
- **Frontend:** HTML5, CSS3 y JavaScript.
- **Backend:** Python + FastAPI.
- **Base de datos prevista:** PostgreSQL.
- **Control de versiones:** Git y GitHub.

> La primera interfaz es un prototipo visual/funcional. Todavía no almacena información en una base de datos central ni tiene autenticación. No cargar datos sensibles o reales hasta implementar seguridad y persistencia.

## Estructura
```
vero-business-system/
├── backend/
│   ├── app/
│   │   └── main.py
│   └── requirements.txt
├── docs/
│   ├── ARCHITECTURE.md
│   └── DATA_MODEL.md
├── frontend/
│   ├── index.html
│   ├── styles.css
│   └── app.js
└── .gitignore
```

## Ejecutar el backend
Desde la carpeta `backend`:

```bash
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

API disponible en `http://127.0.0.1:8000`; documentación interactiva en `http://127.0.0.1:8000/docs`.

## Ver el prototipo
Abrir `frontend/index.html` en un navegador. Para el primer prototipo no hace falta instalar nada.

## Próximos pasos
1. Validar módulos, roles y procesos reales.
2. Conectar PostgreSQL y definir migraciones.
3. Implementar inicio de sesión, permisos y auditoría.
4. Conectar la interfaz con la API.
5. Incorporar módulos por etapas.

Ver [Arquitectura](docs/ARCHITECTURE.md) y [Modelo de datos inicial](docs/DATA_MODEL.md).
