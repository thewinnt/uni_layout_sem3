"use strict";

const dialog = document.getElementById("discuss-window");
const openButtons = document.getElementsByClassName("btn-open-dialog");
const closeButton = document.getElementById("close-dialog");
const submitButton = document.getElementById("submit-modal");

function openDialog() {
    dialog.showModal();
    document.body.classList.add("no-scroll");
}

function closeDialog() {
    dialog.close();
    document.body.classList.remove("no-scroll");
}

for (let i = 0; i < openButtons.length; i++) {
    openButtons[i].addEventListener("click", openDialog);
}
closeButton.addEventListener("click", closeDialog);
submitButton.addEventListener("click", closeDialog);