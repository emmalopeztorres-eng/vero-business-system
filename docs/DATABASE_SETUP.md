# Base de datos: instalación y prueba

## Qué se incorporó
La API ya tiene una capa de acceso a datos con SQLAlchemy y modelos iniciales para empresas/unidades (companies), proyectos (projects), personas (people) y la relación persona-unidad (person_companies).

La aplicación usa SQLite local por defecto para que puedas probarla sin contratar un servicio. También acepta PostgreSQL mediante la variable DATABASE_URL.

## Probar localmente
Desde la carpeta backend:

```bash
python -m venv .venv
# Windows:
.venv\\Scripts\\activate
# macOS/Linux:
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Abrí http://127.0.0.1:8000/docs para probar los endpoints. La primera ejecución crea vero_business.db y las tablas automáticamente.

## Endpoints iniciales
- GET /api/health: verifica que la API y la base respondan.
- GET, POST /api/companies: consultar y crear unidades.
- GET, POST /api/projects: consultar y crear proyectos.
- GET, POST /api/people: consultar y crear personas.

## Usar PostgreSQL
Definí DATABASE_URL con una cadena de conexión PostgreSQL. Formato esperado:

```text
postgresql+psycopg://USUARIO:CLAVE@HOST:5432/NOMBRE_BASE
```

No publiques credenciales ni las guardes en archivos del repositorio. En un hosting, cargalas como variables/secretos del entorno.

## Importante antes de producción
Esta etapa todavía no incluye autenticación, permisos, auditoría, validaciones completas ni migraciones Alembic. La creación automática de tablas es solo para desarrollo. No cargues datos personales, financieros o contractuales reales hasta implementar y probar esas protecciones.
