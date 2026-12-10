// Day 28 TODO: create three fictional { title, topic, minutes } objects.

// These are the Values for the form.
const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const activityList = document.querySelector("#activity-list");
const resultStatus = document.querySelector("#result-status");

const activities = [
    { title: "Gaming Clan", topic: "Gaming Topic", minutes: 30 },
    { title: "Movie Club", topic: "Movie Topic", minutes: 15 },
    { title: "Reading Club", topic: "Reading Topic", minutes: 15 },
]
// TODO: select the result list and count/status elements.
const resultsCount = document.getElementById("results-count");
function findActivities(items, query) {
    // this is where the user ask for anything its suppose to clean the data up first.
    const normalizedQuery = query.trim().toLowerCase();
    const matches = [];

    for (const activity of items) {
        if (activity.title.toLowerCase().includes(normalizedQuery)) {
            matches.push(activity);
        }
    }

    return matches;
}
// TODO: define renderActivities(items), clearing rows before the loop.
// TODO: create safe DOM rows with all three properties and an accurate count.
function renderActivities(items) {
    activityList.replaceChildren();

    for(const activity of items) {
        const listItem = document.createElement("li");
        listItem.textContent = activity.title + " - " + activity.topic + ", " + activity.minutes + " minutes";
        activityList.append(listItem);
    }

    // Update Count
    resultStatus.textContent = items.length + "activities shown.";
    }

// this is the handle for the search bar
function handleSearchSubmit(event) {
    event.preventDefault();


// get the value input from the search bar
// calls a function to filter or find activites
const matches = findActivities(activities, searchInput.value);

// Render results
renderActivities(matches);
}

// TODO: render initial data; test empty and repeat cases; restore initial data.
// No completed answer is supplied.

searchForm.addEventListener("submit", handleSearchSubmit);

renderActivities(activities);