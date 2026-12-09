const search_input = document.getElementById("search");
const search_form = document.querySelector("#search-form");
const item_list = document.getElementById("task-list");
const items = ["Basketball", "Shoes", "Water", "Bag", "Ball"];


function display_items () {
    for (let i = 0; i < items.length; i++) {
        let new_item = document.createElement("li");
        new_item.innerText = items[i];
        item_list.appendChild(new_item);
    }
  }

display_items();

function search_items() {
    let searched_string = search_input.value;
    if (element_text.toLowerCase().includes(searched_string.toLowerCase())) {
    new_item.classlist.remove("hidden");
    new_item.classlist.add("hidden");
    }
}

event.preventDefault();









