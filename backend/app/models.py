from datetime import datetime
from sqlalchemy import DateTime, ForeignKey, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship
from .database import Base

class Company(Base):
    __tablename__ = "companies"
    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(160), unique=True, index=True)
    unit_type: Mapped[str] = mapped_column(String(80), default="Unidad de negocio")
    status: Mapped[str] = mapped_column(String(40), default="Activa")
    description: Mapped[str] = mapped_column(Text, default="")
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    projects: Mapped[list["Project"]] = relationship(back_populates="company")

class Project(Base):
    __tablename__ = "projects"
    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(180), index=True)
    status: Mapped[str] = mapped_column(String(60), default="En desarrollo")
    owner_area: Mapped[str] = mapped_column(String(120), default="A definir")
    company_id: Mapped[int] = mapped_column(ForeignKey("companies.id"))
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    company: Mapped["Company"] = relationship(back_populates="projects")

class Person(Base):
    __tablename__ = "people"
    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    full_name: Mapped[str] = mapped_column(String(180), index=True)
    person_type: Mapped[str] = mapped_column(String(80), default="Colaborador")
    status: Mapped[str] = mapped_column(String(40), default="Activo")
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    assignments: Mapped[list["PersonCompany"]] = relationship(back_populates="person")

class PersonCompany(Base):
    __tablename__ = "person_companies"
    id: Mapped[int] = mapped_column(primary_key=True)
    person_id: Mapped[int] = mapped_column(ForeignKey("people.id"))
    company_id: Mapped[int] = mapped_column(ForeignKey("companies.id"))
    area: Mapped[str] = mapped_column(String(120), default="A definir")
    role: Mapped[str] = mapped_column(String(120), default="A definir")
    person: Mapped["Person"] = relationship(back_populates="assignments")
