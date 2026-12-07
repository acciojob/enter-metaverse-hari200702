const paragrap = document.getElementById("status");
const button = document.getElementById("enterBtn");

button.addEventListener("click", function() {
    const newHeading = document.createElement("h1");
    newHeading.id = "status";
    newHeading.innerText = "Entered Metaverse";

    paragrap.replaceWith(newHeading);
});