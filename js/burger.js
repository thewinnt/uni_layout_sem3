"use strict";

// common functions
function show(element) {
    element.removeAttribute("hidden");
}

function hide(element) {
    element.setAttribute("hidden", "");
}

// the logic
const openBtn = document.getElementById("burger-open");
const closeBtn = document.getElementById("burger-close");
const navMenu = document.getElementById("navigation-menu");
const navBarMobile = document.getElementById("navigation-mobile");
const body = document.body;
var currentState = false;
// TODO toggle menu state

function setMenuShown(shown) {
    if (shown) {
        hide(navBarMobile);
        show(navMenu);
        body.classList.add("no-scroll");
    } else {
        hide(navMenu);
        show(navBarMobile);
        body.classList.remove("no-scroll");
    }
}

function setMenuVisible(shown) {
    if (shown) {
        hide(navBarMobile);
        show(navMenu);
    } else {
        hide(navMenu);
        show(navBarMobile);
    }
    body.classList.remove("no-scroll");
}

setMenuVisible(document.documentElement.clientWidth > 512);
window.addEventListener("resize", () => setMenuVisible(document.documentElement.clientWidth > 512));

if (openBtn instanceof HTMLButtonElement) {
    openBtn.addEventListener("click", () => setMenuShown(true));
}
if (closeBtn instanceof HTMLButtonElement) {
    closeBtn.addEventListener("click", () => setMenuShown(false));
}