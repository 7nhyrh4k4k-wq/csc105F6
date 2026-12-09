const task_button = document.querySelector("button");
const task_input = document.getElementById("new-task");
const task_list = document.getElementById("task-list");

function add_task() {
  let task_text = document.createElement("li");
  new_task.innerText = task_input.value;
  let compelte_button = document.createElement("buttom");
  complete_button.innerText = "Complete";
  complete_button.addEventListener("click", function() {
    new_task.classList,toggle("completed");
  });
  
