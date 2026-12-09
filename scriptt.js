
let taskInput = document.getElementById("taskInput");
let addButton = document.getElementById("addButton");
let taskList = document.getElementById("taskList");
let totalTasks = document.getElementById("totalTasks");
let completedTasks = document.getElementById("completedTasks");
let clearButton = document.getElementById("clearButton");

// Store tasks
let tasks = [];

// Save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Update counters
function updateTaskCount() {
    totalTasks.textContent = tasks.length;

    let completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    completedTasks.textContent = completed;
}

// Display tasks
function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {

        let li = document.createElement("li");

        let taskText = document.createElement("span");
        taskText.textContent = task.name;

        if (task.completed) {
            taskText.classList.add("completed");
        }

        // Complete / Uncomplete task
        taskText.addEventListener("click", function() {
            task.completed = !task.completed;

            saveTasks();
            renderTasks();
        });
// Edit task
let editButton = document.createElement("button");
editButton.textContent = "Edit";

editButton.addEventListener("click", function() {
    let updatedName = prompt("Edit your task:", task.name);

    if (updatedName === null) {
        return;
    }

    updatedName = updatedName.trim();

    if (updatedName === "") {
        alert("Task cannot be empty!");
        return;
    }

    task.name = updatedName;

    saveTasks();
    renderTasks();
});
        // Delete task
        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            tasks.splice(index, 1);

            saveTasks();
            renderTasks();
        });

        li.appendChild(taskText);
        li.appendChild(editButton);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });

    updateTaskCount();
}

// Add new task
function addTask() {

    let taskValue = taskInput.value.trim();

    if (taskValue === "") {
        alert("Please enter a task!");
        return;
    }

    // Prevent duplicates
    let duplicate = tasks.some(function(task) {
        return task.name.toLowerCase() === taskValue.toLowerCase();
    });

    if (duplicate) {
        alert("This task already exists!");
        taskInput.value = "";
        return;
    }

    // Create task object
    let newTask = {
        name: taskValue,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    renderTasks();

    taskInput.value = "";
}

// Add button
addButton.addEventListener("click", addTask);

// Enter key
taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Clear all tasks
clearButton.addEventListener("click", function() {

    tasks = [];

    saveTasks();
    renderTasks();

});

// Load saved tasks
function loadTasks() {

    let savedTasks = localStorage.getItem("tasks");

    if (savedTasks !== null) {
        tasks = JSON.parse(savedTasks);
    }

    renderTasks();
}

// Initialize application
loadTasks();
