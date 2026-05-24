let teamData = JSON.parse(

localStorage.getItem(
"teamData"

)

) || [];

render();

function addMember(){

let name =
document.getElementById(
"name"
).value;

let email =
document.getElementById(
"email"
).value;

let target =
document.getElementById(
"target"
).value;

if(

name==="" ||
email==="" ||
target===""

){

alert(
"Fill all fields"
);

return;

}

teamData.push({

name:name,

email:email,

target:Number(target)

});

localStorage.setItem(

"teamData",

JSON.stringify(
teamData
)

);

document.getElementById(
"name"
).value="";

document.getElementById(
"email"
).value="";

document.getElementById(
"target"
).value="";

render();

}

function deleteMember(i){

teamData.splice(i,1);

localStorage.setItem(

"teamData",

JSON.stringify(
teamData
)

);

render();

}

function render(){

let box =
document.getElementById(
"teamList"
);

box.innerHTML="";

teamData.forEach(

(member,index)=>{

box.innerHTML += `

<div class="card">

<h2>
${member.name}
</h2>

<p>
📧 ${member.email}
</p>

<p>
🎯 ${member.target}%
</p>

<div class="progress">

<div
class="fill"

style=
"width:${member.target}%">

${member.target}%

</div>

</div>

<br>

<button
onclick=
"deleteMember(${index})">

Delete

</button>

</div>

`;

}

);

}