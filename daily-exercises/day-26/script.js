// Day 26 TODO: select the form, input, and feedback element.
const aForm = document.getElementById("a-form");

// TODO: register a submit listener on the form, not only a click listener.
const aInput = document.getElementById("a-input");
const feedbackMessage = document.getElementById("feedback-message");

function getFeedbackMessage(trimInput) {
    
    return "Welcome to java when nothing seems to work." + trimInput + ".";
}


// TODO: prevent default submission; read and trim the current input value.
function handleSubmit(event) {
    event.preventDefault();
    
    const trimInput = aInput.value.trim();
// TODO: give useful blank/whitespace feedback or a fictional greeting.
    if ( trimInput === "") {
        feedbackMessage.textContent = "Something must be entered";
        return;
    }
// TODO: use textContent for the visible result. No completed answer is supplied.
    feedbackMessage.textContent = getFeedbackMessage(trimInput);
}

// register a submit listener on the form, not only a click listener.
aForm.addEventListener("submit", handleSubmit);
console.log(aInput, aForm);
console.log(feedbackMessage);