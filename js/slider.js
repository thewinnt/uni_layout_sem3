"use strict";

// common functions
function show(element) {
    element.removeAttribute("hidden");
}

function hide(element) {
    element.setAttribute("hidden", "");
}

const BUTTON_SELECTED = "assets/slider/selected.svg";
const BUTTON_UNSELECTED = "assets/slider/unselected.svg";

const slides = document.getElementsByClassName("slider-element");
const copyOfFirst = slides[0].cloneNode(true);
const buttons = document.getElementsByClassName("slider-slide");
const leftBtn = document.getElementById("slider-left");
const rightBtn = document.getElementById("slider-right");
let extraAppended = false;
let selected = 0;
let mobile = document.documentElement.clientWidth < 512;

if (copyOfFirst instanceof Element) {
    copyOfFirst.id = "slider-slide0-copy";
}

function setOpenSlide(index) {
    selected = index;
    for (let i = 0; i < slides.length; i++) {
        const slide = slides[i];
        if (i == index || (!mobile && i == (index + 1) % slides.length)) {
            show(slide);
        } else {
            hide(slide);
        }
    }
    if (!mobile) {
        if (index == slides.length - 1) {
            hide(slides[0]);
            slides[0].parentElement.appendChild(copyOfFirst);
            show(copyOfFirst);
            extraAppended = true;
        } else if (extraAppended) {
            slides[0].parentElement.removeChild(copyOfFirst);
            extraAppended = false;
        }
    }
    setButtonSelected(index);
}

function setButtonSelected(index) {
    for (let i = 0; i < buttons.length; i++) {
        const btn = buttons[i];
        if (btn.childElementCount == 1 && btn.children[0] instanceof HTMLImageElement) {
            btn.children[0].src = i == index ? BUTTON_SELECTED : BUTTON_UNSELECTED;
        }
    }
}

leftBtn.addEventListener("click", () => setOpenSlide(selected == 0 ? buttons.length - 1 : selected - 1));
rightBtn.addEventListener("click", () => setOpenSlide(selected == buttons.length - 1 ? 0 : selected + 1));

for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", () => setOpenSlide(i));
}

window.addEventListener("resize", () => {
    mobile = document.documentElement.clientWidth < 512;
    setOpenSlide(selected);
});

setOpenSlide(0);