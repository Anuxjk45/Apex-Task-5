let teamData = JSON.parse(

localStorage.getItem(
"teamData"

)

) || [];

teamData.sort(

(a,b)=>

b.target-a.target

);

let box =
document.getElementById(
"rankingBox"
);

if(teamData.length===0){

box.innerHTML=

"<h2>No Team Data Found</h2>";

}

else{

teamData.forEach(

(member,index)=>{

box.innerHTML += `

<div class="card">

<div class="rank">

#${index+1}

</div>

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

</div>

`;

}

);

}