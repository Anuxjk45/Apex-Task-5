let teams = JSON.parse(localStorage.getItem("teamData")) || [];
let projects = JSON.parse(localStorage.getItem("projects")) || [];

let teamSelect = document.getElementById("teamSelect");

function loadTeams(){
teamSelect.innerHTML = "";

teams.forEach((t,i)=>{
teamSelect.innerHTML += `
<option value="${i}">
${t.name}
</option>
`;
});
}

loadTeams();

function assignProject(){

let index = teamSelect.value;
let title = document.getElementById("projectTitle").value;
let desc = document.getElementById("projectDesc").value;
let file = document.getElementById("projectFile").files[0];

if(title === ""){
alert("Enter project title");
return;
}

let project = {
team: teams[index].name,
title: title,
desc: desc,
file: file ? file.name : "No file",
status: "Pending"
};

projects.push(project);

localStorage.setItem("projects", JSON.stringify(projects));

renderProjects();
}

function renderProjects(){

let box = document.getElementById("projectList");
box.innerHTML = "";

projects.forEach((p,i)=>{
box.innerHTML += `
<div style="background:rgba(255,255,255,0.1);padding:10px;margin:10px;border-radius:10px;">
<h3>${p.title}</h3>
<p>👥 Team: ${p.team}</p>
<p>📄 ${p.desc}</p>
<p>📁 File: ${p.file}</p>
<p>📌 Status: ${p.status}</p>

<button onclick="markDone(${i})">Mark Completed</button>
</div>
`;
});
}

function markDone(i){
projects[i].status = "Completed";
localStorage.setItem("projects", JSON.stringify(projects));
renderProjects();
}

renderProjects();