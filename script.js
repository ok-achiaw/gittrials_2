function newWindow() {
  const prompte = document.getElementById("prompte");
  const name = document.getElementById("Name").value.trim();
  const birthdate = document.getElementById("birthdate").value;
  const gender = document.getElementById("gender").value;

  if (name === "" || birthdate === "" || gender === "") {
    prompte.style.display = "block";
    prompte.textContent = "Please fill in all the fields.";
    return;
  }

  const destinyText =
    "Name: " +
    name +
    "\n" +
    "Birthdate: " +
    birthdate +
    "\n" +
    "Gender: " +
    gender +
    "\n" +
    "OOPS THERE IS NO DESTINY FOR YOU";

  sessionStorage.setItem("destiny", destinyText);
  window.location.href = "about.html";
}

// Run when on about.html
const destinyDisplay = document.getElementById("desp");
if (destinyDisplay) {
  const savedDestiny = sessionStorage.getItem("destiny");
  if (savedDestiny) {
    destinyDisplay.textContent = savedDestiny;
  }
  alert("Your destiny has been calculated!");
}
