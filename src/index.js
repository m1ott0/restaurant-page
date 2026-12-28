// Imports
import "./style.css"
import { homePage } from "./scripts/home.js"
import { menuPage } from "./scripts/menu.js"
import { aboutPage } from "./scripts/about.js"

// DOM selections
const container = document.querySelector(".container")
const homeBtn = document.getElementById("home")
const homeImg = document.getElementById("brand-logo")
const homeName = document.getElementById("brand-name")
const menuBtn = document.getElementById("menu")
const menuOrderBtn = document.getElementById("order-button")
const aboutBtn = document.getElementById("about")

// Event listeners
homeBtn.addEventListener("click", homePage)
homeImg.addEventListener("click", homePage)
homeName.addEventListener("click", homePage)
menuBtn.addEventListener("click", menuPage)
menuOrderBtn.addEventListener("click", menuPage)
container.addEventListener("click", (event) => {
  if (event.target.matches("#menu-button")) {
    menuPage()
  }
});
aboutBtn.addEventListener("click", aboutPage)