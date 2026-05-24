// CLOCK
function updateClock(){
let now = new Date();
document.getElementById("clock").innerText =
now.toLocaleTimeString();
}
setInterval(updateClock,1000);
updateClock();


// TASK SYSTEM (LocalStorage)
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks(){
let box = document.getElementById("taskList");
box.innerHTML = "";

tasks.forEach((t,index)=>{
box.innerHTML += `
<div class="taskItem">
<span>${t}</span>
<button onclick="deleteTask(${index})">Delete</button>
</div>
`;
});
}

function addTask(){
let input = document.getElementById("taskInput");

if(input.value === ""){
alert("Enter task");
return;
}

tasks.push(input.value);
localStorage.setItem("tasks", JSON.stringify(tasks));

input.value = "";
renderTasks();
}

function deleteTask(i){
tasks.splice(i,1);
localStorage.setItem("tasks", JSON.stringify(tasks));
renderTasks();
}

renderTasks();