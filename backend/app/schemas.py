from pydantic import BaseModel, ConfigDict

class CompanyCreate(BaseModel):
    name: str
    unit_type: str = "Unidad de negocio"
    status: str = "Activa"
    description: str = ""

class CompanyRead(CompanyCreate):
    id: int
    model_config = ConfigDict(from_attributes=True)

class ProjectCreate(BaseModel):
    name: str
    status: str = "En desarrollo"
    owner_area: str = "A definir"
    company_id: int

class ProjectRead(ProjectCreate):
    id: int
    model_config = ConfigDict(from_attributes=True)

class PersonCreate(BaseModel):
    full_name: str
    person_type: str = "Colaborador"
    status: str = "Activo"

class PersonRead(PersonCreate):
    id: int
    model_config = ConfigDict(from_attributes=True)
