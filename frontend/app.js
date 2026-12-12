const projects=[
 {name:"A un paso de la magia",unit:"Cicloramas",owner:"Producción general",status:"En desarrollo"},
 {name:"Años Luz",unit:"Cicloramas",owner:"Dirección artística",status:"Seguimiento"},
 {name:"Programas académicos",unit:"iARTE",owner:"Coordinación",status:"Planificación"},
 {name:"Competencia de teatro musical",unit:"iARTE",owner:"Equipo académico",status:"Activo"}
];
const companies=[
 {name:"Cicloramas Producciones",short:"C",unit:"Cicloramas",areas:"Producción · Técnica · Eventos",description:"Producción integral, dirección artística y técnica."},
 {name:"iARTE",short:"i",unit:"iARTE",areas:"Formación · Academia · Alumnos",description:"Formación artística y producción académica."}
];
const tasks=[
 {day:"14",month:"DIC",title:"Revisión de planificación",detail:"Dirección · General"},
 {day:"16",month:"DIC",title:"Seguimiento de producción",detail:"Cicloramas · Producción"},
 {day:"18",month:"DIC",title:"Reunión de coordinación",detail:"iARTE · Equipo académico"}
];
const labels={dashboard:"Panel de dirección",companies:"Empresas y unidades",projects:"Proyectos",agenda:"Agenda y tareas",people:"Personas y equipos",clients:"Clientes",suppliers:"Proveedores",finance:"Finanzas",documents:"Documentos",reports:"Informes"};
function projectMarkup(list){return list.map(p=>`<div class="project-row"><div><strong>${p.name}</strong><small>${p.unit} · ${p.owner}</small></div><span class="status">${p.status}</span></div>`).join("")||'<p class="muted">No hay proyectos para esta unidad.</p>'}
function agendaMarkup(){return tasks.map(t=>`<div class="agenda-item"><span class="date-chip"><b>${t.day}</b><small>${t.month}</small></span><div><strong>${t.title}</strong><small>${t.detail}</small></div></div>`).join("")}
function companyMarkup(c){return `<button class="unit-card" data-unit="${c.unit}"><span class="unit-icon ${c.unit==="iARTE"?"unit-icon-alt":""}">${c.short}</span><span><strong>${c.name}</strong><small>${c.areas}</small></span><span class="unit-arrow">↗</span></button>`}
function renderDashboard(){
 const unit=document.getElementById("dashboard-filter").value;
 const filtered=unit==="all"?projects:projects.filter(p=>p.unit===unit);
 document.getElementById("dashboard-projects").innerHTML=projectMarkup(filtered);
 document.getElementById("kpi-projects").textContent=String(filtered.length).padStart(2,"0");
 document.getElementById("kpi-tasks").textContent=String(unit==="all"?8:unit==="iARTE"?3:5).padStart(2,"0");
}
function renderProjects(){
 document.getElementById("projects-table").innerHTML=projects.map(p=>`<tr><td><strong>${p.name}</strong></td><td>${p.unit}</td><td>${p.owner}</td><td><span class="status">${p.status}</span></td></tr>`).join("");
}
function renderCompanies(){
 document.getElementById("companies-grid").innerHTML=companies.map(companyMarkup).join("");
}
function showView(view){
 document.querySelectorAll(".view").forEach(el=>el.classList.add("hidden"));
 document.querySelectorAll(".nav-item").forEach(el=>el.classList.toggle("active",el.dataset.view===view));
 document.getElementById("page-title").textContent=labels[view]||"Panel principal";
 const direct=["dashboard","companies","projects","agenda"];
 if(direct.includes(view))document.getElementById(view+"-view").classList.remove("hidden");
 else{document.getElementById("generic-view").classList.remove("hidden");document.getElementById("generic-title").textContent=labels[view]+" — próximo módulo";}
}
document.querySelectorAll(".nav-item").forEach(button=>button.addEventListener("click",()=>showView(button.dataset.view)));
document.querySelectorAll("[data-go]").forEach(button=>button.addEventListener("click",()=>showView(button.dataset.go)));
document.getElementById("dashboard-filter").addEventListener("change",renderDashboard);
document.getElementById("add-project").addEventListener("click",()=>{
 const name=prompt("Nombre del proyecto:");
 if(!name||!name.trim())return;
 const unit=prompt("Unidad: escribí Cicloramas o iARTE","Cicloramas");
 if(!["Cicloramas","iARTE"].includes(unit))return alert("Elegí Cicloramas o iARTE para asignar el proyecto.");
 projects.push({name:name.trim(),unit,owner:"A definir",status:"Nuevo"});
 renderProjects();renderDashboard();
});
document.getElementById("add-company").addEventListener("click",()=>{
 const name=prompt("Nombre de la nueva unidad:");
 if(!name||!name.trim())return;
 const unit=name.trim();
 companies.push({name:unit,short:unit.charAt(0).toUpperCase(),unit,areas:"Áreas a definir",description:"Nueva unidad de negocio."});
 renderCompanies();
});
document.getElementById("add-task").addEventListener("click",()=>{
 const title=prompt("Nombre de la tarea:");
 if(!title||!title.trim())return;
 tasks.push({day:"--",month:"NUEVA",title:title.trim(),detail:"Fecha y responsable a definir"});
 document.getElementById("full-agenda").innerHTML=agendaMarkup();
});
document.addEventListener("click",event=>{
 const card=event.target.closest("[data-unit]");
 if(card){const filter=document.getElementById("dashboard-filter");filter.value=card.dataset.unit;renderDashboard();showView("dashboard");}
});
document.getElementById("full-agenda").innerHTML=agendaMarkup();
renderDashboard();renderProjects();renderCompanies();
