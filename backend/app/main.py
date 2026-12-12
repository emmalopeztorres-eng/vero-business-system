from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from .database import Base, engine, get_db
from . import models, schemas

# Prototipo: crea las tablas al iniciar. Para producción se incorporarán migraciones.
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="VERO Business System API",
    description="API para la plataforma de gestión empresarial.",
    version="0.2.0",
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
    return {"system": "VERO Business System", "version": "0.2.0", "status": "running"}

@app.get("/api/health")
def health(db: Session = Depends(get_db)):
    try:
        db.execute(text("SELECT 1"))
        return {"status": "ok", "database": "connected"}
    except Exception:
        raise HTTPException(status_code=503, detail="Database unavailable")

@app.get("/api/modules")
def modules():
    return [
        {"id": "projects", "name": "Proyectos", "status": "database-ready"},
        {"id": "people", "name": "Personas y equipos", "status": "database-ready"},
        {"id": "companies", "name": "Empresas y unidades", "status": "database-ready"},
        {"id": "clients", "name": "Clientes", "status": "planned"},
        {"id": "suppliers", "name": "Proveedores", "status": "planned"},
        {"id": "finance", "name": "Administración y finanzas", "status": "planned"},
        {"id": "documents", "name": "Documentación", "status": "planned"},
    ]

@app.get("/api/companies", response_model=list[schemas.CompanyRead])
def list_companies(db: Session = Depends(get_db)):
    return db.query(models.Company).order_by(models.Company.name).all()

@app.post("/api/companies", response_model=schemas.CompanyRead, status_code=201)
def create_company(payload: schemas.CompanyCreate, db: Session = Depends(get_db)):
    record = models.Company(**payload.model_dump())
    db.add(record)
    try:
        db.commit()
        db.refresh(record)
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail="Ya existe una unidad con ese nombre")
    return record

@app.get("/api/projects", response_model=list[schemas.ProjectRead])
def list_projects(db: Session = Depends(get_db)):
    return db.query(models.Project).order_by(models.Project.name).all()

@app.post("/api/projects", response_model=schemas.ProjectRead, status_code=201)
def create_project(payload: schemas.ProjectCreate, db: Session = Depends(get_db)):
    if not db.get(models.Company, payload.company_id):
        raise HTTPException(status_code=404, detail="La unidad indicada no existe")
    record = models.Project(**payload.model_dump())
    db.add(record)
    db.commit()
    db.refresh(record)
    return record

@app.get("/api/people", response_model=list[schemas.PersonRead])
def list_people(db: Session = Depends(get_db)):
    return db.query(models.Person).order_by(models.Person.full_name).all()

@app.post("/api/people", response_model=schemas.PersonRead, status_code=201)
def create_person(payload: schemas.PersonCreate, db: Session = Depends(get_db)):
    record = models.Person(**payload.model_dump())
    db.add(record)
    db.commit()
    db.refresh(record)
    return record
