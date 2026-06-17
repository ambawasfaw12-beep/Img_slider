const slide = document.querySelectorAll("img")
let slideindex = 0
let intervalId = null

document.addEventListener("DOMContentLoaded", initializeslider())

function initializeslider() {
    if (slide.length > 1) {
        slide[slideindex].classList.add("displayslide")
        intervalId = setInterval(nextslide, 5000)
    }
}

function showslide(index) {

    if (index >= slide.length) {
        slideindex = 0
    }

    else if (index < 0) {
        slideindex = slide.length - 1
    }
    slide.forEach(slide => {
        slide.classList.remove("displayslide")
    })
    slide[slideindex].classList.add("displayslide")
}

function prevslider() {
    clearInterval(intervalId)
    slideindex--
    showslide(slideindex)
}

function nextslider() {
    slideindex++
    showslide(slideindex)
}