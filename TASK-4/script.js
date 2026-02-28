let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

window.onload = function(){
displayTasks();
checkReminders();
};

function addTask(){

let taskInput=document.getElementById("taskInput");
let date=document.getElementById("taskDate").value;
let time=document.getElementById("taskTime").value;

if(taskInput.value===""){
alert("Enter Task!");
return;
}

let taskObj={
text:taskInput.value,
date:date,
time:time,
completed:false
};

tasks.push(taskObj);
localStorage.setItem("tasks",JSON.stringify(tasks));

taskInput.value="";
displayTasks();
}

function displayTasks(){

let list=document.getElementById("taskList");
list.innerHTML="";

tasks.forEach((task,index)=>{

let li=document.createElement("li");
if(task.completed) li.classList.add("completed");

li.innerHTML=`
<b>${task.text}</b>
<span class="badge">${task.date || ""} ${task.time || ""}</span>
<br><br>
<button onclick="toggleComplete(${index})">✔</button>
<button onclick="editTask(${index})">✏</button>
<button onclick="deleteTask(${index})">🗑</button>
`;

list.appendChild(li);

});
}

function toggleComplete(index){
tasks[index].completed=!tasks[index].completed;
localStorage.setItem("tasks",JSON.stringify(tasks));
displayTasks();
}

function deleteTask(index){
tasks.splice(index,1);
localStorage.setItem("tasks",JSON.stringify(tasks));
displayTasks();
}

function editTask(index){
let newTask=prompt("Edit Task",tasks[index].text);
if(newTask!=null){
tasks[index].text=newTask;
localStorage.setItem("tasks",JSON.stringify(tasks));
displayTasks();
}
}

function clearAll(){
tasks=[];
localStorage.removeItem("tasks");
displayTasks();
}

function toggleTheme(){
document.body.classList.toggle("dark");
}

function searchTask(){
let search=document.getElementById("searchInput").value.toLowerCase();
let listItems=document.querySelectorAll("li");

listItems.forEach(li=>{
li.style.display=li.textContent.toLowerCase().includes(search) ? "block" : "none";
});
}

function filterTasks(type){
let listItems=document.querySelectorAll("li");

listItems.forEach((li,index)=>{
if(type==="completed"){
li.style.display=tasks[index].completed ? "block":"none";
}
else if(type==="pending"){
li.style.display=!tasks[index].completed ? "block":"none";
}
else{
li.style.display="block";
}
});
}

function checkReminders(){
setInterval(()=>{
let now=new Date();
tasks.forEach(task=>{
if(task.date && task.time){
let taskDateTime=new Date(task.date+"T"+task.time);
if(now>=taskDateTime && !task.completed){
alert("Reminder: "+task.text);
task.completed=true;
localStorage.setItem("tasks",JSON.stringify(tasks));
displayTasks();
}
}
});
},60000);
}