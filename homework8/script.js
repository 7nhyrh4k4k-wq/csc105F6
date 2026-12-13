const message_form = document.getElementById("message-form");
const name_input = document.getElementById("name");
const email_input = document.getElementById("email");
const message_input = document.getElementById("message");
const error_message = document.getElementById("error-message");


function validate_form() {
    error_message.innerText = "";
    let name = name_input.value;
    let email = email_input.value;
    let message = message_input.value;
    if (name == "") {
        error_message.innerText = "Name cannot be blank";
        return false;
    }
    if (email == "") {
        error_message.innerText = "Email cannot be blank";
        return false;
    }
    if (message == "") {
        error_message.innerText = "Message cannot be blank";
        return false;
    }
    if (!name.includes(" ")){
        error_message.innerText = "Please include first and last name";
        return false;
    }
    if (!email_input. checkValdity()) {
        error_message.innerText = "Please enter a valid email address";
        return false;
    }
    if (message.length > 300) {
        error_message.innerText = "Message cannot be longer than 300 characters";
        return false;
    }
    return true;
}

message_form.addEventListener("submit", function(event) {
    event.preventDefault();
    if (validate_form()) {
        error_message.innerText = " Your message is ready to send!";
    }
});




