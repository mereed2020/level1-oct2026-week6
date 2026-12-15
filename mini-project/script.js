
// Today's Date Code from Googling code from AI.
//const today = new Date();

//todaysDate.value =
//    today.getFullYear() + "-" +
//    String(today.getMonth() + 1).padStart(2, "0") + "-" +
//    String(today.getDate()).padStart(2, "0");

// Form Variables

const formA = document.getElementById("form-a");

const firstName = document.getElementById("first-name");

const todaysDate = document.getElementById("todays-date");

const favoriteColor = document.getElementById("favorite-color");

// Results Variables

const infoList = document.getElementById("info-list");

const showInfo = document.getElementById("show-info");

const resultsCount = document.getElementById("results-count");

const formMessage = document.getElementById("form-message");


// Search Variables

const searchInput = document.getElementById("search-input");

// Sample list of random names AI Generated.

const nameList = [

    { name: "Pat", date: "2025-01-20", color: "Yellow" },
    { name: "Henry", date: "2024-02-20", color: "Green" },
    { name: "Tom", date: "2024-02-22", color: "Red" },
    { name: "Sarah", date: "2023-03-15", color: "Purple" },
    { name: "Michael", date: "2025-06-10", color: "Blue" },
    { name: "Jessica", date: "2024-09-12", color: "Pink" },
    { name: "David", date: "2023-04-05", color: "Orange" },
    { name: "Emily", date: "2025-07-18", color: "Teal" },
    { name: "James", date: "2024-11-22", color: "Black" },
    { name: "Ashley", date: "2023-01-08", color: "White" },
    { name: "Robert", date: "2025-05-14", color: "Brown" },
    { name: "Olivia", date: "2024-08-30", color: "Lavender" },
    { name: "Daniel", date: "2023-12-03", color: "Gray" },
    { name: "Megan", date: "2025-10-19", color: "Magenta" },
    { name: "Christopher", date: "2024-02-27", color: "Cyan" },
    { name: "Lauren", date: "2023-06-21", color: "Coral" }

];

// Display database currently before anything else.

function renderNamelist(items) {

    infoList.replaceChildren();

    resultsCount.textContent = items.length + " Records";

    for (const person of items) {

        const listItem = document.createElement("li");

        listItem.textContent =
            person.name + " - " +
            person.date + " - " +
            person.color;

        infoList.append(listItem);

    }

    showInfo.textContent = items.length + " records displayed.";

}

// Add to database code

function handleSubmit(event) {

    event.preventDefault();

    const newPerson = {

        name: firstName.value.trim(),

        date: todaysDate.value,

        color: favoriteColor.value.trim()

    };

    if (
        newPerson.name === "" ||
        newPerson.date === "" ||
        newPerson.color === ""
    ) {

        formMessage.textContent = "Please complete all fields.";

        return;

    }

    nameList.push(newPerson);

    renderNamelist(nameList);

    formA.reset();

    formMessage.textContent = "New person successfully added!";

}

// Search Database Code

function findNameList(items, query) {

    const normalizedQuery = query.trim().toLowerCase();

    const matches = [];

    for (const person of items) {

        if (
            person.name.toLowerCase().includes(normalizedQuery) ||
            person.color.toLowerCase().includes(normalizedQuery) ||
            person.date.includes(normalizedQuery)
        ) {

            matches.push(person);

        }

    }

    return matches;

}

// Handlers for Search

function handleSearch() {

    const matches = findNameList(
        nameList,
        searchInput.value
    );

    renderNamelist(matches);

}

// Event Listeners

formA.addEventListener("submit", handleSubmit);

searchInput.addEventListener("input", handleSearch);


//Rendering list

renderNamelist(nameList);
