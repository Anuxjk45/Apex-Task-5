let files = JSON.parse(localStorage.getItem("files")) || [];

render();

function uploadFile(){

let input = document.getElementById("fileInput");

if(input.files.length === 0){
alert("Select a file");
return;
}

let fileName = input.files[0].name;

files.push(fileName);

localStorage.setItem("files", JSON.stringify(files));

input.value = "";

render();
}

function deleteFile(index){

files.splice(index,1);

localStorage.setItem("files", JSON.stringify(files));

render();
}

function render(){

let box = document.getElementById("fileList");

box.innerHTML = "";

files.forEach((f,i)=>{

box.innerHTML += `
<div class="file">

<span>📄 ${f}</span>

<button onclick="deleteFile(${i})">
Delete
</button>

</div>
`;

});

}