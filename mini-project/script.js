const firstName = document.getElementById("firstname");
const todaysDate = document.getElementById("todaysdate");
const favoriteColor = document.getElementById("favoritecolor");
const formA = document.getElementById("form-a");
const showResults = ["First Name", "Today's Date", "Favorite Color"];

 
  function handleSubmit(event) {
    // this is to prevent default form event
             event.preventDefault();

  }
  formA.addEventListener("submit", handleSubmit);

  function displayInfo(Info) {
  Infolist.replaceChildren();
// TODO: create each list item, set textContent, append it, and update the count.
for(const title of activityTitles) {
    const listinfo = document.createElement("li");
    listInfo.textContent = Info;
    InfoList.append(listitem);
  }