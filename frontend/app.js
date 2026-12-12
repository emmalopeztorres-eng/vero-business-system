const demoProjects = [
  {name:"A un paso de la magia",unit:"Cicloramas",status:"En desarrollo"},
  {name:"Programas académicos",unit:"iARTE",status:"Planificación"},
  {name:"Producciones especiales",unit:"Cicloramas",status:"Activo"}
];
const titles={dashboard:"Panel principal",projects:"Proyectos",people:"Personas y equipos",clients:"Clientes",suppliers:"Proveedores",finance:"Administración",documents:"Documentos"};
function renderProjects(){
  const rows=demoProjects.map(p=>`<tr><td><strong>${p.name}</strong></td><td>${p.unit}</td><td><span class="status">${p.status}</span></td></tr>`).join("");
  document.getElementById("projects-table").innerHTML=rows;
  document.getElementById("recent-projects").innerHTML=demoProjects.map(p=>`<div class="project-row"><div><strong>${p.name}</strong><small>${p.unit}</small></div><span class="status">${p.status}</span></div>`).join("");
  document.getElementById("project-count").textContent=String(demoProjects.length).padStart(2,"0");
}
function showView(view){
  document.querySelectorAll(".view").forEach(el=>el.classList.add("hidden"));
  document.querySelectorAll(".nav-item").forEach(el=>el.classList.toggle("active",el.dataset.view===view));
  document.getElementById("page-title").textContent=titles[view]||"Panel principal";
  if(view==="dashboard"||view==="projects") document.getElementById(view+"-view").classList.remove("hidden");
  else {document.getElementById("generic-view").classList.remove("hidden");document.getElementById("generic-title").textContent=titles[view]+" — próximo módulo";}
}
document.querySelectorAll(".nav-item").forEach(button=>button.addEventListener("click",()=>showView(button.dataset.view)));
document.querySelectorAll("[data-go]").forEach(button=>button.addEventListener("click",()=>showView(button.dataset.go)));
document.getElementById("add-project").addEventListener("click",()=>{
  const name=prompt("Nombre del proyecto:");
  if(!name||!name.trim())return;
  demoProjects.push({name:name.trim(),unit:"Sin asignar",status:"Nuevo"});
  renderProjects();
});
renderProjects();
