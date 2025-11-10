const tasks = JSON.parse(localStorage.getItem("tasks")) ?? [];
const list = document.getElementById("task-list");
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");

function escapeHTML(html) {
    const div = document.createElement('div');
    div.innerText = html;
    return div.innerHTML;
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks))
}

todoForm.onsubmit = function (e) {
    e.preventDefault();
    let titles = tasks.map((task) => task.title.toLowerCase());
    const value = todoInput.value.trim();
    if (!value) {
        alert("Please write something!");
        return;
    }

    if (checkMatched(value, titles) !== -1) {
        alert("This task has already existed!");
        return;
    }

    const newTask = {
        title: value,
        completed: false,
    };
    tasks.push(newTask);
    renderTask();
    todoInput.value = "";
    todoInput.focus();
};
function checkMatched(text, array) {
    let findElem = array.findIndex((elem) => text.toLowerCase() === elem.toLowerCase());
    return findElem;
}
function renderTask() {
    saveTasks();

    if (!tasks.length) {
        list.innerHTML = `<li class="emty-mess">No task availble</li>`;
        return;
    }
    const html = tasks
        .map(
            (task, index) =>
                `<li class="task-item ${
                    task.completed ? "completed" : ""
                }" data-index="${index}">
                    <span class="task-title">${escapeHTML(task.title)}</span>
                    <div class="task-action">
                        <button class="task-btn edit">Edit</button>
                        <button class="task-btn done"> ${
                            task.completed ? "Mark as undone" : "Mark as done"
                        }</button>
                        <button class="task-btn delete">Delete</button>
                    </div>
                </li>`
        )
        .join("");

    list.innerHTML = html;
    
}

renderTask();

list.addEventListener("click", function (e) {
    if (!e.target.closest(".task-item")) return;
    const i = +e.target.closest(".task-item").dataset.index;
    const task = tasks[i];
    if (e.target.closest(".edit")) {
        let titles = tasks.map((task) => task.title.toLowerCase());

        const newTitle = prompt("Enter new title", task.title);
        if (newTitle === null) return;
        if (newTitle.trim()) {
            if (checkMatched(newTitle.trim(), titles) !== -1 && checkMatched(newTitle.trim(), titles) !== i) {
                alert("This task has already existed!");
                return;
            }
            task.title = newTitle;
        } else {
            alert("Please write something!");
        }
    } else if (e.target.closest(".done")) {
        task.completed = !task.completed;
    } else if (e.target.closest(".delete")) {
        if (confirm(`Are you sure to delete ${task.title}?`)) {
            tasks.splice(i, 1);
        }
    }
    renderTask();
});
