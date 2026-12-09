const task_input = document.getElementById("new-task");
const task_button = document.querySelector("button");
const task_list = document.getElementById("task-list");

function add_task() {
  let task_text = document.createElement("li");
  new_task.innerText = task_input.value;
  let compelte_button = document.createElement("buttom");
  complete_button.innerText = "Complete";
  complete_button.addEventListener("click", function() {
    new_task.classList,toggle("completed");
  });
  let remove_button = document.createElement("button");
  remove_button.innerText = "Remove";
  remove_button.addEventListener("click", function() {
    new_task.remove();
  });
  new_task.appendChild(complete_button);
  new_task.appendChild(remove_button);
  task_list.appendChild(new_task);
  task_input.valuie = "";
}
task_button.addEventListener("click", add_task);
task_input.addEventListener("keydown", function(e) {
  if (e.key === "Enter") {
    add_task();
  });
