// This is the forms valuables
const firstName = document.getElementById("first-name");
const todaysDate = document.getElementById("todays-date");
const favoriteColor = document.getElementById("favorite-color");
// This is Section valuables Results
const formA = document.getElementById("form-a");
const infoList = document.getElementById("info-list");
const showInfo = document.getElementById("show-info");
// console.log(firstName,todaysDate,favoriteColor,formA,infoList,showInfo);

function handleSubmit(event) {
// This is to prevent default form event

    event.preventDefault();
console.log(firstName)
// Collect the information

const infoList = [
  "First Name: " + firstName,
  "Today's Date: " + todaysDate,
  "Favorite Color: " + favoriteColor,
];


// Displaying the information
displayInfo(items);
  }

formA.addEventListener("submit", handleSubmit);

function displayInfo(items) {

    displayInfo.replaceChildren();

    // Create each list item and display it
    for (const item of items) {

        const listItem = document.createElement("li");

        listItem.textContent = item;

        displayInfo.append(listItem);
    }
    // result message 
    showInfo.textContent = "Here is what you typed:";
}