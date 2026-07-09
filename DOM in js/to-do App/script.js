const todo = document.getElementById("todo");
const addbtn = document.getElementById("add");
const ul = document.getElementById("todo-list");

let editingTask=null;

addbtn.addEventListener("click", () => {
    const task = todo.value.trim();
    if (task === "") {
    return;
    }
     if (editingTask !== null) {
        editingTask.textContent = task;
        editingTask = null;
        addbtn.textContent = "Add";
        todo.value = "";
        return;
    }


    let li = document.createElement("li");

    const taskSpan = document.createElement("span");
    taskSpan.textContent = ` ${task} `;

    const editbtn = document.createElement("button");
    editbtn.textContent = "edit";

    const dltbtn = document.createElement("button");
    dltbtn.textContent = "delete";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // const taskTest = document.createTextNode(` ${task} `);

    li.appendChild(checkbox);
     li.appendChild(taskSpan);
    // li.appendChild(taskTest);
    li.appendChild(editbtn);
    li.appendChild(dltbtn);
    ul.appendChild(li);

    todo.value = "";

    editbtn.addEventListener("click", () => {
    todo.value = taskSpan.textContent;
    todo.focus();

    editingTask = taskSpan;

    addbtn.textContent = "Save";
    });

    dltbtn.addEventListener("click", () => {
    li.remove();
  });
});
