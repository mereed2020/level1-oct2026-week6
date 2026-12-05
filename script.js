console.log("Working");

// This are the selectors
const welcomeForm = document.getElementById("welcome-form");
const nicknameInput = document.querySelector("#nickname-input");
const welcomeMessage = document.querySelector("#welcome-message");

function getWelcomeMessage(nickname) {
  return "Welcome to the hub, " + nickname + ".";
}

// The event attribute is passed on by default
function handleWelcomeSubmit(event) {
  // by default all forms they perform an action
  event.preventDefault();

  console.log("this is my console log message");

  // The value attribute is from Inputs, cause they can hold values
  // Trim is a JS function that removes whitespaces at start and end of strings
  const nickname = nicknameInput.value.trim();

  if (nickname === "") {
    welcomeMessage.textContent = "Enter a fictional nickname.";
    return;
  }

  welcomeMessage.textContent = getWelcomeMessage(nickname);
}

welcomeForm.addEventListener("submit", handleWelcomeSubmit);
