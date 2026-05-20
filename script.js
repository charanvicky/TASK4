const taskInput = document.getElementById("taskInput");

const addBtn = document.getElementById("addBtn");

const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

addBtn.addEventListener("click",addTask);

function addTask(){

    let text = taskInput.value.trim();

    if(text === "") return;

    tasks.push({
        text:text,
        completed:false
    });

    localStorage.setItem("tasks",JSON.stringify(tasks));

    taskInput.value = "";

    displayTasks();

}

function displayTasks(){

    taskList.innerHTML = "";

    tasks.forEach((task,index)=>{

        let li = document.createElement("li");

        li.innerHTML = `

        <span class="${task.completed ? 'completed' : ''}"
        onclick="toggleTask(${index})">

        ${task.text}

        </span>

        <i class="fa-solid fa-trash"
        onclick="deleteTask(${index})"></i>

        `;

        taskList.appendChild(li);

    });

}

function toggleTask(index){

    tasks[index].completed = !tasks[index].completed;

    localStorage.setItem("tasks",JSON.stringify(tasks));

    displayTasks();

}

function deleteTask(index){

    tasks.splice(index,1);

    localStorage.setItem("tasks",JSON.stringify(tasks));

    displayTasks();

}