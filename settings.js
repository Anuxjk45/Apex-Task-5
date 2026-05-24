// THEME TOGGLE
function toggleTheme(){
document.body.classList.toggle("dark");
}


// PROFILE SAVE (LocalStorage)
function saveProfile(){

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;

if(name === "" || email === ""){
alert("Fill all fields");
return;
}

let profile = {
name:name,
email:email
};

localStorage.setItem("profile", JSON.stringify(profile));

document.getElementById("profileData").innerText =
"Saved: " + name + " (" + email + ")";
}


// LOAD SYSTEM INFO
function loadInfo(){

let data = {
browser: navigator.userAgent,
platform: navigator.platform,
language: navigator.language
};

document.getElementById("info").innerText =
JSON.stringify(data, null, 2);

}