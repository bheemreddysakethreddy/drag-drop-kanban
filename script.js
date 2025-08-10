const addTaskBtn = document.getElementById("add-task-btn");
const newTaskInput = document.getElementById("new-task");
const columns = document.querySelectorAll(".column");

// Create a new task element
function createTaskElement(text, column) {
    const task = document.createElement("div");
    task.className = "task";
    task.draggable = true;
    task.textContent = text;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.onclick = function () {
        task.remove();
        saveTasks();
        updateEmptyMessages();
    };

    task.appendChild(deleteBtn);

    task.addEventListener("dragstart", () => {
        task.classList.add("dragging");
    });

    task.addEventListener("dragend", () => {
        task.classList.remove("dragging");
        saveTasks();
        updateEmptyMessages();
    });

    column.appendChild(task);
}

// Add a new task
addTaskBtn.addEventListener("click", () => {
    const text = newTaskInput.value.trim();
    if (text !== "") {
        createTaskElement(text, document.getElementById("todo"));
        newTaskInput.value = "";
        saveTasks();
        updateEmptyMessages();
    }
});

// Drag and drop
columns.forEach(column => {
    column.addEventListener("dragover", e => {
        e.preventDefault();
        const draggingTask = document.querySelector(".dragging");
        column.appendChild(draggingTask);
    });
});

// Save tasks to localStorage
function saveTasks() {
    const tasksData = {};
    columns.forEach(column => {
        const columnId = column.id;
        const tasks = Array.from(column.querySelectorAll(".task"))
            .map(task => task.childNodes[0].textContent.trim());
        tasksData[columnId] = tasks;
    });
    localStorage.setItem("kanbanTasks", JSON.stringify(tasksData));
}

// Load tasks from localStorage
function loadTasks() {
    const saved = localStorage.getItem("kanbanTasks");
    if (saved) {
        const tasksData = JSON.parse(saved);
        for (const columnId in tasksData) {
            const column = document.getElementById(columnId);
            tasksData[columnId].forEach(text => {
                createTaskElement(text, column);
            });
        }
    }
}

// Show or hide "empty" messages
function updateEmptyMessages() {
    document.querySelectorAll(".column").forEach(column => {
        const emptyMsg = column.querySelector(".empty-msg");
        const tasks = column.querySelectorAll(".task");
        emptyMsg.style.display = tasks.length === 0 ? "block" : "none";
    });
}

// Initialize
loadTasks();
updateEmptyMessages();
