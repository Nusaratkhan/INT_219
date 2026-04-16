// // get elements
// const form = document.getElementById("f1");
// const input = document.getElementById("addtask");
// const taskList = document.getElementById("tasklist");

// // add task on Enter key (form submit)
// form.addEventListener("submit", function(e) {
//     e.preventDefault();//method that stop the browser's default behaviour for an event

//     let taskText = input.value.trim();
//     if (taskText === ""){
//         alert("please enter a tsak")
//         return; //stop futher execution
//     }

//     // create li
//     const li = document.createElement("li");
//     li.textContent = taskText + " ";

//     // add delete button
//     const btn = document.createElement("button");
//     btn.textContent = "Delete";
//     btn.className = "delete";

//     li.appendChild(btn);
//     taskList.appendChild(li);

//     input.value = "";
// });

// // event delegation for delete
// taskList.addEventListener("click", function(e) {
//     if (e.target.classList.contains("delete")) {
//         e.target.parentElement.remove();
//     }
// });

const form = document.getElementById("f1");
const input = document.getElementById("addtask");
const taskList = document.getElementById("tasklist");

// Add Task
form.addEventListener("submit", function(e) {
    e.preventDefault();

    let taskText = input.value.trim();
    if (taskText === "") return;

    const li = document.createElement("li");

    // checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "check";

    // task text
    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = taskText;

    // date
    const date = document.createElement("small");
    date.className = "date";

    const now = new Date();
    date.textContent = now.toLocaleString(); // date + time

    // delete button
    const btn = document.createElement("button");
    btn.textContent = "✖";
    btn.className = "delete";

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(date);
    li.appendChild(btn);

    taskList.appendChild(li);
    input.value = "";
});

// Event Delegation
taskList.addEventListener("click", function(e) {

    // delete
    if (e.target.classList.contains("delete")) {
        e.target.parentElement.remove();
    }

    // complete
    if (e.target.classList.contains("check")) {
        let text = e.target.nextElementSibling;

        if (e.target.checked) {
            text.style.textDecoration = "line-through";
            text.style.color = "gray";
        } else {
            text.style.textDecoration = "none";
            text.style.color = "black";
        }
    }
});