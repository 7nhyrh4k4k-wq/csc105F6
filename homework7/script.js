const search_input = document.getElementById("search");
const search_form = document.querySelector("#search_form");
const item_list = document.getElementById("task-list");
const items = ["Basketball", "Shoes", "Water", "Bag", "Ball"];


function add_task() {
    let new_task = document.createElement("li");
    new_task.innerText = task_input.value;
    
    let complete_button = document.createElement("button");
    complete_button.innerText = "Complete";
    complete_button.addEventListener("click", function() {
        new_task.classList.toggle("completed");
    });
    
    let remove_button = document.createElement("button");
    remove_button.innerText = "Remove";
    remove_button.addEventListener("click", function() {
        new_task.remove();
    });
    
    new_task.appendChild(complete_button);
    new_task.appendChild(remove_button);
    task_list.appendChild(new_task);
    task_input.value = "";
}

task_button.addEventListener("click", add_task);
task_input.addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        task_button.click();
    }
});

function display_items () {
    for (let i = 0; i < items.length; i++) {
        let new_item = document.createElement("li");
        new_item.innerText = items[i];
        item_list.appendChild(new_item);
  }

display_items();

function search_items() {
    let searched_string = search_input.value;
    
}

if (element_text.toLowerCase().includes(searched_string.toLowerCase())) {
    new_item.classlist.remove("hidden");
    new_item.classlist.add("hidden");
}

event.preventDefault();









