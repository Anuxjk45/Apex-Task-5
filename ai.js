function sendMsg(){

let input = document.getElementById("input");
let msg = input.value.trim();

if(msg === "") return;

addMsg(msg,"user");

setTimeout(()=>{

addMsg(getReply(msg.toLowerCase()),"bot");

},500);

input.value = "";
}


// QUICK BUTTON
function quick(text){
addMsg(text,"user");

setTimeout(()=>{

addMsg(getReply(text),"bot");

},400);
}


// ADD MESSAGE
function addMsg(text,type){

let chat = document.getElementById("chatBox");

chat.innerHTML += `
<div class="msg ${type}">
${text}
</div>
`;

chat.scrollTop = chat.scrollHeight;
}


// SMART AI ENGINE
function getReply(msg){

// HELP
if(msg.includes("help")){
return `
🤖 I can help you with:<br><br>
• Teams info<br>
• Ranking system<br>
• Target performance<br>
• Dashboard guide<br>
• Project overview
`;
}

// TEAMS
if(msg.includes("team")){
return `
👥 You currently have multiple active teams.<br>
Each team is working on assigned tasks.
`;
}

// RANKING
if(msg.includes("ranking")){
return `
🏆 Ranking is based on target completion.<br>
Top performer: Rahul (98%)
`;
}

// TARGET
if(msg.includes("target")){
return `
🎯 Overall project completion: 90%+<br>
All teams are performing well.
`;
}

// DASHBOARD
if(msg.includes("dashboard")){
return `
📊 Dashboard shows analytics, charts and performance tracking.
`;
}

// DEFAULT
return `
⚡ I didn't fully understand.<br>
Try asking about help, teams, ranking, or target.
`;
}