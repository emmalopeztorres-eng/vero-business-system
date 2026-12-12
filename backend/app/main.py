from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="VERO Business System API",
    description="API inicial para la plataforma de gestión empresarial.",
    version="0.1.0",
)

# En producción, reemplazar "*" por los dominios autorizados.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "system": "VERO Business System",
        "version": "0.1.0",
        "status": "running",
    }

@app.get("/api/health")
def health():
    return {"status": "ok"}

@app.get("/api/modules")
def modules():
    return [
        {"id": "projects", "name": "Proyectos", "status": "prototype"},
        {"id": "people", "name": "Personas y equipos", "status": "prototype"},
        {"id": "clients", "name": "Clientes", "status": "planned"},
        {"id": "suppliers", "name": "Proveedores", "status": "planned"},
        {"id": "finance", "name": "Administración y finanzas", "status": "planned"},
        {"id": "documents", "name": "Documentación", "status": "planned"},
    ]
