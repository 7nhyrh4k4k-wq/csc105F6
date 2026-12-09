const task_input = document.getElementById("new-task");
const task_button = document.querySelector("button");
const task_list = document.getElementById("task-list");


    let remove = document.createElement("button");
    remove.innerText = "Remove";
    remove.addEventListener("click", function() {
        task.remove();
    });
    task.appendChild(complete);
    task.appendChild(remove);
    task_list.appendChild(task);
    task_input.value = "";
}
function add_task() {
    let task = document.createElement("li");
    task.innerText = task_input.value;
    let complete = document.createElement("button");
    complete.innerText = "Complete";
    complete.addEventListener("click", function() {
        task.classList.toggle("completed");
    });
task_button.addEventListener("click", add_task);
task_input.addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        task_button.click();
    }
});
