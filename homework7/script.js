const task_input = document.getElementById("new-task");
const task_list = document.getElementById("task-list");
const task_button = document.getElementById("button");

function add_task() {
  let task_text = task_input.value;
  if (task_text === "") {
    return;
  }
