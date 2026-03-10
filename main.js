const words1 = [
"Shadow","Dark","Neo","Cyber","Ghost","Fire","Ice","Storm","Night","Venom",
"Steel","Silent","Crazy","Ultra","Mega","Hyper","Alpha","Omega","Toxic","Wild","Nechi","Master","Random","Veny","Vedia."
];

const words2 = [
"Wolf","Tiger","Dragon","Fox","Hunter","Blade","King","Ninja","Rider","Sniper",
"Knight","Demon","Viper","Samurai","Rogue","Pirate","Wizard","Soldier","Gamer","Legend","Giant","Star","Monster","X","Pro"
];

function generate(){

let random1 = words1[Math.floor(Math.random()*words1.length)];
let random2 = words2[Math.floor(Math.random()*words2.length)];
let number = Math.floor(Math.random()*1000);

let nickname = random1 + random2 + number;

document.getElementById("nickname").innerText = nickname;

}

function addNickname(){

let nick = document.getElementById("nickname").innerText;

let li = document.createElement("li");

let span = document.createElement("span");
span.innerText = nick;

let editBtn = document.createElement("button");
editBtn.innerText = "Edit";

let deleteBtn = document.createElement("button");
deleteBtn.innerText = "Delete";

editBtn.onclick = function(){

let newNick = prompt("Измени ник:", span.innerText);

if(newNick){
span.innerText = newNick;
}

};

deleteBtn.onclick = function(){
li.remove();
};

li.appendChild(span);
li.appendChild(editBtn);
li.appendChild(deleteBtn);

document.getElementById("list").appendChild(li);

}