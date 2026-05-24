let notifications =
JSON.parse(localStorage.getItem("notifications")) || [];

render();

function addNotification(){

let msg = "New Task Assigned @ " + new Date().toLocaleTimeString();

notifications.unshift({
text: msg,
read: false
});

localStorage.setItem(
"notifications",
JSON.stringify(notifications)
);

render();
}

function markRead(index){

notifications[index].read = true;

localStorage.setItem(
"notifications",
JSON.stringify(notifications)
);

render();
}

function render(){

let box = document.getElementById("list");
box.innerHTML = "";

let unread = 0;

notifications.forEach((n,i)=>{

if(!n.read) unread++;

box.innerHTML += `
<div class="card ${n.read ? '' : 'unread'}">

<span>${n.text}</span>

<button onclick="markRead(${i})">
Mark Read
</button>

</div>
`;

});

document.getElementById("count").innerText = unread;

}