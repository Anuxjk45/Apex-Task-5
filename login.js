let selectedRole = "";

function setRole(role){
selectedRole = role;
document.getElementById("msg").innerText =
"Selected: " + role;
}

function login(){

let email = document.getElementById("email").value;
let pass = document.getElementById("password").value;

if(selectedRole === ""){
alert("Select User or Admin");
return;
}

// ADMIN LOGIN
if(selectedRole === "admin"){

if(email === "admin@teamforge.com" && pass === "12345"){

localStorage.setItem("role","admin");
window.location.href = "admin.html";

}else{
alert("Wrong Admin Credentials");
}

return;
}

// USER LOGIN
if(selectedRole === "user"){

if(email !== "" && pass !== ""){

localStorage.setItem("role","user");
window.location.href = "dashboard.html";

}else{
alert("Enter details");
}

return;
}

}