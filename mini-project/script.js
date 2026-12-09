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
console.log(firstName.value)
// Collect the information

const items = [
  "First Name: " + firstName.value,
  "Today's Date: " + todaysDate.value,
  "Favorite Color: " + favoriteColor.value,
];


// Displaying the information
displayInfo(items);
  }

formA.addEventListener("submit", handleSubmit);

function displayInfo(items) {

    infoList.replaceChildren();

    // Create each list item and display it
    for (const item of items) {

        const listItem = document.createElement("li");

        listItem.textContent = item;

        infoList.append(listItem);
    }
    // result message 
    showInfo.textContent = "Here is what you typed:";
}