const ctx =
document.getElementById(
"myChart"
);

new Chart(ctx,{

type:"bar",

data:{

labels:[

"Frontend",
"Backend",
"UI/UX",
"Testing"

],

datasets:[{

label:
"Team Performance %",

data:[

95,
82,
90,
74

],

backgroundColor:[

"#ff00cc",
"#00ffd5",
"#ffd700",
"#00ff88"

]

}]

}

});

document
.getElementById(
"darkBtn"
)

.addEventListener(

"click",

function(){

document.body
.classList.toggle(
"dark"
);

}

);