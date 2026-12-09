
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");
const remainingCount = document.getElementById("remainingCount");
const deleteCompletedBtn = document.getElementById("deleteCompleted");
const filterButtons = document.querySelectorAll(".filter");

let tasks = [];
let currentFilter = "all";

// إضافة مهمة جديدة
function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("يرجى كتابة المهمة أولاً!");
        return;
    }

    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(task);

    taskInput.value = "";

    renderTasks();
}

// عرض المهام
function renderTasks() {

    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(task => {

        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    filteredTasks.forEach(task => {

        const li = document.createElement("li");
        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {
            toggleTask(task.id);
        });

        const span = document.createElement("span");
        span.className = "task-text";
        span.textContent = task.text;

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "حذف";

        deleteBtn.addEventListener("click", function() {
            deleteTask(task.id);
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });

    emptyMessage.style.display =
        filteredTasks.length === 0 ? "block" : "none";

    const remaining = tasks.filter(task => !task.completed).length;

    remainingCount.textContent = remaining;
}

// تحديد المهمة كمكتملة أو نشطة
function toggleTask(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;
    });

    renderTasks();
}

// حذف مهمة واحدة
function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    renderTasks();
}

// حذف جميع المهام المكتملة
function deleteCompletedTasks() {

    tasks = tasks.filter(task => !task.completed);

    renderTasks();
}

// تصفية المهام
function filterTasks(filter) {

    currentFilter = filter;

    filterButtons.forEach(button => {
        button.classList.remove("active");
    });

    document.querySelector(
        `[data-filter="${filter}"]`
    ).classList.add("active");

    renderTasks();
}

// ربط الأزرار بالأحداث
addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});

deleteCompletedBtn.addEventListener(
    "click",
    deleteCompletedTasks
);

filterButtons.forEach(button => {

    button.addEventListener("click", function() {
        filterTasks(button.dataset.filter);
    });

});

// تشغيل التطبيق
renderTasks();
