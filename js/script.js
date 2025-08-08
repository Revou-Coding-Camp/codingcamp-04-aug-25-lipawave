const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const dateInput = document.getElementById("date-input");

function addTask() {
    if (inputBox.value === '') {
        alert("Tidak Boleh Kosong Ya!");
    } else {
        const selectedDate = dateInput.value;
        const taskText = inputBox.value;

        let li = document.createElement("li");
        li.innerHTML = taskText;
        listContainer.appendChild(li);

        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);

    }
    inputBox.value = "";
    saveData();
}

listContainer.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveData();
    } else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveData();
    }
}, false);

function saveData() {
    localStorage.setItem("data", listContainer.innerHTML);
}

function showTask() {
    listContainer.innerHTML = localStorage.getItem("data");
}

function filterTasks(status) {
    const tasks = listContainer.getElementsByTagName("li");
    for (let task of tasks) {
        switch (status) {
            case 'all':
                task.style.display = "list-item";
                break;
            case 'active':
                if (task.classList.contains('checked')) {
                    task.style.display = "none";
                } else {
                    task.style.display = "list-item";
                }
                break;
            case 'completed':
                if (task.classList.contains('checked')) {
                    task.style.display = "list-item";
                } else {
                    task.style.display = "none";
                }
                break;
        }
    }
}

function deleteAllCompleted() {
    const tasks = listContainer.querySelectorAll("li.checked");
    tasks.forEach(task => task.remove());
    saveData();
}

showTask();
