let teamData = JSON.parse(

localStorage.getItem(
"teamData"

)

) || [];

let labels =
teamData.map(
x=>x.name
);

let targets =
teamData.map(
x=>x.target
);

const ctx =
document.getElementById(
"myChart"
);

new Chart(ctx,{

type:"bar",

data:{

labels:labels,

datasets:[{

label:
"Target Achievement %",

data:targets,

backgroundColor:[

"#ff0080",
"#00ffd5",
"#ffd700",
"#00ff88",
"#00a2ff",
"#ff5722"

]

}]

}

});