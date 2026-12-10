const message_form = document.getElementById("message-form");
const name_input = document.getElementById("name");
const email_input = document.getElementById("email");
const message_input = document.getElementById("message");
const error_messsage = document.getElementById("error-message");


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
    for (let i = 0; i < items.length; i++) {
        let element_text = item_list.children[i].innerText;
        if (element_text.toLowerCase().includes(searched_string.toLowerCase())) {
                item_list.children[i].classList.remove("hidden");
} else {
    item_list.children[i].classList.add("hidden");
        }   
    }
}

search_form.addEventListener("submit", function(event) {
    event.preventDefault();
    search_items();
});
