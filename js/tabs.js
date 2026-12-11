"use strict";

// common functions
function show(element) {
    element.removeAttribute("hidden");
}

function hide(element) {
    element.setAttribute("hidden", "");
}

// logic
const contents = document.getElementsByClassName("data-tab-content");
const radiobuttons = document.getElementsByClassName("data-tab-button");

function setOpenTab(index) {
    for (let i = 0; i < contents.length; i++) {
        const tab = contents[i];
        if (i == index) {
            show(tab);
        } else {
            hide(tab);
        }
    }
}

for (let i = 0; i < radiobuttons.length; i++) {
    radiobuttons[i].addEventListener("click", () => setOpenTab(i));
}

setOpenTab(0);