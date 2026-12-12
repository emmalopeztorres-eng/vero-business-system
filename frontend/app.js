const projects=[
 {name:"A un paso de la magia",unit:"Cicloramas",owner:"Producción general",status:"En desarrollo"},
 {name:"Años Luz",unit:"Cicloramas",owner:"Dirección artística",status:"Seguimiento"},
 {name:"Programas académicos",unit:"iARTE",owner:"Coordinación",status:"Planificación"},
 {name:"Competencia de teatro musical",unit:"iARTE",owner:"Equipo académico",status:"Activo"}
];
const companies=[
 {id:1,name:"Cicloramas Producciones",short:"C",unit:"Cicloramas",type:"Productora",status:"Activa",description:"Producción integral, dirección artística y técnica.",areas:["Dirección general","Producción","Dirección artística","Dirección técnica","Diseño de iluminación","Administración"],responsible:"Pendiente de completar",contact:"Pendiente de completar",location:"Pendiente de completar"},
 {id:2,name:"iARTE",short:"i",unit:"iARTE",type:"Instituto / academia",status:"Activo",description:"Formación artística, academia y desarrollo de proyectos educativos.",areas:["Dirección","Coordinación académica","Teatro musical","Música","Producción de muestras","Administración"],responsible:"Pendiente de completar",contact:"Pendiente de completar",location:"Pendiente de completar"}
];
const people=[
 {id:1,name:"Colaborador/a de demostración 01",unit:"Cicloramas",area:"Producción",role:"Producción general",kind:"Colaborador",status:"Activo",projects:["A un paso de la magia","Años Luz"]},
 {id:2,name:"Colaborador/a de demostración 02",unit:"Cicloramas",area:"Diseño de iluminación",role:"Diseño de luces",kind:"Técnico/a",status:"Activo",projects:["A un paso de la magia"]},
 {id:3,name:"Colaborador/a de demostración 03",unit:"iARTE",area:"Coordinación académica",role:"Coordinación",kind:"Docente",status:"Activo",projects:["Programas académicos"]},
 {id:4,name:"Colaborador/a de demostración 04",unit:"iARTE",area:"Teatro musical",role:"Docente",kind:"Docente",status:"Activo",projects:["Competencia de teatro musical"]}
];
const roleCatalog=["Dirección general","Producción general","Dirección artística","Dirección musical","Diseño de luces","Técnico/a","Coordinación","Docente","Administración","Asistente","Colaborador/a"];
let nextPersonId=5;
const tasks=[
 {day:"14",month:"DIC",title:"Revisión de planificación",detail:"Dirección · General"},
 {day:"16",month:"DIC",title:"Seguimiento de producción",detail:"Cicloramas · Producción"},
 {day:"18",month:"DIC",title:"Reunión de coordinación",detail:"iARTE · Equipo académico"}
];
const labels={people:"Personas y equipos",dashboard:"Panel de dirección",companies:"Empresas y unidades",projects:"Proyectos",agenda:"Agenda y tareas",people:"Personas y equipos",clients:"Clientes",suppliers:"Proveedores",finance:"Finanzas",documents:"Documentos",reports:"Informes"};
let selectedCompanyId=1;
let nextCompanyId=3;
function safe(value){return String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));}
function projectMarkup(list){return list.map(p=>`<div class="project-row"><div><strong>${safe(p.name)}</strong><small>${safe(p.unit)} · ${safe(p.owner)}</small></div><span class="status">${safe(p.status)}</span></div>`).join("")||'<p class="muted">No hay proyectos para esta unidad.</p>'}
function agendaMarkup(){return tasks.map(t=>`<div class="agenda-item"><span class="date-chip"><b>${safe(t.day)}</b><small>${safe(t.month)}</small></span><div><strong>${safe(t.title)}</strong><small>${safe(t.detail)}</small></div></div>`).join("")}
function renderDashboard(){
 const unit=document.getElementById("dashboard-filter").value;
 const filtered=unit==="all"?projects:projects.filter(p=>p.unit===unit);
 document.getElementById("dashboard-projects").innerHTML=projectMarkup(filtered);
 document.getElementById("kpi-projects").textContent=String(filtered.length).padStart(2,"0");
 document.getElementById("kpi-tasks").textContent=String(unit==="all"?8:unit==="iARTE"?3:5).padStart(2,"0");
}
function renderProjects(){
 document.getElementById("projects-table").innerHTML=projects.map(p=>`<tr><td><strong>${safe(p.name)}</strong></td><td>${safe(p.unit)}</td><td>${safe(p.owner)}</td><td><span class="status">${safe(p.status)}</span></td></tr>`).join("");
}
function renderCompanyDetail(){
 const c=companies.find(item=>item.id===selectedCompanyId);
 const panel=document.getElementById("company-detail");
 if(!c){panel.innerHTML='<div class="empty-company"><h3>Seleccioná una unidad</h3></div>';return;}
 const related=projects.filter(p=>p.unit===c.unit);
 panel.innerHTML=`
  <div class="company-detail-head"><div class="company-identity"><span class="unit-icon ${c.unit==="iARTE"?"unit-icon-alt":""}">${safe(c.short)}</span><div><span class="eyebrow">FICHA INSTITUCIONAL</span><h2>${safe(c.name)}</h2><p>${safe(c.type)} · <span class="status">${safe(c.status)}</span></p></div></div><button class="secondary-button" id="edit-company">Editar ficha</button></div>
  <p class="company-description">${safe(c.description)}</p>
  <div class="detail-grid">
   <div class="detail-field"><small>RESPONSABLE PRINCIPAL</small><strong>${safe(c.responsible)}</strong></div>
   <div class="detail-field"><small>CONTACTO INSTITUCIONAL</small><strong>${safe(c.contact)}</strong></div>
   <div class="detail-field"><small>SEDE / DOMICILIO</small><strong>${safe(c.location)}</strong></div>
   <div class="detail-field"><small>IDENTIFICADOR INTERNO</small><strong>UN-${String(c.id).padStart(3,"0")}</strong></div>
  </div>
  <div class="detail-section"><div class="panel-head"><div><h3>Áreas y departamentos</h3><p>Estructura funcional de la unidad.</p></div><button class="text-button" id="add-area">＋ Agregar área</button></div><div class="area-tags">${c.areas.map((area,i)=>`<span class="area-tag" key="${i}">${safe(area)}</span>`).join("")}</div></div>
  <div class="detail-section"><div class="panel-head"><div><h3>Proyectos asociados</h3><p>Proyectos vinculados a esta unidad.</p></div><span class="count-chip">${related.length}</span></div>${related.length?projectMarkup(related):'<p class="muted">Todavía no hay proyectos asociados.</p>'}</div>
 `;
 document.getElementById("edit-company").addEventListener("click",()=>editCompany(c));
 document.getElementById("add-area").addEventListener("click",()=>{const area=prompt("Nombre del área o departamento:");if(area&&area.trim()){c.areas.push(area.trim());renderCompanies();}});
}
function renderCompanies(){
 document.getElementById("companies-grid").innerHTML=companies.map(c=>`<button class="company-select ${c.id===selectedCompanyId?"selected":""}" data-company-id="${c.id}"><span class="unit-icon ${c.unit==="iARTE"?"unit-icon-alt":""}">${safe(c.short)}</span><span><strong>${safe(c.name)}</strong><small>${safe(c.type)} · ${safe(c.status)}</small></span><span class="unit-arrow">›</span></button>`).join("");
 document.querySelectorAll("[data-company-id]").forEach(button=>button.addEventListener("click",()=>{selectedCompanyId=Number(button.dataset.companyId);renderCompanies();}));
 renderCompanyDetail();
}
function editCompany(c){
 const name=prompt("Nombre de la unidad:",c.name);if(!name||!name.trim())return;
 const description=prompt("Descripción institucional:",c.description);if(description===null)return;
 const responsible=prompt("Responsable principal (o dejá 'Pendiente de completar'):",c.responsible);if(responsible===null)return;
 const contact=prompt("Contacto institucional:",c.contact);if(contact===null)return;
 const location=prompt("Sede o domicilio:",c.location);if(location===null)return;
 c.name=name.trim();c.short=c.name.charAt(0).toUpperCase();c.description=description.trim();c.responsible=responsible.trim()||"Pendiente de completar";c.contact=contact.trim()||"Pendiente de completar";c.location=location.trim()||"Pendiente de completar";
 renderCompanies();
}
function renderPeople(){
 const query=document.getElementById("people-search").value.trim().toLowerCase();
 const unit=document.getElementById("people-unit-filter").value;
 const status=document.getElementById("people-status-filter").value;
 const filtered=people.filter(p=>(unit==="all"||p.unit===unit)&&(status==="all"||p.status===status)&&[p.name,p.role,p.area,p.unit,p.kind].join(" ").toLowerCase().includes(query));
 document.getElementById("people-total").textContent=String(people.length).padStart(2,"0");
 document.getElementById("people-active").textContent=String(people.filter(p=>p.status==="Activo").length).padStart(2,"0");
 document.getElementById("people-projects").textContent=String(new Set(people.flatMap(p=>p.projects)).size).padStart(2,"0");
 document.getElementById("people-count").textContent=filtered.length+" registros";
 document.getElementById("people-table").innerHTML=filtered.map(p=>'<tr><td><strong>'+safe(p.name)+'</strong><small class="table-sub">'+safe(p.kind)+'</small></td><td>'+safe(p.unit)+'<small class="table-sub">'+safe(p.area)+'</small></td><td>'+safe(p.role)+'</td><td>'+p.projects.length+'</td><td><span class="status">'+safe(p.status)+'</span></td><td><button class="text-button person-edit" data-person-id="'+p.id+'">Ver / editar</button></td></tr>').join("");
 document.getElementById("people-empty").classList.toggle("hidden",filtered.length>0);
 document.getElementById("teams-summary").innerHTML=Object.entries(people.reduce((acc,p)=>{const key=p.unit+" · "+p.area;acc[key]=(acc[key]||0)+1;return acc;},{})).map(entry=>'<div class="team-row"><span>'+safe(entry[0])+'</span><strong>'+entry[1]+'</strong></div>').join("");
 document.getElementById("role-tags").innerHTML=roleCatalog.map(role=>'<span class="area-tag">'+safe(role)+'</span>').join("");
 document.querySelectorAll(".person-edit").forEach(button=>button.addEventListener("click",()=>editPerson(Number(button.dataset.personId))));
}
function addPerson(){
 const name=prompt("Nombre y apellido de la persona:");if(!name||!name.trim())return;
 const unit=prompt("Unidad: escribí Cicloramas o iARTE:","Cicloramas");if(!["Cicloramas","iARTE"].includes(unit))return alert("La unidad debe ser Cicloramas o iARTE.");
 const area=prompt("Área o departamento:","Producción");if(area===null)return;
 const role=prompt("Rol o función:","Colaborador/a");if(role===null)return;
 const kind=prompt("Tipo: Colaborador, Técnico/a, Docente, Alumno/a o Coordinación:","Colaborador");if(kind===null)return;
 const projectList=projects.filter(p=>p.unit===unit).map(p=>p.name);
 const selected=projectList.length?prompt("Proyecto asociado (escribí uno de estos nombres o dejá vacío):\n"+projectList.join("\n"),""):"";
 people.push({id:nextPersonId++,name:name.trim(),unit:unit,area:area.trim()||"A definir",role:role.trim()||"A definir",kind:kind.trim()||"Colaborador",status:"Activo",projects:selected&&projectList.includes(selected)?[selected]:[]});
 renderPeople();
}
function editPerson(id){
 const p=people.find(person=>person.id===id);if(!p)return;
 const role=prompt("Rol o función:",p.role);if(role===null)return;
 const area=prompt("Área o departamento:",p.area);if(area===null)return;
 const status=prompt("Estado: escribí Activo o Inactivo:",p.status);if(status===null)return;
 if(!["Activo","Inactivo"].includes(status))return alert("El estado debe ser Activo o Inactivo.");
 const current=projects.filter(project=>project.unit===p.unit).map(project=>project.name);
 const assigned=prompt("Proyecto asociado. Escribí un nombre exacto o dejá vacío para quitar la asignación:\n"+current.join("\n"),p.projects[0]||"");if(assigned===null)return;
 p.role=role.trim()||p.role;p.area=area.trim()||p.area;p.status=status;p.projects=assigned&&current.includes(assigned)?[assigned]:[];
 renderPeople();
}
function showView(view){
 document.querySelectorAll(".view").forEach(el=>el.classList.add("hidden"));
 document.querySelectorAll(".nav-item").forEach(el=>el.classList.toggle("active",el.dataset.view===view));
 document.getElementById("page-title").textContent=labels[view]||"Panel principal";
 const direct=["dashboard","companies","projects","agenda","people"];
 if(direct.includes(view))document.getElementById(view+"-view").classList.remove("hidden");
 else{document.getElementById("generic-view").classList.remove("hidden");document.getElementById("generic-title").textContent=labels[view]+" — próximo módulo";}
}
document.querySelectorAll(".nav-item").forEach(button=>button.addEventListener("click",()=>showView(button.dataset.view)));
document.querySelectorAll("[data-go]").forEach(button=>button.addEventListener("click",()=>showView(button.dataset.go)));
document.getElementById("dashboard-filter").addEventListener("change",renderDashboard);
document.getElementById("people-search").addEventListener("input",renderPeople);
document.getElementById("people-unit-filter").addEventListener("change",renderPeople);
document.getElementById("people-status-filter").addEventListener("change",renderPeople);
document.getElementById("add-person").addEventListener("click",addPerson);
document.getElementById("add-project").addEventListener("click",()=>{
 const name=prompt("Nombre del proyecto:");if(!name||!name.trim())return;
 const unit=prompt("Unidad: escribí Cicloramas o iARTE","Cicloramas");
 if(!["Cicloramas","iARTE"].includes(unit))return alert("Elegí Cicloramas o iARTE para asignar el proyecto.");
 projects.push({name:name.trim(),unit,owner:"A definir",status:"Nuevo"});renderProjects();renderDashboard();renderCompanyDetail();
});
document.getElementById("add-company").addEventListener("click",()=>{
 const name=prompt("Nombre de la nueva unidad:");if(!name||!name.trim())return;
 const description=prompt("Descripción breve de la unidad:","Nueva unidad de negocio.");if(description===null)return;
 const c={id:nextCompanyId++,name:name.trim(),short:name.trim().charAt(0).toUpperCase(),unit:name.trim(),type:"Unidad de negocio",status:"En configuración",description:description.trim(),areas:[],responsible:"Pendiente de completar",contact:"Pendiente de completar",location:"Pendiente de completar"};
 companies.push(c);selectedCompanyId=c.id;renderCompanies();
});
document.getElementById("add-task").addEventListener("click",()=>{
 const title=prompt("Nombre de la tarea:");if(!title||!title.trim())return;
 tasks.push({day:"--",month:"NUEVA",title:title.trim(),detail:"Fecha y responsable a definir"});document.getElementById("full-agenda").innerHTML=agendaMarkup();
});
document.addEventListener("click",event=>{
 const card=event.target.closest("[data-unit]");
 if(card){const filter=document.getElementById("dashboard-filter");filter.value=card.dataset.unit;renderDashboard();showView("dashboard");}
});
document.getElementById("full-agenda").innerHTML=agendaMarkup();
renderDashboard();renderProjects();renderCompanies();renderPeople();
