// Day 27 TODO: create three fictional activity titles in an array.
const activityTitles = ["Gaming Clan", "Movie Club", "Reading Club"];
// TODO: read/observe length and the first item; push a fourth title once.
const activityList = document.querySelector("#activity-list");
const showStatus = document.querySelector("#show-status");
// TODO: select the list and status elements.
const addActivityCta = document.getElementById("add-activity");
// TODO: define renderTitles(items), clearing before a for...of loop.
function displayTitles(items) {
  activityList.replaceChildren();
// TODO: create each list item, set textContent, append it, and update the count.
for(const title of activityTitles) {
    const listItem = document.createElement("li");
    listItem.textContent = title;
    activityList.append(listItem);
  }

  showStatus.textContent = items.length + " activities shown.";
}

// TODO: render and check a repeated render. No completed answer is supplied.
displayTitles(activityTitles);

function handleAddActivity() {
  const newActivity = prompt("Enter a new Activity:");

    if (newActivity !== null && newActivity.trim() !== "") {
    activityTitles.push(newActivity);

    displayTitles(activityTitles);
  }
}
// Set up the event listener
addActivityCta.addEventListener("click", handleAddActivity);