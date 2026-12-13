const message_form = document.getElementById("message-form");
const name_input = document.getElementById("name");
const email_input = document.getElementById("email");
const message_input = document.getElementById("message");
const error_message = document.getElementById("error-message");


function validate_form() {
    let name = name_input.value;
    let email = email_input.value;
    let message = message_input.value;
    if (!name.includes(" ")){
        error_message.innerText = "Please include first and last name";
        return false;
        
}


function display_items () {
    
