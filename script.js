const input = document.getElementById("taskInput");
const button = document.getElementById("addBtn");
const list = document.getElementById("taskList");

// Görevleri Yükleme
window.addEventListener("load", loadTasks);

function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(taskText => addTask(taskText));
}


function addTask(taskText) {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = taskText;


    const butonGrup = document.createElement("div");
    butonGrup.className = "buton-grup";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Sil";
    deleteBtn.className = "deleteBtn";

    const editBtn = document.createElement("button");
    editBtn.textContent = "Düzenle";
    editBtn.className = "editBtn";


    deleteBtn.addEventListener("click", function () {
        li.remove();
        removeTask(taskText);
    });

    editBtn.addEventListener("click", function () {
        const editInput = document.createElement("input");
        editInput.type = "text";
        editInput.value = span.textContent;
        editInput.className = "editInput";
        li.insertBefore(editInput, span);
        span.style.display = "none";
        butonGrup.style.display = "none";
        editInput.focus();
        const saveChanges = () => {
            const newText = editInput.value.trim();
            if (newText !== "" && newText !== taskText) {
                updateTask(taskText, newText);
                span.textContent = newText;
                taskText = newText;
            }
            editInput.remove();
            span.style.display = "";
            butonGrup.style.display = "";
        };
        editInput.addEventListener("keyup", (e) => {
            if (e.key === "Enter") saveChanges();
        });
        editInput.addEventListener("blur", saveChanges);
    });


    li.appendChild(span);

    butonGrup.appendChild(editBtn);
    butonGrup.appendChild(deleteBtn);
    li.appendChild(butonGrup);

    list.appendChild(li);
}

// Görev Ekleme
button.addEventListener("click", function () {
    const taskText = input.value.trim();
    if (taskText === "") return;

    addTask(taskText);

    // Görev Kaydetme
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(taskText);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    input.value = "";
});

// Görev Silme
function removeTask(taskText) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.filter(t => t !== taskText);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Görev Güncelleme
function updateTask(oldText, newText) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const index = tasks.indexOf(oldText);
    if (index !== -1) {
        tasks[index] = newText;
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }
}